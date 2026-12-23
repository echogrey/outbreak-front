(()=>{var km=0,wd=1,zm=2;var ms=1,Gm=2,ja=3,Xs=0,Bn=1,pi=2,No=0,Ja=1,$a=2,Td=3,Ad=4,Vm=5;var Uo=100,Hm=101,Wm=102,Xm=103,qm=104,Ym=200,Zm=201,jm=202,Jm=203,Ed=204,Rd=205,$m=206,Km=207,Qm=208,tg=209,eg=210,ng=211,ig=212,rg=213,sg=214,hu=0,du=1,pu=2,Ra=3,mu=4,gu=5,xu=6,yu=7,Yu=0,og=1,ag=2,zr=0,Cd=1,Id=2,Pd=3,Fo=4,Ld=5,Dd=6,Nd=7,hd="attached",lg="detached",Ud=300,gs=301,qs=302,Il=303,Pl=304,Os=1e3,Fr=1001,_u=1002,nn=1003,Zu=1004;var Fd=1005;var Fn=1006,cg=1007;var Oo=1008,Od=1008,mi=1009,Bd=1010,kd=1011,Ka=1012,ju=1013,vr=1014,Yn=1015,Mr=1016,Ju=1017,$u=1018,Bo=1020,zd=35902,Gd=35899,Vd=1021,Hd=1022,gi=1023,Br=1026,Gr=1027,Ku=1028,Qu=1029,Ys=1030,tf=1031;var ef=1033,Ll=33776,Dl=33777,Nl=33778,Ul=33779,nf=35840,rf=35841,sf=35842,of=35843,af=36196,lf=37492,cf=37496,uf=37488,ff=37489,Fl=37490,hf=37491,df=37808,pf=37809,mf=37810,gf=37811,xf=37812,yf=37813,_f=37814,vf=37815,Mf=37816,bf=37817,Sf=37818,wf=37819,Tf=37820,Af=37821,Ef=36492,Rf=36494,Cf=36495,If=36283,Pf=36284,Ol=36285,Lf=36286;var K0=2300,vu=2301,uu=2302,dd=2303,pd=2400,md=2401,gd=2402;var ug=3200;var Bl=0,fg=1,Fi="",an="srgb",Q0="srgb-linear",tl="linear",Ue="srgb";var fu=7680;var hg=519,dg=512,pg=513,mg=514,Wd=515,gg=516,xg=517,Xd=518,qd=519,Yd=35044,ko=35048;var Zd="300 es",$i=2e3,Ca=2001;function qy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Yy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yy.Float16Array=Float16Array);function Zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function el(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yg(){let n=el("canvas");return n.style.display="block",n}var q1={},Ia=null;function nl(...n){let t="THREE."+n.shift();Ia?Ia("log",t,...n):console.log(t,...n)}function _g(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=_g(n);let t="THREE."+n.shift();if(Ia)Ia("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=_g(n);let t="THREE."+n.shift();if(Ia)Ia("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Or(...n){let t=n.join(" ");t in q1||(q1[t]=!0,jt(...n))}function vg(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Mg={[hu]:hu,[pu]:xu,[mu]:mu,[Ra]:gu,[du]:du,[xu]:pu,[yu]:yu,[gu]:Ra},kr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Y1=1234567,Z0=Math.PI/180,Pa=180/Math.PI;function Vr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function jd(n,t){return(n%t+t)%t}function jy(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Jy(n,t,e){return n!==t?(e-n)/(t-n):0}function j0(n,t,e){return(1-e)*n+e*t}function $y(n,t,e,i){return j0(n,t,1-Math.exp(-e*i))}function Ky(n,t=1){return t-Math.abs(jd(n,t*2)-t)}function Qy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function t_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function e_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function n_(n,t){return n+Math.random()*(t-n)}function i_(n){return n*(.5-Math.random())}function r_(n){n!==void 0&&(Y1=n);let t=Y1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function s_(n){return n*Z0}function o_(n){return n*Pa}function a_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function l_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function kl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function c_(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),f=s((t-i)/2),d=o((t-i)/2),h=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*h,a*u,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Df(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $d(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var tr={DEG2RAD:Z0,RAD2DEG:Pa,generateUUID:Vr,clamp:de,euclideanModulo:jd,mapLinear:jy,inverseLerp:Jy,lerp:j0,damp:$y,pingpong:Ky,smoothstep:Qy,smootherstep:t_,randInt:e_,randFloat:n_,randFloatSpread:i_,seededRandom:r_,degToRad:s_,radToDeg:o_,isPowerOfTwo:a_,ceilPowerOfTwo:l_,floorPowerOfTwo:kl,setQuaternionFromProperEuler:c_,normalize:$d,denormalize:Jd},it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],h=s[o+1],p=s[o+2],m=s[o+3];if(f!==m||l!==d||c!==h||u!==p){let x=l*d+c*h+u*p+f*m;x<0&&(d=-d,h=-h,p=-p,m=-m,x=-x);let g=1-a;if(x<.9995){let y=Math.acos(x),b=Math.sin(y);g=Math.sin(g*y)/b,a=Math.sin(a*y)/b,l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+m*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+m*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],p=s[o+3];return t[e]=a*p+u*f+l*h-c*d,t[e+1]=l*p+u*d+c*f-a*h,t[e+2]=c*p+u*h+a*d-l*f,t[e+3]=u*p-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),h=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Z1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Z1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new D,Z1=new ci,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],p=i[8],m=r[0],x=r[3],g=r[6],y=r[1],b=r[4],v=r[7],w=r[2],S=r[5],_=r[8];return s[0]=o*m+a*y+l*w,s[3]=o*x+a*b+l*S,s[6]=o*g+a*v+l*_,s[1]=c*m+u*y+f*w,s[4]=c*x+u*b+f*S,s[7]=c*g+u*v+f*_,s[2]=d*m+h*y+p*w,s[5]=d*x+h*b+p*S,s[8]=d*g+h*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,p=e*f+i*d+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=f*m,t[1]=(r*c-u*i)*m,t[2]=(a*i-r*o)*m,t[3]=d*m,t[4]=(u*e-r*l)*m,t[5]=(r*s-a*e)*m,t[6]=h*m,t[7]=(i*l-c*e)*m,t[8]=(o*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new ae,j1=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J1=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u_(){let n={enabled:!0,workingColorSpace:Q0,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ue&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(r.r=Ea(r.r),r.g=Ea(r.g),r.b=Ea(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?tl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Q0]:{primaries:t,whitePoint:i,transfer:tl,toXYZ:j1,fromXYZ:J1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:j1,fromXYZ:J1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var Te=u_();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ca,Mu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ca===void 0&&(ca=el("canvas")),ca.width=t.width,ca.height=t.height;let r=ca.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ca}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=el("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ds(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ds(e[i]/255)*255):e[i]=ds(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f_=0,La=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(kh(r[o].image)):s.push(kh(r[o]))}else s=kh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var h_=0,zh=new D,un=class n extends kr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fr,r=Fr,s=Fn,o=Oo,a=gi,l=mi,c=n.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Vr(),this.name="",this.source=new La(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case Fr:t.x=t.x<0?0:1;break;case _u:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case Fr:t.y=t.y<0?0:1;break;case _u:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ud;un.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],m=l[2],x=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(h+1)/2,w=(g+1)/2,S=(u+d)/4,_=(f+m)/4,M=(p+x)/4;return b>v&&b>w?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=S/i,s=_/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=S/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=M/s),this.set(i,r,s,e),this}let y=Math.sqrt((x-p)*(x-p)+(f-m)*(f-m)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(f-m)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bu=class extends kr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new un({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new La(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends bu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},il=class extends un{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Su=class extends un{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,s,o,a,l,c,u,f,d,h,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,f,d,h,p,m,x)}set(t,e,i,r,s,o,a,l,c,u,f,d,h,p,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/ua.setFromMatrixColumn(t,0).length(),s=1/ua.setFromMatrixColumn(t,1).length(),o=1/ua.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,h=o*f,p=a*u,m=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+p*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=p+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,p=c*u,m=c*f;e[0]=d+m*a,e[4]=p*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,p=c*u,m=c*f;e[0]=d-m*a,e[4]=-o*f,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,p=a*u,m=a*f;e[0]=l*u,e[4]=p*c-h,e[8]=d*c+m,e[1]=l*f,e[5]=m*c+d,e[9]=h*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=m-d*f,e[8]=p*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+p,e[10]=d-m*f}else if(t.order==="XZY"){let d=o*l,h=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+m,e[5]=o*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=a*u,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d_,t,p_)}lookAt(t,e,i){let r=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ds.crossVectors(i,Ri),Ds.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ds.crossVectors(i,Ri)),Ds.normalize(),Ic.crossVectors(Ri,Ds),r[0]=Ds.x,r[4]=Ic.x,r[8]=Ri.x,r[1]=Ds.y,r[5]=Ic.y,r[9]=Ri.y,r[2]=Ds.z,r[6]=Ic.z,r[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],p=i[2],m=i[6],x=i[10],g=i[14],y=i[3],b=i[7],v=i[11],w=i[15],S=r[0],_=r[4],M=r[8],E=r[12],T=r[1],A=r[5],R=r[9],P=r[13],N=r[2],F=r[6],B=r[10],O=r[14],Y=r[3],G=r[7],J=r[11],q=r[15];return s[0]=o*S+a*T+l*N+c*Y,s[4]=o*_+a*A+l*F+c*G,s[8]=o*M+a*R+l*B+c*J,s[12]=o*E+a*P+l*O+c*q,s[1]=u*S+f*T+d*N+h*Y,s[5]=u*_+f*A+d*F+h*G,s[9]=u*M+f*R+d*B+h*J,s[13]=u*E+f*P+d*O+h*q,s[2]=p*S+m*T+x*N+g*Y,s[6]=p*_+m*A+x*F+g*G,s[10]=p*M+m*R+x*B+g*J,s[14]=p*E+m*P+x*O+g*q,s[3]=y*S+b*T+v*N+w*Y,s[7]=y*_+b*A+v*F+w*G,s[11]=y*M+b*R+v*B+w*J,s[15]=y*E+b*P+v*O+w*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],m=t[7],x=t[11],g=t[15],y=l*h-c*d,b=a*h-c*f,v=a*d-l*f,w=o*h-c*u,S=o*d-l*u,_=o*f-a*u;return e*(m*y-x*b+g*v)-i*(p*y-x*w+g*S)+r*(p*b-m*w+g*_)-s*(p*v-m*S+x*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],m=t[13],x=t[14],g=t[15],y=e*a-i*o,b=e*l-r*o,v=e*c-s*o,w=i*l-r*a,S=i*c-s*a,_=r*c-s*l,M=u*m-f*p,E=u*x-d*p,T=u*g-h*p,A=f*x-d*m,R=f*g-h*m,P=d*g-h*x,N=y*P-b*R+v*A+w*T-S*E+_*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(a*P-l*R+c*A)*F,t[1]=(r*R-i*P-s*A)*F,t[2]=(m*_-x*S+g*w)*F,t[3]=(d*S-f*_-h*w)*F,t[4]=(l*T-o*P-c*E)*F,t[5]=(e*P-r*T+s*E)*F,t[6]=(x*v-p*_-g*b)*F,t[7]=(u*_-d*v+h*b)*F,t[8]=(o*R-a*T+c*M)*F,t[9]=(i*T-e*R-s*M)*F,t[10]=(p*S-m*v+g*y)*F,t[11]=(f*v-u*S-h*y)*F,t[12]=(a*E-o*A-l*M)*F,t[13]=(e*A-i*E+r*M)*F,t[14]=(m*b-p*w-x*y)*F,t[15]=(u*w-f*b+d*y)*F,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,p=s*f,m=o*u,x=o*f,g=a*f,y=l*c,b=l*u,v=l*f,w=i.x,S=i.y,_=i.z;return r[0]=(1-(m+g))*w,r[1]=(h+v)*w,r[2]=(p-b)*w,r[3]=0,r[4]=(h-v)*S,r[5]=(1-(d+g))*S,r[6]=(x+y)*S,r[7]=0,r[8]=(p+b)*_,r[9]=(x-y)*_,r[10]=(1-(d+m))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=ua.set(r[0],r[1],r[2]).length(),a=ua.set(r[4],r[5],r[6]).length(),l=ua.set(r[8],r[9],r[10]).length();s<0&&(o=-o),dr.copy(this);let c=1/o,u=1/a,f=1/l;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=u,dr.elements[5]*=u,dr.elements[6]*=u,dr.elements[8]*=f,dr.elements[9]*=f,dr.elements[10]*=f,e.setFromRotationMatrix(dr),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,r,s,o,a=$i,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(i-r),d=(e+t)/(e-t),h=(i+r)/(i-r),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===$i)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ca)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=$i,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-r),d=-(e+t)/(e-t),h=-(i+r)/(i-r),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===$i)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===Ca)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ua=new D,dr=new ee,d_=new D(0,0,0),p_=new D(1,1,1),Ds=new D,Ic=new D,Ri=new D,$1=new ee,K1=new ci,Ki=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $1.makeRotationFromQuaternion(t),this.setFromRotationMatrix($1,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return K1.setFromEuler(this),this.setFromQuaternion(K1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var rl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m_=0,Q1=new D,fa=new ci,ls=new ee,Pc=new D,U0=new D,g_=new D,x_=new ci,tm=new D(1,0,0),em=new D(0,1,0),nm=new D(0,0,1),im={type:"added"},y_={type:"removed"},ha={type:"childadded",child:null},Gh={type:"childremoved",child:null},Vh=!0,Hh=!0,qe=class n extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Ki,i=new ci,r=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ee},normalMatrix:{value:new ae}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Hh,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.multiply(fa),this}rotateOnWorldAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.premultiply(fa),this}rotateX(t){return this.rotateOnAxis(tm,t)}rotateY(t){return this.rotateOnAxis(em,t)}rotateZ(t){return this.rotateOnAxis(nm,t)}translateOnAxis(t,e){return Q1.copy(t).applyQuaternion(this.quaternion),this.position.add(Q1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tm,t)}translateY(t){return this.translateOnAxis(em,t)}translateZ(t){return this.translateOnAxis(nm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pc.copy(t):Pc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),U0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(U0,Pc,this.up):ls.lookAt(Pc,U0,this.up),this.quaternion.setFromRotationMatrix(ls),r&&(ls.extractRotation(r.matrixWorld),fa.setFromRotationMatrix(ls),this.quaternion.premultiply(fa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(im),ha.child=t,this.dispatchEvent(ha),ha.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y_),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(im),ha.child=t,this.dispatchEvent(ha),ha.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(U0,t,g_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(U0,x_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Or('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Or('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Or('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Or('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh=t}};qe.DEFAULT_UP=new D(0,1,0);var gn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(c,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(__)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Wh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Te.workingColorSpace){if(t=jd(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Wh(o,s,t+1/3),this.g=Wh(o,s,t),this.b=Wh(o,s,t-1/3)}return Te.colorSpaceToWorking(this,r),this}setStyle(t,e=an){function i(s){s!==void 0&&parseFloat(s)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=bg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Ea(t.r),this.g=Ea(t.g),this.b=Ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Te.workingToColorSpace(Wn.copy(this),t),Math.round(de(Wn.r*255,0,255))*65536+Math.round(de(Wn.g*255,0,255))*256+Math.round(de(Wn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Wn.copy(this),e);let i=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=an){Te.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,i=Wn.g,r=Wn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(pr),this.setHSL(pr.h+t,pr.s+e,pr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pr),t.getHSL(wo),pr.s===0&&(pr.h=wo.h),wo.s===0&&(wo.h=pr.h);let i=j0(pr.h,wo.h,e),r=j0(pr.s,wo.s,e),s=j0(pr.l,wo.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Vt;Vt.NAMES=bg;var Pi=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mr=new D,cs=new D,Xh=new D,us=new D,da=new D,pa=new D,rm=new D,qh=new D,Yh=new D,Zh=new D,jh=new Ae,Jh=new Ae,$h=new Ae,Na=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),mr.subVectors(t,e),r.cross(mr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){mr.subVectors(r,e),cs.subVectors(i,e),Xh.subVectors(t,e);let o=mr.dot(mr),a=mr.dot(cs),l=mr.dot(Xh),c=cs.dot(cs),u=cs.dot(Xh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-h-p,p,h)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return jh.setScalar(0),Jh.setScalar(0),$h.setScalar(0),jh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(jh,s.x),o.addScaledVector(Jh,s.y),o.addScaledVector($h,s.z),o}static isFrontFacing(t,e,i,r){return mr.subVectors(i,e),cs.subVectors(t,e),mr.cross(cs).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mr.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),mr.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;da.subVectors(r,i),pa.subVectors(s,i),qh.subVectors(t,i);let l=da.dot(qh),c=pa.dot(qh);if(l<=0&&c<=0)return e.copy(i);Yh.subVectors(t,r);let u=da.dot(Yh),f=pa.dot(Yh);if(u>=0&&f<=u)return e.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(da,o);Zh.subVectors(t,s);let h=da.dot(Zh),p=pa.dot(Zh);if(p>=0&&h<=p)return e.copy(s);let m=h*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(pa,a);let x=u*p-h*f;if(x<=0&&f-u>=0&&h-p>=0)return rm.subVectors(s,r),a=(f-u)/(f-u+(h-p)),e.copy(r).addScaledVector(rm,a);let g=1/(x+m+d);return o=m*g,a=d*g,e.copy(i).addScaledVector(da,o).addScaledVector(pa,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gr):gr.fromBufferAttribute(s,o),gr.applyMatrix4(t.matrixWorld),this.expandByPoint(gr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(t.matrixWorld),this.union(Lc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gr),gr.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(F0),Dc.subVectors(this.max,F0),ma.subVectors(t.a,F0),ga.subVectors(t.b,F0),xa.subVectors(t.c,F0),!Kh(v_,ma,ga,xa,Dc)))return!1;Ns.subVectors(ga,ma),Us.subVectors(xa,ga),To.subVectors(ma,xa);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-To.z,To.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,To.z,0,-To.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-To.y,To.x,0];return Kh(e,ma,ga,xa,Dc)?(Nc.crossVectors(Ns,Us),e=[Nc.x,Nc.y,Nc.z],Kh(e,ma,ga,xa,Dc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new D,new D,new D,new D,new D,new D,new D,new D],gr=new D,Lc=new ti,ma=new D,ga=new D,xa=new D,Ns=new D,Us=new D,To=new D,F0=new D,Dc=new D,Nc=new D,Ao=new D,v_=[1,0,0,0,1,0,0,0,1];function Kh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ao.fromArray(n,s);let a=r.x*Math.abs(Ao.x)+r.y*Math.abs(Ao.y)+r.z*Math.abs(Ao.z),l=t.dot(Ao),c=e.dot(Ao),u=i.dot(Ao);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new D,Uc=new it,M_=0,wn=class extends kr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yd,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?Df(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Uc.fromBufferAttribute(this,e),Uc.applyMatrix3(t),this.setXY(e,Uc.x,Uc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var Bs=class extends wn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ua=class extends wn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends wn{constructor(t,e,i){super(new Float32Array(t),e,i)}},b_=new ti,O0=new D,Qh=new D,Li=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;O0.subVectors(t,this.center);let e=O0.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(O0,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(O0.copy(t.center).add(Qh)),this.expandByPoint(O0.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S_=0,Ji=new ee,td=new qe,ya=new D,Ci=new ti,B0=new ti,Nr=new D,Fc=new D,Oc=new D,Ge=class n extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qy(t)?Ua:Bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ae().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,e,i){return Ji.makeTranslation(t,e,i),this.applyMatrix4(Ji),this}scale(t,e,i){return Ji.makeScale(t,e,i),this.applyMatrix4(Ji),this}lookAt(t){return td.lookAt(t),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Ci.setFromBufferAttribute(s),this.morphTargetsRelative?(Fc.addVectors(this.boundingBox.min,Ci.min),Oc.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Fc),this.boundingBox.expandByPoint(Oc)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];B0.setFromBufferAttribute(a),this.morphTargetsRelative?(Fc.addVectors(Ci.min,B0.min),Oc.addVectors(Ci.max,B0.max),Ci.expandByPoint(Fc),Ci.expandByPoint(Oc)):(Ci.expandByPoint(B0.min),Ci.expandByPoint(B0.max))}Ci.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Nr.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Nr));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nr.fromBufferAttribute(a,c),l&&(ya.fromBufferAttribute(t,c),Nr.add(ya)),r=Math.max(r,i.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new D,l[E]=new D;let u=new D,f=new D,d=new D,h=new it,p=new it,m=new it,x=new D,g=new D;function y(E,T,A){c[E]=c[T]=c[A]=1,u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),d.fromBufferAttribute(i,A),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,A),f.sub(u),d.sub(u),p.sub(h),m.sub(h);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(R),a[E].add(x),a[T].add(x),a[A].add(x),l[E].add(g),l[T].add(g),l[A].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,T=b.length;E<T;++E){let A=b[E],R=A.start,P=A.count;for(let N=R,F=Math.min(t.count,R+P);N<F;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new D,w=new D,S=new D,_=new D;function M(E){S.fromBufferAttribute(r,E),_.copy(S);let T=a[E];v.copy(T),v.sub(S.multiplyScalar(S.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),w.crossVectors(_,T);let R=w.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,R)}for(let E=0,T=i.count;E<T;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),m=t.getX(d+1),x=t.getX(d+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Nr.fromBufferAttribute(t,e),Nr.normalize(),t.setXYZ(e,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?h=l[m]*a.data.stride+a.offset:h=l[m]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new wn(d,u,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,i);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yd,this.updateRanges=[],this.version=0,this.uuid=Vr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function sm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Vr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Qn=new D,Fa=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Df(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.data.array)}},ed=new D,w_=new D,T_=new ae,Ii=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=ed.subVectors(i,e).cross(w_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(ed),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||T_.getNormalMatrix(t),r=this.coplanarPoint(ed).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},A_=0,xr=class extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Ja,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=Rd,this.blendEquation=Uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fu,this.stencilZFail=fu,this.stencilZPass=fu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oa=class extends xr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_a,k0=new D,va=new D,Ma=new D,ba=new it,z0=new it,Sg=new ee,Bc=new D,G0=new D,kc=new D,om=new it,nd=new it,am=new it,Ba=class extends qe{constructor(t=new Oa){if(super(),this.isSprite=!0,this.type="Sprite",_a===void 0){_a=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sl(e,5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute("position",new Fa(i,3,0,!1)),_a.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=_a,this.material=t,this.center=new it(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),va.setFromMatrixScale(this.matrixWorld),Sg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&va.multiplyScalar(-Ma.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;zc(Bc.set(-.5,-.5,0),Ma,o,va,r,s),zc(G0.set(.5,-.5,0),Ma,o,va,r,s),zc(kc.set(.5,.5,0),Ma,o,va,r,s),om.set(0,0),nd.set(1,0),am.set(1,1);let a=t.ray.intersectTriangle(Bc,G0,kc,!1,k0);if(a===null&&(zc(G0.set(-.5,.5,0),Ma,o,va,r,s),nd.set(0,1),a=t.ray.intersectTriangle(Bc,kc,G0,!1,k0),a===null))return;let l=t.ray.origin.distanceTo(k0);l<t.near||l>t.far||e.push({distance:l,point:k0.clone(),uv:Na.getInterpolation(k0,Bc,G0,kc,om,nd,am,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function zc(n,t,e,i,r,s){ba.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(z0.x=s*ba.x-r*ba.y,z0.y=r*ba.x+s*ba.y):z0.copy(ba),n.copy(t),n.x+=z0.x,n.y+=z0.y,n.applyMatrix4(Sg)}var hs=new D,id=new D,Gc=new D,Vc=new D,ka=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){id.copy(t).add(e).multiplyScalar(.5),Gc.copy(e).sub(t).normalize(),Vc.copy(this.origin).sub(id);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Gc),a=Vc.dot(this.direction),l=-Vc.dot(Gc),c=Vc.lengthSq(),u=Math.abs(1-o*o),f,d,h,p;if(u>0)if(f=o*l-a,d=o*a-l,p=s*u,f>=0)if(d>=-p)if(d<=p){let m=1/u;f*=m,d*=m,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(id).addScaledVector(Gc,d),h}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),r=hs.dot(hs)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,h=t.z-o.z,p=e.x-o.x,m=e.y-o.y,x=e.z-o.z,g=i.x-o.x,y=i.y-o.y,b=i.z-o.z,v=Math.abs(l),w=Math.abs(c),S=Math.abs(u),_,M,E,T,A,R,P,N,F,B,O,Y;if(v>=w&&v>=S?(E=l,R=f,F=p,Y=g,l>=0?(_=c,M=u,T=d,A=h,P=m,N=x,B=y,O=b):(_=u,M=c,T=h,A=d,P=x,N=m,B=b,O=y)):w>=S?(E=c,R=d,F=m,Y=y,c>=0?(_=u,M=l,T=h,A=f,P=x,N=p,B=b,O=g):(_=l,M=u,T=f,A=h,P=p,N=x,B=g,O=b)):(E=u,R=h,F=x,Y=b,u>=0?(_=l,M=c,T=f,A=d,P=p,N=m,B=g,O=y):(_=c,M=l,T=d,A=f,P=m,N=p,B=y,O=g)),E===0)return null;let G=_/E,J=M/E,q=1/E,et=T-G*R,St=A-J*R,X=P-G*F,ut=N-J*F,ft=B-G*Y,gt=O-J*Y,ht=ft*ut-gt*X,kt=et*gt-St*ft,Ne=X*St-ut*et;if(r){if(ht<0||kt<0||Ne<0)return null}else if((ht<0||kt<0||Ne<0)&&(ht>0||kt>0||Ne>0))return null;let qt=ht+kt+Ne;if(qt===0)return null;let le=q*(ht*R+kt*F+Ne*Y);return(qt>0?le<0:le>0)?null:this.at(le/qt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends xr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lm=new ee,Eo=new ka,Hc=new Li,cm=new D,Wc=new D,Xc=new D,qc=new D,um=new D,fm=new D,hm=new D,Yc=new it,Zc=new it,jc=new it,rd=new Ae,Jc=new Ae,dm=new D,$c=new D,me=class extends qe{constructor(t=new Ge,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],a=r.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){Jc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(rd.fromBufferAttribute(o[c],e),a?Jc.addScaledVector(rd,f):Jc.addScaledVector(rd.sub(i),f))}i.add(Jc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),Eo.copy(t.ray).recast(t.near),!(Hc.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(Hc,cm)===null||Eo.origin.distanceToSquared(cm)>(t.far-t.near)**2))&&(lm.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(lm),!(i.boundingBox!==null&&Eo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Eo)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],g=o[x.materialIndex],y=Math.max(x.start,h.start),b=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let v=y,w=b;v<w;v+=3){let S=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);r=Kc(this,g,t,i,c,u,f,S,_,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),m=Math.min(a.count,h.start+h.count);for(let x=p,g=m;x<g;x+=3){let y=a.getX(x),b=a.getX(x+1),v=a.getX(x+2);r=Kc(this,o,t,i,c,u,f,y,b,v),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],g=o[x.materialIndex],y=Math.max(x.start,h.start),b=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let v=y,w=b;v<w;v+=3){let S=v,_=v+1,M=v+2;r=Kc(this,g,t,i,c,u,f,S,_,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),m=Math.min(l.count,h.start+h.count);for(let x=p,g=m;x<g;x+=3){let y=x,b=x+1,v=x+2;r=Kc(this,o,t,i,c,u,f,y,b,v),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function E_(n,t,e,i,r,s,o,a){let l;if(t.side===Bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Xs,a),l===null)return null;$c.copy(a),$c.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo($c);return c<e.near||c>e.far?null:{distance:c,point:$c.clone(),object:n}}function Kc(n,t,e,i,r,s,o,a,l,c){n.getVertexAttribute("position",a,Wc),n.getVertexAttribute("position",l,Xc),n.getVertexAttribute("position",c,qc);let u=E_(n,t,e,i,Wc,Xc,qc,dm);if(u){let f=new D;Na.getBarycoord(dm,Wc,Xc,qc,f),r&&(n.getVertexAttribute("uv",a,Yc),n.getVertexAttribute("uv",l,Zc),n.getVertexAttribute("uv",c,jc),u.uv=new it().addScaledVector(Yc,f.x).addScaledVector(Zc,f.y).addScaledVector(jc,f.z)),s&&(n.getVertexAttribute("uv1",a,Yc),n.getVertexAttribute("uv1",l,Zc),n.getVertexAttribute("uv1",c,jc),u.uv1=new it().addScaledVector(Yc,f.x).addScaledVector(Zc,f.y).addScaledVector(jc,f.z)),o&&(n.getVertexAttribute("normal",a,um),n.getVertexAttribute("normal",l,fm),n.getVertexAttribute("normal",c,hm),u.normal=new D().addScaledVector(um,f.x).addScaledVector(fm,f.y).addScaledVector(hm,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Na.getNormal(Wc,Xc,qc,d.normal),u.face=d,u.barycoord=f}return u}var V0=new Ae,pm=new Ae,mm=new Ae,gm=new Ae,H0=new Ae,Qc=new D,sd=new Li,xm=new ee,od=new ka,ol=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hd,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qc),this.boundingBox.expandByPoint(Qc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qc),this.boundingSphere.expandByPoint(Qc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(r),t.ray.intersectsSphere(sd)!==!1&&(xm.copy(r).invert(),od.copy(t.ray).applyMatrix4(xm),!(this.boundingBox!==null&&od.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,od)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(H0.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,H0),i.x=H0.x,i.y=H0.y,i.z=H0.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lg?this.bindMatrixInverse.copy(this.bindMatrix).invert():jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,r=this.geometry;pm.fromBufferAttribute(r.attributes.skinIndex,t),mm.fromBufferAttribute(r.attributes.skinWeight,t),e.isVector4?(V0.copy(e),e.set(0,0,0,0)):(V0.set(e.x,e.y,e.z,1),e.set(0,0,0)),V0.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=mm.getComponent(s);if(o!==0){let a=pm.getComponent(s);gm.copy(V0).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(gm,o)}}return e.isVector4&&(e.w=V0.w),e.applyMatrix4(this.bindMatrixInverse)}},za=class extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ks=class extends un{constructor(t=null,e=1,i=1,r,s,o,a,l,c=nn,u=nn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ym=new ee,R_=new ee,al=class n{constructor(t=[],e=[]){this.uuid=Vr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ee;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:R_;ym.multiplyMatrices(a,e[s]),ym.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ks(e,t,t,gi,Yn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],o=e[s];o===void 0&&(jt("Skeleton: No bone found with UUID:",s),o=new za),this.bones.push(o),this.boneInverses.push(new ee().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=i[r];t.boneInverses.push(a.toArray())}return t}},Ga=class extends wn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sa=new ee,_m=new ee,tu=[],vm=new ti,C_=new ee,W0=new me,X0=new Li,On=class extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,C_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sa),vm.copy(t.boundingBox).applyMatrix4(Sa),this.boundingBox.union(vm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sa),X0.copy(t.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(X0)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(W0.geometry=this.geometry,W0.material=this.material,W0.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),X0.copy(this.boundingSphere),X0.applyMatrix4(i),t.ray.intersectsSphere(X0)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Sa),_m.multiplyMatrices(i,Sa),W0.matrixWorld=_m,W0.raycast(t,tu);for(let o=0,a=tu.length;o<a;o++){let l=tu[o];l.instanceId=s,l.object=this,e.push(l)}tu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(r*this.count),r,this.count,Ku,Yn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ro=new Li,I_=new it(.5,.5),eu=new D,zs=class{constructor(t=new Ii,e=new Ii,i=new Ii,r=new Ii,s=new Ii,o=new Ii){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],p=s[8],m=s[9],x=s[10],g=s[11],y=s[12],b=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-o,h-u,g-p,w-y).normalize(),r[1].setComponents(c+o,h+u,g+p,w+y).normalize(),r[2].setComponents(c+a,h+f,g+m,w+b).normalize(),r[3].setComponents(c-a,h-f,g-m,w-b).normalize(),i)r[4].setComponents(l,d,x,v).normalize(),r[5].setComponents(c-l,h-d,g-x,w-v).normalize();else if(r[4].setComponents(c-l,h-d,g-x,w-v).normalize(),e===$i)r[5].setComponents(c+l,h+d,g+x,w+v).normalize();else if(e===Ca)r[5].setComponents(l,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ro.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ro.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ro)}intersectsSprite(t){Ro.center.set(0,0,0);let e=I_.distanceTo(t.center);return Ro.radius=.7071067811865476+e,Ro.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ro)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(eu.x=r.normal.x>0?t.max.x:t.min.x,eu.y=r.normal.y>0?t.max.y:t.min.y,eu.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(eu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mm=new ee,wu=class n{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Mm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new zs),i[r].setFromProjectionMatrix(Mm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new zs),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Va=class extends xr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tu=new D,Au=new D,bm=new ee,q0=new ka,nu=new Li,ad=new D,Sm=new D,Eu=class extends qe{constructor(t=new Ge,e=new Va){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Tu.fromBufferAttribute(e,r-1),Au.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Tu.distanceTo(Au);t.setAttribute("lineDistance",new Wt(i,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nu.copy(i.boundingSphere),nu.applyMatrix4(r),nu.radius+=s,t.ray.intersectsSphere(nu)===!1)return;bm.copy(r).invert(),q0.copy(t.ray).applyMatrix4(bm);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=h,x=p-1;m<x;m+=c){let g=u.getX(m),y=u.getX(m+1),b=iu(this,t,q0,l,g,y,m);b&&e.push(b)}if(this.isLineLoop){let m=u.getX(p-1),x=u.getX(h),g=iu(this,t,q0,l,m,x,p-1);g&&e.push(g)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=h,x=p-1;m<x;m+=c){let g=iu(this,t,q0,l,m,m+1,m);g&&e.push(g)}if(this.isLineLoop){let m=iu(this,t,q0,l,p-1,h,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function iu(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Tu.fromBufferAttribute(a,r),Au.fromBufferAttribute(a,s),e.distanceSqToSegment(Tu,Au,ad,Sm)>i)return;ad.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ad);if(!(c<t.near||c>t.far))return{distance:c,point:Sm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var wm=new D,Tm=new D,ll=class extends Eu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)wm.fromBufferAttribute(e,r),Tm.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wm.distanceTo(Tm);t.setAttribute("lineDistance",new Wt(i,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cl=class extends un{constructor(t=[],e=gs,i,r,s,o,a,l,c,u){super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends un{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends un{constructor(t,e,i=vr,r,s,o,a=nn,l=nn,c,u=Br,f=1){if(u!==Br&&u!==Gr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new La(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ul=class extends Qi{constructor(t,e=vr,i=gs,r,s,o=nn,a=nn,l,c=Br){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fl=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fi=class n extends Ge{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function p(m,x,g,y,b,v,w,S,_,M,E){let T=v/_,A=w/M,R=v/2,P=w/2,N=S/2,F=_+1,B=M+1,O=0,Y=0,G=new D;for(let J=0;J<B;J++){let q=J*A-P;for(let et=0;et<F;et++){let St=et*T-R;G[m]=St*y,G[x]=q*b,G[g]=N,c.push(G.x,G.y,G.z),G[m]=0,G[x]=0,G[g]=S>0?1:-1,u.push(G.x,G.y,G.z),f.push(et/_),f.push(1-J/M),O+=1}}for(let J=0;J<M;J++)for(let q=0;q<_;q++){let et=d+q+F*J,St=d+q+F*(J+1),X=d+(q+1)+F*(J+1),ut=d+(q+1)+F*J;l.push(et,St,ut),l.push(St,X,ut),Y+=6}a.addGroup(h,Y,E),h+=Y,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hl=class n extends Ge{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new D,u=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=i+f/e*r;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hi=class n extends Ge{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],h=[],p=0,m=[],x=i/2,g=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(h,2));function y(){let v=new D,w=new D,S=0,_=(e-t)/i;for(let M=0;M<=s;M++){let E=[],T=M/s,A=T*(e-t)+t;for(let R=0;R<=r;R++){let P=R/r,N=P*l+a,F=Math.sin(N),B=Math.cos(N);w.x=A*F,w.y=-T*i+x,w.z=A*B,f.push(w.x,w.y,w.z),v.set(F,_,B).normalize(),d.push(v.x,v.y,v.z),h.push(P,1-T),E.push(p++)}m.push(E)}for(let M=0;M<r;M++)for(let E=0;E<s;E++){let T=m[E][M],A=m[E+1][M],R=m[E+1][M+1],P=m[E][M+1];(t>0||E!==0)&&(u.push(T,A,P),S+=3),(e>0||E!==s-1)&&(u.push(A,R,P),S+=3)}c.addGroup(g,S,0),g+=S}function b(v){let w=p,S=new it,_=new D,M=0,E=v===!0?t:e,T=v===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,x*T,0),d.push(0,T,0),h.push(.5,.5),p++;let A=p;for(let R=0;R<=r;R++){let N=R/r*l+a,F=Math.cos(N),B=Math.sin(N);_.x=E*B,_.y=x*T,_.z=E*F,f.push(_.x,_.y,_.z),d.push(0,T,0),S.x=F*.5+.5,S.y=B*.5*T+.5,h.push(S.x,S.y),p++}for(let R=0;R<r;R++){let P=w+R,N=A+R;v===!0?u.push(N,N+1,P):u.push(N+1,N,P),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class n extends hi{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class n extends Ge{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new D,v=new D,w=new D;for(let S=0;S<e.length;S+=3)h(e[S+0],b),h(e[S+1],v),h(e[S+2],w),l(b,v,w,y)}function l(y,b,v,w){let S=w+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let E=y.clone().lerp(v,M/S),T=b.clone().lerp(v,M/S),A=S-M;for(let R=0;R<=A;R++)R===0&&M===S?_[M][R]=E:_[M][R]=E.clone().lerp(T,R/A)}for(let M=0;M<S;M++)for(let E=0;E<2*(S-M)-1;E++){let T=Math.floor(E/2);E%2===0?(d(_[M][T+1]),d(_[M+1][T]),d(_[M][T])):(d(_[M][T+1]),d(_[M+1][T+1]),d(_[M+1][T]))}}function c(y){let b=new D;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(y),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function u(){let y=new D;for(let b=0;b<s.length;b+=3){y.x=s[b+0],y.y=s[b+1],y.z=s[b+2];let v=x(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],w=o[y+4],S=Math.max(b,v,w),_=Math.min(b,v,w);S>.9&&_<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function h(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let y=new D,b=new D,v=new D,w=new D,S=new it,_=new it,M=new it;for(let E=0,T=0;E<s.length;E+=9,T+=6){y.set(s[E+0],s[E+1],s[E+2]),b.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),S.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),w.copy(y).add(b).add(v).divideScalar(3);let A=x(w);m(S,T+0,y,A),m(_,T+2,b,A),m(M,T+4,v,A)}}function m(y,b,v,w){w<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=w/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},qn=class n extends Ha{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new it:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,r=[],s=[],o=[],a=new D,l=new ee;for(let h=0;h<=t;h++){let p=h/t;r[h]=this.getTangentAt(p,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(de(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Wa=class extends Di{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ru=class extends Wa{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kd(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Am=new D,Em=new D,ld=new Kd,cd=new Kd,ud=new Kd,ei=class extends Di{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new D){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Em.subVectors(r[0],r[1]).add(r[0]),c=Em);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Am.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Am),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(u),h);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),ld.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,m,x),cd.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,m,x),ud.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,m,x)}else this.curveType==="catmullrom"&&(ld.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),cd.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),ud.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(ld.calc(l),cd.calc(l),ud.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rm(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function P_(n,t){let e=1-n;return e*e*t}function L_(n,t){return 2*(1-n)*n*t}function D_(n,t){return n*n*t}function J0(n,t,e,i){return P_(n,t)+L_(n,e)+D_(n,i)}function N_(n,t){let e=1-n;return e*e*e*t}function U_(n,t){let e=1-n;return 3*e*e*n*t}function F_(n,t){return 3*(1-n)*n*n*t}function O_(n,t){return n*n*n*t}function $0(n,t,e,i,r){return N_(n,t)+U_(n,e)+F_(n,i)+O_(n,r)}var pl=class extends Di{constructor(t=new it,e=new it,i=new it,r=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new it){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($0(t,r.x,s.x,o.x,a.x),$0(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cu=class extends Di{constructor(t=new D,e=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new D){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($0(t,r.x,s.x,o.x,a.x),$0(t,r.y,s.y,o.y,a.y),$0(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends Di{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Iu=class extends Di{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Di{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(J0(t,r.x,s.x,o.x),J0(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends Di{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(J0(t,r.x,s.x,o.x),J0(t,r.y,s.y,o.y),J0(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Rm(a,l.x,c.x,u.x,f.x),Rm(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new it().fromArray(r))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:Ru,CatmullRomCurve3:ei,CubicBezierCurve:pl,CubicBezierCurve3:Cu,EllipseCurve:Wa,LineCurve:ml,LineCurve3:Iu,QuadraticBezierCurve:gl,QuadraticBezierCurve3:xl,SplineCurve:yl}),Lu=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Pu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},_l=class extends Lu{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ml(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new gl(this.currentPoint.clone(),new it(t,e),new it(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new pl(this.currentPoint.clone(),new it(t,e),new it(i,r),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new yl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new Wa(t,e,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xa=class extends _l{constructor(t){super(t),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new _l().fromJSON(r))}return this}};function B_(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=wg(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=H_(n,t,s,e)),n.length>80*e){a=n[0],l=n[1];let u=a,f=l;for(let d=e;d<r;d+=e){let h=n[d],p=n[d+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return vl(s,o,e,a,l,c,0),o}function wg(n,t,e,i,r){let s;if(r===tv(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Cm(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Cm(o/i|0,n[o],n[o+1],s);return s&&qa(s,s.next)&&(bl(s),s=s.next),s}function Io(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qa(e,e.next)||en(e.prev,e,e.next)===0)){if(bl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function vl(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Z_(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?z_(n,i,r,s):k_(n)){t.push(l.i,n.i,c.i),bl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=G_(Io(n),t),vl(n,t,e,i,r,s,2)):o===2&&V_(n,t,e,i,r,s):vl(Io(n),t,e,i,r,s,1);break}}}function k_(n){let t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&Y0(r,a,s,l,o,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function z_(n,t,e,i){let r=n.prev,s=n,o=n.next;if(en(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,l,c),p=Math.min(u,f,d),m=Math.max(a,l,c),x=Math.max(u,f,d),g=xd(h,p,t,e,i),y=xd(m,x,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=g&&v&&v.z<=y;){if(b.x>=h&&b.x<=m&&b.y>=p&&b.y<=x&&b!==r&&b!==o&&Y0(a,u,l,f,c,d,b.x,b.y)&&en(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=h&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==o&&Y0(a,u,l,f,c,d,v.x,v.y)&&en(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=h&&b.x<=m&&b.y>=p&&b.y<=x&&b!==r&&b!==o&&Y0(a,u,l,f,c,d,b.x,b.y)&&en(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=h&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==o&&Y0(a,u,l,f,c,d,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function G_(n,t){let e=n;do{let i=e.prev,r=e.next.next;!qa(i,r)&&Ag(i,e,e.next,r)&&Ml(i,r)&&Ml(r,i)&&(t.push(i.i,e.i,r.i),bl(e),bl(e.next),e=n=r),e=e.next}while(e!==n);return Io(e)}function V_(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$_(o,a)){let l=Eg(o,a);o=Io(o,o.next),l=Io(l,l.next),vl(o,t,e,i,r,s,0),vl(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function H_(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=wg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(J_(c))}r.sort(W_);for(let s=0;s<r.length;s++)e=X_(r[s],e);return e}function W_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function X_(n,t){let e=q_(n,t);if(!e)return t;let i=Eg(e,n);return Io(i,i.next),Io(e,e.next)}function q_(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(qa(n,e))return e;do{if(qa(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Tg(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let f=Math.abs(r-e.y)/(i-e.x);Ml(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Y_(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Y_(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function Z_(n,t,e,i){let r=n;do r.z===0&&(r.z=xd(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,j_(r)}function j_(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function xd(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function J_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Tg(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Y0(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Tg(n,t,e,i,r,s,o,a)}function $_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!K_(n,t)&&(Ml(n,t)&&Ml(t,n)&&Q_(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||qa(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qa(n,t){return n.x===t.x&&n.y===t.y}function Ag(n,t,e,i){let r=su(en(n,t,e)),s=su(en(n,t,i)),o=su(en(e,i,n)),a=su(en(e,i,t));return!!(r!==s&&o!==a||r===0&&ru(n,e,t)||s===0&&ru(n,i,t)||o===0&&ru(e,n,i)||a===0&&ru(e,t,i))}function ru(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function su(n){return n>0?1:n<0?-1:0}function K_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ag(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ml(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function Q_(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Eg(n,t){let e=yd(n.i,n.x,n.y),i=yd(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Cm(n,t,e,i){let r=yd(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tv(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var _d=class{static triangulate(t,e,i=2){return B_(t,e,i)}},Co=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Im(t),Pm(i,t);let o=t.length;e.forEach(Im);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Pm(i,e[l]);let a=_d.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Im(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Pm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Sl=class n extends Ge{constructor(t=new Xa([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ev,b,v=!1,w,S,_,M;if(g){b=g.getSpacedPoints(u),v=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,Q),S=new D,_=new D,M=new D}d||(x=0,h=0,p=0,m=0);let E=a.extractPoints(c),T=E.shape,A=E.holes;!Co.isClockWise(T)&&(T=T.reverse());for(let Q=0,Mt=A.length;Q<Mt;Q++){let xt=A[Q];Co.isClockWise(xt)&&(A[Q]=xt.reverse())}function P(Q){let xt=10000000000000001e-36,Ut=Q[0];for(let Et=1;Et<=Q.length;Et++){let ce=Et%Q.length,Yt=Q[ce],xe=Yt.x-Ut.x,Se=Yt.y-Ut.y,Ce=xe*xe+Se*Se,z=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Ut.x),Math.abs(Ut.y)),dn=xt*z*z;if(Ce<=dn){Q.splice(ce,1),Et--;continue}Ut=Yt}}P(T),A.forEach(P);let N=A.length,F=T;for(let Q=0;Q<N;Q++){let Mt=A[Q];T=T.concat(Mt)}function B(Q,Mt,xt){return Mt||te("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Mt,xt)}let O=T.length;function Y(Q,Mt,xt){let Ut,Et,ce,Yt=Q.x-Mt.x,xe=Q.y-Mt.y,Se=xt.x-Q.x,Ce=xt.y-Q.y,z=Yt*Yt+xe*xe,dn=Yt*Ce-xe*Se;if(Math.abs(dn)>Number.EPSILON){let ye=Math.sqrt(z),ke=Math.sqrt(Se*Se+Ce*Ce),_t=Mt.x-xe/ye,sn=Mt.y+Yt/ye,Qt=xt.x-Ce/ke,se=xt.y+Se/ke,L=((Qt-_t)*Ce-(se-sn)*Se)/(Yt*Ce-xe*Se);Ut=_t+Yt*L-Q.x,Et=sn+xe*L-Q.y;let C=Ut*Ut+Et*Et;if(C<=2)return new it(Ut,Et);ce=Math.sqrt(C/2)}else{let ye=!1;Yt>Number.EPSILON?Se>Number.EPSILON&&(ye=!0):Yt<-Number.EPSILON?Se<-Number.EPSILON&&(ye=!0):Math.sign(xe)===Math.sign(Ce)&&(ye=!0),ye?(Ut=-xe,Et=Yt,ce=Math.sqrt(z)):(Ut=Yt,Et=xe,ce=Math.sqrt(z/2))}return new it(Ut/ce,Et/ce)}let G=[];for(let Q=0,Mt=F.length,xt=Mt-1,Ut=Q+1;Q<Mt;Q++,xt++,Ut++)xt===Mt&&(xt=0),Ut===Mt&&(Ut=0),G[Q]=Y(F[Q],F[xt],F[Ut]);let J=[],q,et=G.concat();for(let Q=0,Mt=N;Q<Mt;Q++){let xt=A[Q];q=[];for(let Ut=0,Et=xt.length,ce=Et-1,Yt=Ut+1;Ut<Et;Ut++,ce++,Yt++)ce===Et&&(ce=0),Yt===Et&&(Yt=0),q[Ut]=Y(xt[Ut],xt[ce],xt[Yt]);J.push(q),et=et.concat(q)}let St;if(x===0)St=Co.triangulateShape(F,A);else{let Q=[],Mt=[];for(let xt=0;xt<x;xt++){let Ut=xt/x,Et=h*Math.cos(Ut*Math.PI/2),ce=p*Math.sin(Ut*Math.PI/2)+m;for(let Yt=0,xe=F.length;Yt<xe;Yt++){let Se=B(F[Yt],G[Yt],ce);kt(Se.x,Se.y,-Et),Ut===0&&Q.push(Se)}for(let Yt=0,xe=N;Yt<xe;Yt++){let Se=A[Yt];q=J[Yt];let Ce=[];for(let z=0,dn=Se.length;z<dn;z++){let ye=B(Se[z],q[z],ce);kt(ye.x,ye.y,-Et),Ut===0&&Ce.push(ye)}Ut===0&&Mt.push(Ce)}}St=Co.triangulateShape(Q,Mt)}let X=St.length,ut=p+m;for(let Q=0;Q<O;Q++){let Mt=d?B(T[Q],et[Q],ut):T[Q];v?(_.copy(w.normals[0]).multiplyScalar(Mt.x),S.copy(w.binormals[0]).multiplyScalar(Mt.y),M.copy(b[0]).add(_).add(S),kt(M.x,M.y,M.z)):kt(Mt.x,Mt.y,0)}for(let Q=1;Q<=u;Q++)for(let Mt=0;Mt<O;Mt++){let xt=d?B(T[Mt],et[Mt],ut):T[Mt];v?(_.copy(w.normals[Q]).multiplyScalar(xt.x),S.copy(w.binormals[Q]).multiplyScalar(xt.y),M.copy(b[Q]).add(_).add(S),kt(M.x,M.y,M.z)):kt(xt.x,xt.y,f/u*Q)}for(let Q=x-1;Q>=0;Q--){let Mt=Q/x,xt=h*Math.cos(Mt*Math.PI/2),Ut=p*Math.sin(Mt*Math.PI/2)+m;for(let Et=0,ce=F.length;Et<ce;Et++){let Yt=B(F[Et],G[Et],Ut);kt(Yt.x,Yt.y,f+xt)}for(let Et=0,ce=A.length;Et<ce;Et++){let Yt=A[Et];q=J[Et];for(let xe=0,Se=Yt.length;xe<Se;xe++){let Ce=B(Yt[xe],q[xe],Ut);v?kt(Ce.x,Ce.y+b[u-1].y,b[u-1].x+xt):kt(Ce.x,Ce.y,f+xt)}}}ft(),gt();function ft(){let Q=r.length/3;if(d){let Mt=0,xt=O*Mt;for(let Ut=0;Ut<X;Ut++){let Et=St[Ut];Ne(Et[2]+xt,Et[1]+xt,Et[0]+xt)}Mt=u+x*2,xt=O*Mt;for(let Ut=0;Ut<X;Ut++){let Et=St[Ut];Ne(Et[0]+xt,Et[1]+xt,Et[2]+xt)}}else{for(let Mt=0;Mt<X;Mt++){let xt=St[Mt];Ne(xt[2],xt[1],xt[0])}for(let Mt=0;Mt<X;Mt++){let xt=St[Mt];Ne(xt[0]+O*u,xt[1]+O*u,xt[2]+O*u)}}i.addGroup(Q,r.length/3-Q,0)}function gt(){let Q=r.length/3,Mt=0;ht(F,Mt),Mt+=F.length;for(let xt=0,Ut=A.length;xt<Ut;xt++){let Et=A[xt];ht(Et,Mt),Mt+=Et.length}i.addGroup(Q,r.length/3-Q,1)}function ht(Q,Mt){let xt=Q.length;for(;--xt>=0;){let Ut=xt,Et=xt-1;Et<0&&(Et=Q.length-1);for(let ce=0,Yt=u+x*2;ce<Yt;ce++){let xe=O*ce,Se=O*(ce+1),Ce=Mt+Ut+xe,z=Mt+Et+xe,dn=Mt+Et+Se,ye=Mt+Ut+Se;qt(Ce,z,dn,ye)}}}function kt(Q,Mt,xt){l.push(Q),l.push(Mt),l.push(xt)}function Ne(Q,Mt,xt){le(Q),le(Mt),le(xt);let Ut=r.length/3,Et=y.generateTopUV(i,r,Ut-3,Ut-2,Ut-1);Me(Et[0]),Me(Et[1]),Me(Et[2])}function qt(Q,Mt,xt,Ut){le(Q),le(Mt),le(Ut),le(Mt),le(xt),le(Ut);let Et=r.length/3,ce=y.generateSideWallUV(i,r,Et-6,Et-3,Et-2,Et-1);Me(ce[0]),Me(ce[1]),Me(ce[3]),Me(ce[1]),Me(ce[2]),Me(ce[3])}function le(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function Me(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return nv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Pu[r.type]().fromJSON(r)),new n(i,t.options)}},ev={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new it(s,o),new it(a,l),new it(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[r*3],h=t[r*3+1],p=t[r*3+2],m=t[s*3],x=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-f),new it(d,1-p),new it(m,1-g)]:[new it(a,1-l),new it(u,1-f),new it(h,1-p),new it(x,1-g)]}};function nv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wl=class n extends Ha{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},yr=class n extends Ge{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=de(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,f=new D,d=new it,h=new D,p=new D,m=new D,x=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,h.x=g*1,h.y=-x,h.z=g*0,m.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,h.x=g*1,h.y=-x,h.z=g*0,p.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),l.push(h.x,h.y,h.z),m.copy(p)}for(let y=0;y<=e;y++){let b=i+y*u*r,v=Math.sin(b),w=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*w,o.push(f.x,f.y,f.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let _=l[3*S+0]*v,M=l[3*S+1],E=l[3*S+0]*w;c.push(_,M,E)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,w=v,S=v+t.length,_=v+t.length+1,M=v+1;s.push(w,S,M),s.push(_,M,S)}this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Tl=class n extends Ha{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Re=class n extends Ge{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=t/a,d=e/l,h=[],p=[],m=[],x=[];for(let g=0;g<u;g++){let y=g*d-o;for(let b=0;b<c;b++){let v=b*f-s;p.push(v,-y,0),m.push(0,0,1),x.push(b/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let b=y+c*g,v=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;h.push(b,v,S),h.push(v,w,S)}this.setIndex(h),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Al=class n extends Ge{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=t,d=(e-t)/r,h=new D,p=new it;for(let m=0;m<=r;m++){for(let x=0;x<=i;x++){let g=s+x/i*o;h.x=f*Math.cos(g),h.y=f*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let m=0;m<r;m++){let x=m*(i+1);for(let g=0;g<i;g++){let y=g+x,b=y,v=y+i+1,w=y+i+2,S=y+1;a.push(b,v,S),a.push(v,w,S)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var di=class n extends Ge{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new D,d=new D,h=[],p=[],m=[],x=[];for(let g=0;g<=i;g++){let y=[],b=g/i,v=o+b*a,w=t*Math.cos(v),S=Math.sqrt(t*t-w*w),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let E=M/e,T=r+E*s;f.x=-S*Math.cos(T),f.y=w,f.z=S*Math.sin(T),p.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),x.push(E+_,1-b),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let b=u[g][y+1],v=u[g][y],w=u[g+1][y],S=u[g+1][y+1];(g!==0||o>0)&&h.push(b,v,S),(g!==i-1||l<Math.PI)&&h.push(v,w,S)}this.setIndex(h),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ps=class n extends Ge{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],f=[],d=new D,h=new D,p=new D;for(let m=0;m<=i;m++){let x=o+m/i*a;for(let g=0;g<=r;g++){let y=g/r*s;h.x=(t+e*Math.cos(x))*Math.cos(y),h.y=(t+e*Math.cos(x))*Math.sin(y),h.z=e*Math.sin(x),c.push(h.x,h.y,h.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(g/r),f.push(m/i)}}for(let m=1;m<=i;m++)for(let x=1;x<=r;x++){let g=(r+1)*m+x-1,y=(r+1)*(m-1)+x-1,b=(r+1)*(m-1)+x,v=(r+1)*m+x;l.push(g,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ni=class n extends Ge{constructor(t=new xl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new it,u=new D,f=[],d=[],h=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(h,2));function m(){for(let b=0;b<e;b++)x(b);x(s===!1?e:0),y(),g()}function x(b){u=t.getPointAt(b/e,u);let v=o.normals[b],w=o.binormals[b];for(let S=0;S<=r;S++){let _=S/r*Math.PI*2,M=Math.sin(_),E=-Math.cos(_);l.x=E*v.x+M*w.x,l.y=E*v.y+M*w.y,l.z=E*v.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let v=1;v<=r;v++){let w=(r+1)*(b-1)+(v-1),S=(r+1)*b+(v-1),_=(r+1)*b+v,M=(r+1)*(b-1)+v;p.push(w,S,M),p.push(S,_,M)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=r;v++)c.x=b/e,c.y=v/r,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Pu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Lm(r))r.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Lm(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Zn(n){let t={};for(let e=0;e<n.length;e++){let i=zo(n[e]);for(let r in i)t[r]=i[r]}return t}function Lm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function iv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Rg={clone:zo,merge:Zn},rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends xr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zo(t.uniforms),this.uniformsGroups=iv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(r.value);break;case"v2":this.uniforms[i].value=new it().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Du=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends xr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var El=class extends xr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Yu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nu=class extends xr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uu=class extends xr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ou(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fu=class extends Gs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:s=t,a=2*e-i;break;case gd:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=t,l=2*i-e;break;case gd:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(i-e)/(r-e),m=p*p,x=m*p,g=-d*x+2*d*m-d*p,y=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,b=(-1-h)*x+(1.5+h)*m+.5*p,v=h*x-h*m;for(let w=0;w!==a;++w)s[w]=g*o[u+w]+y*o[c+w]+b*o[l+w]+v*o[f+w];return s}},Ou=class extends Gs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(r-e),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Bu=class extends Gs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ku=class extends Gs{interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(r-e),m=1-p;for(let x=0;x!==a;++x)s[x]=o[c+x]*m+o[l+x]*p;return s}let d=a*2,h=t-1;for(let p=0;p!==a;++p){let m=o[c+p],x=o[l+p],g=h*d+p*2,y=f[g],b=f[g+1],v=t*d+p*2,w=u[v],S=u[v+1],_=av(i,e,y,w,r);s[p]=Cg(_,m,b,S,x)}return s}};function Cg(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function ov(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function av(n,t,e,i,r){let s=(n-t)/(r-t);for(let o=0;o<8;o++){let a=Cg(s,t,e,i,r)-n;if(Math.abs(a)<1e-10)break;let l=ov(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Ui=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),ou(t.settings)&&(i.settings={inTangents:wa(t.settings.inTangents,Array),outTangents:wa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ku(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case K0:e=this.InterpolantFactoryMethodDiscrete;break;case vu:e=this.InterpolantFactoryMethodLinear;break;case uu:e=this.InterpolantFactoryMethodSmooth;break;case dd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return K0;case this.InterpolantFactoryMethodLinear:return vu;case this.InterpolantFactoryMethodSmooth:return uu;case this.InterpolantFactoryMethodBezier:return dd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;ou(this.settings)&&(Dm(this.settings.inTangents,t),Dm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;ou(this.settings)&&(Nm(this.settings.inTangents,t),Nm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Zy(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===uu,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*i,d=f-i,h=f+i;for(let p=0;p!==i;++p){let m=e[f+p];if(m!==e[d+p]||m!==e[h+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)e[d+h]=e[f+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,ou(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Dm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=vu;var Vs=class extends Ui{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=K0;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var zu=class extends Ui{constructor(t,e,i,r){super(t,e,i,r)}};zu.prototype.ValueTypeName="color";var Gu=class extends Ui{constructor(t,e,i,r){super(t,e,i,r)}};Gu.prototype.ValueTypeName="number";var Vu=class extends Gs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)ci.slerpFlat(s,0,o,c-a,o,c,l);return s}},Rl=class extends Ui{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Vu(this.times,this.values,this.getValueSize(),t)}};Rl.prototype.ValueTypeName="quaternion";Rl.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Ui{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=K0;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hu=class extends Ui{constructor(t,e,i,r){super(t,e,i,r)}};Hu.prototype.ValueTypeName="vector";var Wu=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ig=new Wu,Xu=class{constructor(t){this.manager=t!==void 0?t:Ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Po=class extends Ya{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fd=new ee,Um=new D,Fm=new D,Cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Um.setFromMatrixPosition(t.matrixWorld),e.position.copy(Um),Fm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){fd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Ca||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},au=new D,lu=new ci,Ur=new D,Lo=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(au,lu,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(au,lu,Ur.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(au,lu,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(au,lu,Ur.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Fs=new D,Om=new it,Bm=new it,li=class extends Lo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Z0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Z0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Om,Bm),e.subVectors(Bm,Om)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Z0*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vd=class extends Cl{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}},Do=class extends Ya{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_r=class extends Lo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Md=class extends Cl{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ta=-90,Aa=1,Za=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new li(Ta,Aa,t,e);r.layers=this.layers,this.add(r);let s=new li(Ta,Aa,t,e);s.layers=this.layers,this.add(s);let o=new li(Ta,Aa,t,e);o.layers=this.layers,this.add(o);let a=new li(Ta,Aa,t,e);a.layers=this.layers,this.add(a);let l=new li(Ta,Aa,t,e);l.layers=this.layers,this.add(l);let c=new li(Ta,Aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qu=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tp="\\[\\]\\.:\\/",lv=new RegExp("["+tp+"]","g"),ep="[^"+tp+"]",cv="[^"+tp.replace("\\.","")+"]",uv=/((?:WC+[\/:])*)/.source.replace("WC",ep),fv=/(WCOD+)?/.source.replace("WCOD",cv),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ep),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ep),pv=new RegExp("^"+uv+fv+hv+dv+"$"),mv=["material","materials","bones","map"],cu=["__proto__","constructor","prototype"],bd=class{constructor(t,e,i){let r=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lv,"")}static parseTrackName(t){let e=pv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);mv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(cu.includes(i)||cu.includes(e.objectIndex)||cu.includes(r)||cu.includes(s)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=bd;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V5=new Float32Array(1);var Sd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function np(n,t,e,i){let r=gv(i);switch(e){case Vd:return n*t;case Ku:return n*t/r.components*r.byteLength;case Qu:return n*t/r.components*r.byteLength;case Ys:return n*t*2/r.components*r.byteLength;case tf:return n*t*2/r.components*r.byteLength;case Hd:return n*t*3/r.components*r.byteLength;case gi:return n*t*4/r.components*r.byteLength;case ef:return n*t*4/r.components*r.byteLength;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rf:case of:return Math.max(n,16)*Math.max(t,8)/4;case nf:case sf:return Math.max(n,8)*Math.max(t,8)/2;case af:case lf:case uf:case ff:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cf:case Fl:case hf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case df:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case mf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _f:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Mf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Tf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Af:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ef:case Rf:case Cf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case If:case Pf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ol:case Lf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gv(n){switch(n){case mi:case Bd:return{byteLength:1,components:1};case Ka:case kd:case Mr:return{byteLength:2,components:1};case Ju:case $u:return{byteLength:2,components:4};case vr:case ju:case Yn:return{byteLength:4,components:1};case zd:case Gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kg(){let n=null,t=!1,e=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Mv(n){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let f=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,f);else{d.sort(r);let h=0;for(let p=1;p<d.length;p++){let m=d[h],x=d[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,m=d.length;p<m;p++){let x=d[p];n.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iv=`#ifdef USE_BATCHING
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
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qv=`#ifdef USE_ENVMAP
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
#endif`,tM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,rM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lM=`#ifdef USE_GRADIENTMAP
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
}`,cM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dM=`#ifdef USE_ANISOTROPY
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
#endif`,pM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yM=`PhysicalMaterial material;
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
#endif`,_M=`uniform sampler2D dfgLUT;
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
}`,vM=`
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
#endif`,MM=`#if defined( RE_IndirectDiffuse )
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
#endif`,bM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PM=`#if defined( USE_POINTS_UV )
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
#endif`,LM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UM=`#if defined( USE_MORPHCOLORS )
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
#endif`,FM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OM=`#ifdef USE_MORPHTARGETS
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
#endif`,BM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WM=`#ifdef USE_NORMALMAP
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
#endif`,XM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$M=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o4=`float getShadowMask() {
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
}`,a4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l4=`#ifdef USE_SKINNING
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
#endif`,c4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u4=`#ifdef USE_SKINNING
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
#endif`,f4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m4=`#ifdef USE_TRANSMISSION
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
#endif`,g4=`#ifdef USE_TRANSMISSION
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
#endif`,x4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b4=`uniform sampler2D t2D;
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
}`,S4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w4=`uniform float backgroundBlurriness;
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
}`,T4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E4=`#include <common>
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
}`,R4=`#if DEPTH_PACKING == 3200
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
}`,C4=`#define DISTANCE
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
}`,I4=`#define DISTANCE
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
}`,P4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D4=`uniform float scale;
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
}`,N4=`uniform vec3 diffuse;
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
}`,U4=`#include <common>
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
}`,F4=`uniform vec3 diffuse;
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
}`,O4=`#define LAMBERT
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
}`,B4=`#define LAMBERT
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
}`,k4=`#define MATCAP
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
}`,z4=`#define MATCAP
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
}`,G4=`#define NORMAL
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
}`,V4=`#define NORMAL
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
}`,H4=`#define PHONG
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
}`,W4=`#define PHONG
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
}`,X4=`#define STANDARD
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
}`,q4=`#define STANDARD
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
}`,Y4=`#define TOON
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
}`,Z4=`#define TOON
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
}`,j4=`uniform float size;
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
}`,J4=`uniform vec3 diffuse;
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
}`,$4=`#include <common>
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
}`,K4=`uniform vec3 color;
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
}`,Q4=`uniform float rotation;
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
}`,tb=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:bv,alphahash_pars_fragment:Sv,alphamap_fragment:wv,alphamap_pars_fragment:Tv,alphatest_fragment:Av,alphatest_pars_fragment:Ev,aomap_fragment:Rv,aomap_pars_fragment:Cv,batching_pars_vertex:Iv,batching_vertex:Pv,begin_vertex:Lv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:zv,color_fragment:Gv,color_pars_fragment:Vv,color_pars_vertex:Hv,color_vertex:Wv,common:Xv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Yv,displacementmap_vertex:Zv,emissivemap_fragment:jv,emissivemap_pars_fragment:Jv,colorspace_fragment:$v,colorspace_pars_fragment:Kv,envmap_fragment:Qv,envmap_common_pars_fragment:tM,envmap_pars_fragment:eM,envmap_pars_vertex:nM,envmap_physical_pars_fragment:dM,envmap_vertex:iM,fog_vertex:rM,fog_pars_vertex:sM,fog_fragment:oM,fog_pars_fragment:aM,gradientmap_pars_fragment:lM,lightmap_pars_fragment:cM,lights_lambert_fragment:uM,lights_lambert_pars_fragment:fM,lights_pars_begin:hM,lights_toon_fragment:pM,lights_toon_pars_fragment:mM,lights_phong_fragment:gM,lights_phong_pars_fragment:xM,lights_physical_fragment:yM,lights_physical_pars_fragment:_M,lights_fragment_begin:vM,lights_fragment_maps:MM,lights_fragment_end:bM,lightprobes_pars_fragment:SM,logdepthbuf_fragment:wM,logdepthbuf_pars_fragment:TM,logdepthbuf_pars_vertex:AM,logdepthbuf_vertex:EM,map_fragment:RM,map_pars_fragment:CM,map_particle_fragment:IM,map_particle_pars_fragment:PM,metalnessmap_fragment:LM,metalnessmap_pars_fragment:DM,morphinstance_vertex:NM,morphcolor_vertex:UM,morphnormal_vertex:FM,morphtarget_pars_vertex:OM,morphtarget_vertex:BM,normal_fragment_begin:kM,normal_fragment_maps:zM,normal_pars_fragment:GM,normal_pars_vertex:VM,normal_vertex:HM,normalmap_pars_fragment:WM,clearcoat_normal_fragment_begin:XM,clearcoat_normal_fragment_maps:qM,clearcoat_pars_fragment:YM,iridescence_pars_fragment:ZM,opaque_fragment:jM,packing:JM,premultiplied_alpha_fragment:$M,project_vertex:KM,dithering_fragment:QM,dithering_pars_fragment:t4,roughnessmap_fragment:e4,roughnessmap_pars_fragment:n4,shadowmap_pars_fragment:i4,shadowmap_pars_vertex:r4,shadowmap_vertex:s4,shadowmask_pars_fragment:o4,skinbase_vertex:a4,skinning_pars_vertex:l4,skinning_vertex:c4,skinnormal_vertex:u4,specularmap_fragment:f4,specularmap_pars_fragment:h4,tonemapping_fragment:d4,tonemapping_pars_fragment:p4,transmission_fragment:m4,transmission_pars_fragment:g4,uv_pars_fragment:x4,uv_pars_vertex:y4,uv_vertex:_4,worldpos_vertex:v4,background_vert:M4,background_frag:b4,backgroundCube_vert:S4,backgroundCube_frag:w4,cube_vert:T4,cube_frag:A4,depth_vert:E4,depth_frag:R4,distance_vert:C4,distance_frag:I4,equirect_vert:P4,equirect_frag:L4,linedashed_vert:D4,linedashed_frag:N4,meshbasic_vert:U4,meshbasic_frag:F4,meshlambert_vert:O4,meshlambert_frag:B4,meshmatcap_vert:k4,meshmatcap_frag:z4,meshnormal_vert:G4,meshnormal_frag:V4,meshphong_vert:H4,meshphong_frag:W4,meshphysical_vert:X4,meshphysical_frag:q4,meshtoon_vert:Y4,meshtoon_frag:Z4,points_vert:j4,points_frag:J4,shadow_vert:$4,shadow_frag:K4,sprite_vert:Q4,sprite_frag:tb},Vl=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new cl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fi(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:No});s.uniforms.tEquirect.value=e;let o=new me(r,s),a=e.minFilter;return e.minFilter===Oo&&(e.minFilter=Fn),new Za(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Ff=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Za(1,10,null),this._boxMesh=new me(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===gs||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Of(n,t,e){return new Vl(n,{minFilter:Oo,generateMipmaps:t,type:Mr,colorSpace:Q0,depthBuffer:e})}function e0(n,t,e){return new fn({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Bn,blending:No,depthTest:!1,depthWrite:!1})}function Pg(n){return e0(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lg(n){return e0(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eb=256,Dg=256,nb=512,sp=class{constructor(t){this._cubeMapGenerator=new Ff(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(kl(6/s),16),eb),a=Math.min(2*o,Dg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Of(o,!1,!1),i.texture.minFilter=Fn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ib());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===gs||t.mapping===qs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(kl(r),Dg),nb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Of(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ib(){return e0("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Wr={basic:{uniforms:Zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Zn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Zn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Zn([Dt.points,Dt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Zn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Zn([Dt.common,Dt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Zn([Dt.sprite,Dt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Zn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Zn([Dt.lights,Dt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Wr.physical={uniforms:Zn([Wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Nf={r:0,b:0,g:0},rb=new ee,Qg=new ae;Qg.set(-1,0,0,0,1,0,0,0,1);function sb(n,t,e,i,r,s){let o=new Vt(0),a=r===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,p=null;function m(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===gs||_===qs||_===Il||_===Pl)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(w):S=t.get(S)}return S}function x(w){let S=w.background,_=h.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(w,_));let M=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new sp(n)),_.renderTarget=p.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(w){let S=!1,_=m(w);_===null?b(o,a):_&&_.isColor&&(b(_,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,S){let _=m(S);_&&_.isCubeTexture?(c===void 0&&(c=new me(new fi(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:zo(Wr.backgroundCube.uniforms),vertexShader:Wr.backgroundCube.vertexShader,fragmentShader:Wr.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qg),c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new me(new Re(2,2),new fn({name:"BackgroundMaterial",uniforms:zo(Wr.background.uniforms),vertexShader:Wr.background.vertexShader,fragmentShader:Wr.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,S){w.getRGB(Nf,Qd(n)),e.buffers.color.setClear(Nf.r,Nf.g,Nf.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,b(o,a)},render:g,addToRenderList:y,dispose:v}}function ob(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(A,R,P,N,F){let B=!1,O=f(A,N,P,R);s!==O&&(s=O,c(s.object)),B=h(A,N,P,F),B&&p(A,N,P,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(A,R,P,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function f(A,R,P,N){let F=N.wireframe===!0,B=i[R.id];B===void 0&&(B={},i[R.id]=B);let O=A.isInstancedMesh===!0?A.id:0,Y=B[O];Y===void 0&&(Y={},B[O]=Y);let G=Y[P.id];G===void 0&&(G={},Y[P.id]=G);let J=G[F];return J===void 0&&(J=d(l()),G[F]=J),J}function d(A){let R=[],P=[],N=[];for(let F=0;F<e;F++)R[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:N,object:A,attributes:{},index:null}}function h(A,R,P,N){let F=s.attributes,B=R.attributes,O=0,Y=P.getAttributes();for(let G in Y)if(Y[G].location>=0){let q=F[G],et=B[G];if(et===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(et=A.instanceColor)),q===void 0||q.attribute!==et||et&&q.data!==et.data)return!0;O++}return s.attributesNum!==O||s.index!==N}function p(A,R,P,N){let F={},B=R.attributes,O=0,Y=P.getAttributes();for(let G in Y)if(Y[G].location>=0){let q=B[G];q===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let et={};et.attribute=q,q&&q.data&&(et.data=q.data),F[G]=et,O++}s.attributes=F,s.attributesNum=O,s.index=N}function m(){let A=s.newAttributes;for(let R=0,P=A.length;R<P;R++)A[R]=0}function x(A){g(A,0)}function g(A,R){let P=s.newAttributes,N=s.enabledAttributes,F=s.attributeDivisors;P[A]=1,N[A]===0&&(n.enableVertexAttribArray(A),N[A]=1),F[A]!==R&&(n.vertexAttribDivisor(A,R),F[A]=R)}function y(){let A=s.newAttributes,R=s.enabledAttributes;for(let P=0,N=R.length;P<N;P++)R[P]!==A[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function b(A,R,P,N,F,B,O){O===!0?n.vertexAttribIPointer(A,R,P,F,B):n.vertexAttribPointer(A,R,P,N,F,B)}function v(A,R,P,N){m();let F=N.attributes,B=P.getAttributes(),O=R.defaultAttributeValues;for(let Y in B){let G=B[Y];if(G.location>=0){let J=F[Y];if(J===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let q=J.normalized,et=J.itemSize,St=t.get(J);if(St===void 0)continue;let X=St.buffer,ut=St.type,ft=St.bytesPerElement,gt=ut===n.INT||ut===n.UNSIGNED_INT||J.gpuType===ju;if(J.isInterleavedBufferAttribute){let ht=J.data,kt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ne=J.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let qt=0;qt<G.locationSize;qt++)g(G.location+qt,ht.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let qt=0;qt<G.locationSize;qt++)x(G.location+qt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let qt=0;qt<G.locationSize;qt++)b(G.location+qt,et/G.locationSize,ut,q,kt*ft,(Ne+et/G.locationSize*qt)*ft,gt)}else{if(J.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht,J.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ht=0;ht<G.locationSize;ht++)x(G.location+ht);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ht=0;ht<G.locationSize;ht++)b(G.location+ht,et/G.locationSize,ut,q,et*ft,et/G.locationSize*ht*ft,gt)}}else if(O!==void 0){let q=O[Y];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(G.location,q);break;case 3:n.vertexAttrib3fv(G.location,q);break;case 4:n.vertexAttrib4fv(G.location,q);break;default:n.vertexAttrib1fv(G.location,q)}}}}y()}function w(){E();for(let A in i){let R=i[A];for(let P in R){let N=R[P];for(let F in N){let B=N[F];for(let O in B)u(B[O].object),delete B[O];delete N[F]}}delete i[A]}}function S(A){if(i[A.id]===void 0)return;let R=i[A.id];for(let P in R){let N=R[P];for(let F in N){let B=N[F];for(let O in B)u(B[O].object),delete B[O];delete N[F]}}delete i[A.id]}function _(A){for(let R in i){let P=i[R];for(let N in P){let F=P[N];if(F[A.id]===void 0)continue;let B=F[A.id];for(let O in B)u(B[O].object),delete B[O];delete F[A.id]}}}function M(A){for(let R in i){let P=i[R],N=A.isInstancedMesh===!0?A.id:0,F=P[N];if(F!==void 0){for(let B in F){let O=F[B];for(let Y in O)u(O[Y].object),delete O[Y];delete F[B]}delete P[N],Object.keys(P).length===0&&delete i[R]}}}function E(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:x,disableUnusedAttributes:y}}function ab(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function lb(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==gi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===Mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==mi&&_!==Yn&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:S}}function cb(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Ii,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,m=f.clipIntersection,x=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!x)s?u(null):c();else{let y=s?0:i,b=y*4,v=g.clippingState||null;l.value=v,v=u(p,d,b,h);for(let w=0;w!==b;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,p){let m=f!==null?f.length:0,x=null;if(m!==0){if(x=l.value,p!==!0||x===null){let g=h+m*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,v=h;b!==m;++b,v+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}var Ng=256,ub=3,fb=20,t2=256,e2=16,hb=3,db=new D,pb=new Vt,Zs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ff(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=db}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(pb));let x=new Za(i,r,u);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,t.background=m,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ng,kl(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===qs?this._setSize(t.image.length===0?Ng:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),i=Math.log2(t)-ub;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mb(),this._integrationMaterial=gb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/e2);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-hb)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(t2*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xb());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function mb(){return e0("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t2}u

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
	`)}function gb(){return e0("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e2}},`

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
	`)}function xb(){return e0("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fb}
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
	`)}function yb(n){let t=new WeakMap,e=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===Il||h===Pl)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let m=new Vl(p.height);return m.fromEquirectangularTexture(n,d),t.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Il||h===Pl,m=h===gs||h===qs;if(p||m){let x=e.get(d),g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Zs(n)),x=p?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return p&&y&&y.height>0||m&&y&&l(y)?(i===null&&(i=new Zs(n)),x=p?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function a(d,h){return h===Il?d.mapping=gs:h===Pl&&(d.mapping=qs),d}function l(d){let h=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function _b(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Or("WebGLRenderer: "+i+" extension not supported."),r}}}function vb(n,t,e,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let m=s.get(p);m&&(t.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return r[m.id]!==void 0||(m.addEventListener("dispose",a),r[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function u(p){let m=p.attributes;for(let x in m)t.update(m[x],n.ARRAY_BUFFER)}function f(p){let m=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let y=m!==null?m.count:x.count-1,b=x.count>=65535?Ua:Bs,v=new b(Math.ceil(y/3)*6,1),w=v.array;if(m!==null){let _=m.array;g=m.version;for(let M=0,E=0;M<y;M+=3){let T=_[M+0],A=_[M+1],R=_[M+2];w[E++]=T,w[E++]=A,w[E++]=A,w[E++]=R,w[E++]=R,w[E++]=T}}else{g=x.version;for(let _=0,M=0;_<y;_+=3){let E=_+0,T=_+1,A=_+2;w[M++]=E,w[M++]=T,w[M++]=T,w[M++]=A,w[M++]=A,w[M++]=E}}v.version=g;let S=s.get(p);S&&t.remove(S),s.set(p,v)}function d(p){let m=s.get(p);if(m){let x=p.index;x!==null&&m.version<x.version&&f(p)}else f(p);return s.get(p)}function h(){for(let p in r){let m=r[p].deref();m!==void 0&&l(m)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function Mb(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,s,f*o,h),e.update(d,i,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,h);let m=0;for(let x=0;x<h;x++)m+=d[x];e.update(m,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Sb(n,t,e){let i=new WeakMap,r=new Ae;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;h===!0&&(b=1),p===!0&&(b=2),m===!0&&(b=3);let v=a.attributes.position.count*b,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*w*4*f),_=new il(S,v,w,f);_.type=Yn,_.needsUpdate=!0;let M=b*4;for(let T=0;T<f;T++){let A=x[T],R=g[T],P=y[T],N=v*w*4*T;for(let F=0;F<A.count;F++){let B=F*M;h===!0&&(r.fromBufferAttribute(A,F),S[N+B+0]=r.x,S[N+B+1]=r.y,S[N+B+2]=r.z,S[N+B+3]=0),p===!0&&(r.fromBufferAttribute(R,F),S[N+B+4]=r.x,S[N+B+5]=r.y,S[N+B+6]=r.z,S[N+B+7]=0),m===!0&&(r.fromBufferAttribute(P,F),S[N+B+8]=r.x,S[N+B+9]=r.y,S[N+B+10]=r.z,S[N+B+11]=P.itemSize===4?r.w:1)}}d={count:f,texture:_,size:new it(v,w)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let m=0;m<c.length;m++)h+=c[m];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function wb(n,t,e,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Tb={[Cd]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Pd]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[Dd]:"AGX_TONE_MAPPING",[Nd]:"NEUTRAL_TONE_MAPPING",[Ld]:"CUSTOM_TONE_MAPPING"};function Ab(n,t,e,i,r,s){let o=new Pn(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ge;u.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let f=new Du({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(u,f),h=new _r(-1,1,1,-1,0,1),p=null,m=null,x=!1,g,y=null,b=[],v=!1,w=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let M=0;M<b.length;M++){let E=b[M];E.setSize&&E.setSize(S,_)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let _=o.width,M=o.height;b.length>0&&a===null&&(a=new Pn(_,M,{type:Mr,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(_,M,{type:Mr,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&b.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Qi(_,M),s===!0&&(c.format=Gr,c.type=Bo)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<b.length;T++){let A=b[T];A.setSize&&A.setSize(_,M),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,_){if(x||S.toneMapping===zr&&b.length===0)return!1;if(y=_,_!==null){let M=_.width,E=_.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return v===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=zr,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,x=!0;let _=performance.now(),M=(_-w)/1e3;w=_;let E=o,T=a;for(let A=0;A<b.length;A++){let R=b[A];R.enabled!==!1&&(R.render(S,T,E,M),R.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(p!==S.outputColorSpace||m!==S.toneMapping){p=S.outputColorSpace,m=S.toneMapping,f.defines={},Te.getTransfer(p)===Ue&&(f.defines.SRGB_TRANSFER="");let A=Tb[m];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(y),S.render(d,h),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var n2=new un,i2=new Qi(1,1),r2=new ul(1),s2=new il,o2=new Su,a2=new cl,Ug=[],Fg=[],Og=new Float32Array(16),Bg=new Float32Array(9),kg=new Float32Array(4);function n0(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Ug[r];if(s===void 0&&(s=new Float32Array(r),Ug[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function An(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bf(n,t){let e=Fg[t];e===void 0&&(e=new Int32Array(t),Fg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Eb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2fv(this.addr,t),An(e,t)}}function Cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;n.uniform3fv(this.addr,t),An(e,t)}}function Ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4fv(this.addr,t),An(e,t)}}function Pb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,i))return;kg.set(i),n.uniformMatrix2fv(this.addr,!1,kg),An(e,i)}}function Lb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,i))return;Bg.set(i),n.uniformMatrix3fv(this.addr,!1,Bg),An(e,i)}}function Db(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,i))return;Og.set(i),n.uniformMatrix4fv(this.addr,!1,Og),An(e,i)}}function Nb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2iv(this.addr,t),An(e,t)}}function Fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;n.uniform3iv(this.addr,t),An(e,t)}}function Ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4iv(this.addr,t),An(e,t)}}function Bb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2uiv(this.addr,t),An(e,t)}}function zb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;n.uniform3uiv(this.addr,t),An(e,t)}}function Gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4uiv(this.addr,t),An(e,t)}}function kf(n){return n.version===0&&(n.compareFunction=qd,n.needsUpdate=!0),n}function Vb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=kf(i2):s=n2,e.setTexture2D(t||s,r)}function Hb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||o2,r)}function Wb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=kf(r2):s=a2,e.setTextureCube(t||s,r)}function Xb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||s2,r)}function qb(n){switch(n){case 5126:return Eb;case 35664:return Rb;case 35665:return Cb;case 35666:return Ib;case 35674:return Pb;case 35675:return Lb;case 35676:return Db;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return Fb;case 35669:case 35673:return Ob;case 5125:return Bb;case 36294:return kb;case 36295:return zb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Yb(n,t){n.uniform1fv(this.addr,t)}function Zb(n,t){let e=n0(t,this.size,2);n.uniform2fv(this.addr,e)}function jb(n,t){let e=n0(t,this.size,3);n.uniform3fv(this.addr,e)}function Jb(n,t){let e=n0(t,this.size,4);n.uniform4fv(this.addr,e)}function $b(n,t){let e=n0(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Kb(n,t){let e=n0(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Qb(n,t){let e=n0(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function tS(n,t){n.uniform1iv(this.addr,t)}function eS(n,t){n.uniform2iv(this.addr,t)}function nS(n,t){n.uniform3iv(this.addr,t)}function iS(n,t){n.uniform4iv(this.addr,t)}function rS(n,t){n.uniform1uiv(this.addr,t)}function sS(n,t){n.uniform2uiv(this.addr,t)}function oS(n,t){n.uniform3uiv(this.addr,t)}function aS(n,t){n.uniform4uiv(this.addr,t)}function lS(n,t,e){let i=this.cache,r=t.length,s=Bf(e,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=kf(i2):o=n2;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function cS(n,t,e){let i=this.cache,r=t.length,s=Bf(e,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||o2,s[o])}function uS(n,t,e){let i=this.cache,r=t.length,s=Bf(e,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=kf(r2):o=a2;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function fS(n,t,e){let i=this.cache,r=t.length,s=Bf(e,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||s2,s[o])}function hS(n){switch(n){case 5126:return Yb;case 35664:return Zb;case 35665:return jb;case 35666:return Jb;case 35674:return $b;case 35675:return Kb;case 35676:return Qb;case 5124:case 35670:return tS;case 35667:case 35671:return eS;case 35668:case 35672:return nS;case 35669:case 35673:return iS;case 5125:return rS;case 36294:return sS;case 36295:return oS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return lS;case 35679:case 36299:case 36307:return cS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return fS}}var op=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qb(e.type)}},ap=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hS(e.type)}},lp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},ip=/(\w+)(\])?(\[|\.)?/g;function zg(n,t){n.seq.push(t),n.map[t.id]=t}function dS(n,t,e){let i=n.name,r=i.length;for(ip.lastIndex=0;;){let s=ip.exec(i),o=ip.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){zg(e,c===void 0?new op(a,n,t):new ap(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new lp(a),zg(e,f)),e=f}}}var Qa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dS(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Gg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var pS=37297,mS=0;function gS(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Vg=new ae;function xS(n){Te._getMatrix(Vg,Te.workingColorSpace,n);let t=`mat3( ${Vg.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case tl:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+gS(n.getShaderSource(t),a)}else return s}function yS(n,t){let e=xS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _S={[Cd]:"Linear",[Id]:"Reinhard",[Pd]:"Cineon",[Fo]:"ACESFilmic",[Dd]:"AgX",[Nd]:"Neutral",[Ld]:"Custom"};function vS(n,t){let e=_S[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uf=new D;function MS(){Te.getLuminanceCoefficients(Uf);let n=Uf.x.toFixed(4),t=Uf.y.toFixed(4),e=Uf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)}function SS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gl(n){return n!==""}function Wg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var TS=/^[ \t]*#include +<([\w\d./]+)>/gm;function cp(n){return n.replace(TS,AS)}function AS(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cp(e)}var ES=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qg(n){return n.replace(ES,RS)}function RS(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var CS={[ms]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function IS(n){return CS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PS={[qs]:"ENVMAP_MODE_REFRACTION"};function LS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":PS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DS={[Yu]:"ENVMAP_BLENDING_MULTIPLY",[og]:"ENVMAP_BLENDING_MIX",[ag]:"ENVMAP_BLENDING_ADD"};function NS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":DS[n.combine]||"ENVMAP_BLENDING_NONE"}function US(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=IS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=LS(e),f=NS(e),d=bS(e),h=SS(s),p=r.createProgram(),m,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Gl).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Gl).join(`
`),x.length>0&&(x+=`
`)):(m=[Yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),x=[Yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zr?"#define TONE_MAPPING":"",e.toneMapping!==zr?pe.tonemapping_pars_fragment:"",e.toneMapping!==zr?vS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,yS("linearToOutputTexel",e.outputColorSpace),MS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gl).join(`
`)),o=cp(o),o=Wg(o,e),o=Xg(o,e),a=cp(a),a=Wg(a,e),a=Xg(a,e),o=qg(o),a=qg(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+m+o,b=g+x+a,v=Gg(r,r.VERTEX_SHADER,y),w=Gg(r,r.FRAGMENT_SHADER,b);r.attachShader(p,v),r.attachShader(p,w),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(T){if(n.debug.checkShaderErrors){let A=r.getProgramInfoLog(p)||"",R=r.getShaderInfoLog(v)||"",P=r.getShaderInfoLog(w)||"",N=A.trim(),F=R.trim(),B=P.trim(),O=!0,Y=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,v,w);else{let G=Hg(r,v,"vertex"),J=Hg(r,w,"fragment");te("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+G+`
`+J)}else N!==""?jt("WebGLProgram: Program Info Log:",N):(F===""||B==="")&&(Y=!1);Y&&(T.diagnostics={runnable:O,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:x}})}r.deleteShader(v),r.deleteShader(w),_=new Qa(r,p),M=wS(r,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,pS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var FS=0,up=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fp(t),e.set(t,i)),i}},fp=class{constructor(t){this.id=FS++,this.code=t,this.usedTimes=0}};function OS(n){return n===Ys||n===Fl||n===Ol}function BS(n,t,e,i,r,s){let o=new rl,a=new up,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,E,T,A,R){let P=T.fog,N=A.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||F,B),Y=d[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=J!==void 0?J.length:0,et=0;N.morphAttributes.position!==void 0&&(et=1),N.morphAttributes.normal!==void 0&&(et=2),N.morphAttributes.color!==void 0&&(et=3);let St,X,ut,ft;if(Y){let Lt=Wr[Y];St=Lt.vertexShader,X=Lt.fragmentShader}else{St=_.vertexShader,X=_.fragmentShader;let Lt=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,Lt,he),ut=Lt.id,ft=he.id}let gt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),kt=A.isInstancedMesh===!0,Ne=A.isBatchedMesh===!0,qt=!!_.map,le=!!_.matcap,Me=!!O,Q=Me&&O.isPMREMTexture===!0,Mt=!!_.aoMap,xt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,ce=!!_.displacementMap,Yt=!!_.emissiveMap,xe=!!_.metalnessMap,Se=!!_.roughnessMap,Ce=_.anisotropy>0,z=_.clearcoat>0,dn=_.diffuseRoughness>0,ye=_.dispersion>0,ke=_.retroreflectivity>0,_t=_.iridescence>0,sn=_.sheen>0,Qt=_.transmission>0,se=Ce&&!!_.anisotropyMap,L=z&&!!_.clearcoatMap,C=z&&!!_.clearcoatNormalMap,V=z&&!!_.clearcoatRoughnessMap,at=dn&&!!_.diffuseRoughnessMap,nt=_t&&!!_.iridescenceMap,vt=_t&&!!_.iridescenceThicknessMap,wt=sn&&!!_.sheenColorMap,K=sn&&!!_.sheenRoughnessMap,tt=!!_.specularMap,bt=!!_.specularColorMap,Ft=!!_.specularIntensityMap,U=Qt&&!!_.transmissionMap,$=Qt&&!!_.thicknessMap,lt=!!_.gradientMap,pt=!!_.alphaMap,Rt=_.alphaTest>0,Pt=!!_.alphaHash,ie=!!_.extensions,ct=zr;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let fe=Q?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Gt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:X,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Ne,batchingColor:Ne&&A._colorsTexture!==null,instancing:kt,instancingColor:kt&&A.instanceColor!==null,instancingMorph:kt&&A.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:le,envMap:Me,envMapMode:Me&&O.mapping,envMapPMREM:Q,envMapMaxLod:Q?fe.length-1:null,envMapSize:Q?fe[0].width:null,aoMap:Mt,lightMap:xt,bumpMap:Ut,normalMap:Et,displacementMap:ce,emissiveMap:Yt,normalMapObjectSpace:Et&&_.normalMapType===fg,normalMapTangentSpace:Et&&_.normalMapType===Bl,packedNormalMap:Et&&_.normalMapType===Bl&&OS(_.normalMap.format),metalnessMap:xe,roughnessMap:Se,anisotropy:Ce,anisotropyMap:se,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:V,diffuseRoughness:dn,diffuseRoughnessMap:at,dispersion:ye,retroreflection:ke,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:vt,sheen:sn,sheenColorMap:wt,sheenRoughnessMap:K,specularMap:tt,specularColorMap:bt,specularIntensityMap:Ft,transmission:Qt,transmissionMap:U,thicknessMap:$,gradientMap:lt,opaque:_.transparent===!1&&_.blending===Ja&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:Rt,alphaHash:Pt,combine:_.combine,mapUv:qt&&h(_.map.channel),aoMapUv:Mt&&h(_.aoMap.channel),lightMapUv:xt&&h(_.lightMap.channel),bumpMapUv:Ut&&h(_.bumpMap.channel),normalMapUv:Et&&h(_.normalMap.channel),displacementMapUv:ce&&h(_.displacementMap.channel),emissiveMapUv:Yt&&h(_.emissiveMap.channel),metalnessMapUv:xe&&h(_.metalnessMap.channel),roughnessMapUv:Se&&h(_.roughnessMap.channel),anisotropyMapUv:se&&h(_.anisotropyMap.channel),clearcoatMapUv:L&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&h(_.sheenRoughnessMap.channel),specularMapUv:tt&&h(_.specularMap.channel),specularColorMapUv:bt&&h(_.specularColorMap.channel),specularIntensityMapUv:Ft&&h(_.specularIntensityMap.channel),transmissionMapUv:U&&h(_.transmissionMap.channel),thicknessMapUv:$&&h(_.thicknessMap.channel),alphaMapUv:pt&&h(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Et||Ce),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(qt||pt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Te.getTransfer(_.map.colorSpace)===Ue,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Te.getTransfer(_.emissiveMap.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pi,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function m(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)M.push(E),M.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(x(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function x(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let M=d[_.type],E;if(M){let T=Wr[M];E=Rg.clone(T.uniforms)}else E=_.uniforms;return E}function b(_,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new US(n,M,_,r),c.push(E),u.set(M,E)),E}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:S}}function kS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function zS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Zg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function jg(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,p,m,x,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:h,material:p,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=p,y.materialVariant=o(d),y.groupOrder=m,y.renderOrder=d.renderOrder,y.z=x,y.group=g),t++,y}function l(d,h,p,m,x,g,y){y.reversedDepth===!0&&(x=-x);let b=a(d,h,p,m,x,g);p.transmission>0?i.push(b):p.transparent===!0?r.push(b):e.push(b)}function c(d,h,p,m,x,g){let y=a(d,h,p,m,x,g);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):e.unshift(y)}function u(d,h){e.length>1&&e.sort(d||zS),i.length>1&&i.sort(h||Zg),r.length>1&&r.sort(h||Zg)}function f(){for(let d=t,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function GS(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new jg,n.set(i,[o])):r>=s.length?(o=new jg,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function VS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function HS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var WS=0;function XS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qS(n){let t=new VS,e=HS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new D,s=new ee,o=new ee;function a(c){let u=0,f=0,d=0,h=0,p=0,m=0,x=0,g=0,y=0,b=0,v=0,w=0,S=0,_=0,M=0,E=0;c.sort(XS);for(let A=0,R=c.length;A<R;A++){let P=c[A],N=P.color,F=P.intensity,B=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ys?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*F,f+=N.g*F,d+=N.b*F;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,J=e.get(P);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=O;let q=G.getViewportCount();for(let et=0;et<q;et++)i.sunShadowMatrix[m+et]=G.getMatrix(et),i.sunShadowCascade[m+et]=G._cascadeData[et];m+=q,p++}i.sun[h]=Y,h++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,J=e.get(P);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,i.directionalShadow[x]=J,i.directionalShadowMap[x]=O,i.directionalShadowMatrix[x]=P.shadow.matrix,w++}i.directional[x]=Y,x++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(N).multiplyScalar(F),Y.distance=B,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[y]=Y;let G=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,G.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[y]=G.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=O,_++}y++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(N).multiplyScalar(F),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=Y,b++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let G=P.shadow,J=e.get(P);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,J.shadowCameraNear=G.camera.near,J.shadowCameraFar=G.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(F),Y.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[v]=Y,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let T=i.hash;(T.sunLength!==h||T.directionalLength!==x||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==b||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==M)&&(i.sun.length=h,i.directional.length=x,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,T.sunLength=h,T.directionalLength=x,T.pointLength=g,T.spotLength=y,T.rectAreaLength=b,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=M,i.version=WS++)}function l(c,u){let f=0,d=0,h=0,p=0,m=0,x=0,g=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let w=i.point[h];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Jg(n){let t=new qS(n),e=[],i=[],r=[];function s(f){u.camera=f,e.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function YS(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Jg(n),t.set(r,[a])):s>=o.length?(a=new Jg(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ZS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jS=`uniform sampler2D shadow_pass;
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
}`,JS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],$S=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],$g=new ee,zl=new D,rp=new D;function KS(n,t,e){let i=new zs,r=new it,s=new it,o=new Ae,a=new Nu,l=new Uu,c={},u=e.maxTextureSize,f={[Xs]:Bn,[Bn]:Xs,[pi]:pi},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:ZS,fragmentShader:jS}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new me(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let g=this.type;this.render=function(S,_,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Gm&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(No),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=S.length;N<F;N++){let B=S[N],O=B.shadow;if(O===void 0){jt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Y=O.getFrameExtents();r.multiply(Y),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,O.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ja){if(B.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pn(r.x,r.y,{format:Ys,type:Mr,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Qi(r.x,r.y,Yn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Br,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn}else B.isPointLight?(O.map=new Vl(r.x),O.map.depthTexture=new ul(r.x,vr)):(O.map=new Pn(r.x,r.y),O.map.depthTexture=new Qi(r.x,r.y,vr)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Br,this.type===ms?(O.map.depthTexture.compareFunction=G?Xd:Wd,O.map.depthTexture.minFilter=Fn,O.map.depthTexture.magFilter=Fn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,M);let q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let et=0;et<J;et++){let St=O.getCamera(et);if(B.isPointLight){let X=O.camera,ut=O.matrix,ft=B.distance||X.far;ft!==X.far&&(X.far=ft,X.updateProjectionMatrix()),zl.setFromMatrixPosition(B.matrixWorld),X.position.copy(zl),rp.copy(X.position),rp.add(JS[et]),X.up.copy($S[et]),X.lookAt(rp),X.updateMatrixWorld(),ut.makeTranslation(-zl.x,-zl.y,-zl.z),$g.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix($g,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,et),n.clear();else{et===0&&(n.setRenderTarget(O.map),n.clear());let X=O.getViewport(et);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),R.viewport(o)}i=O.getFrustum(et),v(_,M,St,B,q,this.type)}O.isPointLightShadow!==!0&&this.type===ja&&y(O,M),O.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(E,T,A)};function y(S,_){let M=t.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Pn(r.x,r.y,{format:Ys,type:Mr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,M,d,m,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,M,h,m,null)}function b(S,_,M,E){let T=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=T.uuid,P=_.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let F=N[P];F===void 0&&(F=T.clone(),N[P]=F,_.addEventListener("dispose",w)),T=F}if(T.visible=_.visible,T.wireframe=_.wireframe,E===ja?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=n.properties.get(T);R.light=M}return T}function v(S,_,M,E,T,A){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===ja)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let N=t.update(S),F=S.material;if(Array.isArray(F)){let B=N.groups;for(let O=0,Y=B.length;O<Y;O++){let G=B[O],J=F[G.materialIndex];if(J&&J.visible){let q=b(S,J,E,A);S.onBeforeShadow(n,S,_,M,N,q,G),n.renderBufferDirect(M,null,N,q,S,G),S.onAfterShadow(n,S,_,M,N,q,G)}}}else if(F.visible){let B=b(S,F,E,A);S.onBeforeShadow(n,S,_,M,N,B,null),n.renderBufferDirect(M,null,N,B,S,null),S.onAfterShadow(n,S,_,M,N,B,null)}}let P=S.children;for(let N=0,F=P.length;N<F;N++)v(P[N],_,M,E,T,A)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let E=c[M],T=S.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function QS(n,t){function e(){let U=!1,$=new Ae,lt=null,pt=new Ae(0,0,0,0);return{setMask:function(Rt){lt!==Rt&&!U&&(n.colorMask(Rt,Rt,Rt,Rt),lt=Rt)},setLocked:function(Rt){U=Rt},setClear:function(Rt,Pt,ie,ct,fe){fe===!0&&(Rt*=ct,Pt*=ct,ie*=ct),$.set(Rt,Pt,ie,ct),pt.equals($)===!1&&(n.clearColor(Rt,Pt,ie,ct),pt.copy($))},reset:function(){U=!1,lt=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,$=!1,lt=null,pt=null,Rt=null;return{setReversed:function(Pt){if($!==Pt){let ie=t.get("EXT_clip_control");Pt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),$=Pt;let ct=Rt;Rt=null,this.setClear(ct)}},getReversed:function(){return $},setTest:function(Pt){Pt?ht(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Pt){lt!==Pt&&!U&&(n.depthMask(Pt),lt=Pt)},setFunc:function(Pt){if($&&(Pt=Mg[Pt]),pt!==Pt){switch(Pt){case hu:n.depthFunc(n.NEVER);break;case du:n.depthFunc(n.ALWAYS);break;case pu:n.depthFunc(n.LESS);break;case Ra:n.depthFunc(n.LEQUAL);break;case mu:n.depthFunc(n.EQUAL);break;case gu:n.depthFunc(n.GEQUAL);break;case xu:n.depthFunc(n.GREATER);break;case yu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Pt}},setLocked:function(Pt){U=Pt},setClear:function(Pt){Rt!==Pt&&(Rt=Pt,$&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){U=!1,lt=null,pt=null,Rt=null,$=!1}}}function r(){let U=!1,$=null,lt=null,pt=null,Rt=null,Pt=null,ie=null,ct=null,fe=null;return{setTest:function(Gt){U||(Gt?ht(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Gt){$!==Gt&&!U&&(n.stencilMask(Gt),$=Gt)},setFunc:function(Gt,Lt,he){(lt!==Gt||pt!==Lt||Rt!==he)&&(n.stencilFunc(Gt,Lt,he),lt=Gt,pt=Lt,Rt=he)},setOp:function(Gt,Lt,he){(Pt!==Gt||ie!==Lt||ct!==he)&&(n.stencilOp(Gt,Lt,he),Pt=Gt,ie=Lt,ct=he)},setLocked:function(Gt){U=Gt},setClear:function(Gt){fe!==Gt&&(n.clearStencil(Gt),fe=Gt)},reset:function(){U=!1,$=null,lt=null,pt=null,Rt=null,Pt=null,ie=null,ct=null,fe=null}}}let s=new e,o=new i,a=new r,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],m=null,x=!1,g=null,y=null,b=null,v=null,w=null,S=null,_=null,M=new Vt(0,0,0),E=0,T=!1,A=null,R=null,P=null,N=null,F=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=Y>=2);let J=null,q={},et=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),X=new Ae().fromArray(et),ut=new Ae().fromArray(St);function ft(U,$,lt,pt){let Rt=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(U,Pt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<lt;ie++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D($+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Pt}let gt={};gt[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(Ra),Et(!1),ce(wd),ht(n.CULL_FACE),xt(No);function ht(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function kt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ne(U,$){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[U]===$?!1:(n.bindFramebuffer(U,$),d[U]=$,!0)}function qt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function le(U,$){let lt=p,pt=!1;if(U){lt=h.get($),lt===void 0&&(lt=[],h.set($,lt));let Rt=U.textures;if(lt.length!==Rt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,ie=Rt.length;Pt<ie;Pt++)lt[Pt]=n.COLOR_ATTACHMENT0+Pt;lt.length=Rt.length,pt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,pt=!0);pt&&n.drawBuffers(lt)}function Me(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Q={[Uo]:n.FUNC_ADD,[Hm]:n.FUNC_SUBTRACT,[Wm]:n.FUNC_REVERSE_SUBTRACT};Q[Xm]=n.MIN,Q[qm]=n.MAX;let Mt={[Ym]:n.ZERO,[Zm]:n.ONE,[jm]:n.SRC_COLOR,[Ed]:n.SRC_ALPHA,[eg]:n.SRC_ALPHA_SATURATE,[Qm]:n.DST_COLOR,[$m]:n.DST_ALPHA,[Jm]:n.ONE_MINUS_SRC_COLOR,[Rd]:n.ONE_MINUS_SRC_ALPHA,[tg]:n.ONE_MINUS_DST_COLOR,[Km]:n.ONE_MINUS_DST_ALPHA,[ng]:n.CONSTANT_COLOR,[ig]:n.ONE_MINUS_CONSTANT_COLOR,[rg]:n.CONSTANT_ALPHA,[sg]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(U,$,lt,pt,Rt,Pt,ie,ct,fe,Gt){if(U===No){x===!0&&(kt(n.BLEND),x=!1);return}if(x===!1&&(ht(n.BLEND),x=!0),U!==Vm){if(U!==g||Gt!==T){if((y!==Uo||w!==Uo)&&(n.blendEquation(n.FUNC_ADD),y=Uo,w=Uo),Gt)switch(U){case Ja:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFunc(n.ONE,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case Ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Td:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}b=null,v=null,S=null,_=null,M.set(0,0,0),E=0,g=U,T=Gt}return}Rt=Rt||$,Pt=Pt||lt,ie=ie||pt,($!==y||Rt!==w)&&(n.blendEquationSeparate(Q[$],Q[Rt]),y=$,w=Rt),(lt!==b||pt!==v||Pt!==S||ie!==_)&&(n.blendFuncSeparate(Mt[lt],Mt[pt],Mt[Pt],Mt[ie]),b=lt,v=pt,S=Pt,_=ie),(ct.equals(M)===!1||fe!==E)&&(n.blendColor(ct.r,ct.g,ct.b,fe),M.copy(ct),E=fe),g=U,T=!1}function Ut(U,$){U.side===pi?kt(n.CULL_FACE):ht(n.CULL_FACE);let lt=U.side===Bn;$&&(lt=!lt),Et(lt),U.blending===Ja&&U.transparent===!1?xt(No):xt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let pt=U.stencilWrite;a.setTest(pt),pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(U){A!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),A=U)}function ce(U){U!==km?(ht(n.CULL_FACE),U!==R&&(U===wd?n.cullFace(n.BACK):U===zm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),R=U}function Yt(U){U!==P&&(O&&n.lineWidth(U),P=U)}function xe(U,$,lt){U?(ht(n.POLYGON_OFFSET_FILL),(N!==$||F!==lt)&&(N=$,F=lt,o.getReversed()&&($=-$,lt=-lt),n.polygonOffset($,lt))):kt(n.POLYGON_OFFSET_FILL)}function Se(U){U?ht(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Ce(U){U===void 0&&(U=n.TEXTURE0+B-1),J!==U&&(n.activeTexture(U),J=U)}function z(U,$,lt){lt===void 0&&(J===null?lt=n.TEXTURE0+B-1:lt=J);let pt=q[lt];pt===void 0&&(pt={type:void 0,texture:void 0},q[lt]=pt),(pt.type!==U||pt.texture!==$)&&(J!==lt&&(n.activeTexture(lt),J=lt),n.bindTexture(U,$||gt[U]),pt.type=U,pt.texture=$)}function dn(){let U=q[J];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function ke(){try{n.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function _t(){try{n.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function sn(){try{n.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function V(){try{n.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function at(){try{n.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function nt(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function vt(U,$){f[U]!==$&&(n.pixelStorei(U,$),f[U]=$)}function wt(U){X.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function K(U){ut.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function tt(U,$){let lt=c.get($);lt===void 0&&(lt=new WeakMap,c.set($,lt));let pt=lt.get(U);pt===void 0&&(pt=n.getUniformBlockIndex($,U.name),n.uniformBlockBinding($,pt,pt),lt.set(U,pt))}function bt(U,$,lt){let Rt=c.get($).get(U);l[Rt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,lt),l[Rt]=lt)}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,q={},d={},l={},h=new WeakMap,p=[],m=null,x=!1,g=null,y=null,b=null,v=null,w=null,S=null,_=null,M=new Vt(0,0,0),E=0,T=!1,A=null,R=null,P=null,N=null,F=null,X.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ht,disable:kt,bindFramebuffer:Ne,getBoundFramebuffer:qt,drawBuffers:le,useProgram:Me,setBlending:xt,setMaterial:Ut,setFlipSided:Et,setCullFace:ce,setLineWidth:Yt,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:z,unbindTexture:dn,compressedTexImage2D:ye,compressedTexImage3D:ke,texImage2D:V,texImage3D:at,pixelStorei:vt,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:bt,texStorage2D:L,texStorage3D:C,texSubImage2D:_t,texSubImage3D:sn,compressedTexSubImage2D:Qt,compressedTexSubImage3D:se,scissor:wt,viewport:K,reset:Ft}}function tw(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,m=new FinalizationRegistry(L=>p.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return x?new OffscreenCanvas(L,C):el("canvas")}function y(L,C,V){let at=1,nt=se(L);if((nt.width>V||nt.height>V)&&(at=V/Math.max(nt.width,nt.height)),at<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(at*nt.width),wt=Math.floor(at*nt.height);d===void 0&&(d=g(vt,wt));let K=C?g(vt,wt):d;return K.width=vt,K.height=wt,K.getContext("2d").drawImage(L,0,0,vt,wt),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+vt+"x"+wt+")."),K}else return"data"in L&&jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function b(L){return L.type===Yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,C,V,at,nt,vt=!1){if(L!==null){if(n[L]!==void 0)return n[L];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;at&&(wt=t.get("EXT_texture_norm16"),wt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=C;if(C===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8),V===n.UNSIGNED_SHORT&&wt&&(K=wt.R16_EXT),V===n.SHORT&&wt&&(K=wt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),C===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8),V===n.UNSIGNED_SHORT&&wt&&(K=wt.RG16_EXT),V===n.SHORT&&wt&&(K=wt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(V===n.UNSIGNED_SHORT&&wt&&(K=wt.RGB16_EXT),V===n.SHORT&&wt&&(K=wt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){let tt=vt?tl:Te.getTransfer(nt);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=tt===Ue?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&wt&&(K=wt.RGBA16_EXT),V===n.SHORT&&wt&&(K=wt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(L,C){let V;return L?C===null||C===vr||C===Bo?V=n.DEPTH24_STENCIL8:C===Yn?V=n.DEPTH32F_STENCIL8:C===Ka&&(V=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===vr||C===Bo?V=n.DEPTH_COMPONENT24:C===Yn?V=n.DEPTH_COMPONENT32F:C===Ka&&(V=n.DEPTH_COMPONENT16),V}function M(L,C){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Fn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){let C=new WeakRef(L);i.get(L).__ref=C,p.add(C),m.register(L,C,C)}function T(L){let C=i.get(L).__ref;C!==void 0&&(p.delete(C),m.unregister(C))}function A(L){P(L.target)}function R(L){N(L.target)}function P(L){L.removeEventListener("dispose",A),T(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function N(L){L.removeEventListener("dispose",R),T(L),Y(L)}function F(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?N(C):P(C))}p.clear(),f.clear()}function B(L){let C=i.get(L);if(C.__webglInit===void 0)return;let V=L.source,at=h.get(V);if(at){let nt=at[C.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(L),Object.keys(at).length===0&&h.delete(V)}i.remove(L)}function O(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let V=L.source,at=h.get(V);delete at[C.__cacheKey],o.memory.textures--}function Y(L){let C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&P(V),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(C.__webglFramebuffer[nt]))for(let vt=0;vt<C.__webglFramebuffer[nt].length;vt++)n.deleteFramebuffer(C.__webglFramebuffer[nt][vt]);else n.deleteFramebuffer(C.__webglFramebuffer[nt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[nt])}else{if(Array.isArray(C.__webglFramebuffer))for(let nt=0;nt<C.__webglFramebuffer.length;nt++)n.deleteFramebuffer(C.__webglFramebuffer[nt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nt=0;nt<C.__webglColorRenderbuffer.length;nt++)C.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[nt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let at=L.textures;for(let nt=0,vt=at.length;nt<vt;nt++){let wt=i.get(at[nt]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),o.memory.textures--),i.remove(at[nt])}i.remove(L)}let G=0;function J(){G=0}function q(){return G}function et(L){G=L}function St(){let L=G;return L>=r.maxTextures&&jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,L}function X(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function ut(L,C){let V=i.get(L);if(L.isVideoTexture&&sn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let at=L.image;if(at===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(V,L,C);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+C)}function ft(L,C){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){xt(V,L,C);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+C)}function gt(L,C){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){xt(V,L,C);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+C)}function ht(L,C){let V=i.get(L);if(L.version>0&&V.__version!==L.version){Ut(V,L,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+C)}let kt={[Os]:n.REPEAT,[Fr]:n.CLAMP_TO_EDGE,[_u]:n.MIRRORED_REPEAT},Ne={[nn]:n.NEAREST,[Zu]:n.NEAREST_MIPMAP_NEAREST,[Fd]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[cg]:n.LINEAR_MIPMAP_NEAREST,[Oo]:n.LINEAR_MIPMAP_LINEAR},qt={[dg]:n.NEVER,[qd]:n.ALWAYS,[pg]:n.LESS,[Wd]:n.LEQUAL,[mg]:n.EQUAL,[Xd]:n.GEQUAL,[gg]:n.GREATER,[xg]:n.NOTEQUAL};function le(L,C){let V=C.magFilter,at=C.minFilter;if(C.type===Yn&&C.format!==Br&&C.format!==Gr&&t.has("OES_texture_float_linear")===!1&&((V!==nn||at!==nn&&at!==Zu)&&Or("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=nn,at=at!==nn&&at!==Fn&&C.mipmaps.length>0?Zu:nn),n.texParameteri(L,n.TEXTURE_WRAP_S,kt[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,kt[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,kt[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ne[V]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ne[at]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,qt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===nn||C.minFilter!==Fd&&C.minFilter!==Oo||C.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Me(L,C){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",A),E(C));let at=C.source,nt=h.get(at);nt===void 0&&(nt={},h.set(at,nt));let vt=X(C);if(vt!==L.__cacheKey){nt[vt]===void 0&&(nt[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[vt].usedTimes++;let wt=nt[L.__cacheKey];wt!==void 0&&(nt[L.__cacheKey].usedTimes--,wt.usedTimes===0&&O(C)),L.__cacheKey=vt,L.__webglTexture=nt[vt].texture}return V}function Q(L,C,V){return Math.floor(Math.floor(L/V)/C)}function Mt(L,C,V,at){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,V,at,C.data);else{vt.sort((Ft,U)=>Ft.start-U.start);let wt=0;for(let Ft=1;Ft<vt.length;Ft++){let U=vt[wt],$=vt[Ft],lt=U.start+U.count,pt=Q($.start,C.width,4),Rt=Q(U.start,C.width,4);$.start<=lt+1&&pt===Rt&&Q($.start+$.count-1,C.width,4)===pt?U.count=Math.max(U.count,$.start+$.count-U.start):(++wt,vt[wt]=$)}vt.length=wt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Ft=0,U=vt.length;Ft<U;Ft++){let $=vt[Ft],lt=Math.floor($.start/4),pt=Math.ceil($.count/4),Rt=lt%C.width,Pt=Math.floor(lt/C.width),ie=pt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,Rt,Pt,ie,ct,V,at,C.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function xt(L,C,V){let at=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(at=n.TEXTURE_3D);let nt=Me(L,C),vt=C.source;e.bindTexture(at,L.__webglTexture,n.TEXTURE0+V);let wt=i.get(vt);if(vt.version!==wt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ct=Te.getPrimaries(Te.workingColorSpace),fe=C.colorSpace===Fi?null:Te.getPrimaries(C.colorSpace),Gt=C.colorSpace===Fi||ct===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let tt=y(C.image,!1,r.maxTextureSize);tt=Qt(C,tt);let bt=s.convert(C.format,C.colorSpace),Ft=s.convert(C.type),U=S(C.internalFormat,bt,Ft,C.normalized,C.colorSpace,C.isVideoTexture);le(at,C);let $,lt=C.mipmaps,pt=C.isVideoTexture!==!0,Rt=wt.__version===void 0||nt===!0,Pt=vt.dataReady,ie=M(C,tt);if(C.isDepthTexture)U=_(C.format===Gr,C.type),Rt&&(pt?e.texStorage2D(n.TEXTURE_2D,1,U,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,U,tt.width,tt.height,0,bt,Ft,null));else if(C.isDataTexture)if(lt.length>0){pt&&Rt&&e.texStorage2D(n.TEXTURE_2D,ie,U,lt[0].width,lt[0].height);for(let ct=0,fe=lt.length;ct<fe;ct++)$=lt[ct],pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,bt,Ft,$.data):e.texImage2D(n.TEXTURE_2D,ct,U,$.width,$.height,0,bt,Ft,$.data);C.generateMipmaps=!1}else pt?(Rt&&e.texStorage2D(n.TEXTURE_2D,ie,U,tt.width,tt.height),Pt&&Mt(C,tt,bt,Ft)):e.texImage2D(n.TEXTURE_2D,0,U,tt.width,tt.height,0,bt,Ft,tt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){pt&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,U,lt[0].width,lt[0].height,tt.depth);for(let ct=0,fe=lt.length;ct<fe;ct++)if($=lt[ct],C.format!==gi)if(bt!==null)if(pt){if(Pt)if(C.layerUpdates.size>0){let Gt=np($.width,$.height,C.format,C.type);for(let Lt of C.layerUpdates){let he=$.data.subarray(Lt*Gt/$.data.BYTES_PER_ELEMENT,(Lt+1)*Gt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Lt,$.width,$.height,1,bt,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,tt.depth,bt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,U,$.width,$.height,tt.depth,0,$.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,tt.depth,bt,Ft,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,U,$.width,$.height,tt.depth,0,bt,Ft,$.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{pt&&Rt&&e.texStorage2D(n.TEXTURE_2D,ie,U,lt[0].width,lt[0].height);for(let ct=0,fe=lt.length;ct<fe;ct++)$=lt[ct],C.format!==gi?bt!==null?pt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,bt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,U,$.width,$.height,0,$.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,bt,Ft,$.data):e.texImage2D(n.TEXTURE_2D,ct,U,$.width,$.height,0,bt,Ft,$.data)}else if(C.isDataArrayTexture)if(pt){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,U,tt.width,tt.height,tt.depth),Pt)if(C.layerUpdates.size>0){let ct=np(tt.width,tt.height,C.format,C.type);for(let fe of C.layerUpdates){let Gt=tt.data.subarray(fe*ct/tt.data.BYTES_PER_ELEMENT,(fe+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,tt.width,tt.height,1,bt,Ft,Gt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,bt,Ft,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,tt.width,tt.height,tt.depth,0,bt,Ft,tt.data);else if(C.isData3DTexture)pt?(Rt&&e.texStorage3D(n.TEXTURE_3D,ie,U,tt.width,tt.height,tt.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,bt,Ft,tt.data)):e.texImage3D(n.TEXTURE_3D,0,U,tt.width,tt.height,tt.depth,0,bt,Ft,tt.data);else if(C.isFramebufferTexture){if(Rt)if(pt)e.texStorage2D(n.TEXTURE_2D,ie,U,tt.width,tt.height);else{let ct=tt.width,fe=tt.height;for(let Gt=0;Gt<ie;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,U,ct,fe,0,bt,Ft,null),ct>>=1,fe>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ct){ct.appendChild(tt),f.add(C),ct.onpaint=he=>{let pn=he.changedElements;for(let fr of f)pn.includes(fr.image)&&(fr.needsUpdate=!0)},ct.requestPaint();return}let fe;try{fe=ct.getElementImageDefaultSize(tt)}catch(he){if(he.name!=="InvalidStateError")throw he;ct.requestPaint();return}let Gt=Math.ceil(fe.width),Lt=Math.ceil(fe.height);if(Gt===0||Lt===0)return;(Rt||L.__width!==Gt||L.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Gt,L.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Gt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(pt&&Rt){let ct=se(lt[0]);e.texStorage2D(n.TEXTURE_2D,ie,U,ct.width,ct.height)}for(let ct=0,fe=lt.length;ct<fe;ct++)$=lt[ct],pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt,Ft,$):e.texImage2D(n.TEXTURE_2D,ct,U,bt,Ft,$);C.generateMipmaps=!1}else if(pt){if(Rt){let ct=se(tt);e.texStorage2D(n.TEXTURE_2D,ie,U,ct.width,ct.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ft,tt)}else e.texImage2D(n.TEXTURE_2D,0,U,bt,Ft,tt);b(C)&&C.mipmapsAutoUpdate===!0&&v(at),wt.__version=vt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Ut(L,C,V){if(C.image.length!==6)return;let at=Me(L,C),nt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);let vt=i.get(nt);if(nt.version!==vt.__version||at===!0){e.activeTexture(n.TEXTURE0+V);let wt=Te.getPrimaries(Te.workingColorSpace),K=C.colorSpace===Fi?null:Te.getPrimaries(C.colorSpace),tt=C.colorSpace===Fi||wt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let bt=C.isCompressedTexture||C.image[0].isCompressedTexture,Ft=C.image[0]&&C.image[0].isDataTexture,U=[];for(let Lt=0;Lt<6;Lt++)!bt&&!Ft?U[Lt]=y(C.image[Lt],!0,r.maxCubemapSize):U[Lt]=Ft?C.image[Lt].image:C.image[Lt],U[Lt]=Qt(C,U[Lt]);let $=U[0],lt=s.convert(C.format,C.colorSpace),pt=s.convert(C.type),Rt=S(C.internalFormat,lt,pt,C.normalized,C.colorSpace),Pt=C.isVideoTexture!==!0,ie=vt.__version===void 0||at===!0,ct=nt.dataReady,fe=M(C,$);le(n.TEXTURE_CUBE_MAP,C);let Gt;if(C.isDepthTexture){if(Rt=_(C.format===Gr,C.type),ie)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,$.width,$.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,$.width,$.height,0,lt,pt,null)}else if(bt){Pt&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Rt,$.width,$.height);for(let Lt=0;Lt<6;Lt++){Gt=U[Lt].mipmaps;for(let he=0;he<Gt.length;he++){let pn=Gt[he];C.format!==gi?lt!==null?Pt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,pn.width,pn.height,lt,pn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,Rt,pn.width,pn.height,0,pn.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,pn.width,pn.height,lt,pt,pn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,Rt,pn.width,pn.height,0,lt,pt,pn.data)}}}else{if(Gt=C.mipmaps,Pt&&ie){Gt.length>0&&fe++;let Lt=se(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Rt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ft){Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,U[Lt].width,U[Lt].height,lt,pt,U[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,U[Lt].width,U[Lt].height,0,lt,pt,U[Lt].data);for(let he=0;he<Gt.length;he++){let fr=Gt[he].image[Lt].image;Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,fr.width,fr.height,lt,pt,fr.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,Rt,fr.width,fr.height,0,lt,pt,fr.data)}}else{Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,lt,pt,U[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,lt,pt,U[Lt]);for(let he=0;he<Gt.length;he++){let pn=Gt[he];Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,lt,pt,pn.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,Rt,lt,pt,pn.image[Lt])}}}b(C)&&C.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),vt.__version=nt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Et(L,C,V,at,nt,vt){let wt=s.convert(V.format,V.colorSpace),K=s.convert(V.type),tt=S(V.internalFormat,wt,K,V.normalized,V.colorSpace),bt=i.get(C),Ft=i.get(V);if(Ft.__renderTarget=C,!bt.__hasExternalTextures){let U=Math.max(1,C.width>>vt),$=Math.max(1,C.height>>vt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,vt,tt,U,$,C.depth,0,wt,K,null):e.texImage2D(nt,vt,tt,U,$,0,wt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),_t(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,Ft.__webglTexture,0,ke(C)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,Ft.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(L,C,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let at=C.depthTexture,nt=at&&at.isDepthTexture?at.type:null,vt=_(C.stencilBuffer,nt),wt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(C),vt,C.width,C.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(C),vt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,vt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,L)}else{let at=C.textures;for(let nt=0;nt<at.length;nt++){let vt=at[nt],wt=s.convert(vt.format,vt.colorSpace),K=s.convert(vt.type),tt=S(vt.internalFormat,wt,K,vt.normalized,vt.colorSpace);_t(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(C),tt,C.width,C.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(C),tt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,tt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(L,C,V){let at=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(C.depthTexture);nt.__renderTarget=C;let vt=at?C.depthTexture.image[0]:C.depthTexture.image;(!nt.__webglTexture||vt.width!==C.width||vt.height!==C.height)&&(vt.width=C.width,vt.height=C.height,C.depthTexture.needsUpdate=!0),at?ht(C.depthTexture,0):ut(C.depthTexture,0);let wt=nt.__webglTexture,K=ke(C),tt=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,bt=C.depthTexture.format===Gr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Br)_t(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,tt,wt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,bt,tt,wt,0);else if(C.depthTexture.format===Gr)_t(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,tt,wt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,bt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(L){let C=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let at=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),at){let nt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,at.removeEventListener("dispose",nt)};at.addEventListener("dispose",nt),C.__depthDisposeCallback=nt}C.__boundDepthTexture=at}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(V)for(let at=0;at<6;at++)Yt(C.__webglFramebuffer[at],L,at);else L.texture.mipmaps.length>0?Yt(C.__webglFramebuffer[0],L,0):Yt(C.__webglFramebuffer,L,0);else if(V){C.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[at]),C.__webglDepthbuffer[at]===void 0)C.__webglDepthbuffer[at]=n.createRenderbuffer(),ce(C.__webglDepthbuffer[at],L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ce(C.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(L,C,V){let at=i.get(L);C!==void 0&&Et(at.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&xe(L)}function Ce(L){let C=L.texture,V=i.get(L),at=i.get(C);L.addEventListener("dispose",R),E(L);let nt=L.textures,vt=L.isWebGLCubeRenderTarget===!0,wt=nt.length>1;if(wt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=C.version,o.memory.textures++),vt){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(C.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let tt=0;tt<C.mipmaps.length;tt++)V.__webglFramebuffer[K][tt]=n.createFramebuffer()}else V.__webglFramebuffer[K]=n.createFramebuffer()}else{if(C.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<C.mipmaps.length;K++)V.__webglFramebuffer[K]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(wt)for(let K=0,tt=nt.length;K<tt;K++){let bt=i.get(nt[K]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&_t(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){let tt=nt[K];V.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let bt=s.convert(tt.format,tt.colorSpace),Ft=s.convert(tt.type),U=S(tt.internalFormat,bt,Ft,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),$=ke(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,V.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),le(n.TEXTURE_CUBE_MAP,C);for(let K=0;K<6;K++)if(C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Et(V.__webglFramebuffer[K][tt],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt);else Et(V.__webglFramebuffer[K],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(C)?v(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let K=0,tt=nt.length;K<tt;K++){let bt=nt[K],Ft=i.get(bt),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Ft.__webglTexture),le(U,bt),Et(V.__webglFramebuffer,L,bt,n.COLOR_ATTACHMENT0+K,U,0),b(bt)&&v(U)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,at.__webglTexture),le(K,C),C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Et(V.__webglFramebuffer[tt],L,C,n.COLOR_ATTACHMENT0,K,tt);else Et(V.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,K,0);b(C)?v(K):C.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&xe(L)}function z(L){let C=L.textures;for(let V=0,at=C.length;V<at;V++){let nt=C[V];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let vt=w(L),wt=i.get(nt).__webglTexture;e.bindTexture(vt,wt),v(vt),e.unbindTexture()}}}let dn=[];function ye(L){if(L.samples>0){if(_t(L)===!1){let C=L.textures,V=L.width,at=L.height,nt=n.COLOR_BUFFER_BIT,vt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(L),K=C.length>1;if(K)for(let bt=0;bt<C.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<C.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let Ft=i.get(C[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,V,at,0,0,V,at,nt,n.NEAREST),l===!0&&(dn.length=0,dn.push(n.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&dn.push(vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let bt=0;bt<C.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let Ft=i.get(C[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ke(L){return Math.min(r.maxSamples,L.samples)}function _t(L){let C=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function sn(L){let C=o.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Qt(L,C){let V=L.colorSpace,at=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Q0&&V!==Fi&&(Te.getTransfer(V)===Ue?(at!==gi||nt!==mi)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",V)),C}function se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=J,this.getTextureUnits=q,this.setTextureUnits=et,this.setTexture2D=ut,this.setTexture2DArray=ft,this.setTexture3D=gt,this.setTextureCube=ht,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=_t,this.dispose=F}function ew(n,t){function e(i,r=Fi){let s,o=Te.getTransfer(r);if(i===mi)return n.UNSIGNED_BYTE;if(i===Ju)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bd)return n.BYTE;if(i===kd)return n.SHORT;if(i===Ka)return n.UNSIGNED_SHORT;if(i===ju)return n.INT;if(i===vr)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===Vd)return n.ALPHA;if(i===Hd)return n.RGB;if(i===gi)return n.RGBA;if(i===Br)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===Ku)return n.RED;if(i===Qu)return n.RED_INTEGER;if(i===Ys)return n.RG;if(i===tf)return n.RG_INTEGER;if(i===ef)return n.RGBA_INTEGER;if(i===Ll||i===Dl||i===Nl||i===Ul)if(o===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ll)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ll)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nf||i===rf||i===sf||i===of)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===of)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===af||i===lf||i===cf||i===uf||i===ff||i===Fl||i===hf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===af||i===lf)return o===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===uf)return s.COMPRESSED_R11_EAC;if(i===ff)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Fl)return s.COMPRESSED_RG11_EAC;if(i===hf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===df||i===pf||i===mf||i===gf||i===xf||i===yf||i===_f||i===vf||i===Mf||i===bf||i===Sf||i===wf||i===Tf||i===Af)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===df)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_f)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Af)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ef||i===Rf||i===Cf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ef)return o===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===If||i===Pf||i===Ol||i===Lf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===If)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ol)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var nw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iw=`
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

}`,hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fn({vertexShader:nw,fragmentShader:iw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Re(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dp=class extends kr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,m=typeof XRWebGLBinding<"u",x=new hp,g={},y=e.getContextAttributes(),b=null,v=null,w=[],S=[],_=new it,M=null,E=null,T=new li;T.viewport=new Ae;let A=new li;A.viewport=new Ae;let R=[T,A],P=new qu,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ut=w[X];return ut===void 0&&(ut=new Da,w[X]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(X){let ut=w[X];return ut===void 0&&(ut=new Da,w[X]=ut),ut.getGripSpace()},this.getHand=function(X){let ut=w[X];return ut===void 0&&(ut=new Da,w[X]=ut),ut.getHandSpace()};function B(X){let ut=S.indexOf(X.inputSource);if(ut===-1)return;let ft=w[ut];ft!==void 0&&(ft.update(X.inputSource,X.frame,c||o),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Y);for(let X=0;X<w.length;X++){let ut=S[X];ut!==null&&(S[X]=null,w[X].disconnect(ut))}N=null,F=null,x.reset();for(let X in g)delete g[X];if(t.setRenderTarget(b),h=null,d=null,f=null,r=null,v=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,gt=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=y.stencil?Gr:Br,gt=y.stencil?Bo:vr);let kt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(kt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Pn(d.textureWidth,d.textureHeight,{format:gi,type:mi,depthTexture:new Qi(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Pn(h.framebufferWidth,h.framebufferHeight,{format:gi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),St.setContext(r),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(X){for(let ut=0;ut<X.removed.length;ut++){let ft=X.removed[ut],gt=S.indexOf(ft);gt>=0&&(S[gt]=null,w[gt].disconnect(ft))}for(let ut=0;ut<X.added.length;ut++){let ft=X.added[ut],gt=S.indexOf(ft);if(gt===-1){for(let kt=0;kt<w.length;kt++)if(kt>=S.length){S.push(ft),gt=kt;break}else if(S[kt]===null){S[kt]=ft,gt=kt;break}if(gt===-1)break}let ht=w[gt];ht&&ht.connect(ft)}}function G(X,ut){ut===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ut.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ut=X.near,ft=X.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),P.near=A.near=T.near=ut,P.far=A.far=T.far=ft,(N!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=X.layers.mask|6,T.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let gt=X.parent,ht=P.cameras;G(P,gt);for(let kt=0;kt<ht.length;kt++)G(ht[kt],gt);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),J(X,P,gt)};function J(X,ut,ft){ft===null?X.matrix.copy(ut.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(ut.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ut.projectionMatrix),X.projectionMatrixInverse.copy(ut.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(X){return g[X]};let q=null;function et(X,ut){if(u=ut.getViewerPose(c||o),p=ut,u!==null){let ft=u.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let gt=!1;ft.length!==P.cameras.length&&(P.cameras.length=0,gt=!0);for(let qt=0;qt<ft.length;qt++){let le=ft[qt],Me=null;if(h!==null)Me=h.getViewport(le);else{let Mt=f.getViewSubImage(d,le);Me=Mt.viewport,qt===0&&(t.setRenderTargetTextures(v,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(v))}let Q=R[qt];Q===void 0&&(Q=new li,Q.layers.enable(qt),Q.viewport=new Ae,R[qt]=Q),Q.matrix.fromArray(le.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(le.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Me.x,Me.y,Me.width,Me.height),qt===0&&(P.matrix.copy(Q.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),gt===!0&&P.cameras.push(Q)}let ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let qt=f.getDepthInformation(ft[0]);qt&&qt.isValid&&qt.texture&&x.init(qt,r.renderState)}if(ht&&ht.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let qt=0;qt<ft.length;qt++){let le=ft[qt].camera;if(le){let Me=g[le];Me||(Me=new fl,g[le]=Me);let Q=f.getCameraImage(le);Me.sourceTexture=Q}}}}for(let ft=0;ft<w.length;ft++){let gt=S[ft],ht=w[ft];gt!==null&&ht!==void 0&&ht.update(gt,ut,c||o)}q&&q(X,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),p=null}let St=new Kg;St.setAnimationLoop(et),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}},rw=new ee,l2=new ae;l2.set(-1,0,0,0,1,0,0,0,1);function sw(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Qd(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,y,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),f(x,g)):g.isMeshPhongMaterial?(s(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),d(x,g),g.isMeshPhysicalMaterial&&h(x,g,v)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),m(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,y,b):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Bn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Bn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,v=y.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(l2),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=b*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function h(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let y=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ow(n,t,e,i){let r={},s={};function o(y,b){let v=b.program;i.uniformBlockBinding(y,v,r[y.id])}function a(y,b){let v=r[y.id];v===void 0&&(p(y),v=l(y),r[y.id]=v,y.addEventListener("dispose",x));let w=b.program;i.updateUBOMapping(y,w);let S=t.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){let b=n.createBuffer(),v=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=r[y.id],v=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,_=v.length;S<_;S++){let M=v[S];if(Array.isArray(M))for(let E=0,T=M.length;E<T;E++)u(M[E],S,E,w);else u(M,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,v,w){if(d(y,b,v,w)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let E=0;E<_.length;E++){let T=_[E],A=m(T,!0);f(T,y.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function f(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function d(y,b,v,w){let S=y.value,_=b+"_"+v;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let M=w[_],E=!1;for(let T=0;T<S.length;T++)h(S[T],M,T)===!0&&(E=!0);return E}return h(S,w,_)}function h(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let w=b[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,w=16;for(let _=0,M=b.length;_<M;_++){let E=Array.isArray(b[_])?b[_]:[b[_]];for(let T=0,A=E.length;T<A;T++){let R=E[T],P=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(b[_])||Array.isArray(R.value),F=v;for(let O=0,Y=P.length;O<Y;O++){let G=P[O],J=m(G,N),q=v%w,et=q%J.boundary,St=q+et;v+=et,St!==0&&w-St<J.storage&&(v+=w-St),O===0&&(F=v),v+=J.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((v-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let S=v%w;return S>0&&(v+=w-S),y.__size=v,y.__cache={},this}function m(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(y){let b=y.target;b.removeEventListener("dispose",x),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:g}}var aw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hr=null;function lw(){return Hr===null&&(Hr=new ks(aw,16,16,Ys,Mr),Hr.name="DFG_LUT",Hr.minFilter=Fn,Hr.magFilter=Fn,Hr.wrapS=Fr,Hr.wrapT=Fr,Hr.generateMipmaps=!1,Hr.needsUpdate=!0),Hr}var t0=class{constructor(t={}){let{canvas:e=yg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=mi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=h,x=new Set([ef,tf,Qu]),g=new Set([mi,vr,Ka,Bo,Ju,$u]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,R=null,P=null,N=null,F=null;this._outputColorSpace=an;let B=0,O=0,Y=null,G=-1,J=null,q=new Ae,et=new Ae,St=null,X=new Vt(0),ut=0,ft=e.width,gt=e.height,ht=1,kt=null,Ne=null,qt=new Ae(0,0,ft,gt),le=new Ae(0,0,ft,gt),Me=!1,Q=new zs,Mt=new wu,xt=!1,Ut=!1,Et=new ee,ce=new D,Yt=new Ae,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return Y===null?ht:1}let z=i;function dn(I,k){return e.getContext(I,k)}let ye,ke,_t,sn,Qt,se,L,C,V,at,nt,vt,wt,K,tt,bt,Ft,U,$,lt,pt,Rt,Pt;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){let k="webgl2";if(z=dn(k,I),z===null)throw dn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(I){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),te("WebGLRenderer: "+I.message),I}function ie(){ye=new _b(z),ye.init(),pt=new ew(z,ye),ke=new lb(z,ye,t,pt),_t=new QS(z,ye),ke.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),P=z.createFramebuffer(),N=z.createFramebuffer(),F=z.createFramebuffer(),sn=new bb(z),Qt=new kS,se=new tw(z,ye,_t,Qt,ke,pt,sn),L=new yb(T),C=new Mv(z),Rt=new ob(z,C),V=new vb(z,C,sn,Rt),at=new wb(z,V,C,Rt,sn),U=new Sb(z,ke,se),tt=new cb(Qt),nt=new BS(T,L,ye,ke,Rt,tt),vt=new sw(T,Qt),wt=new GS,K=new YS(ye),Ft=new sb(T,L,_t,at,p,l),bt=new KS(T,at,ke),Pt=new ow(z,sn,ke,_t),$=new ab(z,ye,sn),lt=new Mb(z,ye,sn),sn.programs=nt.programs,T.capabilities=ke,T.extensions=ye,T.properties=Qt,T.renderLists=wt,T.shadowMap=bt,T.state=_t,T.info=sn}m!==mi&&(E=new Ab(m,e.width,e.height,a,r,s));let ct=new dp(T,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=ye.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ye.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(I){I===void 0||I===ht||(ht=I,this.setSize(ft,gt,!1))},this.getSize=function(I){return I.set(ft,gt)},this.setSize=function(I,k,j=!0){if(ct.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=I,gt=k,e.width=Math.floor(I*ht),e.height=Math.floor(k*ht),j===!0&&(e.style.width=I+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,I,k)},this.getDrawingBufferSize=function(I){return I.set(ft*ht,gt*ht).floor()},this.setDrawingBufferSize=function(I,k,j){ft=I,gt=k,ht=j,e.width=Math.floor(I*j),e.height=Math.floor(k*j),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,I,k)},this.setEffects=function(I){if(m===mi){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let k=0;k<I.length;k++)if(I[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(q)},this.getViewport=function(I){return I.copy(qt)},this.setViewport=function(I,k,j,H){I.isVector4?qt.set(I.x,I.y,I.z,I.w):qt.set(I,k,j,H),_t.viewport(q.copy(qt).multiplyScalar(Ce()).round())},this.getScissor=function(I){return I.copy(le)},this.setScissor=function(I,k,j,H){I.isVector4?le.set(I.x,I.y,I.z,I.w):le.set(I,k,j,H),_t.scissor(et.copy(le).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(I){_t.setScissorTest(Me=I)},this.setOpaqueSort=function(I){kt=I},this.setTransparentSort=function(I){Ne=I},this.getClearColor=function(I){return I.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(I=!0,k=!0,j=!0){let H=0;if(I){let W=!1;if(Y!==null){let Tt=Y.texture.format;W=x.has(Tt)}if(W){let Tt=Y.texture.type,Ot=g.has(Tt),At=Ft.getClearColor(),Nt=Ft.getClearAlpha(),Jt=At.r,re=At.g,we=At.b;Ot?(y[0]=Jt,y[1]=re,y[2]=we,y[3]=Nt,z.clearBufferuiv(z.COLOR,0,y)):(b[0]=Jt,b[1]=re,b[2]=we,b[3]=Nt,z.clearBufferiv(z.COLOR,0,b))}else H|=z.COLOR_BUFFER_BIT}k&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),E!==null&&E.dispose(),Ft.dispose(),wt.dispose(),K.dispose(),se.dispose(),Qt.dispose(),L.dispose(),at.dispose(),V.dispose(),Rt.dispose(),Pt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",F1),ct.removeEventListener("sessionend",O1),Mo.stop()};function fe(I){I.preventDefault(),nl("WebGLRenderer: Context Lost."),A=!0}function Gt(){nl("WebGLRenderer: Context Restored."),A=!1;let I=sn.autoReset,k=bt.enabled,j=bt.autoUpdate,H=bt.needsUpdate,W=bt.type;ie(),sn.autoReset=I,bt.enabled=k,bt.autoUpdate=j,bt.needsUpdate=H,bt.type=W}function Lt(I){te("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function he(I){let k=I.target;k.removeEventListener("dispose",he),pn(k)}function pn(I){fr(I),Qt.remove(I)}function fr(I){let k=Qt.get(I).programs;k!==void 0&&(k.forEach(function(j){nt.releaseProgram(j)}),(I.isShaderMaterial||I.isNodeMaterial)&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,k,j,H,W,Tt){k===null&&(k=xe);let Ot=W.isMesh&&W.matrixWorld.determinantAffine()<0,At=Hy(I,k,j,H,W);_t.setMaterial(H,Ot);let Nt=j.index,Jt=1;if(H.wireframe===!0){if(Nt=V.getWireframeAttribute(j),Nt===void 0)return;Jt=2}let re=j.drawRange,we=j.attributes.position,zt=re.start*Jt,_e=(re.start+re.count)*Jt;Tt!==null&&(zt=Math.max(zt,Tt.start*Jt),_e=Math.min(_e,(Tt.start+Tt.count)*Jt)),Nt!==null?(zt=Math.max(zt,0),_e=Math.min(_e,Nt.count)):we!=null&&(zt=Math.max(zt,0),_e=Math.min(_e,we.count));let on=_e-zt;if(on<0||on===1/0)return;Rt.setup(W,H,At,j,Nt);let Ve,ze=$;if(Nt!==null&&(Ve=C.get(Nt),ze=lt,ze.setIndex(Ve)),W.isMesh)H.wireframe===!0?(_t.setLineWidth(H.wireframeLinewidth*Ce()),ze.setMode(z.LINES)):ze.setMode(z.TRIANGLES);else if(W.isLine){let Gn=H.linewidth;Gn===void 0&&(Gn=1),_t.setLineWidth(Gn*Ce()),W.isLineSegments?ze.setMode(z.LINES):W.isLineLoop?ze.setMode(z.LINE_LOOP):ze.setMode(z.LINE_STRIP)}else W.isPoints?ze.setMode(z.POINTS):W.isSprite&&ze.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))ze.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Gn=W._multiDrawStarts,Bt=W._multiDrawCounts,Kn=W._multiDrawCount,Pe=Nt?C.get(Nt).bytesPerElement:1,bo=Qt.get(H).currentProgram.getUniforms();for(let Vn=0;Vn<Kn;Vn++)bo.setValue(z,"_gl_DrawID",Vn),ze.render(Gn[Vn]/Pe,Bt[Vn])}else if(W.isInstancedMesh)ze.renderInstances(zt,on,W.count);else if(j.isInstancedBufferGeometry){let Gn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Bt=Math.min(j.instanceCount,Gn);ze.renderInstances(zt,on,Bt)}else ze.render(zt,on)};function U1(I,k,j,H){R!==null&&I.isNodeMaterial&&R.setObject(H,I),xt===!0&&tt.setState(I,j,!1),I.transparent===!0&&I.side===pi&&I.forceSinglePass===!1?(I.side=Bn,I.needsUpdate=!0,N0(I,k,H),I.side=Xs,I.needsUpdate=!0,N0(I,k,H),I.side=pi):N0(I,k,H)}this.compile=function(I,k,j=null){j===null&&(j=I),R!==null&&R.renderStart(I,k,j),S=K.get(j),S.init(k),M.push(S),j.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),I!==j&&I.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,xt=tt.init(this.clippingPlanes,Ut),xt===!0&&tt.setGlobalState(this.clippingPlanes,k),R!==null&&bt.render(S.state.shadowsArray,j,k);let H=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Tt=W.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){let At=Tt[Ot];U1(At,j,k,W),H.add(At)}else U1(Tt,j,k,W),H.add(Tt)}),S=M.pop(),R!==null&&R.renderEnd(),H},this.compileAsync=function(I,k,j=null){let H=this.compile(I,k,j);return new Promise(W=>{function Tt(){if(H.forEach(function(Ot){let Nt=Qt.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&H.delete(Ot)}),H.size===0){W(I);return}setTimeout(Tt,10)}ye.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Uh=null;function Gy(I){Uh&&Uh(I)}function F1(){Mo.stop()}function O1(){Mo.start()}let Mo=new Kg;Mo.setAnimationLoop(Gy),typeof self<"u"&&Mo.setContext(self),this.setAnimationLoop=function(I){Uh=I,ct.setAnimationLoop(I),I===null?Mo.stop():Mo.start()},ct.addEventListener("sessionstart",F1),ct.addEventListener("sessionend",O1),this.render=function(I,k){if(k!==void 0&&k.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(I,k);let j=ct.enabled===!0&&ct.isPresenting===!0,H=E!==null&&(Y===null||j)&&E.begin(T,Y);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,k,Y),S=K.get(I,M.length),S.init(k),S.state.textureUnits=se.getTextureUnits(),M.push(S),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Mt.setFromArrayCamera(k):Q.setFromProjectionMatrix(Et,$i,k.reversedDepth),Ut=this.localClippingEnabled,xt=tt.init(this.clippingPlanes,Ut),w=wt.get(I,_.length),w.init(),_.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ot=T.xr.getDepthSensingMesh();Ot!==null&&Fh(Ot,k,-1/0,T.sortObjects)}Fh(I,k,0,T.sortObjects),w.finish(),R!==null&&R.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(kt,Ne),Se=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Se&&Ft.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),xt===!0&&tt.beginShadows();let W=S.state.shadowsArray;if(bt.render(W,I,k),xt===!0&&tt.endShadows(),(H&&E.hasRenderPass())===!1){let Ot=w.opaque,At=w.transmissive;if(S.setupLights(),k.isArrayCamera){let Nt=k.cameras;if(At.length>0)for(let Jt=0,re=Nt.length;Jt<re;Jt++){let we=Nt[Jt];k1(Ot,At,I,we)}Se&&Ft.render(I);for(let Jt=0,re=Nt.length;Jt<re;Jt++){let we=Nt[Jt];B1(w,I,we,we.viewport)}}else At.length>0&&k1(Ot,At,I,k),Se&&Ft.render(I),B1(w,I,k)}Y!==null&&O===0&&(se.updateMultisampleRenderTarget(Y),se.updateRenderTargetMipmap(Y)),H&&E.end(T),I.isScene===!0&&I.onAfterRender(T,I,k),Rt.resetDefaultState(),G=-1,J=null,M.pop(),M.length>0?(S=M[M.length-1],se.setTextureUnits(S.state.textureUnits),xt===!0&&tt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,R!==null&&R.renderEnd()};function Fh(I,k,j,H){if(I.visible===!1)return;if(I.layers.test(k.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(k);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let Ot=k.isArrayCamera?Mt:Q;if(!I.frustumCulled||I.intersectsFrustum(Ot)){H&&Yt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Et);let At=at.update(I),Nt=I.material;Nt.visible&&w.push(I,At,Nt,j,Yt.z,null,k)}}else if(I.isMesh||I.isLine||I.isPoints){let Ot=k.isArrayCamera?Mt:Q;if(!I.frustumCulled||I.intersectsFrustum(Ot)){let At=at.update(I),Nt=I.material;if(H&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Yt.copy(I.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Yt.copy(At.boundingSphere.center)),Yt.applyMatrix4(I.matrixWorld).applyMatrix4(Et)),Array.isArray(Nt)){let Jt=At.groups;for(let re=0,we=Jt.length;re<we;re++){let zt=Jt[re],_e=Nt[zt.materialIndex];_e&&_e.visible&&w.push(I,At,_e,j,Yt.z,zt,k)}}else Nt.visible&&w.push(I,At,Nt,j,Yt.z,null,k)}}}let Tt=I.children;for(let Ot=0,At=Tt.length;Ot<At;Ot++)Fh(Tt[Ot],k,j,H)}function B1(I,k,j,H){let{opaque:W,transmissive:Tt,transparent:Ot}=I;S.setupLightsView(j),xt===!0&&tt.setGlobalState(T.clippingPlanes,j),H&&_t.viewport(q.copy(H)),W.length>0&&Rc(W,k,j),Tt.length>0&&Rc(Tt,k,j),Ot.length>0&&Rc(Ot,k,j),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function k1(I,k,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let zt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Pn(1,1,{generateMipmaps:!0,type:zt?Mr:mi,minFilter:Oo,samples:Math.max(4,ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[H.id],Ot=H.viewport||q;Tt.setSize(Ot.z*T.transmissionResolutionScale,Ot.w*T.transmissionResolutionScale);let At=T.getRenderTarget(),Nt=T.getActiveCubeFace(),Jt=T.getActiveMipmapLevel();T.setRenderTarget(Tt),T.getClearColor(X),ut=T.getClearAlpha(),ut<1&&T.setClearColor(16777215,.5),T.clear(),Se&&Ft.render(j);let re=T.toneMapping;T.toneMapping=zr;let we=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),xt===!0&&tt.setGlobalState(T.clippingPlanes,H),Rc(I,j,H),se.updateMultisampleRenderTarget(Tt),se.updateRenderTargetMipmap(Tt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let _e=0,on=k.length;_e<on;_e++){let Ve=k[_e],{object:ze,geometry:Gn,material:Bt,group:Kn}=Ve;if(Bt.side===pi&&ze.layers.test(H.layers)){let Pe=Bt.side;Bt.side=Bn,Bt.needsUpdate=!0,z1(ze,j,H,Gn,Bt,Kn),Bt.side=Pe,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(se.updateMultisampleRenderTarget(Tt),se.updateRenderTargetMipmap(Tt))}T.setRenderTarget(At,Nt,Jt),T.setClearColor(X,ut),we!==void 0&&(H.viewport=we),T.toneMapping=re}function Rc(I,k,j){let H=k.isScene===!0?k.overrideMaterial:null;for(let W=0,Tt=I.length;W<Tt;W++){let Ot=I[W],{object:At,geometry:Nt,group:Jt}=Ot,re=Ot.material;re.allowOverride===!0&&H!==null&&(re=H),At.layers.test(j.layers)&&z1(At,k,j,Nt,re,Jt)}}function z1(I,k,j,H,W,Tt){R!==null&&W.isNodeMaterial&&R.setObject(I,W),I.onBeforeRender(T,k,j,H,W,Tt),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(T,k,j,H,I,Tt),W.transparent===!0&&W.side===pi&&W.forceSinglePass===!1?(W.side=Bn,W.needsUpdate=!0,T.renderBufferDirect(j,k,H,W,I,Tt),W.side=Xs,W.needsUpdate=!0,T.renderBufferDirect(j,k,H,W,I,Tt),W.side=pi):T.renderBufferDirect(j,k,H,W,I,Tt),I.onAfterRender(T,k,j,H,W,Tt)}function G1(I){let k=0;for(let j of I)j.texture!==null&&k++;return k}function N0(I,k,j){k.isScene!==!0&&(k=xe);let H=Qt.get(I),W=S.state.lights,Tt=S.state.shadowsArray,Ot=W.state.version,At=nt.getParameters(I,W.state,Tt,k,j,S.state.lightProbeGridArray),Nt=nt.getProgramCacheKey(At),Jt=H.programs;H.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let re=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;H.envMap=L.get(I.envMap||H.environment,re),H.envMapRotation=H.environment!==null&&I.envMap===null?k.environmentRotation:I.envMapRotation,Jt===void 0&&(I.addEventListener("dispose",he),Jt=new Map,H.programs=Jt,H.programVariants=new Map);let we=Jt.get(Nt);if(we!==void 0){if(H.currentProgram===we&&H.lightsStateVersion===Ot)return H1(I,At),we}else At.uniforms=nt.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,j,At),I.onBeforeCompile(At,T),we=nt.acquireProgram(At,Nt),Jt.set(Nt,we),H.uniforms=At.uniforms;let zt=H.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=tt.uniform),H1(I,At),H.needsLights=Xy(I),H.lightsStateVersion=Ot,H.needsLights&&(zt.ambientLightColor.value=W.state.ambient,zt.sunLights.value=W.state.sun,zt.sunLightShadows.value=W.state.sunShadow,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.sunShadowMatrix.value=W.state.sunShadowMatrix,zt.sunShadowCascade.value=W.state.sunShadowCascade,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=G1(S.state.lightProbeGridArray),H.currentProgram=we,H.uniformsList=null,we}function Vy(I,k,j,H,W){let Tt=Qt.get(I),Ot=Tt.currentProgram.id+","+H+","+W,At=Tt.programVariants.get(Ot);return At===void 0?(At=N0(I,k,j),Tt.programVariants.set(Ot,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=H,Tt.toneMapping=W),At}function V1(I){if(I.uniformsList===null){let k=I.currentProgram.getUniforms();I.uniformsList=Qa.seqWithValue(k.seq,I.uniforms)}return I.uniformsList}function H1(I,k){let j=Qt.get(I);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Hy(I,k,j,H,W){k.isScene!==!0&&(k=xe),se.resetTextureUnits();let Tt=k.fog,Ot=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,At=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Te.workingColorSpace,Nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Jt=L.get(H.envMap||Ot,Nt),re=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,we=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!j.morphAttributes.position,_e=!!j.morphAttributes.normal,on=!!j.morphAttributes.color,Ve=zr;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ve=T.toneMapping);let ze=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Gn=ze!==void 0?ze.length:0,Bt=Qt.get(H),Kn=S.state.lights;if(xt===!0&&(Ut===!0||I!==J)){let We=I===J&&H.id===G;tt.setState(H,I,We)}let Pe=!1,bo=!1;H.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Kn.state.version||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Jt||H.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==tt.numPlanes||Bt.numIntersection!==tt.numIntersection)||Bt.vertexAlphas!==re||Bt.vertexTangents!==we||Bt.morphTargets!==zt||Bt.morphNormals!==_e||Bt.morphColors!==on||Bt.morphTargetsCount!==Gn||Bt.numLightProbeGrids!==G1(S.state.lightProbeGridArray)?Pe=!0:(Bt.outputColorSpace!==At||Bt.toneMapping!==Ve)&&(bo=!0):(Pe=!0,Bt.__version=H.version);let Vn=Bt.currentProgram;(Pe===!0||bo===!0)&&(Vn=bo===!0?Vy(H,k,W,At,Ve):N0(H,k,W),R&&H.isNodeMaterial&&R.onUpdateProgram(H,Vn,Bt));let Cc=!1,Ls=!1,So=!1,Ee=Vn.getUniforms(),In=Bt.uniforms;if(_t.useProgram(Vn.program)&&(Cc=!0,Ls=!0,So=!0),H.id!==G&&(G=H.id,Ls=!0),Cc||J!==I){_t.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ee.setValue(z,"projectionMatrix",I.projectionMatrix),Ee.setValue(z,"viewMatrix",I.matrixWorldInverse);let Sn=Ee.map.cameraPosition;Sn!==void 0&&Sn.setValue(z,ce.setFromMatrixPosition(I.matrixWorld)),ke.logarithmicDepthBuffer&&Ee.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ee.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),J!==I&&(J=I,Ls=!0,So=!0)}if(Bt.needsLights&&(Kn.state.sunShadowMap.length>0&&Ee.setValue(z,"sunShadowMap",Kn.state.sunShadowMap,se),Kn.state.directionalShadowMap.length>0&&Ee.setValue(z,"directionalShadowMap",Kn.state.directionalShadowMap,se),Kn.state.spotShadowMap.length>0&&Ee.setValue(z,"spotShadowMap",Kn.state.spotShadowMap,se),Kn.state.pointShadowMap.length>0&&Ee.setValue(z,"pointShadowMap",Kn.state.pointShadowMap,se)),W.isSkinnedMesh){Ee.setOptional(z,W,"bindMatrix"),Ee.setOptional(z,W,"bindMatrixInverse");let We=W.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ee.setValue(z,"boneTexture",We.boneTexture,se))}W.isBatchedMesh&&(Ee.setOptional(z,W,"batchingTexture"),Ee.setValue(z,"batchingTexture",W._matricesTexture,se),Ee.setOptional(z,W,"batchingIdTexture"),Ee.setValue(z,"batchingIdTexture",W._indirectTexture,se),Ee.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&Ee.setValue(z,"batchingColorTexture",W._colorsTexture,se));let hr=j.morphAttributes;if((hr.position!==void 0||hr.normal!==void 0||hr.color!==void 0)&&U.update(W,j,Vn),(Ls||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,Ee.setValue(z,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(In.envMapIntensity.value=k.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=lw()),Ls){if(Ee.setValue(z,"toneMappingExposure",T.toneMappingExposure),Bt.needsLights&&Wy(In,So),Tt&&H.fog===!0&&vt.refreshFogUniforms(In,Tt),vt.refreshMaterialUniforms(In,H,ht,gt,S.state.transmissionRenderTarget[I.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let We=v,Sn=0;for(let Dr of S.state.lightProbeGridArray)Dr.texture!==null&&(We.textures[Sn]=Dr.texture,We.min[Sn]=Dr.boundingBox.min,We.max[Sn]=Dr.boundingBox.max,We.resolution[Sn]=Dr.resolution,We.intensity[Sn]=Dr.intensity,Sn++);for(let Dr in We)We[Dr].length=Sn;In.probesSH.value=We.textures,In.probesMin.value=We.min,In.probesMax.value=We.max,In.probesResolution.value=We.resolution,In.probesIntensity.value=We.intensity}Qa.upload(z,V1(Bt),In,se)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qa.upload(z,V1(Bt),In,se),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ee.setValue(z,"center",W.center),Ee.setValue(z,"modelViewMatrix",W.modelViewMatrix),Ee.setValue(z,"normalMatrix",W.normalMatrix),Ee.setValue(z,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let We=H.uniformsGroups;for(let Sn=0,Dr=We.length;Sn<Dr;Sn++){let X1=We[Sn];Pt.update(X1,Vn),Pt.bind(X1,Vn)}}return Vn}function Wy(I,k){I.ambientLightColor.needsUpdate=k,I.sunLights.needsUpdate=k,I.sunLightShadows.needsUpdate=k,I.directionalLights.needsUpdate=k,I.directionalLightShadows.needsUpdate=k,I.pointLights.needsUpdate=k,I.pointLightShadows.needsUpdate=k,I.spotLights.needsUpdate=k,I.spotLightShadows.needsUpdate=k,I.rectAreaLights.needsUpdate=k,I.hemisphereLights.needsUpdate=k}function Xy(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(I,k,j){let H=Qt.get(I);H.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Qt.get(I.texture).__webglTexture=k,Qt.get(I.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,k){let j=Qt.get(I);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(I,k=0,j=0){Y=I,B=k,O=j;let H=null,W=!1,Tt=!1;if(I){let At=Qt.get(I);if(At.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,At.__webglFramebuffer),q.copy(I.viewport),et.copy(I.scissor),St=I.scissorTest,_t.viewport(q),_t.scissor(et),_t.setScissorTest(St),G=-1;return}else if(At.__webglFramebuffer===void 0)se.setupRenderTarget(I);else if(At.__hasExternalTextures)se.rebindTextures(I,Qt.get(I.texture).__webglTexture,Qt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let re=I.depthTexture;if(At.__boundDepthTexture!==re){if(re!==null&&Qt.has(re)&&(I.width!==re.image.width||I.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(I)}}let Nt=I.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Jt=Qt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?H=Jt[k][j]:H=Jt[k],W=!0):I.samples>0&&se.useMultisampledRTT(I)===!1?H=Qt.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?H=Jt[j]:H=Jt,q.copy(I.viewport),et.copy(I.scissor),St=I.scissorTest}else q.copy(qt).multiplyScalar(ht).round(),et.copy(le).multiplyScalar(ht).round(),St=Me;if(j!==0&&(H=P),_t.bindFramebuffer(z.FRAMEBUFFER,H)&&_t.drawBuffers(I,H),_t.viewport(q),_t.scissor(et),_t.setScissorTest(St),W){let At=Qt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,j)}else if(Tt){let At=k;for(let Nt=0;Nt<I.textures.length;Nt++){let Jt=Qt.get(I.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,Jt.__webglTexture,j,At)}}else if(I!==null&&j!==0){let At=Qt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,j)}G=-1};function W1(I){let k=Qt.get(I);return(k.__readFormat!==I.format||k.__readType!==I.type)&&(k.__readFormat=I.format,k.__readType=I.type,k.__formatReadable=ke.textureFormatReadable(I.format),k.__typeReadable=ke.textureTypeReadable(I.type)),k}this.readRenderTargetPixels=function(I,k,j,H,W,Tt,Ot,At=0){if(!(I&&I.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Jt=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);try{let re=I.textures[At],we=re.format,zt=re.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let _e=W1(re);if(_e.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=I.width-H&&j>=0&&j<=I.height-W&&z.readPixels(k,j,H,W,pt.convert(we),pt.convert(zt),Tt)}finally{_t.bindFramebuffer(z.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(I,k,j,H,W,Tt,Ot,At=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(k>=0&&k<=I.width-H&&j>=0&&j<=I.height-W){let Jt=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let re=I.textures[At],we=re.format,zt=re.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let _e=W1(re);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,on),z.bufferData(z.PIXEL_PACK_BUFFER,Tt.byteLength,z.STREAM_READ),z.readPixels(k,j,H,W,pt.convert(we),pt.convert(zt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(z.READ_FRAMEBUFFER,Jt);let Ve=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vg(z,Ve,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,on),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Tt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(on),z.deleteSync(Ve),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,k=null,j=0){let H=Math.pow(2,-j),W=Math.floor(I.image.width*H),Tt=Math.floor(I.image.height*H),Ot=k!==null?k.x:0,At=k!==null?k.y:0;se.setTexture2D(I,0),_t.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ot,At,W,Tt),_t.unbindTexture()},this.copyTextureToTexture=function(I,k,j=null,H=null,W=0,Tt=0){let Ot,At,Nt,Jt,re,we,zt,_e,on,Ve=I.isCompressedTexture?I.mipmaps[Tt]:I.image;if(j!==null)Ot=j.max.x-j.min.x,At=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Jt=j.min.x,re=j.min.y,we=j.isBox3?j.min.z:0;else{let Ee=Math.pow(2,-W);Ot=Math.floor(I.width*Ee),At=Math.floor(I.height*Ee),I.isDataArrayTexture?Nt=Ve.depth:I.isData3DTexture?Nt=Math.floor(Ve.depth*Ee):Nt=1,Jt=0,re=0,we=0}H!==null?(zt=H.x,_e=H.y,on=H.z):(zt=0,_e=0,on=0);let ze=pt.convert(k.format),Gn=pt.convert(k.type),Bt;k.isData3DTexture?(se.setTexture3D(k,0),Bt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(se.setTexture2DArray(k,0),Bt=z.TEXTURE_2D_ARRAY):(se.setTexture2D(k,0),Bt=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Kn=_t.getParameter(z.UNPACK_ROW_LENGTH),Pe=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),bo=_t.getParameter(z.UNPACK_SKIP_PIXELS),Vn=_t.getParameter(z.UNPACK_SKIP_ROWS),Cc=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Ve.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ve.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Jt),_t.pixelStorei(z.UNPACK_SKIP_ROWS,re),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,we);let Ls=I.isDataArrayTexture||I.isData3DTexture,So=k.isDataArrayTexture||k.isData3DTexture;if(I.isDepthTexture){let Ee=Qt.get(I),In=Qt.get(k),hr=Qt.get(Ee.__renderTarget),We=Qt.get(In.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,hr.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Sn=0;Sn<Nt;Sn++)Ls&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.get(I).__webglTexture,W,we+Sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.get(k).__webglTexture,Tt,on+Sn)),z.blitFramebuffer(Jt,re,Jt+Ot,re+At,zt,_e,zt+Ot,_e+At,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||I.isRenderTargetTexture||Qt.has(I)){let Ee=Qt.get(I),In=Qt.get(k);_t.bindFramebuffer(z.READ_FRAMEBUFFER,N),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let hr=0;hr<Nt;hr++)Ls?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.__webglTexture,W,we+hr):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,W),So?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,In.__webglTexture,Tt,on+hr):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,In.__webglTexture,Tt),W!==0?z.blitFramebuffer(Jt,re,Jt+Ot,re+At,zt,_e,zt+Ot,_e+At,z.COLOR_BUFFER_BIT,z.NEAREST):So?z.copyTexSubImage3D(Bt,Tt,zt,_e,on+hr,Jt,re,Ot,At):z.copyTexSubImage2D(Bt,Tt,zt,_e,Jt,re,Ot,At);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else So?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Bt,Tt,zt,_e,on,Ot,At,Nt,ze,Gn,Ve.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,Tt,zt,_e,on,Ve.width,Ve.height,Nt,ze,Ve.data):z.texSubImage3D(Bt,Tt,zt,_e,on,Ot,At,Nt,ze,Gn,Ve):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Tt,zt,_e,Ot,At,ze,Gn,Ve.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Tt,zt,_e,Ve.width,Ve.height,ze,Ve.data):z.texSubImage2D(z.TEXTURE_2D,Tt,zt,_e,Ot,At,ze,Gn,Ve);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Kn),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,bo),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Vn),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,Cc),Tt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Bt),_t.unbindTexture()},this.initRenderTarget=function(I){Qt.get(I).__webglFramebuffer===void 0&&se.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?se.setTextureCube(I,0):I.isData3DTexture?se.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?se.setTexture2DArray(I,0):se.setTexture2D(I,0),_t.unbindTexture()},this.resetState=function(){B=0,O=0,Y=null,_t.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Ye=n=>(t,e,i,r=10333109,s=2,o=.014)=>{let a=new Xa(t.map(p=>new it(...p))),l=i-2*o,c=new Sl(a,{depth:l,bevelEnabled:!0,bevelSegments:1,bevelSize:o,bevelThickness:o});c.computeBoundingBox();let{min:u,max:f}=c.boundingBox,d=c.attributes.uv,h=c.attributes.position;for(let p=0;p<h.count;p++){let m=(h.getX(p)-u.x)/(f.x-u.x),x=(h.getY(p)-u.y)/(f.y-u.y),g=(h.getZ(p)-u.z)/(f.z-u.z),y=Math.abs(c.attributes.normal.getZ(p))>.8;d.setXY(p,y?m:(m+x)*.5,y?x:g)}n.put(c,0,0,e-l/2,1,1,1,r,void 0,s)};var rt=(n,t)=>({x:n,y:t}),Zt=(n,t,e)=>Math.max(t,Math.min(e,n)),js=n=>rt(n%64+.5,Math.floor(n/64)+.5),Ie=n=>Math.floor(n.x)+64*Math.floor(n.y),Ct=(n,t)=>Math.hypot(t.x-n.x,t.y-n.y),oe=n=>()=>(n=n*16807%2147483647)/2147483647,Le=[rt(10.5,28.5),rt(53.5,28.5)],xi=[rt(5.4,23.6),rt(58.6,23.6)],Js=[rt(38,10),rt(26,30)];var Go=[[0,30,64,30],[4,10,60,10],[18,0,18,44],[46,0,46,44],[0,38,64,38]],Oi=(n,t)=>n>=29&&n<35&&!(t>=8&&t<12||t>=27&&t<33),xs=[[7,14,6,3],[11,17,4,2],[20.5,17,3,6],[24,21,4,2],[25,4,5,2],[26,36,4,2],[5,35,3,2],[12,40,5,1.8],[4,5,4,2],[13,4,4,2],[9,20,4,2]].flatMap(([n,t,e,i],r)=>[0,1].map(s=>({x:s?64-n:n,y:t,w:e,h:i,i:r}))),Hl=(n,t,e=0)=>Math.abs(n.x-t.x)<t.w/2+e&&Math.abs(n.y-t.y)<t.h/2+e,u2=n=>Array.from({length:2816},(t,e)=>{let i=js(e),{x:r,y:s}=i;return r>=29&&r<35?Oi(r,s)?2:4:n.some(o=>Hl(i,o))||r<1.1||r>62.9||s<1.1||s>42.9?3:Go.some(([o,a,l,c])=>r>=o-1.51&&r<=l+1.51&&s>=a-1.51&&s<=c+1.51)?1:0}),Xr={tiles:u2(xs),ore:xi,posts:Js,blocks:xs},c2=xs.filter(n=>n.i!==10),cw={tiles:u2(c2),ore:xi,posts:Js,blocks:c2},Bi=n=>n==="port-before-annex"?cw:Xr;function f2(n,t){n.map||xs.some(e=>e.i===10&&n.all.some(i=>{let r=t[i.type];return i.hp>0&&!r.fly&&Hl(i,e,r.house?r.rad:0)}))&&(n.map="port-before-annex",n.rev++)}var gp=n=>n.cargo?Zt(1-((n.dump||0)-.32)*4,0,1):Zt((n.work||0)/3.3,0,1);function uw({put:n}){let t=oe(391);for(let e=0;e<5;e++)for(let i=0;i<7;i++){let r=(i-3)/3,s=(e-2)/2,o=new qn(1,0),a=.117+t()*.048,l=.31+.21*(1-Math.min(1,r*r+s*s))+.13*t();n(o,-.391+r*.578+(t()-.5)*.042,l-.183,s*.428,a*1.18,.173+t()*.039,a,[6574910,10846021,5457209,8285260,5785142][Math.floor(t()*5)],[t()*.6,t()*2,t()*.8],0)}for(let e=0;e<16;e++){let i=new Tl(1,0),r=t()-.5,s=t()-.5;n(i,-.4+r,.54-.47*(r*r+s*s),s*.72,.065,.071,.075,16758326,[t(),t(),t()],-2)}}var Ks=12026440,$s=7882030,Wo=9400137,Ho=4732972,zf=11511452,fw=2306363,Vo=1513504,ki=4933961,pp=9012358,Qs=[-1,1],hw=[-1.168,-.602,-.038,.546,1.133],Gf=.282,mp=-1.218;function xp({put:n,box:t,rod:e}){let i=[[.14,-.125],[.241,-.134],[.294,-.112],[.313,-.082],[.313,.082],[.294,.112],[.256,.137],[.217,.139],[.185,.121],[.145,.114]],r=new yr(i.map(([o,a])=>new it(o,a)),26);r.rotateX(Math.PI/2),n(r,0,0,0,1,1,1,2433573,void 0,1);let s=(o,a,l,c,u=l,f=18)=>e([0,0,o],[0,0,a],l,c,u,1,f);s(-.122,.117,.169,ki,.178),s(.113,.13,.172,Wo,.177),s(.13,.139,.146,Ho,.142),s(.14,.156,.082,Wo,.069),s(.156,.172,.054,ki,.05,8);for(let o=0;o<22;o++){let a=Math.PI*o/11,l=Math.cos(a),c=Math.sin(a);for(let u of Qs){let f=a+u*.039;t(.314*Math.cos(f),.314*Math.sin(f),.064*u,.04,.063,.132,o%4?2696746:3551540,1,[0,0,f]),t(.288*Math.cos(f),.288*Math.sin(f),.12*u,.055,.055,.036,3025194,1,[0,0,f])}o%2===0&&(t(.115*l,.115*c,.141,.033,.042,.014,Vo,1,[0,0,a]),t(.08*l,.08*c,.156,.018,.018,.016,pp,-1,[0,0,a]))}}function dw(n){let{box:t,rod:e,led:i}=n,r=Ye(n);r([[-.154,.084],[-.105,-.065],[1.542,-.057],[1.757,.468],[1.636,.495],[1.43,.049],[.06,.052],[-.116,.171]],0,1.393,$s,0),t(.708,.05,0,1.48,.041,1.286,ki,1);for(let s of Qs){let o=.676*s;r([[-.254,.49],[-.111,.049],[.034,-.056],[1.48,-.056],[1.757,.484],[1.617,.542],[-.22,.538]],o,.122,$s,0,.018),r([[-.263,.482],[-.222,.575],[1.69,.58],[1.811,.501],[1.726,.47]],.7*s,.157,Ks,0),r([[-.147,.094],[.06,-.069],[1.52,-.061],[1.589,.078]],.719*s,.112,Ks,0),t(.73,.569,.7*s,1.99,.044,.145,Wo,1);for(let a=0;a<6;a++){let l=-.086+a*.315;r([[l-.099,.455],[l+.024,.063],[l+.101,.063],[l+.019,.46]],.748*s,.087,Ks,0,.009),t(l+.038,.123,.799*s,.072,.043,.018,Ho,1),t(l-.041,.423,.796*s,.047,.014,.013,zf),(a===0||a===5)&&i(l,.515,.782*s,.106,.027,.015,16755515)}e([0,0,.66*s],[0,0,.825*s],.069,Ho,.063,1,14),e([0,0,.824*s],[0,0,.84*s],.041,Wo,.035,0,12)}}function pw({box:n,led:t}){n(0,-.223,0,.076,.447,1.29,$s,0);for(let e=-3;e<=3;e++)n(-.049,-.209,.178*e,.054,.411,.043,Ks,0);for(let e of Qs)t(-.051,-.112,e*.517,.019,.067,.122,16065041)}function h2(n,t,e){let{group:i,box:r,rod:s,tube:o,led:a}=n,l=Ye(n);r(.063,.484,0,2.79,.271,.994,ki,1);for(let u=0;u<5;u++){let f=hw[u];s([f,Gf,-.689],[f,Gf,.689],.079,Ho,.079,1,10);for(let d of Qs)e(i,"tire"+u+":"+d,t("truck:tire",xp),f,Gf,d*.671),i.children.at(-1).scale.set(.821,.824,1.04),d<0&&(i.children.at(-1).rotation.y=Math.PI)}e(i,"skip",t("truck:bed",dw),mp,.771,0);let c=i.children.at(-1);e(c,"gate",t("truck:gate",pw),-.16,.5,0),e(c,"ore",t("rocks",uw),-mp,.243,0);for(let u of Qs)r(-.003,.657,u*.478,2.728,.105,.13,Ho,1),r(.976,.737,u*.687,.994,.094,.353,Ks,0),r(.971,.687,u*.679,.967,.026,.304,ki,1),r(-1.407,.453,u*.662,.054,.553,.312,Vo,1,[0,0,-.087]),r(-1.425,.533,u*.667,.066,.079,.297,Ho,1),a(-1.463,.549,u*.668,.024,.058,.221,15606802),s([-.008,.526,u*.437],[.341,.703,u*.437],.047,pp,.024,1);l([[.473,.754],[.645,.717],[1.387,.731],[1.363,1.057],[1.155,1.169],[.555,1.089]],0,1.26,Ks,0,.027),l([[.703,1.09],[.787,1.485],[1.246,1.436],[1.353,1.117]],0,1.08,fw,1),l([[.657,1.466],[.683,1.511],[1.312,1.489],[1.37,1.415]],0,1.303,Ks,0),r(1.398,.92,0,.064,.549,.974,Vo,1),r(1.445,.904,0,.039,.493,.912,2564904,1);for(let u=0;u<12;u++)r(1.472,.674+u*.041,0,.028,.019,.884,ki,1);for(let u=-2;u<=2;u++)r(1.486,.899,.193*u,.022,.519,.015,3551796,1);r(1.423,.548,0,.163,.172,1.496,pp,1),r(1.503,.538,0,.043,.129,1.372,Vo,1);for(let u=-4;u<=4;u++)r(1.528,.534,u*.146,.021,.097,.076,ki,0,[.49,0,0]);for(let u of Qs){let f=u*.651;r(1.413,.999,f,.157,.251,.372,$s,0),r(1.5,1.008,f,.032,.187,.313,ki,1);for(let d of Qs)r(1.522,1.009,f+.073*d,.036,.128,.126,zf,1),a(1.55,1.012,f+.073*d,.023,.096,.097,16768407);r(1.442,.824,f,.058,.048,.254,ki,1);for(let d=-1;d<2;d++)r(1.314,1.28,.262*(d+1)*u,.053,.381,.033,$s,0,[0,0,.295]);s([1.367,1.146,u*.083],[1.337,1.313,u*.419],.012,Vo),r(.991,1.286,.552*u,.054,.349,.052,$s,0),r(.962,1.079,.581*u,.692,.058,.074,Ks,0),r(.918,.915,.646*u,.446,.253,.038,$s,0),r(.997,.997,.686*u,.117,.034,.03,Vo);for(let d of[.573,.952,1.305])s([d,.779,.814*u],[d,1.156,.814*u],.015,Wo),r(d,.819,.817*u,.051,.059,.052,$s,0);s([.561,1.166,.814*u],[1.314,1.166,.814*u],.016,zf),s([1.054,1.121,.617*u],[1.157,1.344,.838*u],.014,ki),r(1.157,1.36,.858*u,.053,.157,.106,Vo,1);for(let d of[.638,.814])s([d,.79,.852*u],[d,.14,.909*u],.017,Wo);for(let d=0;d<5;d++)r(.728,.138+d*.136,(.905-d*.011)*u,.211,.026,.071,zf,0);o(.568,1.187,u*.599,.047,.67,ki,.049,10,1),o(.568,1.321,u*.599,.06,.298,Wo,.061,10,1),s([.568,1.513,u*.599],[.459,1.611,u*.599],.048,Ho,.044,1),r(.884,1.535,.444*u,.093,.036,.122,ki,1),a(.884,1.583,.444*u,.065,.054,.078,16750865)}r(1.166,1.515,0,.104,.039,.838,ki,1);for(let u=-2;u<=2;u++)a(1.218,1.533,u*.172,.045,.052,.104,16769969)}function yp(n,t,e,i=0,r=0){let s=.58*Math.sin(Math.PI*Zt(i,0,1))**2,o=n.getObjectByName("skip"),a=o.getObjectByName("gate"),l=o.getObjectByName("ore");o.rotation.z=s,a.rotation.z=.25-s*1.57,l.visible=e>.005,l.scale.y=e,l.position.x=-mp-.22*s,n.position.y=0;for(let c=0;c<5;c++)for(let u of Qs){let f=n.getObjectByName("tire"+c+":"+u);f.rotation.order="YXZ",f.rotation.y=(u<0?Math.PI:0)+(c>2?r*(c===4?1:.6):0),f.rotation.z=-u*t/Gf}}function d2(n,t){let e=n.userData.wheelTravel??={x:t.x,y:t.y,distance:0};e.distance+=Math.hypot(e.x-t.x,e.y-t.y),e.x=t.x,e.y=t.y;let i=n.rotation.y+t.angle;yp(n,e.distance,gp(t),t.dump||0,t.walk?Zt(-Math.sin(i)*.5,-.36,.36):0)}var It=[{name:"北境联军",code:"NORTH",hue:"#ffc15c",resource:"合金",tag:"护住矿线，用炮火开路",deploy:"展开基地",seed:"移动指挥车",skill:"天穹齐射",tip:"视野内延迟 2 秒落弹，重创建筑与密集敌军",requires:"tech",color:16756274},{name:"零号研究所",code:"HELIX",hue:"#77ebff",resource:"算力",tag:"维持电网，让火力失效",deploy:"接入智核",seed:"休眠智核",skill:"静电封锁",tip:"切断目标区域电力，令敌军失能 8 秒",requires:"tech",color:4316927},{name:"感染群落",code:"FEVER",hue:"#ff8269",resource:"血肉",tag:"吞噬战场，唤起下一波尸潮",deploy:"唤醒尸群",seed:"源患者",skill:"尸潮奔袭",tip:"消耗 60 狂躁，从最近的巢区召来尸潮，现有同伴狂奔",requires:"choir",color:16729382}],mt={},qr=[[],[],[]];function p2(n,t,e,i,r,s,o,a,l,c){let u={id:n+t,side:n,key:t,name:e,cost:i,time:r,hp:s,rad:o,needs:a?a.split(" "):[],tip:l,slot:qr[n].length,speed:0,power:0,...c};mt[u.id]=u,qr[n].push(u)}var Ln=(n,t,e,i,r,s,o,a,l,c,u={})=>p2(n,t,e,i,r,s,o,l,c,{house:!0,power:a,...u}),Dn=(n,t,e,i,r,s,o,a,l,c,u={})=>p2(n,t,e,i,r,s,o,l,c,{factory:l.split(" ")[0],speed:a,body:o<.52?"inf":"armor",count:1,...u}),ys={};function Nn(n,t,e,i,r,s,o={}){return ys[n]={name:t,damage:e,reach:i,cd:r,kind:s,...o},{gun:n}}var mw=Nn("mg","双联机枪",11,7,.23,"bullet",{soft:1.45,aa:!0}),m2=Nn("rifle","突击步枪",14,5.6,.56,"bullet",{soft:1.32,aa:!0}),g2=Nn("pulse","脉冲步枪",19,6,.65,"laser",{aa:!0}),gw=Nn("arc","电弧线圈",41,7,1.34,"arc",{chain:3,aa:!0}),x2=Nn("claw","传染撕咬",16,.53,.69,"bite",{virus:!0}),y2=Nn("spit","腐蚀唾液",32,7,1.32,"acid",{acid:!0,aa:!0,velocity:13});Ln(0,"hq","战地指挥部",0,4,2650,2.02,0,"","展开装甲车体，升起指挥塔。解锁燃气电厂。",m2);Ln(0,"grid","燃气电厂",150,6,680,1.23,85,"hq","接通 85 电力，解锁野战兵营。");Ln(0,"camp","野战兵营",185,7,760,1.42,-8,"grid","训练先锋步枪兵。装甲车间完工后增训猎车兵。");Dn(0,"inf","先锋步枪兵",65,4,112,.35,3.25,"camp","快速占点，小队齐射可拦截无人机。",m2);Ln(0,"mine","精炼厂",235,8,850,1.56,-12,"camp grid","建在琥珀矿附近。完工后在这里生产矿车。");Dn(0,"truck","重载矿车",155,6,410,.73,3.3,"mine","五轴轮式矿车，每趟卸下 100 合金。出厂即可解锁车间，不必等首趟卸货。",{miner:!0});Ln(0,"tower","机枪堡",185,8,630,1.03,-12,"camp grid","守桥和矿线。装甲车间建成后，可在最近的机枪堡前部署一道燃烧带。",mw);Ln(0,"plant","装甲车间",365,12,1170,1.85,-20,"mine camp truck","解锁坦克、兵营猎车兵和机枪堡燃烧封锁。");Dn(0,"at","猎车兵",140,6,100,.37,2.91,"camp plant","肩射导弹对空、反甲，避开近身尸群。",Nn("rocket","猎隼导弹",77,8.5,2.6,"missile",{hard:1.86,velocity:15,aa:!0}));Dn(0,"tank","砾岩坦克",315,11,620,.91,2.8,"plant","重型履带装甲。爆破弹击散密集地面部队。",Nn("shell","滑膛炮",95,7.6,2.2,"shell",{splash:1.85,hard:1.24,velocity:23}));Ln(0,"tech","火控中心",420,14,923,1.48,-25,"plant grid","校准榴弹炮，解锁长弓自行炮和天穹齐射。");Dn(0,"arty","长弓自行炮",390,14,285,.88,2.25,"plant tech","攻城主力，需步兵掩护。近身 3 格内无法开炮。",Nn("how","远程榴弹炮",146,13,4.3,"lob",{splash:2.7,min:3,structure:1.7,velocity:10}));Ln(1,"hq","中央智核",0,4,2090,2,0,"","建立研究网络，接通后可修建聚变堆。",g2);Ln(1,"grid","聚变堆",155,6,595,1.28,82,"hq","供能 82。在线时，所有部队脱战 5 秒开始回盾。");Ln(1,"mine","光子阵列",250,7,720,1.36,-9,"grid","把富余电力转为算力。重复建设收益递减。");Ln(1,"camp","打印站",190,7,730,1.46,-11,"mine","打印合成人，与机港联合制造切割机甲。");Dn(1,"inf","脉冲卫士",80,4,100,.35,3.55,"camp","反步兵与对空。受伤时撤退等待回盾。",g2);Ln(1,"tower","电弧塔",235,8,605,1,-18,"camp grid","余电达到 18 时，6 格内出现 5 个地面目标会自动放电，减速敌军并给附近友军补盾。8 格内双塔联动对步兵放电伤害从 44 升至 84。冷却 23 秒。",gw);Ln(1,"air","无人机港",340,11,920,1.76,-22,"mine camp","生产无人机，解锁打印站重型机甲。");Dn(1,"drone","蜂鸟无人机",135,5,127,.51,6.3,"air","飞越河道偷袭矿车。避免正面接近防空。",{...Nn("beam","双束激光",16,5.8,.62,"laser",{aa:!0}),fly:!0,body:"air"});Ln(1,"tech","量子实验室",410,13,920,1.47,-26,"air camp","解锁霜线专员、引力投射车、静电封锁。");Dn(1,"frost","霜线专员",145,6,98,.37,3.16,"camp tech","低温雾团减速，阻断快速冲锋。",Nn("ice","冻雾发射器",25,7.1,1.25,"ice",{splash:2.2,chill:3,aa:!0}));Dn(1,"mech","切割机甲",310,11,420,.84,3.15,"camp air","持续光束切开车体和建筑。",Nn("cut","相位切割器",37,7.4,.64,"laser",{structure:1.45,hard:1.35}));Dn(1,"orb","引力投射车",365,13,290,.85,2.6,"air tech","引力弹聚拢地面敌人，配合电弧塔。",Nn("orb","坍缩弹",111,11.8,3.52,"orb",{splash:3,pull:!0,velocity:12}));Ln(2,"hq","感染源",0,4,2480,2.06,0,"","唤醒身边的行尸。尸群可以感染人类并夺取聚集区。",y2);Dn(2,"inf","游荡尸群",85,6,80,.32,3.2,"hq","每次唤醒 4 人。撕咬感染，染疫的人类步兵死亡时转化。",{...x2,count:4});Ln(2,"pit","腐化坑",145,6,740,1.35,0,"hq","分解血肉，并吞噬周围 14 格内的遗骸。");Dn(2,"runner","疾行者",102,5,99,.34,5.15,"pit","每次唤醒 2 人。自动扑击步兵和矿车，命中后减速。侧移可躲，冰冻或失能可打断。",{...Nn("tear","撕裂扑击",24,.59,.65,"bite",{virus:!0}),count:2});Ln(2,"choir","尖啸巢",240,9,840,1.52,0,"pit","积攒狂躁，达到 60 点时可指定尸潮奔袭方向。");Dn(2,"howl","尖啸者",140,6,145,.4,3.6,"choir","6 格内移速和攻速提高 25%。单选后消耗 20 狂躁，解除范围内减速并奔袭 4 秒。冷却 24 秒，无法解除失能。",x2);Dn(2,"spit","喷吐者",96,5,106,.4,3.46,"pit choir","向空中和地面喷吐酸液，使目标承伤提高 35%。",y2);Dn(2,"bomb","膨爆者",127,6,139,.48,4.7,"choir","扑入敌阵自爆。用于打破紧密防守。",Nn("boom","膨爆",230,.64,1,"fire",{splash:2.6,suicide:!0}));Ln(2,"forge","血肉熔炉",385,12,1020,1.8,0,"pit choir","孵化大型变异体，配合控点可唤醒暴君。");Dn(2,"brute","破门者",236,8,610,.74,3.14,"forge","盾臂正面抵消 55% 枪弹、坦克炮和榴弹伤害，耐燃烧。用重拳摧毁机枪堡，注意侧翼的猎车兵。",Nn("maul","破门重拳",81,.93,1.4,"bite",{structure:2.1,splash:1.18}));Dn(2,"gas","携疫者",225,8,241,.5,3.05,"choir forge","远程扩散疫病，染疫步兵死亡转化。",Nn("virus","疫雾",46,8.4,2.25,"acid",{splash:2.45,virus:!0,velocity:12,aa:!0}));Dn(2,"rex","暴君",490,17,1270,1.05,2.8,"forge post","需要占领聚集区。正面抵消 35% 枪炮伤害，耐燃烧。巨力震地使敌人减速。",Nn("crusher","震地",121,1.23,1.5,"bite",{splash:2,chill:2}));mt["2brute"].guard=.55;mt["2rex"].guard=.35;var to=(n,t)=>t==="post"?"占领一处聚集区":It[n].milestones?.[t]?.name??mt[n+t].name,_2=[["hq","grid","camp","inf","mine","truck","plant","tank","tech","arty"],["hq","grid","mine","camp","inf","air","drone","mech","grid2","tech","orb"],["hq","pit","runner","choir","spit","wave","forge","brute","post","rex"]];Object.assign(It[0],{atlas:"north",meter:v2,summary:n=>"矿车卸货 "+n.truckLoads+" 次",portrait:"inf",start:1350,limit:70,cooldown:82,rule:"artillery",plan:["grid","camp","mine","truck","plant","tower","grid","tech"],policy:["inf","tank","at","arty","tank","inf","at","tank"]});Object.assign(It[1],{atlas:"lab",meter:v2,summary:n=>"累计算力 "+Math.floor(n.income),portrait:"inf",start:1350,limit:70,cooldown:69,rule:"pulse",shield:!0,plan:["grid","mine","camp","air","grid","tower","tech"],policy:["inf","drone","mech","frost","orb","mech","drone"]});Object.assign(It[2],{atlas:"horde",meter:({team:n})=>({name:"狂躁",value:Math.floor(n.fury)}),summary:n=>"发动 "+n.waves+" 波尸潮　同化 "+n.converted+" 人　回收 "+n.reclaimed+" 具遗骸　扑击命中 "+(n.tackles||0)+" / "+(n.leaps||0),skillCost:"60",portrait:"runner",start:565,limit:110,cooldown:52,rule:"horde",swarm:!0,plan:["pit","choir","forge","pit"],policy:["inf","runner","spit","brute","spit","bomb","gas","rex","howl","inf"]});function v2({on:n,supply:t,load:e}){return{name:"电",value:t,max:e,alert:!n}}function M2(n){let t=It[n.team.side];return[{name:t.resource,value:Math.floor(n.team.money)},t.meter?.(n),{name:"军",value:n.pop,max:n.limit}].filter(Boolean)}var b2=new WeakMap;function vp(n){let t=b2.get(n);if(t?.rev===n.rev)return t;let e=Bi(n.map),i=new Uint8Array(2816);for(let s of n.all)if(mt[s.type].house&&s.hp>0){let o=mt[s.type].rad;for(let a=Math.max(0,Math.floor(s.x-o));a<=s.x+o&&a<64;a++)for(let l=Math.max(0,Math.floor(s.y-o));l<=s.y+o&&l<44;l++)(a+.5-s.x)**2+(l+.5-s.y)**2<o*o&&(i[a+l*64]=1)}let r={tiles:e.tiles,block:i,rev:n.rev};return b2.set(n,r),r}function eo(n,t,e){if(e<0||e>=2816)return!1;if(t.fly)return!0;if(n.block[e])return!1;let i=n.tiles[e];return t.boat?i===2||i===4:i!==3&&i!==5&&(i!==2||t.amph)}function zi(n,t,e){return e.x>0&&e.x<64&&e.y>0&&e.y<44&&eo(vp(n),t,Ie(e))}function Xl(n,t,e,i=10){if(zi(n,t,e))return rt(e.x,e.y);for(let r=.7;r<=i;r+=.65)for(let s=0;s<6.28;s+=.6/r){let o=rt(e.x+r*Math.cos(s),e.y+r*Math.sin(s));if(zi(n,t,o))return o}}var Mp=2816,_p=new Int32Array(Mp),Wl=new Float32Array(Mp),Vf=new Uint8Array(Mp),xw=[1,-1,64,-64,65,-63,63,-65];function yw(n,t,e){let i=n.length;for(;i>0&&n[i-1>>1][1]>e;)n[i]=n[i-1>>1],i=i-1>>1;n[i]=[t,e]}function _w(n){let t=n[0][0],e=n.pop();if(n.length){let i=0;for(;i*2+1<n.length;){let r=i*2+1;if(r+1<n.length&&n[r+1][1]<n[r][1]&&r++,e[1]<=n[r][1])break;n[i]=n[r],i=r}n[i]=e}return t}function vw(n,t,e,i=.35){let r=mt[t.type],s=vp(n);if(r.fly)return[rt(e.x,e.y)];let o=Ie(t),a=Ie(e),l=eo(s,r,a)&&i<=1,c=[[o,0]];_p.fill(-1),Wl.fill(1/0),Vf.fill(0),Wl[o]=0;let u=o,f=1/0;for(;c.length;){let h=_w(c);if(Vf[h])continue;Vf[h]=1;let p=js(h),m=Ct(p,e);if(m<f&&(f=m,u=h),l&&h===a||!l&&m<Math.max(1,i)){u=h;break}for(let x=0;x<8;x++){let g=h+xw[x];if(Vf[g]||!eo(s,r,g)||Math.abs(g%64-h%64)>1||x>=4&&(!eo(s,r,h+(g%64-h%64))||!eo(s,r,h+(g>h?64:-64))))continue;let y=Wl[h]+(x>=4?1.414:1)*(s.tiles[g]===1?.88:1);y>=Wl[g]||(Wl[g]=y,_p[g]=h,yw(c,g,y+Math.hypot(g%64+.5-e.x,Math.floor(g/64)+.5-e.y)))}}let d=[];for(let h=u;h!==o&&h>=0;h=_p[h])d.push(js(h));return u===a&&l&&(d[0]=rt(e.x,e.y)),d.reverse()}function Mw(n,t,e,i){let r=vp(n),s=i.x-e.x,o=i.y-e.y,a=Math.sign(s),l=Math.sign(o),c=Math.floor(e.x),u=Math.floor(e.y),f=Math.floor(i.x),d=Math.floor(i.y),h=s?(c+(a>0?1:0)-e.x)/s:1/0,p=o?(u+(l>0?1:0)-e.y)/o:1/0;for(;c!==f||u!==d;){let m=c!==f&&(u===d||h<=p+1e-8),x=u!==d&&(c===f||p<=h+1e-8);if(m&&x&&(!eo(r,t,c+a+u*64)||!eo(r,t,c+(u+l)*64))||(m&&(c+=a,h+=1/Math.abs(s)),x&&(u+=l,p+=1/Math.abs(o)),!eo(r,t,c+u*64)))return!1}return!0}function ql(n,t,e,i,r){let s=mt[t.type];if(Ct(t,e)<=i)return!0;(!t.path||t.rev!==n.rev||Ct(t.goal,e)>2||!t.path.length&&n.clock>t.retry)&&(t.path=vw(n,t,e,i),t.stalled=!t.path.length,t.goal=rt(e.x,e.y),t.rev=n.rev,t.retry=n.clock+2);let o=Bi(n.map).tiles[Ie(t)],a=s.speed*r*(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(!s.fly&&(o===1||o===4)?1.18:1),l=s.side===0&&!s.miner&&e.cmd==="move";if(l&&t.path.length>1)for(let c=Math.min(5,t.path.length-1);c>0;c--){let u=t.path[c];if(Ct(t,u)>5.8||!Mw(n,s,t,u))continue;let f=t.x+(u.x-t.x)*Math.min(1,a/Math.max(.001,Ct(t,u))),d=t.y+(u.y-t.y)*Math.min(1,a/Math.max(.001,Ct(t,u)));if(!zi(n,s,rt(f,d)))continue;t.angle=Math.atan2(u.y-t.y,u.x-t.x),t.walk=!0,t.x=f,t.y=d;let h=Ct(t,u),p=0;for(let m=0;m<c;m++)Ct(t.path[m],u)>=h-.26&&(p=m+1);return p&&t.path.splice(0,p),Ct(t,e)<=i}for(;a>0&&t.path.length;){let c=t.path[0],u=Ct(t,c);if(u<.01){t.path.shift();continue}let f=Math.min(u,a);t.angle=Math.atan2(c.y-t.y,c.x-t.x),t.walk=!0;let d=t.x+(c.x-t.x)*f/u,h=t.y+(c.y-t.y)*f/u;if(l&&!zi(n,s,rt(d,h)))return t.path=null,!1;if(t.x=d,t.y=h,a-=f,f>=u&&t.path.shift(),Ct(t,e)<=i)return!0}return!t.path.length&&(Ct(t,e)<i+1.4||t.stalled)}var Hf=n=>n.miner?1.04:n.body==="armor"&&n.side!==2?n.rad*1.23:n.rad;function bw(n){return n.id==="0at"?.493:n.id==="0inf"?.411:n.side===0&&n.body==="armor"?n.rad*1.32:Hf(n)}function S2(n,t,e,i=!1){let r=new Map,s=t.filter(p=>p.hp>0&&!p.build&&mt[p.type].speed&&!mt[p.type].miner);if(s.length<2)return r;let o=s.reduce((p,m)=>rt(p.x+m.x/s.length,p.y+m.y/s.length),rt(0,0)),a=Math.atan2(e.y-o.y,e.x-o.x),l=Math.cos(a),c=Math.sin(a),u=[],f=s.map(p=>({a:p,rad:i?bw(mt[p.type]):Hf(mt[p.type]),lateral:p.y*l-p.x*c}));f.sort((p,m)=>m.rad-p.rad||p.lateral-m.lateral);let d=Math.min(9,Math.max(3,Math.sqrt(f.reduce((p,m)=>p+4*m.rad**2,0))*1.28)),h=0;for(let p of f){let m=p.rad*2+.17,x=u.at(-1);(!x||x.width+m>d||x.radius>p.rad*1.55)&&(x={width:0,units:[],radius:p.rad,front:h},u.push(x),h+=m),x.width+=m,x.units.push(p)}for(let p of u){let m=-p.width/2,x=h/2-p.front-p.radius-.085;p.units.sort((g,y)=>g.lateral-y.lateral);for(let{a:g,rad:y}of p.units){m+=y+.085;let b=rt(Zt(e.x+x*l-m*c,1,63),Zt(e.y+x*c+m*l,1,43));r.set(g,Xl(n,mt[g.type],b,5)||e),m+=y+.085}}return r}function w2(n,t,e){let i=mt[t.type],r=mt[e.type];if(!!i.fly!=!!r.fly||r.house||e.in||e.hp<=0)return;let s=t.x-e.x,o=t.y-e.y,a=t.team===e.team?(Hf(i)+Hf(r))*(i.side===2?.91:1.035):(i.rad+r.rad)*.89;if(Math.abs(s)>a||Math.abs(o)>a)return;let l=Math.hypot(s,o);if(l>=a)return;if(i.miner&&r.miner&&t.team===e.team&&!!t.cargo!=!!e.cargo){let m=l?o/l:1,x=l?-s/l:0;for(let[g,y]of[[t,1],[e,-1]]){let b=rt(g.x+m*y*.073,g.y+x*y*.073);zi(n,i,b)&&(g.x=b.x,g.y=b.y)}return}let c=l?Math.atan2(o,s):t.id,u=Math.min((a-l)*.42,i.miner||r.miner?.065:.49),f=Math.cos(c)*u,d=Math.sin(c)*u,p=t.team===e.team&&t.walk&&e.walk&&l>0&&i.body==="armor"&&r.body==="armor"?Math.min(.062,u*.65):0;if(p){let m=rt(t.x+o/l*p,t.y-s/l*p);zi(n,i,m)&&(t.x=m.x,t.y=m.y)}!t.deploy&&zi(n,i,rt(t.x+f,t.y+d))&&(t.x+=f,t.y+=d),!e.deploy&&zi(n,r,rt(e.x-f,e.y-d))&&(e.x-=f,e.y-=d)}var En=Object.freeze({wind:.42,flight:.28,radius:1.06,range:5.4,cooldown:7,damage:42});function bp(n,t){return Zt((n-t-En.wind)/En.flight,0,1)}function T2(n,t,e,i){let r=Math.ceil(Ct(e,i)/.17);for(let s=1;s<=r;s++)if(!zi(n,t,rt(e.x+(i.x-e.x)*s/r,e.y+(i.y-e.y)*s/r)))return!1;return!0}function A2(n,t,e){let i=mt[e.type],r=Ct(t,e);if(t.type!=="2runner"||t.cd>0||t.hold||t.chill>0||t.emp>n.clock||t.nextLeap>n.clock||i.fly||i.house||!i.miner&&i.body!=="inf"||e.hp<=0||e.team===t.team||r<2.55||r>En.range)return!1;let s=1-(i.rad+.25)/r,o=rt(t.x+(e.x-t.x)*s,t.y+(e.y-t.y)*s);if(!T2(n,mt[t.type],t,o))return!1;t.leap={...o,radius:En.radius+i.rad*.5,from:rt(t.x,t.y),t:n.clock,id:e.id},t.nextLeap=n.clock+En.cooldown,t.path=null;let a=n.teams[t.team];return a.leaps=(a.leaps||0)+1,!0}function E2(n,t,e,i){let r=t.leap;if(!r)return!1;if(t.chill>0||t.emp>n.clock||t.hold||t.cmds[0]?.cmd==="move")return delete t.leap,!1;let s=bp(n.clock,r.t);if(!s)return!0;let o=rt(r.from.x+(r.x-r.from.x)*s,r.from.y+(r.y-r.from.y)*s);if(!T2(n,mt[t.type],t,o))return delete t.leap,!0;if(t.x=o.x,t.y=o.y,s<1-1e-6)return!0;delete t.leap,t.landed=n.clock,t.cd=.46;let a=n.all.find(c=>c.id===r.id),l=a&&a.hp>0&&a.team!==t.team&&Ct(t,a)<=En.radius+mt[a.type].rad*.5;if(i(n,"claws",t,.34,{tx:a&&l?a.x:t.x,ty:a&&l?a.y:t.y,contact:!!l,h:.12}),l){let c=n.teams[t.team];c.tackles=(c.tackles||0)+1,e(n,t.team,a,En.damage,{virus:!0,kind:"bite",chill:.85})}return!0}var er={range:9.5,half:3.6,width:1.06,arm:.95,span:6.5,delay:46};function Xo(n,t=0,e=0){return{x:n.x-t*n.b+e*n.a,y:n.y+t*n.a+e*n.b}}function Wf(n,t){let e=Ct(n,t);return{x:t.x,y:t.y,a:e?(t.x-n.x)/e:1,b:e?(t.y-n.y)/e:0,from:n.id}}function R2(n,t,e=0,i=er.width){let r=t.x-n.x,s=t.y-n.y,o=Math.max(0,Math.abs(s*n.a-r*n.b)-er.half),a=Math.max(0,Math.abs(r*n.a+s*n.b)-i);return o*o+a*a<=e*e}function Yl(n,t){return!n.on||!n.list.some(e=>e.type==="0plant"&&!e.build&&e.hp>0&&!(e.emp>t))?[]:n.list.filter(e=>e.type==="0tower"&&!e.build&&e.hp>0&&!(e.emp>t))}function Sp(n,t,e,i=!1){let r=t.team;if(!t.on)return"供电不足，先补建电厂";if(!t.have.has("plant"))return"需要装甲车间";if(!t.list.some(a=>a.type==="0plant"&&!a.build&&a.hp>0&&!(a.emp>n.clock)))return"装甲车间失能";let s=Yl(t,n.clock).sort((a,l)=>Ct(a,e)-Ct(l,e))[0];if(!s)return"需要可工作的机枪堡";if(r.lineReady>n.clock)return"补充燃烧弹中 · "+Math.ceil(r.lineReady-n.clock)+" 秒";if(Ct(s,e)>er.range)return"请点机枪堡射程圈内的地面";if(Oi(e.x,e.y))return"请瞄准桥面或陆地";let o={...Wf(s,e),i:s.team};return i?r.ambush=o:C2(n,r,o),""}function C2(n,t,e){delete t.ambush;let i=n.clock+er.arm;(n.lines??=[]).push({...e,start:i,end:i+er.span}),t.lineReady=n.clock+er.delay,t.barrages=(t.barrages||0)+1}var wp=2.45;function Xf(n){return{...n,...Xo(n,0,2.15)}}function I2(n,t,e){let i=t.team,r=i.ambush;if(!r)return;if(!t.have.has("plant")||!t.list.some(a=>a.id===r.from&&a.hp>0))return delete i.ambush,"机枪堡或车间已失去，预设解除";if(r.paused=!Yl(t,n.clock).some(a=>a.id===r.from),r.paused)return;let s=Xf(r),o=0;for(let a of n.all){let l=mt[a.type];if(!(a.team===r.i||a.hp<=0||l.house||l.fly||!e(n,a))&&R2(s,a,0,wp)&&++o===3)return C2(n,i,r),"敌群进入预设区，机枪堡开火"}}function P2(n,t,e){if(n.lines?.length){n.lines=n.lines.filter(i=>n.clock<i.end+1.6);for(let i of n.lines)if(!(n.clock<i.start))for(let r of n.all){let s=mt[r.type];if(r.team===i.i||s.fly||s.house||r.hp<=0)continue;let o=n.clock<i.end&&R2(i,r,s.rad*.66);if(o&&(r.burning=n.clock+1.5),o||r.burning>n.clock){let a=s.body==="armor"?4:s.side===2?54:28;e(n,i.i,r,t*a*(o?1:.65),{kind:"burn"})}}}}function L2(n,t,e){if(!e.length||t.team.lineReady>n.clock)return;let i=t.list.find(r=>mt[r.type].key==="hq");if(!(!i||i.hp<=0))for(let r of Yl(t,n.clock)){let s=e.filter(c=>!mt[c.type].fly&&Ct(c,r)<8);if(s.length<5)continue;let o=s.sort((c,u)=>Ct(c,r)-Ct(u,r))[0],a=Zt(3/Math.max(1,Ct(o,i)),0,.65),l={x:o.x+(i.x-o.x)*a,y:o.y+(i.y-o.y)*a};if(!Sp(n,t,l))return}}var yt=n=>mt[n.type],yn=n=>yt(n).key,Fe=n=>!!n&&n.hp>0&&!n.build&&!n.sleep,vi=(n,t)=>n.all.find(e=>e.id===t),jo=(n,t=0)=>n.all.filter(e=>e.team===t&&e.hp>0),br=(n,t=0)=>jo(n,t).filter(e=>Fe(e)&&yt(e).speed&&!yt(e).miner),r0=(n,t)=>t.reduce((e,i)=>!e||Ct(n,i)<Ct(n,e)?i:e,null),Gi=(n,t=0)=>n.all.find(e=>e.team===t&&yn(e)==="hq");function jn(n,t,e,i=.45,r={}){n.headless||n.fx.push({kind:t,x:e.x,y:e.y,t:n.clock,life:i,...r})}function _i(n,t,e=!1){n.logs.unshift({text:t,warn:e,t:n.clock}),n.logs.length=Math.min(7,n.logs.length)}function jl(n,t,e,i,r=0){let s=n.teams[t],o=mt[s.side+e],a={id:++n.uid,team:t,type:o.id,x:i.x,y:i.y,hp:o.hp*(r?.25:1),max:o.hp,shield:!r&&It[s.side].shield?o.hp*.32:0,build:r,q:[],cmds:[],cd:0,angle:t?Math.PI-.35:.33,lastHit:-10};return n.all.push(a),o.house&&n.rev++,a}function Tp(n=0,t=n===0?2:0,e=0){let i={version:3,clock:0,frame:0,uid:0,rev:0,difficulty:e,won:null,started:!1,all:[],lost:[],scars:[],logs:[],fx:[],shots:[],lines:[],events:[],groups:{},known:Array(2816).fill(0),posts:Js.map((r,s)=>({...r,name:s?"南站":"北站",owner:-1,meter:0}))};i.teams=[n,t].map((r,s)=>({side:r,code:It[r].code,progress:It[r].initialProgress?.()??{},money:It[r].start,kills:0,deaths:0,converted:0,reclaimed:0,income:0,fury:0,waves:0,ability:0,unlocks:[],seen:[],first:{},truckLoads:0,raids:0,prod:0,attack:[139,94][e],firstWave:[132,87][e],auto:0}));for(let r=0;r<2;r++)jl(i,r,"hq",Le[r]).sleep=!0;return k2(i),i}function _n(n,t=0){let e=n.teams[t],i=jo(n,t),r=new Set,s=0,o=0,a=0;for(let u of i){let f=yt(u);!f.house&&!u.temp&&a++;for(let d of u.q)a+=mt[d.type].count;Fe(u)&&(r.add(f.key),f.power>0&&!Ze(n,u)&&(s+=f.power),f.power<0&&(o-=f.power))}let l=n.posts.filter(u=>u.owner===t);l.length&&r.add("post");let c=It[e.side].milestones;if(c&&r.has("hq"))for(let[u,f]of Object.entries(c))f.met({team:e,sites:l,list:i,clock:n.clock})&&r.add(u);return{team:e,list:i,have:r,supply:s,load:o,pop:a,sites:l,limit:It[e.side].limit,on:s>=o}}function _s(n,t,e){let i=n.teams[t];i.money+=e,i.income+=e}function D2(n){if(n.started)return!1;n.started=!0;for(let t of n.all)t.sleep=!1,t.build=yt(t).time,t.hp=t.max*.25;return!0}var Ze=(n,t)=>t.emp>n.clock;function Jl(n,t){return n.needs.filter(e=>!t.have.has(e)).map(e=>to(n.side,e))}var $l=(n,t)=>n.key!=="hq"&&!Jl(n,t).length;function Yr(n,t,e,i=_n(n,t)){let r=Jl(e,i);if(e.side!==i.team.side||e.key==="hq")return"无法建造";if(r.length)return"需要"+r.join("、");if(i.team.money<e.cost)return It[e.side].resource+"不足 · 还差 "+Math.ceil(e.cost-i.team.money);if(e.house&&i.list.filter(s=>s.build).length>=2)return"两组施工人员正在忙碌";if(!e.house){if(i.pop+e.count>i.limit)return"达到单位上限";if(!i.list.some(s=>Fe(s)&&yn(s)===e.factory&&s.q.length<6))return"队列已满"}return""}var Ap=n=>yn(n)==="hq"?10.7:It[yt(n).side].swarm?8:6.5;function Sr(n,t,e,i){let r=e.rad;return i.x<r+1||i.x>64-r-1||i.y<r+1||i.y>44-r-1?"请留在港区内":!n.all.some(s=>s.team===t&&Fe(s)&&yt(s).house&&Ct(s,i)<=Ap(s))&&!n.posts.some(s=>s.owner===t&&Ct(s,i)<6)?"请靠近基地或己方聚集区":i.x+r>29&&i.x-r<35||Bi(n.map).blocks.some(s=>Hl(i,s,r))?"桥梁、水道或建筑遮挡":xi.some(s=>Ct(s,i)<r+1.26)||Js.some(s=>Ct(s,i)<r+1.5)?"请避开矿区与信号站":n.all.some(s=>s.hp>0&&!yt(s).fly&&Ct(s,i)<r+yt(s).rad+.24)?"占地冲突，换块空地":""}function qf(n,t,e,i){let r=Yr(n,t,e)||Sr(n,t,e,i);return r||(n.teams[t].money-=e.cost,jl(n,t,e.key,i,e.time),"")}function qo(n,t,e,i){let r=_n(n,t),s=Yr(n,t,e,r);if(s)return s;let o=r.list.filter(a=>Fe(a)&&yn(a)===e.factory&&a.q.length<6).sort((a,l)=>(l.id===i)-(a.id===i)||a.q.length-l.q.length)[0];return o.q.push({type:e.id,left:e.time}),r.team.lastFactory=o.id,r.team.money-=e.cost,""}function Ep(n,t,e){if(!t?.q[e])return;let[i]=t.q.splice(e,1);n.teams[t.team].money+=mt[i.type].cost}function N2(n,t){if(!(!t||!yt(t).house||yn(t)==="hq"||t.hp<=0)){for(n.teams[t.team].money+=Math.round(yt(t).cost*(t.build?.85:.5*t.hp/t.max));t.q.length;)Ep(n,t,0);t.sold=!0,t.hp=0,n.rev++}}function yi(n,t,e,i,r=null,s=!1){let o=r||e==="hold"||e==="stop"?null:S2(n,t,i,e==="move");for(let a of t){if(!Fe(a))continue;if(yt(a).house){a.rally=e==="stop"?null:rt(i.x,i.y);continue}if(s||(a.cmds=[],a.path=null,a.target=null,a.hold=!1,(e==="move"||e==="stop"||e==="hold")&&delete a.leap),e==="hold"||e==="stop"){a.hold=e==="hold";continue}if(yt(a).miner){a.mine=r0(i,xi);continue}let l=o?.get(a)||rt(Zt(i.x,.5,64-.5),Zt(i.y,.5,44-.5));a.cmds.length<16&&a.cmds.push({...l,cmd:e,id:r?.id})}}var U2=Math.PI/2- -.33;function F2(n,t,e){return e.x<t.rad||e.x>64-t.rad||e.y<t.rad||e.y>44-t.rad||!zi(n,t,e)||Bi(n.map).blocks.some(i=>Hl(e,i,t.rad))||Oi(e.x-t.rad,e.y)||Oi(e.x+t.rad,e.y)?!1:!n.all.some(i=>i.hp>0&&!yt(i).fly&&Ct(i,e)<yt(i).rad+t.rad+.045)}function O2(n,t,e){return rt(n.x+Math.cos(t)*e,n.y+Math.sin(t)*e)}function Rp(n,t,e){let i=O2(t,U2,3.12);return F2(n,e,i)?i:null}function Sw(n,t,e){let i=Rp(n,t,e);if(i)return i;for(let r of[3.12,4.14,5.16])for(let s=0;s<24;s++){let o=O2(t,U2+Math.ceil(s/2)*(s%2?1:-1)*Math.PI/12,r);if(F2(n,e,o))return o}}function B2(n,t,e,i){let r=t.team?-1:1;for(let s=0;s<e.count;s++){let o=i||Xl(n,e,rt(t.x+r*(yt(t).rad+1),t.y+(s-(e.count-1)*.5)*.88));if(o||(o=Xl(n,e,t,20)),!o)continue;let a=jl(n,t.team,e.key,o);i&&(a.angle=Math.atan2(o.y-t.y,o.x-t.x)),!e.miner&&t.rally&&yi(n,[a],"attack",t.rally),jn(n,"spawn",a,.7,{f:e.side})}}function ww(n,t,e){let i=r0(t,n.all.filter(o=>o.team===t.team&&Fe(o)&&yn(o)==="mine"));if(!i&&t.cargo&&(t.dump=0),t.dump&&!t.cargo){t.dump+=e,t.dump>=1&&(t.dump=0);return}if(!i)return;let r=t.cargo?i:t.mine||r0(i,xi),s=t.cargo?yt(i).rad+1:1.84;if(Ct(t,r)>s&&!(t.dump&&t.dock===i.id)){t.dump=0,ql(n,t,r,s-.46,e);return}if(t.cargo){if(t.dock=i.id,t.dump=(t.dump||0)+e,t.dump<.57)return;_s(n,t.team,100),t.cargo=!1,t.path=null,n.teams[t.team].truckLoads++,jn(n,"money",t,1.1,{text:"+100"})}else(t.work=(t.work||0)+e)>3.3&&(t.work=0,t.cargo=!0,t.path=null)}function k2(n){for(let t=0;t<n.known.length;t++)n.known[t]===2&&(n.known[t]=1);for(let t of[...jo(n),...n.posts.filter(e=>e.owner===0)]){let e=t.type?yn(t)==="hq"?14:yt(t).house?8:Math.max(8,(ys[yt(t).gun]?.reach||4)+2):9;for(let i=Math.max(0,Math.floor(t.y-e));i<Math.min(44,t.y+e);i++){let r=Math.sqrt(Math.max(0,e*e-(i+.5-t.y)**2));n.known.fill(2,64*i+Math.max(0,Math.floor(t.x-r)),64*i+Math.min(64,Math.ceil(t.x+r)))}}}var no=(n,t)=>t.team===0||n.known[Ie(t)]===2;function z2(n,t=0){let e=_n(n,t),i=e.team,r=i.side,s=!e.on&&mt[r+"grid"]?"grid":_2[r].find(u=>u==="grid2"?e.list.filter(f=>yn(f)==="grid"&&Fe(f)).length<2:u==="wave"?!i.waves:u==="post"?!e.sites.length:!e.have.has(u)&&(!i.seen.includes(u)||mt[r+u]?.house||u==="truck"));if(!s)return{title:"摧毁敌方核心",body:"全选部队，进攻小地图上的红色核心。"};if(s==="wave")return{title:"发动尸潮",body:"狂躁达到 60 后，向对岸指定奔袭目标。",skill:!0};if(s==="post")return{post:!0,title:"夺下一座聚集区",body:"让地面单位在金色圆环内驻留 6 秒。"};let o=mt[r+(s==="grid2"?"grid":s)],a=o.needs.find(u=>!e.have.has(u)&&It[r].milestones?.[u]);if(a){let u=It[r].milestones[a];return{title:u.name,body:u.tip||o.tip}}let l=e.list.find(u=>u.build&&u.type===o.id||u.q.some(f=>f.type===o.id));return{title:l?(o.house?"正在建造":"正在集结")+o.name:s==="hq"?It[r].deploy:(o.house?"建造":"召集")+o.name,body:o.tip,d:o,busy:!!l}}function Kl(n,t,e){return r0(e,[Gi(n,t),...n.posts.filter(i=>i.owner===t)].filter(Boolean))}function Cp(n,t,e){return t.list.find(i=>i!==e&&i.type===e.type&&!i.build&&!Ze(n,i)&&i.hp>0&&Ct(i,e)<=8)}function G2(n,t,e,i=!1){return!Number.isFinite(e.x+e.y)||e.x<0||e.x>=64||e.y<0||e.y>=44?"请选择战场内的地面":Sp(n,_n(n,t),e,i)}var s0=6;function Yf(n,t){return br(n,t.team).filter(e=>Ct(t,e)<=s0&&!Ze(n,e))}function Ip(n,t,e){if(!Fe(e)||e.team!==t||e.type!=="2howl"||!n.all.includes(e)||n.won!==null)return"请先选中尖啸者";if(Ze(n,e))return"尖啸者已失能";if(e.nextCry>n.clock)return"恢复中 · "+Math.ceil(e.nextCry-n.clock)+" 秒";let i=n.teams[t];if(i.fury<20)return"狂躁不足 20";let r=Yf(n,e).filter(s=>s.chill>0||!(s.rage>=4));if(!r.length)return"范围内已在奔袭";i.fury-=20,i.cries=(i.cries||0)+1,e.nextCry=n.clock+24,e.screamed=n.clock;for(let s of r)s.chill=0,s.rage=Math.max(s.rage||0,4);return jn(n,"cry",e,.78,{r:s0,h:1.42,count:r.length}),""}function i0(n,t,e){let i=_n(n,t),r=i.team,s=r.side,o=It[s];if(!i.have.has(o.requires))return"需要"+to(s,o.requires);if(!i.on)return"电网离线";if(mt[s+o.requires]&&!i.list.some(a=>yn(a)===o.requires&&Fe(a)&&!Ze(n,a)))return to(s,o.requires)+"已失能";if(r.ability>n.clock)return"恢复中 · "+Math.ceil(r.ability-n.clock)+" 秒";if(o.cast){let a=o.cast({s:n,i:t,p:e,team:r,stats:i,army:br(n,t),income:l=>_s(n,t,l)});if(a)return a}else if(o.swarm){if(r.fury<60)return"狂躁不足 60";r.fury-=60,r.waves++;let a=Kl(n,t,e),l=12+Math.min(r.waves*3,12);for(let c=0;c<l;c++)n.events.push({i:t,f:s,x:a.x,y:a.y,post:n.posts.indexOf(a),to:rt(e.x,e.y),runner:c%4===0,due:n.clock+.15*c});for(let c of br(n,t))c.rage=16;t?(n.danger=rt(a.x,a.y),_i(n,"第 "+r.waves+" 波尸潮 · "+(a.name||"东岸")+"方向，"+l+" 名感染者",!0)):_i(n,"第 "+r.waves+" 波尸潮 · "+l+" 名追猎者奔向猎场")}else{if(!t&&n.known[Ie(e)]!==2)return"需要目标区域视野";n.events.push({i:t,f:s,x:e.x,y:e.y,due:n.clock+(s===0?2:.7)}),t&&_i(n,"敌军发动"+o.skill,!0)}return r.ability=n.clock+o.cooldown,""}function Tw(n,t){if(t.f===2){if(t.post>=0&&n.posts[t.post]?.owner!==t.i)return;let e=t.runner?"runner":"inf",i=mt["2"+e],r=Xl(n,i,rt(t.x+Math.cos(t.due*21)*2.4,t.y+Math.sin(t.due*21)*2.4));if(!r||n.all.length>=300)return;let s=jl(n,t.i,e,r);s.temp=n.clock+49,s.rage=16,yi(n,[s],"attack",t.to),jn(n,"spawn",r,.51,{f:2});return}jn(n,t.f?"emp":"blast",t,1.3,{r:5});for(let e of[...n.all])e.team!==t.i&&Ct(e,t)<5+yt(e).rad&&(t.f===0?Yo(n,t.i,e,540):(e.emp=n.clock+8,e.shield=0))}function Yo(n,t,e,i,r={},s){if(!e||e.hp<=0)return;let o=yt(e),a=n.teams[t];if(r.virus&&o.body==="inf"&&!It[o.side].swarm&&(e.disease=n.clock+7),r.acid&&(e.acid=n.clock+6),r.chill&&(e.chill=r.chill),o.body==="inf"&&(i*=r.soft||1),o.house&&(i*=r.structure||(r.kind==="bullet"||r.virus?.55:1)),o.body==="armor"&&(i*=r.hard||(["bullet","bite"].includes(r.kind)?.7:1)),s&&o.guard&&(r.kind==="bullet"||r.kind==="shell"||r.kind==="lob")&&Number.isFinite(s.sx)&&Math.cos(Math.atan2(s.sy-e.y,s.sx-e.x)-e.angle)>.34&&(i*=1-o.guard,e.blocked=n.clock),e.acid>n.clock&&(i*=1.35),t===1&&!n.difficulty&&(i*=.79),e.shield>0){let l=Math.min(e.shield,i);e.shield-=l,i-=l}if(e.lastHit=n.clock,e.hp-=i,!e.team&&o.house&&n.clock>(n.warn||0)&&(n.danger=rt(e.x,e.y),n.warn=n.clock+10,_i(n,o.name+" 正遭到攻击 · 空格定位",!0)),!(e.hp>0)&&(a.kills++,n.teams[e.team].deaths++,!e.temp&&!o.house&&n.lost.length<80&&n.lost.push({x:e.x,y:e.y,id:e.id,due:n.clock+36}),It[a.side].swarm&&!e.temp&&(_s(n,t,o.house?75:21),a.fury=Math.min(a.fury+4,100),e.disease>n.clock&&n.all.length<300))){let l=jl(n,t,"inf",e);l.temp=n.clock+46,l.rage=7,a.converted++,jn(n,"turn",l,1.2)}}function V2(n,t){let e=ys[t.k],i=vi(n,t.to),r=e.kind==="missile"&&i?i:t;if(e.splash){jn(n,e.kind==="acid"?"acidBurst":e.kind==="orb"?"orbBurst":e.kind==="ice"?"emp":"blast",r,.59,{r:e.splash});for(let s of n.all.slice()){if(s.team===t.i||s.hp<=0||yt(s).fly&&!e.aa)continue;let o=Ct(s,r);if(!(o>e.splash+yt(s).rad)){if(e.pull&&!yt(s).house&&o>.8){let a=rt((s.x+r.x)*.5,(s.y+r.y)*.5);zi(n,yt(s),a)&&Object.assign(s,a,{path:null})}Yo(n,t.i,s,e.damage*(t.to===s.id?1:.64),e,t)}}}else i&&i.team!==t.i&&Yo(n,t.i,i,e.damage,e,t);if(e.chain&&i){let s=[i];for(let o=0;o<e.chain;o++){let a=s.at(-1),l=r0(a,n.all.filter(c=>c.team!==t.i&&c.hp>0&&!s.includes(c)&&Ct(a,c)<3.8));if(!l)break;jn(n,"arc",a,.28,{tx:l.x,ty:l.y}),Yo(n,t.i,l,e.damage*.7,e),s.push(l)}}}function Aw(n,t,e,i){let r=yt(t),s=i.velocity?Ct(t,e)/i.velocity:0;t.fired=n.clock,t.cd=i.cd/(t.rage>0?1.42:t.howl?1.25:1);let o={i:t.team,to:e.id,k:r.gun,sx:t.x,sy:t.y,x:e.x,y:e.y,due:n.clock+s},a=r.id==="0tower"?1.709:{tank:1.93,arty:2.87,tower:1.14,at:.82,inf:.87,frost:.87}[r.key]||0,l=Math.min(a,Ct(t,e)*.76);jn(n,i.kind,rt(t.x+Math.cos(t.angle)*l,t.y+Math.sin(t.angle)*l),s||.19,{tx:e.x,ty:e.y,soldier:r.id==="0inf"||r.id==="0at"?t.id:void 0,emitter:r.id==="1mech"||r.id==="1drone"?t.id:void 0,air:r.fly,up:yt(e).fly,h:r.id==="0tower"?1.121:r.key==="arty"?2.71:r.house||r.key==="tank"?1.35:r.body==="inf"?1:.95}),s?n.shots.push(o):V2(n,o),i.suicide&&(t.hp=0)}var Pp=n=>n.on?1:.26,Lp=(n,t)=>n.on||t.power>=0?1:.55;function Ew(n,t,e,i,r){let s=i.team;if(t.repair&&t.hp<t.max&&s.money>r*9&&(t.hp=Math.min(t.max,t.hp+r*32),s.money-=r*9),t.hp>=t.max&&(t.repair=!1),Ze(n,t))return;let o=e.key;if(It[e.side].shield&&o==="mine"&&i.on){let l=i.list.filter(c=>Fe(c)&&yn(c)==="mine").length;_s(n,t.team,r*(10+Zt(i.supply-i.load,0,118)*.099)/Math.pow(l,.68))}if(o==="pit"){let l=i.list.filter(c=>Fe(c)&&yn(c)==="pit").length;_s(n,t.team,r*9/l**.66)}let a=t.q[0];if(a&&(a.left-=r*Pp(i))<=0){let l=mt[a.type],c=t.type==="0plant"?Sw(n,t,l):null;if(t.type==="0plant"&&!c){!a.blocked&&!t.team&&_i(n,"装甲车间出口受阻，移开周围部队",!0),a.blocked=!0,a.left=0;return}t.q.shift(),B2(n,t,l,c),t.team||_i(n,l.name+" 到位"+(l.count>1?" × "+l.count:""))}}function Rw(n,t,e,i){let r=yt(t),s=i.team;if(t.walk=!1,t.cd-=e,t.rage>0&&(t.rage-=e),t.chill>0&&(t.chill-=e),t.build){let u=Math.min(t.build,e*Lp(i,r));t.build-=u,t.hp=Math.min(t.max,t.hp+u*t.max*.75/r.time),t.build<1e-6&&(t.build=0,jn(n,"spawn",t,1,{f:r.side}),t.team||_i(n,r.name+" 已就绪"),r.key==="hq"&&It[s.side].swarm&&B2(n,t,mt[s.side+"inf"]));return}if(r.house&&Ew(n,t,r,i,e),t.leap&&E2(n,t,Yo,jn)||Ze(n,t)||r.house&&!i.on&&r.power<0)return;if(It[r.side].shield&&i.on&&n.clock-t.lastHit>5&&(t.shield=Math.min(t.max*.32,t.shield+e*t.max*.045)),r.miner){ww(n,t,e);return}if(t.type==="1tower"&&i.supply-i.load>=18&&!(t.discharge>n.clock)){let u=n.all.filter(f=>f.team!==t.team&&f.hp>0&&!yt(f).house&&!yt(f).fly&&Ct(f,t)<=6);if(u.length>=5){let f=Cp(n,i,t);f&&jn(n,"arc",t,.62,{tx:f.x,ty:f.y,h:2.7}),t.discharge=n.clock+23,s.discharges=(s.discharges||0)+1;for(let d of i.list)Ct(t,d)<=7&&(d.shield=Math.min(d.max*.32,d.shield+u.length*14));jn(n,"emp",t,.76,{r:6});for(let d of u)jn(n,"arc",t,.35,{tx:d.x,ty:d.y,h:2.7}),d.chill=3.25,Yo(n,t.team,d,f&&yt(d).body==="inf"?84:44)}}let o=t.cmds[0],a=o?.id&&vi(n,o.id),l=()=>{t.cmds.shift(),t.path=null};if(o?.id&&(!a||a.hp<=0)){l();return}if(o?.cmd==="move"){ql(n,t,o,.4,e)&&l();return}let c=ys[r.gun];if(c){let u=d=>d&&d.hp>0&&d.team!==t.team&&(!yt(d).fly||c.aa),f=a||vi(n,t.target);if(a&&!u(a)){l();return}if(!a&&(!u(f)||n.frame%6===t.id%6||Ct(t,f)>c.reach+5)){let d=1/0;f=null;for(let h of n.all){if(!u(h))continue;let p=Ct(t,h)-yt(h).rad-r.rad;if(p<(c.min||0)&&c.min||p>c.reach+(t.hold||r.house?0:It[r.side].swarm?5:2.4))continue;let x=(r.id==="2runner"&&!(t.nextLeap>n.clock)&&p>c.reach&&(yt(h).miner||yt(h).body==="inf")?-2.1:0)+p+(p>c.reach?4:0)+(yt(h).house&&!yt(h).gun?3:0);x<d&&(f=h,d=x)}t.target=f?.id}if(f){let d=Ct(t,f)-yt(f).rad-r.rad;if(t.angle=Math.atan2(f.y-t.y,f.x-t.x),d<=c.reach&&(!c.min||d>=c.min)){t.cd<=0&&Aw(n,t,f,c);return}if(d>c.reach&&r.speed&&!t.hold){if(r.id==="2runner"&&A2(n,t,f))return;ql(n,t,f,yt(f).rad+r.rad+c.reach*.88,e);return}if(a){l();return}}}o&&ql(n,t,o,.43,e)&&l()}function Cw(n,t){for(let e of n.posts){let i=new Set;for(let s of n.all)!Fe(s)||yt(s).house||yt(s).miner||yt(s).fly||Ct(e,s)>2.8||i.add(s.team);let[r]=i;i.size===1&&e.owner!==r?(e.candidate!==r&&(e.meter=0,e.candidate=r),e.meter+=t/6,e.meter>=1&&(e.owner=r,e.meter=0,_i(n,(r?"敌方":"我方")+"夺取"+e.name,!!r))):(!i.size||i.size===1)&&(e.meter=Math.max(0,e.meter-t/4)),e.owner>=0&&_s(n,e.owner,t*5)}}function Zl(n,t,e,i=Le[t]){let r=e.key==="mine"&&e.side===0;for(let s=0;s<135;s++){let o=4+s%5*1.38,a=2.39996*s+(r?3.3:e.key==="tower"?.17:1.34),l=rt(i.x+(t?-1:1)*Math.cos(a)*o,i.y+Math.sin(a)*o);if(!Sr(n,t,e,l))return l}}function Iw(n,t,e){let i=t.list.filter(c=>c.type===e.id&&c.hp>0),r=Le[1],s=i.length>1&&i.filter(c=>c.y<26).length<(n.posts[0].owner===0?2:1),o=s?rt(r.x-4,r.y-7):rt(r.x-8,r.y+1.5),a=1/0,l;for(let c=r.x-9;c<=r.x+3;c+=.5)for(let u=r.y-6;u<=r.y+6;u+=.5){let f=rt(c,u),d=Ct(f,o),h=Ct(f,r),p=i.filter(x=>Ct(x,f)<=8),m=d*.9+h*.7-(s?1.5:5)*p.length+p.reduce((x,g)=>x+Math.max(0,4.6-Ct(g,f))*2,0);s&&!p.length||m>=a||Sr(n,1,e,f)||(a=m,l=f)}return l}function Pw(n,t){let e=t.team,i=e.side,r=g=>mt[i+g],s=g=>t.list.filter(y=>yn(y)===g).length;if(It[i].think)return It[i].think({s:n,st:t,train:g=>qo(n,1,r(g)),build:g=>{let y=r(g),b=Zl(n,1,y);return b&&qf(n,1,y,b)},power:g=>i0(n,1,g),army:br(n,1),order:yi});let{policy:o}=It[i],l=It[n.teams[0].side].swarm&&(i===0||i===1),c=l&&i===1&&n.difficulty&&t.have.has("camp"),u=c&&(s("tower")<2||s("grid")<2),f=l?i===0?["grid","camp","mine","truck","tower","plant",...n.difficulty?["truck"]:[],"tank","grid","tower","tech"]:["grid","mine","camp","tower","grid",...n.difficulty?["mine","tower"]:[],"air",...n.difficulty?["tower","grid"]:["tower"],...c&&n.posts[0].owner===0?["tower"]:[],"tech"]:It[i].plan,d=g=>t.list.flatMap(y=>y.q).filter(y=>y.type===i+g).length;if(l){let g=br(n).filter(y=>Ct(y,Le[1])<14||t.list.some(b=>Ct(b,y)<8));if(g.length>=4){e.underAttack=n.clock+4;for(let y of t.list)yt(y).house&&y.hp<y.max&&(u&&(y.hp>y.max*.4||yn(y)!=="hq")?y.repair=!1:e.money>90&&(y.repair=!0));if(i===1&&t.have.has("tech")){let y=g.slice().sort((b,v)=>Ct(b,Le[1])-Ct(v,Le[1]))[0];i0(n,1,y)}}}let p=c&&s("grid")<2&&t.list.some(g=>g.type==="1tower"||g.type==="1air")?"grid":f.find((g,y)=>s(g)+t.list.flatMap(b=>b.q).filter(b=>b.type===i+g).length<f.slice(0,y+1).filter(b=>b===g).length);if(p&&!Yr(n,1,r(p),t)){let g=r(p);if(g.house){let y;if(l&&p==="tower"){let b=[rt(45.3,31),i===1&&n.difficulty?rt(48.7,27.3):rt(51,23.5),c?rt(51.5,31.4):rt(48.4,29.4),rt(47,32.4)];y=c&&s("tower")?Iw(n,t,g):b.find(v=>!Sr(n,1,g,v))}c&&p==="grid"&&s("tower")>=2&&(y=[rt(57,31),rt(56,26),rt(58,28)].find(b=>!Sr(n,1,g,b))),c&&p==="tech"&&(y=[rt(58,30),rt(56,33),rt(59,28),rt(54,34)].find(b=>!Sr(n,1,g,b))),c&&p==="air"&&(y=[rt(57,32),rt(59,26),rt(59,34)].find(b=>!Sr(n,1,g,b))),y??=Zl(n,1,g),y&&qf(n,1,g,y)}else qo(n,1,g)}if(l&&i===0&&t.have.has("plant")&&s("tank")<(n.difficulty?3:1)&&!d("tank")&&e.money>=315&&qo(n,1,r("tank")),l&&i===1&&!u&&t.have.has("air")&&s("drone")<(c&&n.clock>155&&s("tower")>=2?3:2)&&!d("drone")&&qo(n,1,r("drone")),(!u||e.money>490)&&(e.money>490||!p||t.pop<(l?2:4))&&t.pop<(n.difficulty?61:37))for(let g=0;g<o.length;g++){let y=r(o[e.prod++%o.length]);if(!qo(n,1,y))break}let m=br(n,1);if(c&&n.posts[0].owner===0&&!(e.retake>n.clock)&&!(e.underAttack>n.clock)&&t.on){let g=m.filter(y=>!yt(y).fly&&!y.cmds.length&&Ct(y,Le[1])<15).sort((y,b)=>yt(b).speed-yt(y).speed).slice(0,2);if(g.length){yi(n,g,"attack",n.posts[0]);for(let y of g)y.patrolUntil=n.clock+15;e.retake=n.clock+32,e.patrols=(e.patrols||0)+1}}let x=c?Gi(n,0):null;if(c&&x&&n.clock>=180&&!(e.nextWing>n.clock)&&t.on&&t.list.filter(g=>g.type==="1tower"&&Fe(g)&&!Ze(n,g)).length>=2){let g=m.filter(y=>yt(y).fly&&Ct(y,Le[1])<15&&!y.cmds.some(b=>b.id&&b.id===x?.id));if(g.length>=(e.sorties>=2?3:2)&&Gi(n,1)?.hp>Gi(n,1)?.max*.5){let y=Gi(n,0);y&&(yi(n,g,"move",rt(6,39)),yi(n,g,"move",rt(2.5,29),null,!0),yi(n,g,"focus",y,y,!0),e.sorties=(e.sorties||0)+1,e.nextWing=n.clock+38,_i(n,"研究所无人机越河突袭 · 保护感染源",!0))}}if(n.clock>=e.attack&&m.length&&!(e.underAttack>n.clock)){let g=m.filter(v=>!(c&&yt(v).fly&&v.cmds.some(w=>w.id&&w.id===x?.id))&&!(v.patrolUntil>n.clock)&&(!v.cmds.length||Ct(v,Le[1])<13)),y=!n.difficulty&&!e.raids?g.slice(0,Math.ceil(g.length*.42)):g,b=c&&n.posts[0].owner===0||e.raids%3===1;if(b&&yi(n,y,"attack",rt(43,10)),yi(n,y,"attack",b?rt(23,10):rt(26,30),null,b),yi(n,y,"attack",Le[0],null,!0),It[i].shield){let v=y.filter(S=>yt(S).fly),w=jo(n).find(S=>yn(S)==="grid");w&&yi(n,v,"focus",w,w)}e.raids++,e.attack=n.clock+(n.difficulty?38:57)}if(!It[i].swarm&&(n.clock>e.attack-28||e.raids)){let g=r0(Le[1],br(n));g&&m.some(y=>Ct(y,g)<9)&&i0(n,1,g)}}function Jo(n){let t=n.teams[1];return t.waveHeld?1/0:Math.ceil(t.firstWave-n.clock-1e-7)}function Lw(n,t){let e=t.team,i=It[e.side];if(!i.swarm||i.think||!t.have.has("hq"))return;if(!(t.have.has(i.requires)&&t.list.some(s=>yn(s)===i.requires&&Fe(s)&&!Ze(n,s)))){!e.waveHeld&&Jo(n)<=25&&_i(n,"尸潮集结中断 · 趁机巩固防线",!0),e.waveHeld=!0;return}e.waveHeld&&(e.waveHeld=!1,e.firstWave=Math.max(e.firstWave,n.clock+18)),!(n.clock+1e-7<e.firstWave)&&(i0(n,1,Le[0])?(e.waveHeld=!0,_i(n,"尸潮尚未成形 · 暂时解除警报",!0)):e.firstWave=n.clock+(n.difficulty?65:86))}function H2(n,t=.05){if(n.won!==null||!n.started)return;n.clock+=t,n.frame++,n.fx=n.fx.filter(s=>n.clock-s.t<s.life),n.shots=n.shots.filter(s=>n.clock<s.due?!0:(V2(n,s),!1)),n.events=n.events.filter(s=>n.clock<s.due?!0:(Tw(n,s),!1)),P2(n,t,Yo);let e=n.teams.map((s,o)=>_n(n,o));Lw(n,e[1]);let i=I2(n,e[0],no);i&&_i(n,i),n.frame%16===0&&e[1].team.side===0&&It[e[0].team.side].swarm&&L2(n,e[1],br(n));for(let[s,o]of e.entries()){let a=o.team;if(!o.have.has("hq"))continue;It[a.side].update?.({s:n,i:s,team:a,stats:o,dt:t,income:c=>_s(n,s,c)});let l=It[a.side].baseIncome??(s?n.difficulty?3:1.8:3.5);l&&_s(n,s,t*l);for(let c of o.have)a.seen.includes(c)||(a.seen.push(c),a.first[c]=Math.round(n.clock*20)/20);if(!s&&a.track&&o.have.has(a.track)&&(_i(n,"目标达成 · "+mt[a.side+a.track].name),delete a.track),It[a.side].swarm&&(a.fury=Math.min(100,a.fury+t*(.46+(o.have.has("choir")?.24:0)+.25*o.sites.length)),n.frame%6===0)){let c=o.list.filter(f=>yn(f)==="pit"&&Fe(f)),u=o.list.filter(f=>yn(f)==="howl"&&Fe(f)&&!Ze(n,f));for(let f of o.list)yt(f).house||(f.howl=!Ze(n,f)&&u.some(d=>Ct(f,d)<=s0));if(s&&n.difficulty&&a.fury>=20&&Jo(n)>12){for(let f of u)if(Yf(n,f).filter(d=>d.chill>0).length>=3&&!Ip(n,s,f))break}for(let f of n.lost)!f.used&&c.some(d=>Ct(f,d)<14)&&(f.used=!0,_s(n,s,32),a.reclaimed++,jn(n,"money",f,1,{text:"+32"}))}if(s)n.clock>a.auto&&(Pw(n,o),a.auto=n.clock+(n.difficulty?2.5:3.9));else{let c=qr[a.side].filter(u=>$l(u,o)&&!a.unlocks.includes(u.key));c.length&&(a.unlocks.push(...c.map(u=>u.key)),_i(n,"解锁 · "+c.map(u=>u.name).join(" / ")))}}n.lost=n.lost.filter(s=>s.due>n.clock&&!s.used);let r=n.all.slice();for(let s=0;s<r.length;s++){let o=r[s];if(o.temp<n.clock&&(o.hp=0),!(o.hp<=0)&&(Rw(n,o,t,e[o.team]),!yt(o).house))for(let a=0;a<s;a++)w2(n,o,r[a])}for(let s of n.all)if(s.hp<=0){let o=yt(s);o.house&&n.rev++,s.sold||(jn(n,o.body==="inf"?"down":"blast",s,.8,{r:o.rad*1.59}),(o.house||o.body==="armor")&&(n.scars.push({x:s.x,y:s.y,t:n.clock,r:o.rad}),n.scars.length>48&&n.scars.shift()))}n.all=n.all.filter(s=>s.hp>0),Gi(n)?Gi(n,1)||(n.won=!0):n.won=!1,Cw(n,t),!n.headless&&n.frame%5===0&&k2(n)}function W2(n){if(n?.version!==3||n.teams?.length!==2||!Array.isArray(n.all)||!Array.isArray(n.known)||n.known.length!==2816)throw Error("无法识别战局");let t=structuredClone(n);for(let[e,i]of t.teams.entries()){let r=i.code?It.findIndex(s=>s.code===i.code):i.side;if(!It[r])throw Error("此版本缺少存档所用阵营");if(r!==i.side)for(let s of t.all.filter(o=>o.team===e))for(let o of[s,...s.q])o.type=r+o.type.slice(String(i.side).length);for(let s of t.events)s.i===e&&(s.f=r);i.side=r,i.code=It[r].code,i.first??={},i.track&&!mt[r+i.track]&&delete i.track,i.progress??=It[r].initialProgress?.()??{}}for(let e of t.all)if(!mt[e.type]||e.q.some(i=>!mt[i.type]))throw Error("存档兵种不可用");return f2(t,mt),t}function q2(n,t,e){let i="#ffcf76",r="#ff8060",s="#77efdc",o=(m,x,g,y,b)=>{n.fillStyle=b,n.fillRect(m,x,g,y)},a=(m,x,g=1,y=[])=>{n.setLineDash(y),n.beginPath();for(let[b,v]of m)n.lineTo(b,v);n.strokeStyle=x,n.lineWidth=g,n.stroke(),n.setLineDash([])},l=(m,x,g,y,b=18)=>{n.font="bold "+b+"px system-ui",n.fillStyle=y,n.textAlign="center",n.fillText(g,m,x)},c=(m,x,g,y)=>{n.save(),n.translate(m,x),n.rotate(Math.PI/4),o(-g,-g,2*g,2*g,y),n.restore()};o(0,0,640,440,"#172732");for(let m=0;m<44;m++)for(let x=0;x<64;x++)t.known[m*64+x]&&o(x*10,m*10,10,10,"#203740");for(let[m,x,g,y]of Go){let b=[[m*10,x*10],[g*10,y*10]];a(b,"#42606b",28),a(b,"#273a46",26),a(b,"#6b8185",1,[7,8])}o(290,0,60,440,"#0a1d29");for(let m=0;m<440;m+=10)if(Oi(32,m/10))for(let x=0;x<3;x++)a([[296+x*17,m+6],[300+x*17,m+4],[305+x*17,m+6]],"#20465d",1);for(let m of[289,351])o(m-1,0,2,440,"#496474");for(let[m,x]of[[100,40],[300,60]]){o(279,m-x/2,82,x,"#566169");for(let g of[-1,1])a([[279,m+g*(x/2-1)],[361,m+g*(x/2-1)]],i,3,[8,5]);a([[279,m],[361,m]],"#aeb2ab",1,[5,4])}for(let m of Bi(t.map).blocks){let x=10*(m.x-m.w/2),g=10*(m.y-m.h/2);o(x,g,m.w*10,m.h*10,"#49616b"),o(x+1,g+1,m.w*10-2,m.h*10-2,"#11232e");for(let y=4;y<10*m.w-2;y+=5)o(x+y,g+3,1,10*m.h-6,"#26404a")}for(let m=0;m<=640;m+=40)o(m,0,1,440,"#7bbbd924");for(let m=0;m<=440;m+=40)o(0,m,640,1,"#7bbbd924");for(let m=0;m<16;m++)o(m*40,0,2,7,"#8db1b9");for(let m=1;m<11;m++)o(0,m*40,7,2,"#8db1b9");for(let m of xi)c(10*m.x,10*m.y,6,i);for(let m of t.all){if(!no(t,m))continue;let x=yt(m);if(x.key==="hq")continue;let g=x.house?8:4,y=m.team?r:s;o(m.x*10-g,m.y*10-g,2*g,2*g,y),x.house&&o(m.x*10-g+2,m.y*10-g+2,2*g-4,2*g-4,"#203640")}let u=10*e.origin.x,f=10*e.origin.y,d=e.origin===t.posts[0],h=d?100:300,p=u<290?[[u,f],[172,h]]:[[u,f],[412,h],[190,h]];a(p,"#ff7d55",3,[10,6]);for(let m of u<290?[205]:[395,315,210])a([[m+8,h-8],[m,h],[m+8,h+8]],"#ff9d79",5);for(let m of[Le[0],Le[1],...t.posts]){let x=m.x*10,g=m.y*10,y=m===Le[0]||m.owner===0?s:m===Le[1]||m.owner===1?r:i,b=e.origin.x===m.x&&e.origin.y===m.y,v=m.name||(m===Le[0]?"我方基地":"感染源");n.beginPath(),n.arc(x,g,22,0,Math.PI*2),n.strokeStyle=y,n.lineWidth=2,n.stroke(),c(x,g,10,y),c(x,g,5,"#10232b");let w=b?80:60;a([[x,g-22],[x,g-w]],y,1.6);let S=b?126:100;o(x-S/2,g-w-15,S,30,"#09141cf7"),l(x,g-w+7,v,y,19),b&&l(x,g-w-24,"▲ 出发点",r,16)}l(320,d?151:365,d?"北桥":"南桥","#e3eff3"),l(469,419,"虚线为可能的进攻方向","#ffb399",16)}function o0(n,t,e){let i,r=0,s=(o,a,l,c=0)=>{r++,(!i||a<i.left)&&(i={unit:o.id,left:a,remaining:l,wait:c})};for(let o of t.list){o.type===e.id&&o.build&&s(o,o.build/Lp(t,e),o.build);let a=Math.max(0,(o.emp||0)-n.clock);for(let l of o.q){let c=a+l.left/Pp(t);l.type===e.id&&s(o,c,l.left,a),a=c}}if(i)return{...i,count:r,seconds:Math.max(1,Math.ceil(i.left-1e-6))}}function Np(n,t){let e=[],i=new Set,r=t.side;function s(o){if(i.has(o))return;i.add(o);let a=mt[r+o],l=n.have.has(o);if(!l&&a)for(let c of a.needs)s(c);e.push({key:o,item:a,done:l,name:to(r,o)})}for(let o of t.needs)s(o);return e}function Up(n,t){if(!t||t.side!==n.teams[0].side||t.key==="hq"||!n.started||n.won!==null)return!1;let e=n.teams[0];return _n(n).have.has(t.key)?!1:(e.track=t.key,!0)}function Y2(n,t){let e=n.posts.filter(r=>r.owner!==0).sort((r,s)=>Ct(r,Le[0])-Ct(s,Le[0]))[0];if(!e)return;let i=t.list.filter(r=>Fe(r)&&yt(r).speed&&!yt(r).fly&&!yt(r).miner).length;return{title:"占领"+e.name,body:i?"派地面兵进金圈，守满 6 秒。敌人在圈内时暂停计时。":"先生产地面部队，矿车和飞行器不能占站。",post:e,action:"定位"+e.name}}function Dp(n,t,e){let i=It[e.side],r=o0(n,t,e);if(r){let l=vi(n,r.unit),c=Ze(n,l)&&!l.build?"失能中":r.wait>.05?"排队中":e.house?"施工中":"生产中";return{d:e,busy:!0,job:r,title:e.name+" · "+r.seconds+" 秒",body:c+"。"+(r.wait>.05?"已计入前方队列与暂停时间。":e.tip),action:"定位"}}if(e.key==="hq")return{d:e,title:i.deploy,body:i.tag+"。点击下方插画开始。"};let s=Yr(n,0,e,t),o=e.house?"建造":i.swarm?"唤醒":e.miner?"制造":e.body==="inf"?"训练":"生产",a=e.tip;return s?a=s+"。"+(s.includes("不足")?t.have.has("truck")?"等矿车卸货，或取消未完成的训练。":"可等待收入，或取消未完成的训练。":s.includes("队列")?"选生产设施，点队列里的 × 取消订单。":"等空位或调整队列。"):e.power<0&&mt[e.side+"grid"]&&t.supply-t.load+e.power<0?a="完工将缺电 "+(t.load-t.supply-e.power)+"。建议先补建"+mt[e.side+"grid"].name+"。":e.id==="0truck"?a="自动运矿。保住矿车、精炼厂和兵营，就能造装甲车间。":e.id==="0inf"?a=t.have.has("mine")?"选中步枪兵，点南站金圈占领。坦克掩护时能更久守住桥口。":"步枪兵能抢占南站。也可以先建精炼厂，攒钱出车。":e.id==="0plant"&&(a="兵营、精炼厂和矿车已齐。完工后可造坦克和猎车兵。"),{d:e,title:o+e.name,body:a,reason:s,action:s?"查看条件":e.house?"选址":o}}function Fp(n,t=_n(n)){let e=t.team,i=e.side,r=mt[i+e.track],s=r&&!t.have.has(r.key)?r:null,o=z2(n);if(!n.started||!t.have.has("hq"))return Dp(n,t,mt[i+"hq"]);if(!t.on&&mt[i+"grid"]){let a=Dp(n,t,mt[i+"grid"]),l=t.list.filter(u=>yt(u).power>0&&u.emp>n.clock),c=t.load-t.supply;if(l.reduce((u,f)=>u+yt(f).power,0)>=c&&!a.busy){let u=0,f=l.sort((d,h)=>d.emp-h.emp).find(d=>(u+=yt(d).power)>=c);return{title:"电源失能 · "+Math.ceil(f.emp-n.clock)+" 秒",body:"电源恢复后自动联网。防御停机，队列减速。",action:"定位",job:{unit:f.id},emergency:!0,pin:s}}return{...a,emergency:!0,pin:s,title:"缺电 "+c+" · "+a.title,body:a.reason||"防御停机，队列减速。优先接通电源。"}}if(s||o.d){let a=s||o.d,l=Np(t,a),c=l.filter(d=>!d.done),u=c.find(d=>!d.item||$l(d.item,t)&&!o0(n,t,d.item))||c[0];return u?.key==="post"?{...Y2(n,t),pin:s}:u&&!u.item?{title:u.name,body:It[i].milestones[u.key]?.tip||a.tip,pin:s}:{...Dp(n,t,u?.item||a),pin:s,needs:l}}if(o.skill){let a=Number(It[i].skillCost)||0,l=Math.max(0,Math.ceil(a-e.fury));return{...o,action:l?"定位南站":"指定目标",body:l?"还差 "+l+" 狂躁。"+(n.posts[1].owner===0?"南站正加速积攒。守住它，援军可从这里出发。":"抢占南站能加快积攒，也能让尸潮从前线出发。"):"指定猎场。尸潮从最近的己方据点或感染源出发。",post:l?n.posts[1]:null}}return o.post?Y2(n,t):{...o,action:"定位敌方",post:Le[1]}}function Ql(n,t=_n(n)){if(!It[n.teams[1].side].swarm)return;let e=mt[t.team.side+"tower"],i=Kl(n,1,Le[0]),r=t.team.side===0&&t.have.has("tower")&&t.have.has("plant"),s=i?.name?i:n.posts.find(c=>c.owner===1)||n.posts[1],o=Jo(n),a,l;if(!t.on)a="先恢复供电。当前炮塔停火，队列减速。",l="恢复供电";else if(!e||!t.have.has("tower"))a="防御塔建在基地靠桥的一侧，步兵撤到塔后，让尸群在路口集中。",l=e?"准备"+e.name:"查看防线";else if(t.team.side===1){let c=t.supply-t.load;a=c<18?"余电还差 "+(18-c)+"。补聚变堆，给电弧塔留出 18 余电。":"5 个敌人靠近触发放电。两座塔相距 8 格以内能增强放电。",l=c<18?"补建聚变堆":"查看电弧塔"}else r?(a=t.team.ambush?"已设伏。三个可见地面敌人进入虚线区时开火。可重新选址。":t.team.lineReady>n.clock?"燃烧弹正在补充，先用坦克守桥。可利用这段时间派兵夺站。":"把火带预设在机枪堡前。三个可见地面敌人进入虚线区后自动开火，此时才开始冷却。",l=t.team.lineReady>n.clock?"冷却 "+Math.ceil(t.team.lineReady-n.clock)+" 秒":t.team.ambush?"重新设伏":"预设火带"):(a="步枪兵在机枪堡后排开，车间完工后可向桥头施放燃烧封锁。",l="准备装甲车间");return{text:a,action:l,origin:i,station:s,line:r,wait:o,tower:e}}function Op(n,t){let e=new Set(t),i=new Map;for(let r of n.all)!e.has(r.id)||r.team!==0||!(r.hp>0)||r.in||!mt[r.type]?.speed||(i.has(r.type)||i.set(r.type,[]),i.get(r.type).push(r));return new Map([...i].sort(([r],[s])=>mt[r].slot-mt[s].slot))}var Z2=[];function j2(){let n=oe(41367),t=96;for(let e=0;e<4;e++){let s=function(a,l){let c=Math.floor(a),u=Math.floor(l),f=a-c,d=l-u;return f=f*f*(3-2*f),d=d*d*(3-2*d),(1-d)*((1-f)*r(c,u)+f*r(c+1,u))+d*((1-f)*r(c,u+1)+f*r(c+1,u+1))},i=new Float32Array(4096).map(()=>n()),r=(a,l)=>i[(a&63)+((l&63)<<6)],o=Array.from({length:3},()=>{let a=document.createElement("canvas");a.width=a.height=t;let l=a.getContext("2d");return{c:a,ctx:l,img:l.createImageData(t,t)}});for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=Math.hypot(l/t-.5,a/t-.5)*2,u=0;for(let m=0;m<5;m++){let x=3.4*2**m/t;u+=s(l*x,a*x)*.54**m}let f=Zt(1.16-c*1.47+(u-1)*.81,0,1)*Zt((1-c)*6,0,1),d=24+Math.max(0,74*(u-.51)-a*.31),h=(f*.66+u*.44)*f**.37,p=(l+a*t)*4;o[0].img.data.set([d,d*.948,d*.91,326*f],p),o[1].img.data.set([92+d,84+d,76+d,235*f],p),o[2].img.data.set([112+h*245,6+h**2*291,5+h**4*159,330*f],p)}for(let{c:a,ctx:l,img:c}of o)l.putImageData(c,0,0),Z2.push(a)}}function nr(n,t,e,i,r,s,o,a){s<=0||o<=0||(n.save(),n.globalAlpha=Math.min(1,o),n.translate(i,r),n.rotate(a),n.drawImage(Z2[3*(t&3)+e],-s,-s,2*s,2*s),n.restore())}var J2=new WeakMap,Bp=n=>n?new D(.768-.045,.768*.066*.922,0):new D(.926-.084,0,0);function $2(n,t){let e=J2.get(n);if(!e&&t?.rig){let i=t.rig.bones.weapon||t.rig.bones.spine,r=n.kind==="missile"?[.768,1.157,.274]:[.925,.91,.137],[s,o,a]=r;e=i.localToWorld(t.rig.bones.weapon?Bp(n.kind==="missile"):new D(s-.01,(o-.687)*.922,a*.855)),J2.set(n,e)}return e}function K2(n,t,e,i,r,s,o,a){let l=t.kind,c=l==="bullet",u=l==="missile",f=l==="lob",d=Zt(s/t.life,0,1),h=Math.hypot(i.x-e.x,i.y-e.y),p=f?3.4*r:u?Math.min(h*.112,.53*r):0,m=S=>rt(e.x+(i.x-e.x)*S,e.y+(i.y-e.y)*S-Math.sin(S*Math.PI)*p),x=m(.025),g=Math.atan2(x.y-e.y,x.x-e.x),y=1-Zt(s/(c?.078:u?.097:.135),0,1),b=r*(c?.121:u?.17:.347),v=t.t*137+t.x*35|0;if(y>0){n.save(),n.translate(e.x,e.y),n.rotate(g),n.globalCompositeOperation="lighter";let S=b*(.82+y);n.scale(1,.49),a(rt(S*.6,0),S*1.48,"#ed620f",y*.61),n.globalAlpha=y*.89,n.fillStyle="#fff6d9",n.beginPath(),n.moveTo(0,-b*.18);for(let _=0;_<9;_++){let M=(_-4)/4;n.lineTo(S*(.63+.29*Math.sin(v+_*1.8))*(1.83-1.22*Math.abs(M)),b*.87*M)}n.lineTo(0,b*.18),n.fill(),n.restore()}let w=m(d);if(u){let S=Math.min(31,Math.ceil(h/Math.max(3,r*.13)));for(let M=0;M<S*d;M++){let E=M/S,T=d-E,A=m(E),R=M*1.63+v;nr(n,M,1,A.x+T*r*.081*Math.sin(R),A.y-T*r*(.091+.057*Math.cos(R)),r*(.089+.199*T),.59*(1-T),R+T)}let _=m(Math.max(0,d-.047));o(_,w,"#493a2c",Math.max(2,r*.047)),a(_,r*.144,"#ff7128",.94)}else{let S=m(Math.max(0,d-(c?.112:.17)));o(S,w,"#ff812348",c?3:5),o(S,w,c?"#ffe2a6":"#fff4cd",c?1.04:1.78),c||a(w,r*.118,"#ffa63d",.9)}if(!c&&!u)for(let S=0;S<6;S++){let _=g+.67*Math.sin(S+v),M=r*(.164+.67*d)*(.85+.46*Math.cos(S*3.87));nr(n,S,1,e.x+Math.cos(_)*M,e.y+Math.sin(_)*M-r*.21*d,r*(.17+.47*d),.53*(1-d),S+d)}}var Q2=new Xn({color:16765833,transparent:!0,blending:$a,depthWrite:!1}),Dw=new dl(.041,.246,9,1).rotateZ(-Math.PI*.5).translate(.123,0,0),Nw=new xn({color:12164193,metalness:.71,roughness:.35}),Uw=new hi(.007,.008,.045,12),Zf;function tx(n,t){if(!Zf){let d=document.createElement("canvas");d.width=d.height=128;let h=d.getContext("2d"),p=h.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"#fffff5"),p.addColorStop(.1,"#ffe89b"),p.addColorStop(.42,"#ff7a234c"),p.addColorStop(1,"#ef331100"),h.fillStyle=p,h.fillRect(0,0,128,128);let m=new ui(d);m.colorSpace=an,Zf=new Oa({map:m,depthWrite:!1,blending:$a,transparent:!0})}let e=n.rig.bones.weapon,i=new me(Dw,Q2),r=new Do(16752730,0,1.7,1.5),s=new Ba(Zf),o=new gn,a=new me(Uw,Nw);o.position.copy(Bp(t)),s.position.x=.046,o.add(i,s,r),e.add(o);let l;t?(l=new Ba(Zf),l.position.set(-.621,-.038,0),e.add(l)):n.add(a);let c=new D,u=new D,f=!1;return d=>{let h=d<0?0:Math.max(0,1-d/(t?.163:.106));r.intensity=(t?1.62:.89)*h*h,i.visible=s.visible=h>0,l&&(l.visible=h>0,l.scale.setScalar(1.01*h)),s.scale.setScalar((t?1.01:.623)*h),i.scale.set(h*(t?1.32:.88),h*(t?2.51:1.1),h),Q2.opacity=h,!t&&(a.visible=d>=0&&d<.622,(d<0||d>.7)&&(f=!1),a.visible&&(f||(n.worldToLocal(e.localToWorld(c.set(.227,.016,.041))),u.set(-.326,.922,1.068),f=!0),a.position.copy(c).addScaledVector(u,d),a.position.y-=4.905*d*d,a.visible=a.position.y>.016,a.rotation.set(12*d,4*d,19*d+.74)))}}var Tr=[-1,1],je=4210489,kp=7429703,Fw=2434599,c0=8814963,wr=.256,a0=1.078,l0=.312,tc=a0*2,zp=Math.PI*wr,jf=2*(tc+zp),Jf=46,rx=jf/Jf,ex=new ee;function Ow(n){let t=(n%jf+jf)%jf;return t<tc?[-a0+t,l0+wr,0]:(t-=tc,t<zp?[a0+wr*Math.sin(t/wr),l0+wr*Math.cos(t/wr),-t/wr]:(t-=zp,t<tc?[a0-t,l0-wr,-Math.PI]:(t=(t-tc)/wr,[-a0-wr*Math.sin(t),l0-wr*Math.cos(t),-Math.PI-t])))}function Bw({box:n,rod:t}){n(0,0,0,rx*.92,.054,.392,4802110,1);for(let e of Tr)n(0,.032,e*.094,.087,.023,.143,3551790,1),n(-.048,.036,e*.097,.017,.034,.188,c0,1,[0,.078*e,0]),n(.027,.003,.205*e,.063,.058,.034,je,1),t([.026,.003,.22*e],[.026,.003,.229*e],.017,c0,.017,1,6)}function kw({rod:n,box:t}){let e=(i,r,s,o,a=0,l=20)=>n([0,0,i],[0,0,r],s,o,s,a,l);e(-.155,.155,.174,Fw,1);for(let i of Tr){e(.154*i,.175*i,.143,6511943),e(.175*i,.181*i,.103,4012336,1),e(.181*i,.192*i,.065,kp,0,12);for(let r=0;r<6;r++){let s=r*Math.PI/3;t(Math.cos(s)*.119,Math.sin(s)*.119,.178*i,.021,.019,.013,je,1,[0,0,s])}}}function nx(n,t,e,i,r){let s=t(e,i).children[0],o=new On(s.geometry,s.material,r);return o.name=e,o.castShadow=o.receiveShadow=!0,o.instanceMatrix.setUsage(ko),n.add(o),o}function u0(n,t,e=t){let i=n.getObjectByName("track:link"),r=n.getObjectByName("track:wheel");if(!(!i||!r)){for(let s=0;s<2;s++){let o=(2*s-1)*.704,a=s?e:t;for(let l=0;l<Jf;l++){let[c,u,f]=Ow(a+l*rx);i.setMatrixAt(s*Jf+l,ex.makeRotationZ(f).setPosition(c,u,o))}for(let l=0;l<5;l++)r.setMatrixAt(s*5+l,ex.makeRotationZ(-a/.174).setPosition((l-2)*.357,.263,o))}for(let s of[i,r])s.instanceMatrix.needsUpdate=!0,s.boundingSphere||=new Li(new D(0,.32,0),1.8)}}var ix=new WeakMap;function sx(n,t){let e=ix.get(n);if(!e){ix.set(n,{x:t.x,y:t.y,angle:n.rotation.y,l:0,r:0});return}let i=t.x-e.x,r=t.y-e.y,s=n.rotation.y,o=Math.atan2(Math.sin(s-e.angle),Math.cos(s-e.angle)),a=Math.hypot(i,r)>.95?0:i*Math.cos(s)-r*Math.sin(s);e.x=t.x,e.y=t.y,e.angle=s,!(Math.abs(a)+Math.abs(o)<1e-4)&&(e.l+=a-.704*o,e.r+=a+.704*o,u0(n,e.l,e.r))}function f0(n){for(let t of n.children)t.isInstancedMesh&&t.name.startsWith("track:")&&t.dispose()}function ox(n,t,e){let{group:i,box:r,rod:s,tube:o,ball:a}=n,l=Ye(n),c=e?8811876:5789517;nx(i,t,"track:link",Bw,2*Jf),nx(i,t,"track:wheel",kw,10),u0(i,0),l([[-1.28,.716],[-1.136,.307],[.97,.295],[1.328,.576],[1.328,.644],[.597,.862],[-1.262,.814]],0,1.132,c,0,.02),r(-.18,.82,0,1.39,.078,1.31,c,0),o(-.043,.885,0,.592,.093,3618867,.589,32,1);for(let f of Tr){let d=.704*f;for(let h of Tr){let p=a0*h,m=x=>[p,l0,d+x*f];s(m(-.158),m(.162),.221,je,.221,1,24),s(m(.161),m(.176),.193,kp,.193,0,24),s(m(.175),m(.181),.14,3157290,.14,1,18),s(m(.179),m(.195),.083,c,.073,0,12);for(let x=0;x<10;x++){let g=x*.62832;r(p+.169*Math.cos(g),l0+.169*Math.sin(g),d+.178*f,.027,.019,.016,c0,1,[0,0,g])}}r(-.027,.633,d,2.604,.051,.455,je,1);for(let h=0;h<6;h++){let p=-1.057+h*.407,m=h===0?.416:h===5?.437:.358+.012*Math.cos(h*4+f);l([[p-.194,.659],[p+.189,.664],[p+.201,m+.029],[p-.161,m]],f*.959,.038,h===1?6641476:c,0,.008),r(p,.674,d,.393,.049,.484,h===4?5855555:c,0);for(let x of Tr)r(p+x*.133,.63,.985*f,.051,.066,.019,je,1),s([p+x*.133,.613,.992*f],[p+x*.133,.613,1.006*f],.011,c0,.011,1,6);if(h<2){r(p,.759,d,.388,.116,.362,c,0),r(p,.822,d,.391,.023,.37,je,1),r(p,.835,d,.385,.01,.351,c,0);for(let x of Tr)r(p+x*.121,.766,d+.184*f,.046,.069,.024,je,1)}}r(-1.043,.843,.24*f,.428,.047,.425,2435366,1);for(let h=0;h<11;h++)r(-1.234+h*.038,.871,.24*f,.019,.031,.414,je,1,[0,0,.39]);r(-1.278,.639,.367*f,.061,.158,.267,je,1);for(let h=0;h<4;h++)r(-1.314,.595+.03*h,.367*f,.028,.015,.243,2369574,1,[0,0,-.26]);r(-1.267,.702,d,.052,.085,.13,je,1),r(-1.3,.709,d,.023,.049,.093,10303779,1),r(1.196,.666,d,.277,.057,.464,c,0,[0,0,-.159]),r(1.336,.585,d,.056,.144,.438,3618613,1,[0,0,.228]),r(1.295,.737,f*.507,.136,.157,.174,je,1,[0,0,-.116]),s([1.353,.737,f*.507],[1.372,.737,f*.507],.069,1514267,.069,1,16),s([1.371,.737,f*.507],[1.377,.737,f*.507],.051,14866360,.049,-1,16);for(let h of Tr)s([1.386,.683,f*.507+.033*h],[1.386,.797,f*.507+.033*h],.007,je);s([1.387,.803,f*.426],[1.387,.803,f*.588],.011,je),r(1.26,.523,f*.379,.114,.132,.086,je,1);for(let h=0;h<14;h++){let p=m=>[1.326+.051*Math.cos(m*.4488),.475+.071*Math.sin(m*.4488),f*.38];s(p(h),p(h+1),.016,kp,.017,1)}for(let h=0;h<4;h++)r(.713+.159*h,.861-.047*h,f*.256,.145,.072,.484,h===0?je:c,0,[0,0,-.28])}let u=f=>[1.368+.009*Math.sin(f*2)-.053*Math.max(0,Math.sin(f)),.645+.089*Math.sin(f)+.005*f-.06,.279*Math.cos(f)+.006*f-.081];for(let f=0;f<76;f++)s(u(f*.342),u((f+1)*.342),.011,f%7?4277058:c0,.011,1,6);for(let f of Tr){r(1.392,.647,f*.182,.022,.269,.039,je,1);for(let d=0;d<5;d++){let h=.698+.122*d;s([h,.91-.038*d,f*.401],[h+.005,.924-.038*d,f*.401],.016,je,.014,1,6)}}}function ax(n){let{box:t,rod:e,tube:i,ring:r}=n,s=Ye(n),o=5855566;i(0,0,0,.51,.124,je,.508,32,1),s([[-.657,.089],[-.637,.359],[-.422,.396],[.255,.392],[.563,.236],[.432,.054],[-.57,.052]],0,.893,o,0,.014);for(let l of Tr){for(let c=0;c<3;c++){let u=-.456+.226*c;s([[u-.104,.102],[u-.114,.363],[u+.078,.356],[u+.112,.151],[u+.066,.088]],l*.497,.186,c===0?4738373:o,0,.011);for(let f of Tr)e([u+f*.061,.258,.588*l],[u+f*.061,.258,.61*l],.014,je,.014,1,6)}s([[.138,.1],[.168,.374],[.389,.367],[.637,.19],[.588,.081]],l*.273,.29,l>0?5658439:o,0,.012),s([[.134,.091],[.185,.347],[.306,.328],[.499,.195],[.469,.083]],l*.482,.124,o,0,.009),t(.315,.211,.552*l,.208,.032,.013,je,1,[0,0,-.135]);for(let c=0;c<4;c++){let u=-.433+c*.089,f=[u+.04,.49,l*.629];e([u,.299,l*.49],f,.034,3553330,.039,1,12),e(f,[u+.043,.503,l*.638],.039,2171938,.037,1,12)}}i(-.118,.414,.19,.165,.042,je,.16,24,1),i(-.118,.449,.19,.141,.033,o,.141,24,0),t(-.102,.478,.19,.099,.022,.023,je,1);for(let l=0;l<8;l++){let c=l*.7854;t(-.118+.15*Math.cos(c),.452,.19+.15*Math.sin(c),.041,.042,.068,2569272,1,[0,-c,0])}t(.147,.446,-.183,.209,.121,.166,5658953,0),t(.252,.457,-.183,.018,.079,.144,2237988,1),t(.265,.457,-.183,.014,.051,.117,4810860,-1),t(.167,.509,-.183,.254,.017,.187,je,1);for(let l of Tr){let c=l*.414;e([-.493,.314,c],[-.534,.562,c],.022,je,.016,1),e([-.534,.562,c],[-.563,.881+l*.072,c],.008,2303784,.004,1)}let a=(l,c,u,f,d=1,h=u)=>e([l,.205+.106*(l-.27),0],[c,.205+.106*(c-.27),0],u,f,h,d,24);a(.335,.631,.149,3750962,0,.124),a(.603,.835,.105,5723972,7,.087),a(.686,1.666,.071,3751227,1,.056),a(.866,1.135,.084,o,0,.078);for(let l of[.637,.748,.839,.87,1.126,1.359,1.518])a(l,l+.023,l<.81?.103:l<1.18?.088:.069,je);a(1.526,1.677,.073,3487541),a(1.677,1.685,.067,c0),a(1.685,1.69,.052,921103,-1)}function lx(n){let t=new un(n);t.needsUpdate=!0,t.anisotropy=4;let e=new xn({vertexColors:!0,roughness:.68,metalness:.28});return e.onBeforeCompile=i=>{i.uniforms.finishAtlas={value:t};let r=`varying vec3 loc; varying vec3 face; varying vec2 coatInfo;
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
 roughnessFactor=clamp(.654-.12*bare-.22*worn+.18*textile+.26*mud+.34*noise,.34,.965);`)},e}function h0(n,t,e){let i=Zt((n-t)/(e-t),0,1);return i*i*(3-2*i)}var $f=new WeakMap;function ec(n){let t=$f.get(n);t&&(t.vehicle.removeFromParent(),f0(t.vehicle),$f.delete(n))}function Kf(n,t,e,i=!0,r=0){let s=n.getObjectByName("bridge:car");if(!s)return;let o=n.getObjectByName("bridge:line"),a=n.getObjectByName("bridge:block"),l=n.getObjectByName("bridge:load"),c=t&&(t.type==="0tank"||t.type==="0arty"),u=c?Zt(1-t.left/mt[t.type].time,0,1):0,f=$f.get(n);f&&(!c||f.type!==t.type)&&(ec(n),f=null);let d=r===0;if(s.visible=o.visible=a.visible=d,l.visible=!1,!c){s.position.x=o.position.x=a.position.x=.72,o.scale.y=3.13-1.855,a.position.y=1.855;return}if(!f){let _=e(mt[t.type]).clone();_.name="bay:vehicle";let M=_.getObjectByName("turret");f={type:t.type,vehicle:_,turret:M,seat:M.position.y},n.add(_),$f.set(n,f)}let{vehicle:h,turret:p,seat:m}=f,x=i?h0(u,.825,1):0,g=.2+2.92*x;h.position.set(0,.232*(1-h0(x,.05,.58)),g),h.rotation.y=-Math.PI/2,f.previous!==g&&(u0(h,g-.2),f.previous=g);let y=d?.266*(1-h0(u,.304,.587)):0;p.position.y=m+y,p.visible=u>=.22;let b=.72*(1-h0(u,.01,.212))+.78*h0(u,.69,.812),v=u>=.22&&u<.608&&d,S=.232+m+(t.type==="0tank"?1.004:1.074)+y+.21*h0(u,.607,.722);s.position.x=o.position.x=a.position.x=b,o.scale.y=3.13-S,a.position.y=S,l.position.copy(a.position),l.visible=v}var Zr=10333109,nc=12766929,zn=6518405,ln=3359566,kn=2108214,d0=1055267,ic=406337,io=9544364,Ar=2682342;var jr=[-1,1],Er=Math.PI,zw=[0,0,Er/2];function p0(n){return{plate:Ye(n),pivot:(i,r,s,o,a)=>{for(let[l,c,u]of[[0,1,ln],[.026,.82,zn],[.048,.7,kn],[.065,.38,io],[.074,.2,ic]])n.rod([i,r,s+l*a],[i,r,s+(l+.028)*a],o*c,u,o*c,1,14);for(let l=0;l<6;l++){let c=l*Er/3;n.box(i+Math.cos(c)*o*.59,r+Math.sin(c)*o*.59,s+.08*a,.023,.023,.022,io)}}}}function Gw(n){let{rod:t,led:e,box:i,tube:r}=n,{plate:s}=p0(n);s([[-.48,.28],[-.3,.1],[.22,.14],[.46,.4],[.53,.85],[.12,1.078],[-.49,.93]],0,.788,ln,1,.038),s([[-.41,.78],[-.21,1.042],[.161,1.104],[.61,.937],[.53,.739],[.18,.653]],0,.686,Zr,2,.035),s([[-.19,1.05],[.16,1.114],[.63,.94],[.61,.895],[.106,1.03]],0,.344,nc),s([[.29,.818],[.65,.89],[.618,.672],[.438,.543],[.24,.6]],0,.61,d0,1),s([[.343,.68],[.51,.5],[.456,.237],[.286,.166],[.008,.234]],0,.548,zn),i(.65,.8,0,.047,.094,.49,ic,1,[0,0,-.19]),e(.677,.815,0,.026,.032,.401,Ar),i(.464,.381,0,.11,.204,.34,kn,1,[0,0,-.26]);for(let o=0;o<5;o++)i(.534,.387,(o-2)*.062,.033,.161,.022,ln,0,[0,0,-.26]);for(let o of jr){let a=o*.422;s([[-.49,.851],[-.264,.982],[.114,.96],[.462,.806],[.407,.494],[.255,.291],[-.127,.375],[-.418,.511]],a,.18,Zr),s([[-.115,.447],[.397,.528],[.29,.213],[.097,.103],[-.248,.239]],a,.103,ln,1),i(.474,.548,o*.369,.116,.13,.133,ln,1,[0,0,-.26]),e(.538,.555,o*.37,.036,.049,.097,Ar),s([[-.685,.343],[-.632,.97],[-.485,1.034],[-.382,.866],[-.444,.301]],o*.263,.293,zn);for(let l=0;l<7;l++)i(-.691+l*.006,.48+l*.069,o*.261,.058,.036,.243,d0,1,[0,0,.16]);t([-.471,.97,o*.34],[-.51,1.267,o*.34],.022,kn,.012),t([-.015,.695,a],[-.015,.695,.91*o],.222,kn,.213,1,16),s([[-.467,.98],[.046,1.013],[.322,.882],[.423,.452],[.228,.441],[-.024,.529],[-.398,.471]],o*.758,.465,ln,1,.029),s([[-.495,.884],[-.398,1.029],[.091,1.065],[.352,.924],[.454,.58],[.14,.492],[-.181,.522],[-.412,.653]],o*.784,.492,nc,2,.026),s([[-.389,.67],[-.235,.885],[.213,.861],[.292,.645],[.024,.549]],o*1.045,.041,Zr,2,.009);for(let l=0;l<4;l++)i(-.307+l*.072,1.069+l*.004,.803*o,.04,.032,.302,kn,1,[0,0,.07]);for(let l of jr)i(.008+l*.074,.718,1.076*o,.182,.044,.019,624260,-1,[0,0,.613*l]);for(let[l,c]of[[-.377,.74],[.312,.707],[.196,.922],[-.272,.951]])i(l,c,1.047*o,.032,.031,.029,kn,1);i(.386,.826,.79*o,.033,.119,.245,kn,1,[0,0,.295]);for(let l=-1;l<2;l++)i(.414,.83,(.77+l*.062)*o,.033,.072,.029,zn,1,[0,0,.295]);t([-.097,.638,.807*o],[.047,-.008,.967*o],.148,kn,.16,1,12),t([-.263,.552,.927*o],[-.061,.074,1.029*o],.056,ln,.045,1,10),t([.092,.548,.918*o],[.168,.175,1.033*o],.067,io,.047,0,10),s([[-.159,.411],[.055,.351],[.202,.108],[.088,-.058],[-.13,-.023],[-.214,.162]],o*.966,.255,zn,1)}r(0,.134,0,.326,.27,kn,.362,16,1),r(0,.105,0,.354,.071,io,.354,16,1)}function Vw(n){let{rod:t,led:e,box:i,tube:r}=n,{plate:s}=p0(n),o=(a,l,c,u,f,d=1)=>t([a,0,0],[l,0,0],c,u,f,d,16);o(-.19,.67,.168,kn,.163),o(.33,.68,.145,ln,.147),o(.637,.82,.176,zn,.128),o(.815,.868,.131,d0,.125),o(.862,.892,.076,Ar,.076,-2);for(let a of jr){s([[-.223,.117],[-.152,.221],[.211,.22],[.446,.109],[.392,-.056],[.09,-.18],[-.18,-.11]],.175*a,.081,Zr,2,.018),s([[.335,.151],[.506,.177],[.671,.08],[.606,-.011],[.369,.011]],a*.148,.119,zn);for(let l=0;l<3;l++)i(-.072+l*.072,.06,.227*a,.039,.145,.017,ln,1,[0,0,-.34]);e(.459,.091,.215*a,.127,.021,.014,Ar),t([.32,-.142,.112*a],[.717,-.11,.094*a],.036,io,.032,1)}s([[-.162,.141],[-.102,.254],[.38,.263],[.557,.149],[.465,.131]],0,.313,nc);for(let a=0;a<3;a++)o(.453+.071*a,.483+.071*a,.176,d0,.176);r(.888,0,0,.059,.022,11534334,.059,16,-2,zw)}function Hw(n,t){let{rod:e}=n,{plate:i,pivot:r}=p0(n);e([0,0,0],[0,-.621,0],.177,kn,.125,1,14),i([[-.179,-.009],[.034,.107],[.21,.019],[.216,-.369],[.058,-.525],[-.122,-.487]],0,.345,zn,1),i([[-.141,.012],[.101,.077],[.242,-.041],[.212,-.276],[.038,-.377],[-.137,-.28]],.12*t,.215,Zr),r(0,0,.212*t,.181,t),e([-.166,-.131,.111*t],[-.178,-.52,.111*t],.064,io,.034,0,10)}function Ww(n,t){let{rod:e,box:i,led:r}=n,{plate:s,pivot:o}=p0(n);e([0,0,0],[0,-.683,0],.121,kn,.105,1,14),s([[-.214,-.158],[-.007,-.052],[.174,-.283],[.17,-.563],[-.068,-.631],[-.164,-.448]],0,.317,ln,1),s([[.007,-.108],[.149,-.143],[.229,-.253],[.177,-.49],[.074,-.63],[-.074,-.516],[-.104,-.313]],.113*t,.17,Zr),s([[-.192,-.211],[-.117,-.146],[-.079,-.341],[-.058,-.53],[-.208,-.561]],.11*t,.161,zn,1),s([[.096,.186],[.238,.049],[.204,-.164],[.102,-.212],[.07,.042]],0,.383,nc),o(0,0,.18*t,.174,t);for(let a=0;a<3;a++)i(.104,-.292-a*.057,.208*t,.11,.025,.017,kn,1);r(.083,-.491,.21*t,.097,.026,.021,Ar),e([-.157,-.161,0],[-.146,-.631,0],.047,io,.037,0)}function Xw(n,t){let{box:e}=n,{plate:i,pivot:r}=p0(n);i([[-.247,-.177],[-.207,-.026],[-.081,.104],[.116,.09],[.269,-.081],[.273,-.183]],0,.383,ln,1),i([[-.197,.029],[.049,.112],[.154,.074],[.27,-.081],[.153,-.138],[-.189,-.078]],0,.438,Zr),r(0,.003,.214*t,.099,t);for(let s of jr)i([[.109,-.211],[.166,-.071],[.291,-.066],[.409,-.164],[.394,-.211]],s*.128,.16,zn,1,.009),e(.301,-.187,s*.126,.203,.042,.112,kn,1);e(-.149,-.19,0,.213,.04,.371,d0,1)}function cx({group:n,box:t,rod:e},i,r){r(n,"thorax",i("helix:thorax",Gw),0,1.317,0),e([0,1.31,-.571],[0,1.31,.571],.153,ln,.153,1,16),t(0,1.308,0,.4,.213,.585,zn,1);for(let a of jr){r(n,"upper"+a,i("helix:upper"+a,u=>Hw(u,a)),0,1.31,a*.431);let l=n.children.at(-1);r(l,"lower",i("helix:shin"+a,u=>Ww(u,a)),0,-.625,0);let c=l.children.at(-1);r(c,"sole",i("helix:shoe"+a,u=>Xw(u,a)),0,-.68,0),r(n,"cutter"+a,i("helix:gun",Vw),.041,1.309,.958*a)}rc(n,{id:0},0,0,0)}function ux(n,t,e){let i=n.userData.motion??={blend:0,phase:(t.id||0)*.62};return i.blend+=(+!!t.walk-i.blend)*(1-Math.exp(-e*15)),i.phase+=e*(t.chill>0?.42:1)*11.36,i}function rc(n,t,e,i,r){let{phase:s,blend:o}=ux(n,t,i),a=1-Zt((r-(t.fired??-2))/.27,0,1),l=1-Zt((r-(t.fired??-2)-.7)/.33,0,1),c=o*Math.sin(s)*.064,u=o*(.043*Math.cos(s*2)-.025)-.049*a;n.position.y=u;let f=n.getObjectByName("thorax");f.rotation.y=c*1.32,f.rotation.z=.044*a-.058*o+.009*Math.sin(e*2.2);for(let d of jr){let h=n.getObjectByName("upper"+d),p=h.getObjectByName("lower"),m=p.getObjectByName("sole"),x=(s/(Er*2)+(d===1?.5:0))%1,g=Zt((x-.55)/.45,0,1),y=d*.128*(1-o)+o*(x<.55?.47-.94*x/.55:-.47*Math.cos(g*Er)),b=h.position.y+u-.222-.24*o*Math.sin(g*Er)**2,v=-p.position.y,w=-m.position.y,S=Math.acos(Zt((y*y+b*b-v*v-w*w)/(2*v*w),-1,1));h.rotation.z=Math.atan2(y,b)+Math.atan2(w*Math.sin(S),v+w*Math.cos(S)),p.rotation.z=-S,m.rotation.z=S-h.rotation.z-.21*o*Math.sin(g*Er*2);let _=n.getObjectByName("cutter"+d);_.rotation.z=-.82*(1-l)+.046*d*o*Math.sin(s)+.06*a,_.rotation.y=d*(l?.142:-.046),_.position.x=.041-.081*a+d*c}}function qw(n){let{tube:t,box:e}=n;t(0,0,0,.091,.114,ln,.069,18,1);for(let i=0;i<9;i++){let r=2*Er*i/9,s=Math.cos(r),o=Math.sin(r);e(.234*s,0,.234*o,.309,.018,.083,ln,1,[.24,-r,.023]),e(.365*s,.005,.365*o,.017,.026,.072,zn,1,[0,-r,0])}}function Yw(n){let{rod:t,ball:e,box:i}=n;e(0,0,0,.388,.335,.369,ln,1);for(let r of jr)i(.02,0,r*.151,.236,.21,.068,zn,1,[0,0,-.22]);t([.087,0,0],[.225,0,0],.156,d0,.115,1,20),t([.206,0,0],[.228,0,0],.119,io,.11,0,20),t([.228,0,0],[.256,0,0],.102,ic,.089,-1,20),e(.25,0,0,.06,.107,.107,Ar,-2)}function fx(n,t,e){let{plate:i}=p0(n),{group:r,box:s,led:o,rod:a,tube:l,put:c}=n;i([[-.621,.034],[-.319,.207],[.248,.199],[.476,.031],[.289,-.12],[-.293,-.098]],0,.402,ln,1),i([[-.532,.112],[-.232,.257],[.154,.242],[.531,.077],[.492,.012],[.292,.021],[.08,.107]],0,.383,nc,2,.018),i([[.304,.006],[.494,.024],[.477,-.085],[.261,-.144]],0,.312,ic,1),o(.51,-.02,0,.023,.037,.248,Ar),e(r,"lens",t("helix:eye",Yw),.202,-.22,0);for(let u of jr){i([[-.548,.027],[-.328,.187],[.113,.217],[.379,.054],[.301,-.092],[-.142,-.072]],u*.217,.065,Zr);for(let h=0;h<5;h++)s(-.33+h*.055,.084,u*.262,.028,.111,.022,ln,1,[0,0,-.42]);s(.227,.062,u*.254,.126,.057,.023,ic,1,[0,0,-.412]),o(.232,.064,u*.269,.076,.016,.01,Ar);let f=.794*u;a([0,.043,.148*u],[0,.091,f],.098,ln,.083,1,10),a([-.269,.07,.18*u],[-.079,.078,.516*u],.045,zn,.034,1),s(-.027,.149,.337*u,.306,.071,.323,Zr,2,[-.13*u,0,0]);let d=(h,p,m,x,g,y=2*Er,b=0)=>{let v=[[h-.019,p-m/2],[h+.014,p-m/2],[h+.023,p-m*.23],[h+.023,p+m*.27],[h+.013,p+m/2],[h-.019,p+m/2],[h-.023,p+m*.22],[h-.023,p-m*.29],[h-.019,p-m/2]],w=new yr(v.map(S=>new it(...S)),Math.ceil(y*6),b,y);c(w,-.047,.111,f,1,1,1,x,void 0,g)};d(.436,.038,.159,ln,1),d(.463,.046,.112,Zr,2);for(let h=0;h<6;h++){let p=h*Er/3;d(.465,-.036,.045,Ar,-2,.939,p),d(.454,.117,.026,zn,1,.94,p),s(-.047+.462*Math.sin(p),.024,f+.462*Math.cos(p),.041,.154,.054,kn,1,[0,p,0])}for(let h of[0,2*Er/3,4*Er/3])a([-.047,-.028,f],[-.047+Math.sin(h)*.444,.098,f+Math.cos(h)*.444],.019,kn,.024,1);l(-.047,.016,f,.096,.187,ln,.114,16,1),l(-.047,-.064,f,.065,.063,zn,.087,16,1),l(-.047,-.096,f,.041,.022,Ar,.043,12,-2),e(r,"fan"+u,t("helix:fan",qw),-.047,.164,f),a([-.094,-.015,u*.215],[-.017,-.192,u*.362],.06,ln,.039,1),i([[-.242,-.227],[-.185,-.118],[.169,-.152],[.261,-.259],[.013,-.31]],u*.413,.169,zn,1,.009);for(let h of jr){let p=-.231+h*.063;a([.044,p,.416*u],[.344,p,.416*u],.052,ln,.044,1,12),a([.292,p,.416*u],[.354,p,.416*u],.061,kn,.055,1,12),o(.362,p,.416*u,.022,.046,.046,Ar)}}}function Qf(n,t,e,i,r){let{phase:s,blend:o}=ux(n,t,i);n.rotation.z=-.166*o+.025*Math.sin(s*.28),n.rotation.order="YXZ",n.rotation.x=.055*Math.cos(s*.21);let a=n.getObjectByName("lens");a.rotation.z=r-(t.fired??-10)<.79?-.35:-.139,a.rotation.y=r-(t.fired??-10)<.79?0:.45*Math.sin(s*.154);for(let l of jr)n.getObjectByName("fan"+l).rotation.y=e*32*l}var g0=class extends Pi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new fi;t.deleteAttribute("uv");let e=new xn({side:Bn}),i=new xn,r=new Do(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new me(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new On(t,i,6),a=new qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new me(t,m0(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new me(t,m0(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new me(t,m0(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new me(t,m0(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new me(t,m0(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new me(t,m0(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function m0(n){return new El({color:0,emissive:16777215,emissiveIntensity:n})}var $r=[-1,1],ni=3158583,Jr=5067086,vs=8419694,Rr=1513499,Zw=7759180,sc=5461309;function hx({put:n},t,e,i,r,s,o=0){let a=new D(Math.cos(o),Math.sin(o),0),l=[[-s,r*.79,394759],[-.018,r*.812,1645085],[-.004,r*.824,3684146],[0,r*.862,7829362],[0,r*.964,10457207],[-.005,r,5985611],[-s,r*.99,3420979]].reverse(),c=new yr(l.map(([d,h])=>new it(h,d)),36),u=[];for(let d=0;d<=36;d++)for(let h=0;h<l.length;h++){let p=new Vt(l[h][2]).multiplyScalar(.88+.22*Math.sin(d*38+h*3));u.push(p.r,p.g,p.b)}c.setAttribute("color",new Wt(u,3)),c.rotateZ(o-Math.PI/2),n(c,t,e,i,1,1,1,16777215);let f=new hl(r*.85,36);f.rotateY(Math.PI/2),f.rotateZ(o),n(f,t-s*a.x,e-s*a.y,i,1,1,1,263175)}function dx(n){let{box:t,rod:e,pad:i,put:r}=n,s=.137,o=(l,c,u,f,d=0,h=13)=>e([l,.91+d,s],[c,.91+d,s],u,f,u,h,18);i(.282,.908,s,.305,.102,.083,ni,13),i(.081,.899,s,.143,.096,.073,4868417,7),t(.056,.891,s,.035,.112,.086,Rr,7),o(.093,.202,.032,ni),t(.225,.811,s,.059,.147,.056,Rr,13,[0,0,-.23]);for(let l=0;l<=5;l++)t(.222+.003*l,.798+.012*l,s,.061,.005,.06,Jr,13,[0,0,-.23]);t(.284,.81,s,.097,.01,.034,Jr,13),t(.329,.84,s,.01,.062,.034,Jr,13),e([.254,.876,s],[.272,.833,s],.007,vs);let a=(l,c=0,u=0)=>[.376+.045*l*l+c,.872-.181*l,s+u];for(let l=0;l<6;l++){let c=(l+.5)/6,u=Math.atan(c*.494);t(...a(c),.081,.037,.062,Jr,13,[0,0,u]);for(let f of $r)for(let d of[-1,0,1])e(a(l/6,d*.021,.031*f),a((l+1)/6,d*.021,.031*f),.0034,ni)}t(...a(1),.094,.022,.074,Rr,7,[0,0,.454]),o(.4,.885,.0215,ni),o(.405,.674,.049,8745568,0,13);for(let l of $r){for(let c=0;c<7;c++)for(let u of[-1,1])t(.439+c*.033,.905+u*.016,s+l*.046,.021,.012,.009,Rr,13);t(.355,.915,s+l*.044,.119,.029,.012,Rr,13),t(.35,.914,s+l*.051,.079,.019,.01,vs,13);for(let c of[.197,.25,.292,.429,.671])e([c,.889,s+l*.038],[c,.889,s+l*.047],.006,vs)}t(.443,.96,s,.482,.013,.054,Jr,13);for(let l=0;l<21;l++)t(.224+.022*l,.969,s,.014,.013,.057,ni,13);i(.284,.993,s,.108,.045,.065,ni,13),o(.202,.362,.041,ni,.119),o(.201,.229,.045,Rr,.119),o(.328,.37,.046,Rr,.119),o(.369,.372,.036,3232104,.119,-1),o(.372,.373,.027,5535364,.119,-1);for(let l of $r)e([.28,1.032,s+l*.027],[.28,1.032,s+l*.053],.019,Jr,.018,13,14);t(.66,.984,s,.024,.067,.015,ni,13);for(let l of[.703,.805,.819,.853])o(l,l+.013,.027,Jr);o(.842,.888,.031,Rr),hx(n,.926,.91,s,.034,.038);for(let l=0;l<4;l++)for(let c of $r)t(.852+.012*l,.91,s+.031*c,.006,.021,.004,ni);for(let l=0;l<2;l++){let c=new ei([[.093,.902],[.137,.727],[.216,.618],[.448,.645],[.616,.875]].map(([u,f])=>new D(u,f,s+.076+l*.009)));r(new Ni(c,24,.006,6,!1),0,0,0,1,1,1,l?Zw:sc,void 0,7)}}function px(n){let{box:t,rod:e}=n,i=.274,r=s=>1.106+.066*s;hx(n,.768,r(.768),i,.114,.127,.0659);for(let s of $r){if(s>0)for(let o=0;o<8;o++){let a=Math.PI*o/4;e([.663,r(.663)+.103*Math.cos(a),i+.103*Math.sin(a)],[.731,r(.731)+.107*Math.cos(a),i+.107*Math.sin(a)],.0045,o%2?vs:ni)}t(.275,1.242,.226+s*.049,.148,.072,.018,ni,13);for(let o of[.229,.335])e([o,1.246,.226+s*.045],[o,1.246,.226+s*.062],.009,vs)}for(let s=0;s<6;s++)t(.183,.954+.014*s,.269,.078,.007,.062,Rr,7,[0,0,.12]);t(.364,1.238,.227,.009,.038,.038,9646660),t(.37,1.247,.22,.003,.009,.014,15112056);for(let[s,o]of[[.037,.144],[.244,.066]]){t(s,1.083,i+.092,o,.048,.004,12760987,7);for(let a=0;a<3;a++)t(s,1.07+.012*a,i+.095,o*(.61+.09*a),.005,.002,ni)}}function mx({put:n,box:t,rod:e,ball:i},r){let s=(a,l,c,u)=>{let f=new di(1,24,16),d=f.attributes.position;for(let h=0;h<d.count;h++){let p=d.getX(h),m=d.getY(h),x=d.getZ(h),g=b=>Math.sign(b)*Math.pow(Math.abs(b),.49),y=1+.028*Math.sin(29*m+u+p*6+x)*Math.sin(4*x+u);d.setXYZ(h,g(p)*y,g(m),g(x)*y)}f.computeVertexNormals(),n(f,...a,...l,c,void 0,7)};if(!r){s([-.214,.839,0],[.125,.189,.171],5855558,6),s([-.312,.862,.016],[.072,.109,.126],8089949,7),s([-.211,1.005,0],[.115,.054,.176],7498063,1);for(let a of $r){for(let l=0;l<2;l++){let c=a*(.07+.021*l);e([-.374,.779,c],[-.366,.962,c],.012,sc,.011,7,9),e([-.366,.962,c],[-.279,1.047,c],.012,sc,.011,7,9)}t(-.385,.88,.08*a,.017,.049,.057,Rr,13),t(-.396,.885,.08*a,.009,.027,.037,vs,13)}}for(let a of $r){s([.217,.778,.113*a],[.057,.09,.063],r?8483932:5592385,a+3),s([.233,.84,.113*a],[.048,.035,.064],r?7958878:7235919,a+2),t(.275,.797,.113*a,.019,.066,.024,sc,7),t(.285,.792,.113*a,.012,.022,.035,ni,13);for(let l=0;l<4;l++)t(.194+l*.013,.969-.016*l,.158*a,.013,.006,.066,sc,7,[0,0,.67])}let o=new ei([[-.266,1.049,-.131],[-.072,1.132,-.145],[.08,1.081,-.174],[.196,.988,-.151],[.22,.91,-.134]].map(a=>new D(...a)));n(new Ni(o,32,.007,7,!1),0,0,0,1,1,1,Rr)}function Gp(n,t,e,i,r,s=26,o=7){let a=new ei(t.map(u=>new D(...u))),l=new Re(1,1,16,s),c=l.attributes.position;for(let u=0;u<=s;u++){let f=u/s,d=a.getPoint(f),h=a.getTangent(f),p=Math.hypot(h.x,h.y)||1,m=x=>Math.sign(x)*Math.pow(Math.abs(x),.506);for(let x=0;x<=16;x++){let g=x*Math.PI/8,y=i*m(Math.cos(g));c.setXYZ(u*17+x,d.x-h.y*y/p,d.y+h.x*y/p,d.z+e*m(Math.sin(g)))}}l.computeVertexNormals(),n.put(l,0,0,0,1,1,1,r,void 0,o)}function gx(n,t){let{box:e,rod:i,put:r}=n,s=t?7300949:5328446,o=t?9732710:7758926;if(!t){let a=new ps(.119,.028,12,56),l=a.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),f=l.getY(c),d=l.getZ(c);l.setXYZ(c,u*1.08+.049,1.062+d-.056*u-.026*Math.sin(17*f),f)}a.computeVertexNormals(),r(a,0,0,0,1,1,1,3555385,void 0,7)}Gp(n,[[.115,.719,0],[.18,.746,0],[.193,.843,0],[.201,.913,0],[.185,.981,0],[.158,1.013,0]],.174,.044,s);for(let a of $r){let l=[[-.239,1.002,.146*a],[-.119,1.059,.17*a],[.007,1.084,.174*a],[.103,1.071,.165*a],[.173,1.032,.152*a],[.211,.976,.134*a],[.232,.904,.119*a],[.222,.805,.116*a]];Gp(n,l,.051,.021,s),Gp(n,l.map(([c,u,f],d)=>[c+(d>3?.018:0),u+(d<5?.018:0),f]),.028,.009,o);for(let c of $r){let u=new ei(l.map(([f,d,h],p)=>new D(f+(p>3?.012:0),d+(p<5?.012:0),h+c*.043)));r(new Ni(u,30,.0038,5,!1),0,0,0,1,1,1,o,void 0,7)}e(.211,1.006,.141*a,.022,.059,.078,ni,13,[0,0,.573]),e(.224,1.012,.141*a,.017,.034,.055,o,7,[0,0,.573]);for(let c of[-1,1])e(.23,1.014,.141*a+.032*c,.014,.057,.009,vs,13,[0,0,.573]);for(let c of[.866,.916,.966]){e(.24,c,.061*a,.012,.029,.115,s,7);for(let u=1;u<=2;u++)e(.248,c,u*.046*a,.005,.031,.006,o,7)}if(a<0){e(.251,.942,.126*a,.041,.083,.062,ni,13,[0,0,.236]);for(let c=0;c<5;c++)e(.274,.913+.012*c,.126*a,.007,.005,.041,vs,13,[0,0,.236])}}}function xx({rod:n,box:t,put:e},i,r){let s=r?6248267:4736056,o=new ei(Array.from({length:72},(a,l)=>{let c=l*Math.PI/36,u=Math.cos(c);return new D(i-.02+.17*u+.014*Math.max(0,-u),1.263-.072*Math.max(0,-u),.152*Math.sin(c))}),!0);e(new Ni(o,78,.0095,8,!0),0,0,0,1,1,1,2434340,void 0,7);for(let a of $r){let l=[[-.176,1.224,.059],[-.171,1.304,.063],[-.121,1.368,.062],[-.047,1.398,.044],[.055,1.377,.054],[.113,1.334,.059],[.136,1.267,.061]],c=new ei(l.map(([u,f,d])=>new D(i+u,f,a*d)));if(e(new Ni(c,28,.004,6,!1),0,0,0,1,1,1,s,void 0,7),r){n([i-.059,1.303,a*.149],[i+.051,1.298,a*.146],.022,s,.018,7,10);for(let u=0;u<3;u++)n([i-.059+.039*u,1.302,a*.153],[i-.059+.039*u,1.302,a*.176],.01,vs);for(let u=0;u<3;u++)t(i+.119+u*.009,1.309+u*.016,a*.045,.024,.016,.038,Jr,13);n([i+.118,1.267,a*.014],[i+.148,1.354,a*.026],.018,Jr)}}if(r){for(let a=0;a<6;a++){let l=a*2*Math.PI/6;n([i+.18,1.312+.044*Math.cos(l),.044*Math.sin(l)],[i+.218,1.297+.044*Math.cos(l),.044*Math.sin(l)],.003,Jr)}n([i+.227,1.298,0],[i+.23,1.298,0],.026,2700871,.026,-3,18)}}var th=[-1,1],vn=3421233,jw=5457975,Jw=6120008,yx=1513754;function _x(n,t,e){let{box:i,rod:r}=n,s=t==="tank";for(let l of th){let c=s?-.869:-.948;if(s)for(let u=0;u<2;u++)i(-.743,.222,l*(.126+.222*u),.186,.249,.205,u===1?5459774:4275511,7),i(-.743,.326,l*(.128+.222*u),.19,.039,.203,vn,1),i(-.743,.236,l*(.128+.222*u),.196,.231,.037,2632999,7);for(let u=0;u<3;u++){let f=.084+u*.133;r([c,f,.51*l],[-.396,f,.51*l],.014,vn),r([c,f,0],[c,f,.51*l],.015,vn)}for(let u=0;u<6;u++)r([c,.067,.097*l*u],[c,.403,.097*l*u],.012,vn);for(let u=0;u<5;u++)r([c+u*.091,.063,.512*l],[c+u*.091,.404,.512*l],.012,vn)}let o=s?-.686:-.687,a=s?.41:.591;for(let l=0;l<23;l++){let c=l*.039-.438;r([o,a,c],[o,a,c+.042],.105+.016*Math.sin(l*4),l%8===3?2566949:l%4===0?jw:6775631,.125,7,12)}if(s){r([-.243,.478,-.156],[-.243,.686,-.156],.032,vn),i(-.116,.671,-.156,.321,.092,.077,vn,1),r([.021,.688,-.156],[.521,.688,-.156],.018,yx,.014,1),i(-.196,.638,-.267,.166,.145,.113,Jw,1);for(let l=0;l<7;l++)i(.055+l*.027,.688,-.156,.014,.052,.046,vn,1)}}function vx(n){let{rod:t,tube:e,box:i}=n,r=Ye(n),s=9007705,o=7959395;e(-.11,0,0,.503,.149,vn,.497,32,1),r([[-.792,.069],[-.786,.438],[-.715,.493],[.119,.488],[.347,.213],[.212,.058]],0,1.015,s,0,.016);for(let a of th){let l=a*.523;r([[-.741,.11],[-.741,.426],[-.645,.462],[.083,.454],[.244,.219],[.171,.11]],l,.052,9534048,0,.007);for(let c=0;c<3;c++){let u=-.589+c*.241;i(u,.284,l+.032*a,.215,.243,.021,vn,1),i(u,.287,l+.046*a,.201,.226,.023,c===2?9008212:s,0);for(let f of th)i(u+.068*f,.393,a*.584,.047,.024,.018,o,1),t([u+.074*f,.217,a*.581],[u+.074*f,.217,a*.592],.01,vn,.01,1,6);i(u,.248,a*.593,.068,.008,.021,vn,1)}for(let c of[-.72,-.45,-.19,.081])t([c,.435,a*.539],[c,.498,a*.583],.01,vn),t([c,.495,a*.583],[c+.256,.495,a*.583],.01,vn);e(-.54,.538,a*.377,.033,.088,vn,.021,10,1),t([-.54,.576,a*.377],[-.615,a<0?1.111:.992,a*.401],.0085,yx,.003,1,7);for(let c=0;c<3;c++){let u=-.464+.158*c;i(u,.571,a*.334,.147,.144,.196,c===1?5788740:5326642,7,[0,.04,.09*c]),i(u,.57,a*.338,.024,.159,.211,3485477,7)}r([[.017,.458],[.221,.478],[.398,.331],[.386,.157],[.188,.105]],a*.188,.139,s,0,.013),t([.216,.283,a*.25],[.216,.283,a*.288],.104,vn,.097,1,18),t([.216,.283,a*.289],[.216,.283,a*.297],.065,o,.065,1,18)}e(-.247,.507,.018,.172,.036,vn,.168,24,1),e(-.247,.535,.018,.146,.026,s,.146,24,0),i(-.11,.584,.042,.084,.097,.158,vn,1),i(-.065,.589,.042,.012,.045,.103,3293764,1),i(-.782,.287,0,.046,.393,.722,vn,1);for(let a of th)i(-.815,.27,a*.156,.043,.308,.292,s,0),i(-.842,.25,a*.211,.024,.069,.014,vn,1)}function ro(n,t,e,i){let r=new ei(t.map(l=>new D(...l))),s=new Ni(r,10,1,6,!1),o=s.attributes.position,a=[];for(let l=0;l<=10;l++){let c=l/10,u=r.getPointAt(c);for(let f=0;f<7;f++){let d=f+l*7,h=new D().fromBufferAttribute(o,d).sub(u),p=e*(.06+.94*Math.sin((c*.72+.28)*Math.PI)**.83),m=.8+.22*Math.cos(f*Math.PI/3+l*.68)+.24*c;h.multiplyScalar(p).add(u),o.setXYZ(d,h.x,h.y,h.z),a.push(m,m,m)}}s.setAttribute("color",new Wt(a,3)),s.computeVertexNormals(),n(s,0,0,0,1,1,1,i)}function Mx({put:n,ball:t,rod:e,box:i},r){t(r+.103,1.128,0,.166,.149,.199,1382169,7);for(let c of[-1,1]){e([r+.141,1.147,c*.066],[r-.035,1.167,c*.122],.016,2367266,.012),e([r+.123,1.102,c*.063],[r-.051,1.142,c*.115],.011,2367266,.011),e([r+.17,1.179,0],[r+.133,1.158,c*.08],.009,5327428,.006),e([r+.133,1.158,c*.08],[r+.159,1.102,c*.055],.007,5327428,.005);for(let u=0;u<3;u++){let f=c*(.011+u*.018);i(r+.184-.005*u,1.124,f,.009,.062-.008*u,.011,4472124,-1,[c*.14,c*.36,.06])}t(r+.117,1.212,.047*c,.012,.012,.02,16739102,-2)}let l=oe(539);t(r-.139,1.34,0,.145,.123,.15,2365719,7),e([r-.16,1.345,0],[r-.203,1.356,0],.073,7611422,.066,6,14);for(let c=0;c<32;c++){let u=6.283*c/32,f=Math.sin(u),d=Math.cos(u),h=.23+l()*.25;ro(n,[[r-.17,1.35,d*.026],[r-.24,1.383+.045*f,d*.056],[r-.17-h*.59,1.37+.089*f,d*.078],[r-.17-h*.83,1.282+.098*f,d*.095-.035],[r-.18-h,1.27+f*.079+l()*.082,d*.105-.06+l()*.046]],.007+l()*.014,[3154465,1512730,3286052,2366234][c%4])}for(let c of[-1,1])for(let u=0;u<8;u++){let f=(.018+u*.011)*c;ro(n,[[r-.06,1.342,f],[r+.045,1.365-u*.006,f],[r+.104,1.319-u*.007,f*1.52],[r+.127,1.243-.011*u,f*1.6]],.008,2498076)}}function bx({rod:n,box:t},e){for(let i of[-1,1]){let s=[[-.405,-.024,.112],[-.354,-.007,.118],[-.323,.016,.114],[-.264,.065,.109],[-.214,.068,.116],[-.164,.047,.114],[-.067,.027,.115],[.003,.01,.107]];for(let o=1;o<s.length;o++){let a=([l,c,u])=>[c+i*.024,l,(u+.005)*e];n(a(s[o-1]),a(s[o]),.01,14734780,.01,6,5)}}t(.021,-.551,e*.04,.276,.024,.165,5326660,7);for(let i=0;i<3;i++)t(.03+.026*i,-.501,e*.117,.014,.037,.011,11481633,6,[0,0,.34])}function Sx({rod:n},t,e,i){let r=(s,o,a)=>[e[0]+(i[0]-e[0])*s+o,e[1]+(i[1]-e[1])*s-o*1.4,e[2]+t*a];n(r(.75,0,0),r(.87,0,0),.062,4791584,.055,6,12);for(let s of[-.018,0,.018])n(r(.01,s,.081),r(.29,s,.085),.009,14337965,.01,6,6),n(r(.29,s,.085),r(.77,s,.057),.01,14337965,.007,6,6)}var eh=2105893,Kr=4278335,nh=8680029;var Vp=2566442,wx=5460564,x0=3685176,Hp=1644826,y0=[-1,1];function Tx(n){let{position:t,uv:e,color:i}=n.attributes;for(let r=0;r<t.count;r++){let s=(e.getX(r)*2-1)*Math.PI,o=Math.abs(s),a=o<=1.23?o*.68/1.23:.68+.3*(o-1.23)/(Math.PI-1.23),l=t.getY(r),c=(1.075-.46*tr.smoothstep(o,1.33,2.57))*(1-.21*tr.smoothstep(l,1.232,1.27));i.setXYZ(r,c,c,c),e.setXY(r,.5-.5*Math.sign(s)*a,(l-1.06)/.3)}}function Ax(n,t){let{put:e,rod:i,box:r,ball:s}=n,o=t.head,a=t.k==="at";for(let l of y0){let c=l*.135;i([o-.088,1.282,c],[o+.045,1.28,c],.019,Kr,.016,7,10);for(let u=0;u<4;u++)r(o-.092+u*.039,1.282,.158*l,.028,.026,.016,Vp,1);s(o-.019,1.2,.131*l,a?.099:.135,a?.124:.169,a?.059:.082,Hp,7),s(o-.019,1.2,(a?.15:.162)*l,a?.078:.103,a?.087:.124,.042,x0,1),i([o-.054,1.246,.162*l],[o-.041,1.303,.157*l],.012,wx),i([o+.011,1.154,.12*l],[o+.077,1.081,.057*l],.018,Kr,.012,7)}for(let l of y0){for(let c=0;c<5;c++){let u=l*(1.09+c*.324),f=(d,h)=>[o-.02+.175*Math.cos(d),1.31+.016*Math.cos(d)+h,.158*Math.sin(d)];for(let d of[-.013,.013])i(f(u,d),f(u+.323*l,d),.0045,nh,.0045,7);i(f(u,-.014),f(u,.014),.004,Kr)}if(a)for(let c=0;c<7;c++){let u=.106+c*.003,f=.009*Math.sin(c*12.15);ro(e,[[o+.062+f,1.282,l*u],[o+.068+f,1.213,l*(u-.008)],[o+.051+f,1.144,l*(u-.006)],[o+.034+f,1.066+.033*Math.sin(c*17),l*(u-.041)]],.0045,c%2?2432282:4207406)}}if(a){r(o+.139,1.335,0,.075,.107,.085,Vp,1);for(let l=0;l<4;l++)i([o+.13+.022*l,1.335-.009*l,0],[o+.153+.022*l,1.326-.009*l,0],l%2?.044:.048,x0,.044,1,16);i([o+.218,1.301,0],[o+.226,1.298,0],.038,1057335,.033,-1,14),s(o-.133,1.173,0,.141,.19,.217,3155236,7);for(let l=-7;l<=7;l++)ro(e,[[o-.144,1.221,l*.012],[o-.204,1.152,l*.014],[o-.208,1.05,l*.011],[o-.267,.943+.05*Math.cos(l),l*.018]],.021,3680805)}else $w(n,o),i([o+.018,1.176,.162],[o+.151,1.102,.097],.008,Hp),i([o+.151,1.102,.097],[o+.169,1.112,.054],.008,x0),s(o+.169,1.112,.052,.037,.031,.055,eh,7)}function Ex({rod:n,box:t,pad:e,put:i,ball:r},s){let o=s.k==="at";if(o)for(let a=0;a<4;a++){let l=new ps(.132+a*.013,.023,11,53),c=l.attributes.position;for(let u=0;u<c.count;u++){let f=c.getX(u),d=c.getY(u),h=c.getZ(u);c.setXYZ(u,f+.003*Math.sin(d*32+a),d,.015*Math.sin(21*d+.52*a)+h+.004*Math.sin(f*31+d*9))}l.computeVertexNormals(),l.rotateX(1.57+.072*Math.sin(a*1.29)),l.rotateZ(-.073+a*.049),i(l,.069,1.092-.021*a,0,1.02,1,1.08,a%2?7959144:6775385,void 0,7)}for(let a of y0)t(-.151,.858,.15*a,.136,.168,.083,Kr,7),t(-.177,.926,.154*a,.121,.064,.083,nh,7),e(-.065,.681,.191*a,.144,.112,.062,Kr,7),t(-.065,.705,.224*a,.13,.028,.018,nh,7);if(o){e(-.207,.845,0,.16,.338,.307,5130556,7);for(let a of y0){let l=u=>[-.256-(u-.627)*.18,u,.085*a+.047*(u-.8)],c=(u,f,d,h,p=1)=>n(l(u),l(f),d,h,d,p,14);c(.577,1.135,.072,5857611,0);for(let u of[.57,1.092])c(u,u+.054,.085,2697511);for(let u of[.691,.954])c(u,u+.038,.078,7826773,7);c(1.036,1.059,.074,12959393),c(1.145,1.15,.052,5527618)}return}n([-.221,.98,-.119],[-.272,1.382,-.118],.006,eh,.004),e(-.28,.903,-.155,.104,.219,.095,x0,1),n([-.267,.99,-.125],[-.259,1.046,-.124],.015,Hp);for(let a=0;a<4;a++)t(-.335,.859+a*.028,-.151,.008,.012,.063,Vp,1);n([-.303,.767,-.133],[-.303,.767,.133],.057,6643532,.057,7,14);for(let a of y0)n([-.303,.767,.07*a],[-.303,.767,.101*a],.061,Kr,.061,7,12)}function Rx({box:n,rod:t}){let i=o=>1.106+o*.066,r=(o,a,l,c,u=20,f=1,d=l)=>t([o,i(o),.274],[a,i(a),.274],l,c,d,f,u);r(-.448,.641,.087,7830102,28,11,.098);for(let o of[-.455,-.332,-.06,.332,.499,.591])r(o,o+.041,.106,Kr,24),r(o+.005,o+.021,.109,3815217,24);for(let o of[-.297,.37])r(o,o+.026,.099,12236186,24),r(o+.036,o+.044,.099,12236186,24);r(-.483,-.446,.104,eh),n(.247,1.219,.235,.226,.074,.079,x0,1),n(.279,1.238,.227,.157,.065,.071,eh,1),n(.36,1.237,.227,.011,.042,.049,9973577,-1),n(.184,1,.269,.072,.16,.055,Kr,1,[0,0,.145]),n(.431,1.003,.264,.072,.127,.05,x0,1);for(let o=0;o<7;o++)n(.063+o*.031,1.149,.363,.021,.027,.01,s(o),1);function s(o){return o===0?11513237:wx}}function $w({put:n,rod:t,box:e},i){let r=(l,c,u=0)=>{let f=l*2-1,d=Math.abs(f),p=1.279+.026*Math.exp(-f*f*39)+.018*d**5;return[i+.158-.103*d*d+.013*Math.sin(c*Math.PI)+u,p+c*(1.377-.024*d**4-p),.156*f]},s=new Re(1,1,34,7),o=s.attributes.position,a=[];for(let l=0;l<o.count;l++){let c=s.attributes.uv.getX(l),u=s.attributes.uv.getY(l),f=.32+.72*u+.34*Math.sin(c*17)**8,[d,h,p]=r(c,u);o.setXYZ(l,d,h,-p),a.push(f,f,f*1.07)}s.setAttribute("color",new Wt(a,3)),s.computeVertexNormals(),n(s,0,0,0,1,1,1,5068640,void 0,-3);for(let[l,c,u,f]of[[-.011,.018,2631202,7],[.004,.008,5593176,13]]){let d=[];for(let p=0;p<=42;p++)d.push(r(p/42,0,l));for(let p=1;p<6;p++)d.push(r(1,p/6,l));for(let p=42;p>=0;p--)d.push(r(p/42,1,l));for(let p=5;p>0;p--)d.push(r(0,p/6,l));let h=new ei(d.map(p=>new D(...p)),!0);n(new Ni(h,128,c,8,!0),0,0,0,1,1,1,u,void 0,f)}for(let l of y0)t([i+.061,1.325,.15*l],[i-.065,1.311,.153*l],.024,Kr,.026,7,10),e(i+.032,1.323,l*.16,.049,.057,.025,Kr,7),e(i-.021,1.323,l*.168,.078,.046,.014,nh,7)}function Cx(n,t,e,i,r){let{rod:s,put:o,box:a}=n,[l,c,u]=i,f=t.k==="at",d=4734770,h=7561547,p=3157802,m=(S,_,M)=>[l+S,c+_,u+e*M],x=(S,_,M)=>o(new di(1,9,6),...S,_,_,_,M,void 0,7),g=r.map((S,_)=>S*.24+i[_]*.76),y=r.map((S,_)=>S*.12+i[_]*.88);s(g,y,.063,p,.057,7,12),s(y,m(.011,.002,.009),.055,d,.046,7,11),a(l-.007,c,u+e*.033,.094,.088,.043,d,7);for(let S=0;S<4;S++){let _=.013-S*9e-4,M=.037-S*.023,E=m(.008,M,.046),T=m(.052-S*.004,M,.039),A=m(.065-S*.004,M-.003,.004),R=m(.05,M-.006,-.024);if(s(E,T,_*1.12,h,_,7,8),x(T,_*1.05,p),e===1&&S===0&&!f){s(T,m(.111,.044,.025),_,p,_*.82,7);continue}s(T,A,_,d,_*.96,7,8),x(A,_,p),s(A,R,_,h,_*.79,7,8)}let b=m(-.032,.023,-.013),v=m(-.011,.054,-.033),w=m(.028,.041,-.038);s(b,v,.023,d,.018,7),x(v,.018,h),s(v,w,.017,h,.014,7);for(let S=0;S<3;S++)a(l-.009,c+.02-S*.019,u+e*.057,.042,.009,.006,p,13)}function Ix(n,t,e,i,r,s){let o=t.attributes.position,a=new Re(1,1,24,30),l=[],c=new D(1,0,0).applyQuaternion(e),u=new D(0,0,1).applyQuaternion(e),f=8+Math.atan2(r*u.z,r*c.z)*8/Math.PI,d=p=>new D().fromBufferAttribute(o,p),h=p=>new D().fromBufferAttribute(t.attributes.normal,p);for(let p=0;p<a.attributes.position.count;p++){let m=(a.attributes.uv.getX(p)-.5)*r,x=a.attributes.uv.getY(p)-.5,g=f+m*r*3.12,y=4.55-x*3.3,b=Math.floor(g),v=g-b,w=y-Math.floor(y),S=Math.floor(y)*17+(b+16)%16,_=v+w<=1?[[S,1-v-w],[S+1,v],[S+17,w]]:[[S+18,v+w-1],[S+1,1-w],[S+17,1-v]],M=new D;for(let[R,P]of _)M.addScaledVector(d(R).addScaledVector(h(R),.0027),P);a.attributes.position.setXYZ(p,M.x,M.y,M.z);let E=Math.max(Math.abs(m),Math.abs(x))>.43,T=s?Math.abs(m-x)<.14&&Math.abs(x)<.316:Math.abs(m)<.337&&[.24,-.05].some(R=>Math.abs(x+.58*Math.abs(m)-R)<.079),A=new Vt(E?2105887:T?14013629:s?7554101:3621941);l.push(A.r,A.g,A.b)}a.setAttribute("color",new Wt(l,3)),a.computeVertexNormals(),n(a,...i,1,1,1,16777215,void 0,7)}var Kw=11577001,ih=6755874,oc=2301481,_0=8681857,Px=7559004;function Lx({rod:n,box:t},e){let[i,r,s]=e,o=(l,c=0,u=0)=>[i+.04+l*.22+c,r+l,s+u],a=(l,c,u,f,d=u,h=1)=>n(o(l),o(c),u,f,d,h,12);a(-.137,.137,.041,oc),a(-.147,-.121,.057,_0),a(.089,.107,.052,_0),a(.111,.144,.061,oc),a(.144,.306,.045,15143201,.045,-2),a(.29,.338,.052,oc,.051),a(.342,.361,.034,_0,.012),a(.36,.488,.005,13749200,.001,-1);for(let l of[-1,1])n(o(.142,0,.041*l),o(.296,0,.041*l),.009,_0,.009,1),n(o(.146,.044*l),o(.291,.044*l),.007,ih);for(let l=0;l<6;l++){let c=.155+.021*l;n(o(c,.042,0),o(c,.039,l%2?.02:.014),.004,4330263)}for(let l=0;l<4;l++){let c=.044-l*.027;n(o(c,-.062,.042),o(c,.039,.037),.018,Px,.016),n(o(c,.039,.037),o(c,.049,-.032),.016,5388603,.012)}n(o(-.048,-.074,-.028),o(.034,.018,-.046),.025,Px,.019)}function Dx({put:n,rod:t},e){let i=oe(860);for(let r=0;r<58;r++){let s=.66+r*4.96/57,o=Math.cos(s),a=Math.sin(s),l=i(),c=.235+.247*l,u=r%3?.11:.34,f=[9995396,11840170,5457484,13681854,9732996][r%5];ro(n,[[e+.052*o,1.358,.068*a],[e+.146*o-.036,1.382+.04*l,.139*a],[e-.068+.208*o,1.224+.081*l,.211*a],[e-.137+.199*o,1.219-c*.47,.187*a+.04*Math.sin(r)],[e-.218+.178*o-u*l,1.222-c,.248*a+.075*Math.cos(r)]],.006+.015*i(),f)}for(let r of[-1,1]){for(let s=0;s<6;s++)ro(n,[[e-.04,1.376,.036*r],[e+.092,1.359-.006*s,.08*r],[e+.096+.03*i(),1.266,.135*r],[e+.163-s*.019,1.254-i()*.254,.146*r]],.008+.002*i(),11706784);t([e+.122,1.247,r*.038],[e+.109,1.266,r*.087],.009,14768910,.004,-2)}}function Nx({put:n,rod:t,box:e,ball:i}){let r=[Kw,8615809,11512237,8877950];for(let s=0;s<20;s++){let o=(f,d,h)=>{let p=.179+d*.079;return[Math.cos(f)*p-.174*d+.023,.773-d*(.341+h),Math.sin(f)*(p+.026+.035*Math.cos(9*f)*d)]},a=.62+s*.252,l=new Re(1,1,2,5),c=l.attributes.position;for(let f=0;f<c.count;f++){let d=Math.floor(f/3)/5,h=a+.129*(f%3);c.setXYZ(f,...o(h,d,.046*Math.sin(19*h)+.017*Math.cos(24*h)))}l.computeVertexNormals(),n(l,0,0,0,1,1,1,r[s%4],void 0,6);let u=l.clone();u.index.array.reverse(),u.computeVertexNormals(),n(u,0,0,0,1,1,1,6771802,void 0,6)}for(let s of[-1,1]){let o=[[.002,1.072,s*.124],[.16,1.064,s*.155],[.231,1.012,s*.149],[.282,.94,s*.133],[.24,.821,s*.104],[.219,.775,s*.043],[.212,.768,0]];for(let a=1;a<o.length;a++)t(o[a-1],o[a],.013,a<5?oc:_0,.012,1);t([.217,.79,s*.124],[.238,.946,s*.072],.032,13022649,.057,6),t([.236,.96,s*.086],[.168,1.074,s*.177],.058,13615554,.036,6);for(let a=0;a<4;a++){let l=a*.026;t([.263-l*.523,.949-l,s*(.043+l)],[.245-l,.792-a*.036,s*(.032+l)],.017,ih,.002,6)}}t([.226,.803,-.083],[.28,.788,-.086],.046,oc,.041),i(.28,.786,-.086,.028,.066,.06,_0,1)}function Ux({box:n,rod:t},e){let i=[0,0,.58];n(.064,-.084,e*.159,.131,.139,.018,13417914,6,i),n(.064,-.084,e*.171,.036,.117,.013,ih,6,i),n(.064,-.084,e*.171,.12,.037,.013,ih,6,i),t([.28,-.218,e*.13],[.402,-.182,e*.103],.019,6823985,.008,6)}var so=4341302,Wp=9851186,Xp=6774348;function Fx(n){let{box:t,put:e,rod:i}=n,r=oe(972);for(let s=0;s<238;s++){let o=2.4*s,a=1.478*Math.sqrt(r()),l=.92*Math.max(0,1-a*.797),c=.064+(.13+.22*l)*r(),u=Math.cos(o)*a,f=Math.sin(o)*a*.849,d=new qn(1,0),h=d.attributes.position;for(let p=0;p<h.count;p++){let m=.947+.23*Math.sin(h.getX(p)*7+h.getZ(p)*17+s);h.setXYZ(p,h.getX(p)*m,h.getY(p)*m,h.getZ(p)*m)}d.computeVertexNormals(),e(d,u,.052+l*r(),f,c,c*.83,c*.775,[Xp,so,11040326,6576208,9988151,8807751][s%6],[r()*3,r()*5,r()*3],10),s%7===1&&l>.05&&e(new wl(1),u,l+.036,f,c*.751,c*1.077,c*.573,s%5?14193975:15446864,[r(),r(),r()],11)}for(let s=0;s<4;s++){let o=(s-1.5)*.619;t(o,.353,-.931,.608,.666,.121,s%2?Wp:Xp,11,[-.117,0,0]),t(o-.29,.402,-.855,.054,.784,.062,so,13,[-.117,0,0])}for(let s of[-1,1]){t(s*1.216,.219,-.44,.073,.396,1.057,so,13),i([1.206*s,.67,-.927],[1.206*s,0,.087],.036,Wp);for(let o=0;o<4;o++)t(s*1.196,.372,-.795+o*.21,.093,.086,.08,o%2?13934156:3485478,11)}}function Ox(n,t){let{rod:e}=n,i=oe(368+t),r=[0,0,0];for(let s=0;s<6;s++){let o=[r[0]+i()*.163-.056,r[1]+.33+i()*.187,r[2]+i()*.104-.061];if(e(r,o,.121-s*.017,s%2?so:3945774,.104-s*.017,13,8),s>0)for(let a=0;a<(s<4?3:2);a++){let l=s*2.1+a*2.72+i(),c=.614*i()+.297,u=[r[0]+Math.cos(l)*c,r[1]+.172+i()*.538,r[2]+Math.sin(l)*c];if(e(r,u,.054-s*.006,so,.013,13,6),!(i()<.31))for(let f of[-1,1]){let d=[u[0]+.233*Math.cos(l+f),u[1]+.17+i()*.32,u[2]+.226*Math.sin(l+f)];e(u,d,.021,so,.005,13,5),e(d,[d[0]+f*.17,d[1]+i()*.16,d[2]+.134],.008,3616554,.003,13,4)}}r=o}}function Bx(n,t){let{box:e,put:i}=n,r=oe(876+t);for(let s=0;s<55;s++){let o=r()*6.28,a=r()*.817+.083,l=.031+r()*.16*(1.43-a),c=Math.cos(o)*a,u=Math.sin(o)*a*.617;s%4===0?e(c,.553*l,u,l*1.662,l*.761,l,Wp,12,[r()*.52,o,.305]):i(new qn(1,0),c,l*.468,u,l,l*(.154+r()*.563),l*.567,[so,7695191,Xp,9406843][s%4],[r()*.516,o,r()*.127],10)}}function kx(n){let{put:t,rod:e,box:i}=n;for(let r of[-1,1]){let s=new Re(1,1,40,17),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)+.5,c=.5-o.getY(a),u=Math.abs(Math.sin(l*3*Math.PI)),f=.032*Math.sin(c*11+l*17)+.015*Math.sin(c*28-l*29);o.setXYZ(a,-.525+(l-.5)*1.357,1.713-c*(.518+.119*u+.031*Math.sin(7*l)),.76+.315*Math.min(1,c*4)+u*(.071+f)+f*.518)}s.computeVertexNormals(),t(s,r>0?-.177:-1.227,0,0,1,1,1,6379594,[0,r>0?0:Math.PI,0],7);for(let a=0;a<=3;a++){let l=(a/3-.5)*1.357-.525,c=u=>r>0?u-.177:-1.227-u;e([c(l),1.717,r*.746],[c(l),1.581,r*1.097],.023,5327154,.023,7),e([c(l),1.581,r*1.097],[c(l),1.074,r*1.109],.021,3749417,.022,7),i(c(l),1.129,r*1.118,.055,.083,.021,so,13)}}}function zx({pad:n,box:t,rod:e,tube:i,led:r}){let d=[-1,1];n(1.487,1.102,0,.716,.823,1.49,6512452,0),t(1.78,1.41,0,.052,.438,1.427,3685438,1,[0,0,.286]),n(1.168,1.59,0,1.32,.105,1.618,6512452,0),t(1.772,1.61,0,.188,.087,1.625,11707781,0),t(1.845,.968,0,.074,.417,1.586,6512452,0),t(1.903,.921,0,.061,.354,.836,2171426,1),n(1.895,.591,0,.287,.21,1.942,3685438,1);for(let h=0;h<7;h++)t(1.943,.767+h*.048,0,.031,.021,.806,8487814,1);for(let h of d){t(1.866,1.371,.364*h,.061,.405,.646,3685438,13,[0,0,.308]),t(1.886,1.371,.364*h,.047,.356,.598,3491413,-1,[0,0,.308]),e([1.969,1.218,.107*h],[1.952,1.259,.497*h],.008,3685438),e([1.962,1.231,.087*h],[1.951,1.239,.414*h],.012,2171426),t(1.901,.673,.313*h,.059,.119,.208,8487814,13),t(1.871,1.475,.364*h,.026,.081,.586,5858934,-1,[0,0,.308]),e([1.934,1.19,.08*h],[1.874,1.296,.384*h],.011,2171426),e([1.89,1.301,.209*h],[1.854,1.34,.567*h],.011,2171426);for(let p=0;p<3;p++)t(1.921,.704+h*.004,.564*h+h*p*.116,.043,.106,.094,14126113,0,[.38,0,0]),t(1.55,1.095+h*.001,h*(.813+p*.079),.632,.036,.069,6512452,0),t(1.327,1.064,.756*h,.088,.094,.026,14126113,0,[0,0,-.49]);t(1.913,.972,h*.606,.1,.231,.317,3685438,1);for(let p=0;p<2;p++){let m=h*(.54+p*.135);e([1.94,.973,m],[1.979,.973,m],.069,11707781,.067,1,12),e([1.981,.973,m],[1.992,.973,m],.055,16772543,.051,-2,12),e([2.01,.584,m],[2.01,1.121,m],.021,3685438,.021,1)}e([2.008,1.12,.752*h],[1.964,1.13,.394*h],.027,8487814,.029,1),n(1.841,.564,h*.531,.357,.161,.081,11707781,1),t(1.061,1.332,h*.75,1.02,.328,.044,3491413),t(1.521,1.338,h*.774,.053,.398,.05,11707781,0,[0,0,.25]),t(1.131,1.361,h*.775,.05,.368,.032,6512452,0),t(.826,1.13,h*.783,.483,.591,.026,6512452,0),t(.822,1.303,h*.802,.359,.2,.028,3491413),t(.696,1.108,h*.816,.137,.03,.039,8487814),e([.603,1.51,.809*h],[.602,.908,.807*h],.017,11707781,.019,1);for(let p of[.672,1.601])t(p,1.645,.662*h,.089,.083,.085,14126113);for(let p=0;p<3;p++){let m=(.208+p*.177)*h;t(1.44,1.708,m,.193,.136,.156,3685438,1),r(1.549,1.714,m,.032,.089,.111,13022618)}t(-.738,1.411,h*.835,2.085,.542,.05,6512452,0);for(let p=0;p<4;p++){let m=-1.501+p*.49;n(m,1.315,.891*h,.458,.55,.158,3685438,1),t(m,1.335,.975*h,.411,.473,.032,6512452,0);for(let x=0;x<5;x++)t(m,1.246+x*.059,.996*h,.309,.023,.017,3685438,1);t(m,1.16,.991*h,.368,.069,.03,p===2||p===3?14126113:8487814,0);for(let x of d)e([m+x*.171,1.538,.988*h],[m+x*.171,1.538,1.004*h],.015,11707781,.014,1,7)}i(.401,1.54,h*.827,.094,1.053,8487814,.091,18,1),i(.401,1.938,h*.827,.105,.216,3685438,.102,18,1),i(.401,2.061,h*.827,.084,.022,2171426);for(let p=0;p<4;p++)i(.401,1.322+p*.129,h*.827,.105,.029,11707781,.105,14,0);n(-1.171,1.894,h*.67,.379,.419,.285,3685438,1);for(let p=0;p<3;p++){let m=-1.419+p*.28;i(m,2.08,.689*h,.061,.432,8487814,.056,12,1),i(m,2.448,.689*h,.024,.745+p*.272,3685438,.013),r(m,2.826+p*.136,.689*h,.047,.057,.044,16728088)}}i(.873,1.667,0,.321,.068,3685438,.298,16,1),i(.873,1.71,0,.273,.036,6512452,.265,16,0);for(let h of d)t(.881,1.737,h*.156,.256,.023,.066,11707781,0)}function Gx({box:n,tube:t,rod:e},i){n(0,0,.224*i,.171,.121,.473,4277320,13),n(0,0,.486*i,.118,.099,.317,12025897,0),t(0,-.164,.624*i,.098,.55,5330008,.104,16,0),t(0,-.468,.624*i,.064,.242,10790051,.061,12,1),n(0,-.603,.624*i,.331,.061,.31,4737098,1);for(let r of[-1,1])e([r*.05,0,.109*i],[r*.05,-.158,.525*i],.023,10849124)}function v0(n,t,e){let i=[],r=[],s=[],o=[];for(let c=0;c<n;c++)for(let u=0;u<=t;u++){let f=u/t,d=c/(n-1),h=Math.PI*(2*f-1),[p,m,x,g=1,y=g,b=g]=e(c,h,Math.cos(h),Math.sin(h));i.push(p,m,x),s.push(g,y,b),r.push(f,d);let v=c*(t+1)+u;u<t&&c<n-1&&o.push(v,v+t+1,v+1,v+1,v+t+1,v+t+2)}let a=new Ge;a.setIndex(o);for(let[c,u,f]of[["position",i,3],["uv",r,2],["color",s,3]])a.setAttribute(c,new Wt(u,f));a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<n;c++){let u=c*(t+1),f=new D().fromBufferAttribute(l,u).add(new D().fromBufferAttribute(l,u+t)).normalize();for(let d of[u,u+t])l.setXYZ(d,f.x,f.y,f.z)}return a}var Je=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),rh=(n,t)=>Math.sign(n)*Math.pow(Math.abs(n),t);function $o(n,t,e,i,r,s=1,o=!1){let a=v0(t.length,e,(l,c,u,f)=>{let[d,h,p,m,x,g=1]=t[l],y=Math.sin(c*7+d*18)+Math.sin(c*4-d*47)*.63+.53*Math.sin(c*13+d*32),b=1+.032*s*y,v=s*.009*Math.sin(c*3+d*21),w=o&&l<=1?Math.abs(Math.cos(7*c+.38))**9*(l?.036:.081):0;return[h+m*b*rh(u,.86),d+v+w,p+x*b*rh(f,.86),g*(.95+.071*y*s)]});n(a,0,0,0,1,1,1,i,void 0,r)}function Hx({put:n,rod:t,box:e},i){let{head:r,r:s,c:o,k:a,z:l,lab:c,giant:u,mask:f}=i,d=l&&!f&&!u,h=u?3:f?7:l?6:c?5:4,p=[[.546,.016,0,.14,.163,.43],[.582,.018,0,.173,.206,.95],[.623,.018,0,.17,.203,.87],[.656,.021,0,.165,.207,.67],[.677,.025,0,.182,.217,1],[.704,.026,0,.166,.2,.54],[.722,.029,0,.186,.206,.98],[.755,r*.23,0,.166,.194,.81],[.816,r*.31,0,.162,.19,.86],[.916,r*.44,0,.185,.218,1],[.95,r*.48,0,.19,.239,1],[.998,r*.54,0,.171,.264,.97],[1.037,r*.572,0,.146,.247,.85],[1.065,r*.61,0,.126,.195,.93],[1.08,r*.6,0,.095,.126,.63],[1.104,r*.6,0,.077,.074,.43]];for(let m of p)m[3]*=s,m[4]*=s;if($o(n,p,32,o,h,1,d),!(!c&&!l)&&!u){for(let m of[-1,1])if(t([r*.6,1.095,m*.096],[r*.4+.125,1.036,m*.123],.033,o,.049,h,11),t([r*.4+.125,1.036,m*.123],[.245,.951,.046*m],.048,o,.009,h,9),a==="runner")for(let x=0;x<3;x++){let g=.012+.044*x;t([g,1.092,m*.112],[g-.017,1.045,m*.254],.011,13680285,.011,6)}if(l&&!f){for(let m=0;m<5;m++){let x=.753+m*.05,g=.216+m*.013;t([g,x,.004],[g+.009,x+.051,.004],.009,3484710,.008),e(g+.013,x,.016,.009,.011,.011,12037796)}if(a!=="runner"&&a!=="howl")for(let m of[-1,1])e(.228,.89,.112*m,.023,.115,.096,o,6,[0,.38*m,.09*m]),e(.243,.923,.115*m,.027,.034,.102,o,6,[0,.38*m,.09*m])}}}function Wx({put:n,box:t,rod:e},i,r){let{c:s,r:o,z:a,lab:l,mask:c,k:u}=i,f=a?u==="howl"?8155003:u==="runner"?9642018:c?s:4868935:!l&&u==="at"?5131070:s,d=a?c?7:6:l?5:4,h=[[-.475,-.028,.036,.053,.06,.47],[-.424,-.031,.04,.066,.071,.54],[-.38,-.019,.031,.082,.077,.83],[-.355,-.007,.026,.089,.088,1],[-.341,.005,.025,.082,.081,.6],[-.323,.016,.019,.092,.09,.86],[-.294,.043,.025,.083,.086,.82],[-.262,.065,.025,.093,.084,.63],[-.228,.069,.022,.094,.091,.86],[-.199,.056,.018,.101,.098,.69],[-.164,.047,.014,.105,.097,.94],[-.123,.031,.007,.112,.101,1],[-.07,.027,.005,.113,.105,1],[-.006,.01,0,.113,.106,.74],[.072,0,0,.091,.087,.58]];for(let m of h)m[2]*=r,m[3]*=o**.55,m[4]*=o**.58;$o(n,h,20,f,d,1.26);let p=[[-.579,.023,.042,.139,.081,.52],[-.55,.023,.043,.14,.083,.89],[-.536,.028,.044,.134,.079,.98],[-.522,.032,.044,.127,.074,1],[-.505,.029,.043,.124,.073,1],[-.477,-.008,.042,.097,.072,.91],[-.448,-.024,.041,.076,.069,.94],[-.407,-.028,.04,.082,.074,.85],[-.39,-.024,.041,.084,.077,1],[-.384,-.025,.041,.067,.072,.67]];for(let m of p)m[2]*=r,m[3]*=o**.5,m[4]*=o**.59;u==="runner"&&bx({box:t,rod:e},r),$o(n,p,18,u==="runner"?2498852:3683117,7,.24);for(let m=0;m<5;m++){let x=-.488+m*.018,g=.082-m*.006;e([g,x,.012*r],[g-.004,x+.006,.067*r],.005,7890515)}if(!a&&!l){let m=new di(.5,18,12);for(let x of[0,1])n(m.clone(),.145+.013*x,-.244,r*.023,.076,.138-.037*x,.147-.042*x,x?5262915:3093041,void 0,x?7:13);for(let x of[-.302,-.193])n(new hi(.091,.091,.024,18),.055,x,.024*r,1,1,1,4934464,void 0,7);n(new di(.5,14,10),.026,-.116,r*.101,.168,.161,.084,s,void 0,7),t(.026,-.091,.143*r,.132,.033,.019,6512202,7);for(let x=0;x<7;x++)t(-.082+.036*x,-.567,.042*r,.021,.029,.121,1644822,7)}else a||(t(.153,-.241,r*.024,.053,.132,.14,3553581,7,[.12*r,0,.04]),t(.175,-.238,r*.023,.032,.087,.09,s,0),t(.044,-.108,r*.111,.143,.132,.052,s,d),t(.043,-.067,r*.147,.146,.05,.026,s,d))}function Vx({put:n},t,e,i,r,s,o,a){let l=new D(...t),c=new D(...e).sub(l),u=c.length(),f=v0(i.length,16,(h,p,m,x)=>{let g=i[h]*r*(1+.053*Math.sin(p*6+h*1.34));return[g*m,u*h/(i.length-1),g*x,.81+.18*Math.cos(p*3+h*.8)]}),d=new ci().setFromUnitVectors(new D(0,1,0),c.normalize());f.applyQuaternion(d),a&&Ix(n,f,d,t,a.j,a.at),n(f,...t,1,1,1,s,void 0,o)}function Xx(n,t,e,i,r){let{c:s,z:o,giant:a,fat:l,mask:c,skin:u,r:f,lab:d,k:h}=t,{ball:p,rod:m,box:x}=n,g=a?3:o?c?7:6:d?5:4;Vx(n,[-.022,.09,-.01*e],i,!o&&!d?[.035,.073,.095,.108,.105,.098,.097,.084,.09,.074,.083]:[.03,.079,.114,.119,.11,.099,.112,.091,.1,.074,.092],f,s,g,!o&&!d?{j:e,at:h==="at"}:null),p(...i,.16*f,.17*f,.167*f,s,g);let y=o&&!c&&!l&&h!=="runner"&&h!=="howl";if(h==="runner"&&Sx(n,e,i,r),Vx(n,i,r,[.071,.083,.087,.081,.073,.062,.058,.052,.045],f,y?u:s,y?-1:g),h==="runner")for(let _ of[-.038,0,.038])m([.015+_,.051,e*.091],[.082+_,-.087,e*.135],.009,12036768,.012,6),m([.082+_,-.087,e*.135],[.157+_,-.232,e*.156],.012,12036768,.009,6);if(!o&&!d)return;let b=h==="runner"?4997188:o&&!c?u:3616293,[v,w,S]=r;if(p(v,w,S,.149*f,.119*f,.109*f,b,o?-1:7),h==="howl"&&(Ux(n,e),e===1))return Lx(n,r);if(!(!o||h==="brute")){if(h==="runner"){for(let _=0;_<4;_++){let M=(_-1.5)*.031,E=.102+.012*Math.cos(_*2),T=[v+.035,w+.006,S+e*M],A=[v+E,w+.025-_*.008,S+e*M*1.4],R=[v+E+.042,w-.012-_*.01,S+e*M*1.53];m(T,A,.018,b,.016),m(A,R,.016,5326414,.012),m(R,[R[0]-.007,R[1]-.046,R[2]],.011,2170139,.002)}m([v,w-.018,S-e*.026],[v+.046,w-.069,S-e*.074],.022,b,.014);return}for(let _=-1;_<3;_++){let M=v+.039*f,E=w+(.013-_*.004)*f,T=S+e*(_-.5)*.027*f,A=.104*f*(1-.089*Math.abs(_));m([M,E,T],[M+A*.64,E-.023,T+e*(_-.42)*.006],.016*f,b,.014*f),m([M+A*.64,E-.023,T+e*(_-.42)*.006],[M+A*.88,E-.066*f,T+e*(_-.42)*.009],.014*f,b,.008*f)}m([v,w-.019,S-e*.037],[v+.049,w-.064,S-e*.061],.019*f,b,.013*f)}}function sh(n,t){let{put:e,ball:i,rod:r,box:s}=n,{head:o,z:a,k:l,skin:c,variant:u,giant:f,mask:d}=t,h=9273712,p=a&&!f;(a||t.lab)&&r([o*.53,1.007,0],[o-.009,1.206,0],.093,c,.069,-1,14);let m=[[1.074,.063,.047,.023],[1.083,.037,.084,.051],[1.099,.021,.104,.073],[1.115,.009,.108,.082],[1.134,.003,.101,.089],[1.15,.001,.107,.092],[1.166,0,.107,.102],[1.176,-.001,.109,.11],[1.19,0,.111,.115],[1.201,-.002,.11,.112],[1.212,-.003,.108,.11],[1.224,-.004,.109,.111],[1.238,-.006,.119,.117],[1.253,-.009,.121,.119],[1.279,-.012,.119,.119],[1.308,-.014,.104,.106],[1.327,-.014,.082,.086],[1.342,-.012,.051,.051],[1.348,-.012,.001,.001]],x=!a&&!t.lab,g=l==="at";if(x){for(let[_,M]of[.039,.065,.085,.093,.096,.099].entries())m[_][3]=g?M*.961:M;for(let _=m.length-2;_>=0;_--)m[_][0]>1.26||m.splice(_+1,0,m[_].map((M,E)=>(M+m[_+1][E])/2))}let y=v0(m.length,x?56:36,(_,M,E,T)=>{let[A,R,P,N]=m[_],F=T*N,B=Math.abs(F),O=Math.max(0,E),Y=Je(B,.047,.03)*Je(A,1.214,.02)*O,G=Je(B,.071,.031)*Je(A,1.179,.021)*O,J=Je(F,0,.019)*Je(A,1.188,.043)*O,q=Je(A,1.16,.021)*Je(B,.073,.024)*O,et=Je(A,1.122,.022)*O*Je(F,0,.052);if(x){let ut=Je(F,0,.018)*Je(A,1.197,.04),ft=Je(F,0,.021)*Je(A,1.17,.014),gt=Je(B,.021,.011)*Je(A,1.16,.009),ht=Je(F,0,.037)*(Je(A,1.128,.008)+.91*Je(A,1.112,.007)),kt=1-tr.smoothstep(A,1.079,1.161),Ne=Je(A,1.236,.011)*Je(B,.043,.034),qt=R+rh(E,.75)*P+.011*G-.012*Y+O*((g?.016:.018)*ut+(g?.019:.023)*ft+.009*gt+.006*ht+.005*Ne+.012*Je(F,0,.046)*Je(A,1.143,.014)+.003*Je(A,1.097,.014));return[o+qt-(g?.014:.008)*kt*O,A+.015*kt*(1-O),F*(g?.997:1.085)]}let St=(.9-.77*Y-.28*q+.16*G-.58*et)*(.97+.12*Math.sin(M*5+A*41)),X=a?Je(F,-.063,.016)*O+.41*Math.max(0,Math.sin(M*18+A*87)*Math.cos(M*3-A*51)):.05;return[o+R+rh(E,.82)*P-.024*Y+.013*G+.039*J-(p?.023:.007)*q,A+.005*T,F,St,St*(1-.63*X),St*(1-.48*X)]});if(!a&&!t.lab){Tx(y),e(y,0,0,0,1,1,1,16777215,void 0,l==="at"?9:8);return}e(y,0,0,0,1,1,1,c);for(let _ of[-1,1])i(o-.007,1.187,_*.113,.043,.069,.034,c),i(o-.004,1.185,_*.128,.028,.041,.012,5584687),r([o+.118,1.232,.012*_],[o+.082,1.247,.088*_],.014,a?4206893:4797738,.006),i(o+.09,1.214,.049*_,.043,.034,.061,2366748),i(o+.111,1.214,.043*_,.013,.013,.028,a?16101206:9280663,a?-2:-1),r([o+.111,1.191,.016*_],[o+.137,1.171,.019*_],.012,c,.009),r([o+.13,1.169,_*.024],[o+.093,1.131,_*.062],.006,a?7223596:8278079,.004);if(a&&!d&&l!=="runner"){i(o+.117,1.125,0,.04,.063,.11,3345682);for(let _=-3;_<=3;_++){let M=_*.013;s(o+.135-.002*Math.abs(_),1.146-.002*Math.abs(_),M,.008,.012,.011,12430986),s(o+.128-.001*Math.abs(_),1.107+.002*Math.abs(_),M,.008,.008,.01,11838089)}for(let _ of[-1,1])r([o+.126,1.131,.038*_],[o+.111,1.079,_*.045],.009,6825250,.003)}if(!a||d||f)return;let b=oe(518+u*321),v=l==="howl"?6706263:l==="runner"?2365975:u===3?4731179:3090727;if(u===1)return;let w=l==="howl"?.35:l==="runner"?.103:.108,S=v0(10,32,(_,M,E,T)=>{let A=(1-_/9)*(1.82-.61*E+.12*Math.sin(M*9)),R=Math.sin(A),P=.69+.21*Math.sin(M*17+_*.24);return[o-.026+.142*E*R,1.223+.151*Math.cos(A),.134*T*R,P]});if(e(S,0,0,0,1,1,1,v,void 0,7),l!=="howl")for(let _=0;_<39;_++){let M=_*2*Math.PI/39,E=Math.cos(M),T=Math.sin(M),A=w*(.57+b()*.63)*(E>.71?.34:1),R=[o-.026+E*.102,1.307+b()*.04,T*.087],P=[o-.03+E*(.142+b()*.018),1.265+.037*E+b()*.021,T*.135],N=[P[0]-.06+b()*.059,P[1]-A,P[2]+T*.026+b()*.056-.031];r(R,P,.012,v,.016,7,7),r(P,N,.016,v,.001,7,6)}}function qx({put:n},t){let e=[[1.01,.051,.107,.095],[1.04,.048,.094,.086],[1.062,.044,.082,.078],[1.085,.044,.075,.071],[1.102,.046,.073,.067],[1.117,.05,.075,.066],[1.138,.057,.075,.064],[1.163,.063,.071,.062],[1.184,.066,.052,.047]],i=v0(e.length,30,(r,s,o,a)=>{let[l,c,u,f]=e[r],d=r/(e.length-1);return[c+o*u,l+.009*o,a*f,.44+.2*Math.cos(d*Math.PI)+.064*Math.cos(s*4+d)]});n(i,0,0,0,1,1,1,t.skin)}function qp({put:n,box:t,pad:e,rod:i,ball:r,led:s},o){let{head:a,k:l,lab:c,c:u}=o,f=3356470,d=1974048,h=8488062;if(!c){let p=[[1.258,a-.021,0,.169,.148,.46],[1.27,a-.018,0,.177,.156,.9],[1.279,a-.023,0,.172,.158,.97],[1.31,a-.026,0,.163,.147,1],[1.349,a-.035,0,.142,.129,1.07],[1.375,a-.037,0,.113,.101,1.1],[1.391,a-.038,0,.071,.075,1],[1.401,a-.036,0,.001,.001,.88]],m=v0(p.length,40,(x,g,y,b)=>{let[v,w,,S,_,M]=p[x],E=Math.max(-y,0),T=Math.max(0,1-x/5);return[w+S*y+.014*T*E,v-.072*E*T,b*_,M]});for(let x of[4,35]){let g=new Re(1,1,1,2);for(let y=0;y<=2;y++)for(let b=0;b<2;b++){let v=(4+y)*41+x+b,w=new D().fromBufferAttribute(m.attributes.position,v);w.addScaledVector(new D().fromBufferAttribute(m.attributes.normal,v),85e-5),g.attributes.position.setXYZ(y*2+b,w.x,w.y,w.z)}g.computeVertexNormals(),n(g,0,0,0,1,1,1,l==="at"?10503225:12040361,void 0,7)}n(m,0,0,0,1,1,1,l==="at"?7761766:4738628,void 0,4);return}for(let p of[-1,1]){for(let m=0;m<4;m++){let x=.239-Math.abs(m-1.5)*.007,g=.861+m*.048;t(x,g,p*.086,.032,.024,.146,u,c?2:4);for(let y=0;y<3;y++)t(x+.017,g,p*(.032+y*.047),.006,.026,.009,f,7)}e(.244,.794,.13*p,.115,.132,.111,u,c?2:4),t(.304,.798,.134*p,.013,.088,.065,d,1),t(.312,.81,.134*p,.011,.034,.039,h,1),i([-.122,1.076,.139*p],[.112,1.073,.18*p],.037,d,.032,7,12)}l==="inf"&&(t(.251,1.031,0,.022,.059,.099,f,1),s(.266,1.032,0,.008,.017,.068,c?5430783:16756022))}function Yx(n,t){let{k:e}=t,{box:i,pad:r,rod:s,put:o}=n,a=e==="brute"?4736062:9126703;if(e==="brute"){let l=t.head,c=10261377,u=6576470;$o(o,[[1.235,l-.008,0,.195,.168,.47],[1.246,l-.008,0,.202,.171,1.35],[1.257,l-.009,0,.191,.165,.93],[1.34,l-.022,0,.17,.157],[1.352,l-.022,0,.166,.155,1.4],[1.36,l-.024,0,.159,.15,.71],[1.404,l-.028,0,.105,.11],[1.424,l-.027,0,.045,.051],[1.425,l-.027,0,.001,.001]],32,u,0,.105);for(let f=0;f<4;f++){let d=f*.097;$o(o,[[.664+d,.078,0,.312,.332,.28],[.692+d,.078,0,.325,.334,1.41],[.703+d,.078,0,.322,.341],[.772+d,.071,0,.31,.331,.95],[.793+d,.061,0,.281,.32,.31]],22,u,0,.24)}for(let f of[-1,1]){r(l-.031,1.2,f*.143,.191,.204,.062,u,0);for(let d=0;d<4;d++)s([l-.07+.061*d,1.265,f*.148],[l-.07+.061*d,1.265,f*.167],.012,c,.011,1,9);for(let d=0;d<3;d++){let h=(.397-.032*d)*f,p=1+d*.077;$o(o,[[p-.044,.074,h,.211,.186,.27],[p-.023,.074,h,.225,.195,1.55],[p-.011,.074,h,.221,.192],[p+.052,.057,h,.196,.169],[p+.087,.057,h,.124,.116],[p+.092,.057,h,.001,.001]],20,u,0,.17);for(let m=-1;m<=1;m++)s([.229,p+.012,h+.094*m],[.292-.025*Math.abs(m),p+.012,h+.094*m],.014,c,.014,1,8)}s([.091,1.101,f*.275],[.418,.744,.113*f],.036,3157803,.048,7)}for(let f=0;f<6;f++)i(.412,.855-f*.024,0,.091,.022,.081,9205858,1,[0,0,.3])}if(e==="bomb")for(let l=0;l<3;l++){let c=l*.089;$o(o,[[.708+c,.137,0,.27,.324],[.744+c,.137,0,.275,.339]],20,l===1?11768376:3681577,7,.136)}}var ii=[-1,1];function Qw({box:n,rod:t}){for(let e of ii){n(0,.07,e*.134,.51,.11,.044,3750713,1);for(let i of ii)t([i*.176,.056,e*.111],[i*.176,.056,e*.177],.048,7433825,.048,1,12);n(e*.194,.133,0,.043,.127,.311,15328219,24),t([-.222,.174,e*.078],[.225,.174,e*.078],.065,2237731,.065,1,12)}for(let e=0;e<9;e++)t([-.139+e*.033,.174,.078],[-.12+e*.033,.174,.078],.069,7433825,.069,1,12);n(.064,.134,.216,.326,.159,.114,6315087,13)}function t5({rod:n}){for(let t of ii)for(let e of ii)n([t*.127,0,e*.076],[t*.061,-1,e*.014],.009,2237731,.009,1,6)}function e5({box:n,rod:t}){for(let i of ii)t([0,-.028,0],[0,-.028,i*.049],.081,3750713,.081,1,14),n(0,-.029,i*.05,.137,.135,.021,11765832,11),t([0,-.028,i*.059],[0,-.028,i*.072],.029,2237731,.025,1,8);let e=[[0,-.08],[0,-.151],[-.045,-.195],[-.032,-.242],[.011,-.252],[.044,-.22],[.045,-.197]];for(let i=1;i<e.length;i++)t([...e[i-1],0],[...e[i],0],.018,3750713,i===6?.006:.018,1,9)}function n5({rod:n}){for(let t of ii)for(let e of ii)n([0,-.242,0],[t*.223,-.544,e*.318],.011,7433825,.013,1,7)}function Zx(n){let{box:t,rod:e,tube:i,led:r,group:s,forge:o,mount:a}=n;t(0,.065,0,3.55,.13,3.22,11512221,25);for(let l=-1;l<=1;l++)for(let c of ii)t(l*1.168,.153,c*.79,1.154,.054,1.562,15328219,25);t(0,.184,.083,.642,.023,2.421,2237731,13);for(let l=0;l<22;l++)t(0,.201,-1.087+l*.111,.571,.023,.032,3750713,1);for(let l of ii){t(l*.515,.2,.04,.204,.038,2.989,3750713,1),t(l*.516,.224,.04,.057,.021,2.99,9671048,1),t(l*.94,.19,.082,.039,.017,2.998,11765832,11);for(let c=0;c<8;c++)t(l*.825,.189,1.472-c*.182,.133,.013,.063,11765832,11,[0,.423*l,0])}t(0,1.327,-1.54,3.414,2.34,.109,9671310,22),t(0,2.591,-1.487,3.395,.592,.072,15328219,23);for(let l of ii){t(l*.798,1.475,-1.474,1.566,.927,.047,2700347,1);for(let c=0;c<8;c++){let u=l*(.117+c*.192);for(let f=0;f<4;f++)t(u,1.134+f*.226,-1.44,.173,.199,.018,(c+f*13)%4?10056793:4341049,1)}}t(0,2.854,-.926,3.53,.089,1.32,9144704,1);for(let l=0;l<5;l++)t((l-2)*.693,2.91,-.928,.684,.049,1.328,l===1?11903366:11122353,23),t((l-2)*.693-.342,2.941,-.928,.022,.037,1.32,3750713,1);t(-.417,2.993,-.957,1.988,.142,.781,3750713,1);for(let l=0;l<9;l++){let c=-1.299+.22*l;for(let u of ii)t(c,3.119,-.96+u*.19,.204,.02,.403,l%4===0?5462875:7571593,1,[u*.335,0,0]);t(c-.108,3.118,-.962,.017,.028,.798,7433825,1)}t(-.42,3.193,-.96,2.011,.045,.058,3750713,1);for(let l of[-1.193,-.649]){i(1.091,3.036,l,.198,.22,3750713,.169,18,13),i(1.091,3.178,l,.133,.147,7433825,.123,18,13),i(1.091,3.278,l,.214,.09,8550502,.133,20,1);for(let c=0;c<6;c++){let u=c*Math.PI/3;t(1.091+.132*Math.cos(u),3.17,l+.132*Math.sin(u),.022,.124,.023,3750713)}}for(let l of ii){let c=1.558*l;for(let u=0;u<3;u++){let f=-1.04+u*.993;t(1.662*l,.659,f,.126,.984,.984,u===1?13157818:15328219,22),t(l*1.664,1.585,f,.069,.849,.98,3029309,1);for(let d=0;d<5;d++)for(let h=0;h<3;h++)t(l*1.706,1.316+h*.268,f-.385+d*.193,.022,.245,.17,(d+h+u)%5?5664887:3553849,1);t(l*1.668,2.257,f,.12,.49,.997,15328219,23),t(l*1.727,1.135,f,.094,.056,1,8747378,1),t(l*1.729,2.021,f,.074,.053,1.01,3750713,1),t(l*1.706,1.348,f-.49,.095,2.36,.061,4802371,1)}t(c,1.348,1.288,.377,2.384,.454,15328219,22),t(c,.337,1.287,.429,.378,.488,11775653,25),t(c,2.453,1.287,.477,.229,.535,14075822,25),t(l*1.52,2.535,0,.163,.11,3.068,3750713,1),t(l*1.52,2.602,0,.088,.04,3.073,7433825,1);for(let u of[-1.189,-.436,.538,1.288]){t(1.376*l,1.331,u,.083,2.31,.116,15328219,24);for(let f of ii)t(1.376*l,1.333,u+f*.066,.167,2.348,.022,15328219,24);e([1.373*l,2.027,u],[1.194*l,2.469,u],.039,7433825,.039,1),t(1.389*l,2.46,u,.486,.058,.25,3750713,1)}t(l*1.289,1.007,1.322,.092,1.696,.154,3750713,1),t(l*1.288,.719,1.399,.113,1.048,.035,11765832,11);for(let u=0;u<6;u++)t(l*1.29,.31+u*.167,1.424,.132,.068,.021,2237731,1,[0,0,-.422*l]);t(1.197*l,.624,-.561,.355,.055,1.616,3750713,13);for(let u=0;u<6;u++)t(l*1.199,.591-.071*u,.302+.092*u,.295,.042,.102,7433825,1),u%2===0&&t(l*1.04,.732-.072*u,.302+.092*u,.019,.337,.019,11765832);for(let u=0;u<5;u++)t(1.038*l,.79,.223-u*.391,.021,.347,.021,11765832);for(let u of[.838,.962])t(1.038*l,u,-.556,.019,.018,1.572,11765832),e([l*1.038,u,.211],[l*1.038,u-.419,.792],.011,11765832);for(let u of[-1.26,-.558,.147])t(l*1.115,.388,u,.06,.426,.05,3750713,1);for(let u of[-.602,.775]){let f=1.086*l;e([l*1.391,2.382,u],[f,2.382,u],.021,3750713),e([f,2.382,u],[f,2.201,u],.012,3750713),i(f,2.177,u,.106,.093,3750713,.043,12,1),r(f,2.123,u,.139,.033,.137,16770235)}for(let u of[.991,1.432]){i(l*1.132,.352,u,.095,.308,l>0?8536621:4741718,.095,14,1);for(let f of[.229,.36,.492])i(l*1.132,f,u,.102,.02,3750713,.102,14,1)}t(1.526*l,2.699,.164,.179,.147,.832,3750713,1);for(let u=0;u<4;u++)t(l*1.529,2.683,-.119+.186*u,.214,.079,.101,7433825,1)}t(-1.545,1.63,1.53,.405,.219,.041,16777215,17);for(let l of ii)t(1.555+.113*l,1.39,1.59,.021,2.455,.031,7433825,1),e([-1.76,.491,l*.751],[-1.76,2.575,l*.751],.041,3750713);for(let l=0;l<17;l++)t(1.555,.257+l*.138,1.59,.237,.021,.026,7433825,1);for(let l of[-.073,.387]){for(let c of[2.584,2.951])t(0,c,l,3.281,.079,.127,15328219,24),t(0,c+.047,l,3.326,.023,.169,14734785,24);for(let c=0;c<12;c++){let u=-1.49+c*.27;t(u,2.769,l,.053,.451,.061,15328219,24,[0,0,c%2?-.644:.644]),t(u-.135,c%2?2.584:2.951,l+.068,.114,.123,.02,15328219,24);for(let f of ii)t(u-.135+f*.034,c%2?2.58:2.947,l+.082,.018,.024,.015,3750713)}}for(let l=0;l<8;l++)t(l*.432-1.512,2.564,.159,.051,.051,.478,3750713,1);for(let[l,c]of[["car",Qw],["line",t5],["block",e5],["load",n5]]){let u="bridge:"+l;a(s,u,o(u,c),.68,l==="car"?3.017:l==="line"?3.13:1.855,.157)}return s.getObjectByName("bridge:load").visible=!1,s.getObjectByName("bridge:line").scale.y=3.13-1.855,!0}var Cr=[-1,1],Vi=6776673,Ir=6248522,hn=3224374,i5=2369318;var jx=10371379,Yp=9472638;var oh=6579271,lh=13027516,Zp=[[-.531,3.132,-.569],[.436,3.51,-.569]];function ah({rod:n},t,e,i){for(let r=1;r<t.length;r++)n(t[r-1],t[r],e,i,e,13,10)}function r5({tube:n,box:t}){for(let e=0;e<9;e++){let i=2*Math.PI*e/9;t(Math.cos(i)*.143,0,Math.sin(i)*.143,.223,.038,.073,Vi,13,[.32,-i,0,"YXZ"])}n(0,0,0,.063,.09,hn,.059,12,13)}function Jx(n){let{box:t,tube:e,rod:i,ring:r,led:s,mount:o,forge:a,group:l}=n;t(0,.216,0,2.237,.224,2.113,Yp,10),t(-.127,.747,.324,1.735,.875,1.061,10986392,11),t(-.127,.481,.344,1.779,.36,1.083,12366758,12),t(-.126,1.201,.323,1.789,.079,1.121,Ir,13);for(let c of Cr){let u=-.139+c*.421;t(u,1.298,.314,.751,.16,.848,8947841,11),e(u,1.409,.287,.333,.128,hn,.31,28,13),r(u,1.473,.287,.292,.021,Vi),e(u,1.469,.287,.277,.015,1185559,.277,24),o(l,"rotor",a("exhaust-blades",r5),u,1.501,.287);for(let f=0;f<3;f++)r(u,1.541,.287,.115+.074*f,.009,hn);for(let f=0;f<2;f++)t(u,1.548,.287,f?.568:.014,.013,f?.014:.568,hn);t(u,.953,.876,.731,.221,.041,2108464);for(let f=0;f<5;f++)t(u-.346+f*.172,.945,.902,.016,.275,.018,Ir),(f===0&&c<0||f===2)&&t(u-.262+f*.172,.956,.906,.136,.193,.012,9994339,13);t(u,.902,.905,.727,.018,.021,Vi)}for(let[c,u,f]of Zp){e(c,.894,f,.371,1.338,Yp,.31,24,10),e(c,1.422,f,.326,.154,hn,.326,26,13);let d=(u-1.48)/6;for(let h=0;h<6;h++){let p=.256-h*.014;e(c,1.48+d*(h+.5),f,p,d+.002,h===5?8468013:h===3?jx:h===1?11445652:lh,p-.014,32,10),r(c,1.48+d*h,f,p,.012,Ir)}r(c,u,f,.173,.026,hn),e(c,u-.02,f,.176,.064,1513239,.16,28,13);for(let h of[1.734,u-.513]){e(c,h,f,.324,.048,Ir,.324,28,13),r(c,h+.157,f,.314,.012,hn);for(let p=0;p<10;p++){let m=p*Math.PI*.2;t(c+.314*Math.cos(m),h+.078,f+.314*Math.sin(m),.018,.163,.018,Ir)}}for(let h of Cr)i([c+h*.073,.417,f+.323],[c+h*.073,u+.057,f+.251],.012,hn);for(let h=0;h<22;h++){let p=h/21;t(c,.442+p*(u-.407),f+.328-p*.071,.167,.016,.022,Vi)}ah(n,[[c,.923,f],[c,.96,.18],[c,1.299,.275]],.107,Vi)}for(let c=0;c<3;c++){let u=c*.367-.316;t(.904,.657,u,.302,.649,.331,5529696,11);for(let f=0;f<4;f++)t(1.067,.649,u+(f-1.5)*.069,.072,.498,.032,hn,13);e(.904,1.087,u,.048,.285,3618605,.041,10,13);for(let f=0;f<4;f++)e(.904,1.033+f*.049,u,.077,.026,9864033,.059,10,11);ah(n,[[.905,1.239,u],[.904,1.367,u],[.773,1.401,u],[.62,1.282,.332]],.017,hn)}for(let c=0;c<2;c++)ah(n,[[1.039,.387,.901],[1.039,.688+c*.091,.901],[.968,.759+c*.091,.901],[.401,.759+c*.091,.901],[.401,.751,.757]],.033,c?11565640:Ir);return t(-.652,.583,.906,.427,.535,.041,hn,11),s(-.649,.85,.936,.223,.037,.043,16767900),t(.006,.53,.907,.615,.21,.014,lh,15),!0}function s5(n,t,e,i,r){let{box:s,rod:o,led:a}=n,l=(r-i)/6;for(let c of Cr)for(let u of Cr){o([t+c*.166,i,e+.166*u],[t+c*.082,r,e+.082*u],.018,Vi,.015,13);for(let f=0;f<6;f++){let d=.166-.014*f,h=i+f*l;o([t+c*d,h,e+u*d],[t+(u>0?1:-1)*c*(d-.014),h+l,e+(u>0?-1:1)*u*(d-.014)],.012,Ir,.012,13,5)}}for(let c=0;c<3;c++)s(t,r-.13-c*.17,e,.512,.037,.037,c===1?jx:Vi,13);o([t,r-.4,e],[t,r+.443,e],.026,hn,.012),a(t,r+.461,e,.061,.068,.062,16737861)}function $x(n){let{box:t,tube:e,rod:i,ring:r,mount:s,group:o,dish:a,led:l}=n,c=Ye(n);t(0,.226,0,3.51,.269,3.096,Yp,10);for(let u of Cr){for(let f=0;f<5;f++){let d=f*.651-1.28;i([d,.476,u*1.118],[d,.476,u*1.391],.316,i5,.315,13,18),i([d,.476,u*1.39],[d,.476,u*1.405],.148,Ir,.136,13,12)}for(let f of Cr){let d=1.477*f;i([d,.913,1.069*u],[d,.301,1.65*u],.082,Ir,.068,13,10),e(d,.22,1.648*u,.169,.178,hn,.152,12,13),t(d,.143,1.648*u,.426,.073,.427,Vi,11),t(d,.876,1.294*u,.248,.239,.251,hn,11)}for(let f=0;f<6;f++)t(-1.362+f*.531,.874,u*1.322,.515,.49,.123,f%2?oh:5592900,11,[.139*u,0,0])}t(0,.973,0,3.183,.957,2.587,oh,11),t(.118,1.472,0,3.121,.112,2.413,hn,13);for(let u=0;u<11;u++)t(1.622,1.097,-.916+u*.171,.098,.598,.061,Vi,13);t(1.619,.548,0,.126,.147,2.527,hn,13);for(let u of Cr)l(1.702,.765,u*.907,.08,.076,.292,16772553);c([[-1.224,1.47],[1.116,1.47],[1.27,2.193],[-1.344,2.193]],-.261,1.591,5726293,11);for(let u of Cr){t(-.037,1.966,-.259+u*.806,2.476,.361,.041,2306618,13);for(let f=0;f<9;f++)t(-1.211+f*.29,1.967,-.259+u*.842,.037,.419,.048,hn,13),(f===2||f===5)&&t(-1.062+f*.29,1.93,-.259+u*.833,.24,.218,.026,11183766,11);t(-.041,2.189,-.26+u*.937,2.749,.054,.223,Ir,11,[u*.209,0,0]),t(-.064+1.254*u,1.957,-.263,.042,.335,1.542,2569527,13,[0,0,-.19*u]);for(let f=0;f<5;f++)t(-.064+1.267*u,1.957,-.98+f*.359,.065,.41,.038,hn,13,[0,0,-.19*u])}t(-.044,2.244,-.266,2.723,.119,1.926,oh,11),s5(n,-1.108,-.859,2.262,3.557),s(o,"radar",a(),.129,2.309,-.23,1.124);for(let u of Cr){let f=u*.994;t(f,2.389,.218,.457,.211,.642,Vi,11);for(let d=0;d<8;d++)t(f,2.502,-.039+.072*d,.372,.023,.039,hn,13)}t(.362,1.136,1.346,1.076,.944,.169,hn,11);for(let u=0;u<11;u++)t(.359,.762+u*.067,1.439,.844,.04,.026,Ir,13);t(.366,1.618,1.321,1.279,.078,.628,oh,11,[-.197,0,0]),l(.359,1.517,1.492,.436,.042,.048,16767639),t(-.716,1.029,1.409,.842,.369,.028,lh,14);for(let u=0;u<5;u++)t(.361,.641-u*.109,1.516+u*.125,.924,.109,.141,Vi,13);for(let u of Cr)i([.368+u*.493,.976,1.531],[.368+u*.493,.479,2.053],.022,hn);return!0}function Kx(n){let{box:t,rod:e,tube:i}=n;for(let r of Cr){let s=r*1.304;i(s,.536,.327,.099,.837,Vi,.102,16,13);for(let o=0;o<3;o++){let a=.407+o*.293;ah(n,[[r*.671,a,1.141],[s*.98,a,1.141],[s,a+.085,1.05],[s,a+.081,-.518],[r*.827,a+.081,-.518]],.045,o===1?8930862:Vi)}t(r*.84,.646,1.239,.496,.217,.019,lh,16)}}var Pr=4540487,o5=1711387,Qx=6710348,t3=7694677,jp=9012346,Jp=3685171,$p=[-1,1];function e3(n,t){if(n!=="camp"&&n!=="tower")return!1;let{put:e,box:i,rod:r,led:s,tube:o,forge:a,mount:l,group:c}=t,u=oe(141);function f(g,y,b,v){let w=new di(.5,10,7),S=w.attributes.position,_=M=>Math.sign(M)*Math.pow(Math.abs(M)*2,.56)*.5;for(let M=0;M<S.count;M++)S.setXYZ(M,_(S.getX(M)),_(S.getY(M))+.035*Math.sin(S.getX(M)*9),_(S.getZ(M)));w.computeVertexNormals(),e(w,g,y,b,.402,.169,.259,u()<.7?t3:Qx,[u()*.085,v+u()*.09,u()*.079],7)}function d(g,y,b){for(let v=0;v<7;v++)e(new qn(1,0),g+u()*.21-.1,y+u()*.07,b+u()*.21-.1,.062,.032+u()*.041,.087,[8420935,6783038,5465142,9538386][Math.floor(u()*4)],[u()*.41,u()*5,u()],0)}if(n==="tower"){o(0,.526,0,1.003,.851,jp,.873,36,10),o(0,1.119,0,.82,.421,o5,.82,36,1),o(0,1.411,0,.967,.224,jp,.923,36,10),o(0,1.536,0,.804,.068,Jp,.79,28,1);let g=a("coast:slit",({box:y,rod:b})=>{for(let v=2;v<=22;v++){let w=v*Math.PI/12;y(.823*Math.cos(w),0,.823*Math.sin(w),.101,.395,.222,v%4?Jp:Pr,1,[0,-w,0])}for(let v of $p){y(.823,0,.139*v,.232,.248,.203,Pr,1);for(let[w,S,_]of[[.885,1.248,.084],[1.249,1.555,.051],[1.555,1.697,.07],[1.698,1.709,.047]])b([w,0,.139*v],[S,0,.139*v],_,w>1.69?921102:2698026,_,1,14)}});l(c,"turret",g,0,1.121,0);for(let y=0;y<4;y++){let b=[1.008,.977,.779,.748][y],v=y<2?16:12;for(let w=0;w<v;w++){let S=(w+y*.5)*Math.PI*2/v,_=b*Math.cos(S),M=b*Math.sin(S);(w!==2||y%2===0)&&f(_,[.254,.403,1.595,1.733][y],M,-S+1.571),y===2&&w%3!==0&&d(_,1.749,M)}}return r([-.436,1.503,-.24],[-.436,2.474,-.24],.024,Pr,.009),!0}let h=Ye(t),p=(g,y)=>[g*Math.cos(y*Math.PI/32),.42+g*Math.sin(y*Math.PI/32)],m=g=>Array.from({length:33},(y,b)=>p(g,b)),x=g=>[...m(g),...m(g-.065).reverse()];h(x(1.142),-.143,2.316,5658949,0),h([[-1.08,.17],[1.08,.17],...m(1.08)],-1.235,.117,Pr,1),h([[-1.087,.17],[-.469,.17],[-.469,1.113],[.469,1.113],[.469,.17],[1.087,.17],...m(1.087)],.954,.104,Qx,0);for(let g=0;g<20;g++)h(x(1.169),-1.238+.117*g,.037,g%5?7566179:Pr,1,.006);i(0,.18,-.037,2.36,.122,2.607,jp,10),i(0,.257,.248,.904,.039,1.986,Pr,1),i(0,.684,-.55,1.764,.902,.077,6570790,1),s(.286,.989,-.209,.083,.171,.084,16760436),i(0,.269,.208,.832,.018,1.144,7753775,1);for(let g of $p){i(g*1.105,.361,-.119,.126,.415,2.303,Jp,1),i(g*.477,.667,1.04,.06,.934,.091,Pr,1),i(g*.687,.672,1.16,.446,.871,.052,3422254,1,[0,-.51*g,0]);for(let y=0;y<7;y++)i(g*.687,.324+y*.115,1.182,.417,.025,.027,Pr,1,[0,-.51*g,0]);for(let y=0;y<6;y++)for(let b=0;b<2;b++)f(g*1.146,.305+b*.148,y*.387-1.154+b*.131,1.571);for(let y=0;y<3;y++)for(let b=0;b<2;b++)f(g*(.801+.397*b+.056*(y%2)),.288+y*.147,1.336+.026*b,.131*g);for(let y=0;y<2;y++){i(g*.645,.487+y*.411,-.128,.316,.067,.607,t3,7);for(let b of $p)r([g*(.522+.251*y),.27,-.128+b*.297],[g*(.522+.251*y),1.21,-.128+b*.297],.024,Pr)}s(g*.409,.967,.521,.073,.127,.067,16760436)}i(0,1.152,1.073,1.122,.076,.261,Pr,1),s(0,1.104,1.096,.397,.034,.088,16761988),i(0,1.345,1.029,.275,.056,.021,14801340),i(0,1.345,1.029,.056,.263,.021,14801340),r([-.992,.213,-.846],[-.992,2.216,-.846],.026,Pr,.011);for(let g=0;g<75;g++){let y=u()*Math.PI,b=u()*2.264-1.202;Math.sin(y*4+b*3)<-.21||d(1.174*Math.cos(y),.436+1.174*Math.sin(y),b)}return!0}var Rn=2238765,cn=7436413;var ch=12633018,a5=11282972,M0=2507605,Ms=15199469,Qr=5695487,l5=6777175,ir=[-1,1],c5=Math.PI;function oo(n,t){for(let e=0;e<n;e++){let i=e*2*c5/n;t(Math.cos(i),Math.sin(i),i,e)}}function n3(n,t,e){let{box:i,pad:r,led:s,tube:o,ring:a,rod:l,group:c,forge:u,mount:f,dish:d}=e;if(n==="hq")return $x(e);if(n==="grid")return Jx(e);if(e3(n,e))return!0;if(n==="mine"){Kx(e),r(0,.29,0,2.82,.39,2.48,7630696,10);for(let p of ir){let m=p*.604;o(m,1.37,-.22,.584,2.14,p<0?9457461:11578275,.584,32,11),o(m,2.565,-.22,.591,.34,Rn,.235,32,1),o(m,2.768,-.22,.227,.124,8409656,.227,16,1);for(let x=0;x<6;x++)a(m,.476+x*.373,-.22,.588,.037,x===4?10045490:Rn);oo(12,(x,g,y,b)=>{let v=m+x*.586,w=-.22+g*.586;i(v,1.37,w,.045,2.05,.043,cn,1),b<6&&i(v,1.76,w,.02,.228,.19,8409656,0,[0,-y,0])});for(let x of ir)i(m+.123*x,1.49,.412,.023,2.18,.042,ch);for(let x=0;x<15;x++)i(m,.482+.137*x,.418,.256,.029,.021,cn);i(p*.856,.686,.879,.468,.762,.691,l5,1),s(p*.857,.896,1.241,.181,.096,.034,16757060),l([p*1.216,.29,.64],[p*1.214,2.802,.64],.065,cn)}for(let p of[-.54,.068]){i(0,2.901,p,2.69,.059,.075,8409656),i(0,3.227,p,2.69,.036,.045,8409656);for(let m=-6;m<=6;m++)i(m*.216,3.051,p,.034,.34,.035,Rn)}i(0,2.87,-.24,2.73,.076,.621,cn,1);for(let p=0;p<18;p++){let m=p/17;i(0,.31+1.13*m,1.519-.97*m,.948,.105,.113,Rn,1,[.88,0,0]),p%3===0&&i(0,.36+1.13*m,1.568-.97*m,1.02,.077,.076,8409656)}for(let p of ir)l([p*.52,.367,1.59],[p*.52,1.551,.53],.063,cn);return!0}if(n==="tech"){r(0,.54,0,2.41,.84,2.09,M0,11),r(.341,.868,.22,1.24,.68,1.63,cn,1);for(let h of ir){for(let p of ir)l([h*.804,.754,p*.716],[h*.474,2.43,p*.397],.116,cn),l([h*.771,.843,p*.715],[-h*.43,2.34,p*.399],.04,Rn);i(.37+h*.616,.879,.614,.041,.421,.644,Rn,1),i(-.87,.942,.57*h,.496,.416,.771,4540745,1)}o(0,2.41,0,.919,.184,cn,.94,12,0),a(0,2.499,0,.929,.041,ch),o(0,1.589,0,.481,1.71,M0,.322,16,1);for(let h=0;h<7;h++)s(-.687+h*.224,.817,1.057,.151,.139,.04,16757058);return f(c,"radar",d(),0,2.519,0,1.68),!0}return n==="plant"?Zx(e):!1}function i3(n,t,e){let{box:i,pad:r,led:s,tube:o,ball:a,ring:l,rod:c,group:u,forge:f,mount:d}=e;if(n==="grid"||n==="tower"){let h=n==="tower",p=h?2.83:2.123,m=h?.281:.612;o(0,.384,0,t,.511,Ms,t*.855,12,2),o(0,p/2+.39,0,m,p,M0,m*.879,24,1);for(let x=0;x<5;x++){let g=.846+(p-.616)*x*.247;l(0,g,0,m*1.07,.096,cn),l(0,g+.076,0,m*1.096,.036,Qr,void 0,!0)}if(oo(h?3:6,(x,g,y,b)=>{let v=h?.673:2.05;i(t*.72*x,.498+v*.46,t*.72*g,.24,v,.31,Ms,2,[0,-y,-.086]),s(t*.88*x,.47+v*.46,t*.88*g,.04,v*.57,.058,Qr),h&&c([.74*x,.733,.74*g],[.28*x,1.557,.28*g],.069,cn)}),h){let x=f("coil",({ring:g,ball:y,rod:b})=>{y(0,0,0,.392,.411,.38,Qr,-2);for(let v of ir)g(0,0,0,.53,.051,Ms,[1.031,v*.495,0]);oo(6,(v,w)=>b([v*.286,0,w*.286],[v*.614,.134,w*.614],.053,cn,.026))});d(u,"radar",x,0,p+.572,0)}else o(0,p+.439,0,.81,.108,Ms,.737,24,2),l(0,p+.511,0,.536,.057,Qr,void 0,!0),o(0,p+.528,0,.406,.077,M0,.406,24,1);return!0}if(n==="camp"||n==="air"){let h=n==="air";if(o(0,.39,0,t*.993,.461,cn,t,8,1),o(0,.669,0,t*.97,.16,Ms,t*.91,8,2),o(0,.774,0,t*.804,.074,Rn,t*.804,24,0),l(0,.825,0,t*.645,.023,Qr,void 0,!0),oo(8,(p,m,x,g)=>{i(p*t*.942,.63,m*t*.942,.2,.421,.439,Ms,2,[0,-x,0]),s(p*t*.965,.861,m*t*.965,.16,.021,.281,Qr)}),h){for(let p of ir)i(.418*p,.828,0,.154,.032,1.153,ch),i(p*.855,1.016,-1.054,.65,.56,.76,Ms,2),i(p*.855,1.076,-1.054,.67,.177,.79,M0),s(p*.855,1.334,-1.054,.379,.033,.114,Qr);i(0,.828,0,.839,.028,.147,ch)}else{for(let p of ir)c([p*.82,.82,0],[p*1.026,1.49,-.071],.178,Ms,.139,2,12),c([p*1.026,1.49,-.071],[p*.49,1.833,-.146],.139,cn,.069,1,12),a(p,1.48,0,.316,.341,.32,Rn),c([p*.49,1.833,-.146],[p*.35,1.246,.041],.057,Qr,.005,-2,8);l(0,2.154,0,.818,.142,Ms),l(0,2.079,0,.768,.079,Qr,void 0,!0);for(let p of ir)c([.555*p,.699,-.816],[.555*p,2.213,-.627],.092,cn);o(0,1.28,0,.189,.716,M0,.268,14,2),a(0,1.763,0,.329,.355,.32,Qr,-2)}return!0}return!1}function r3(n,t,e){if(n==="hq")return!1;let{tube:i,ring:r,rod:s,box:o,ball:a}=e,l=oe(173+n.length),c=9053986,u=16732694,f=12626822,d=n==="pit",h=n==="choir";if(i(0,.14,0,1.14*t,.28,Rn,.88*t,15,1),oo(21,(p,m,x,g)=>{let y=t*(1.12+l()*.47),b=[p*y,.075,m*y],v=.042;for(let S=0;S<4;S++){let _=x+.43*Math.sin(g+S*.82),M=(S+1)**2*.038*(.55+l());y*=.73;let E=[Math.cos(_)*y,M,Math.sin(_)*y];s(b,E,v,g%6?c:Rn,v*1.58,3),g%4===0&&s([b[0],b[1]+v,b[2]],[E[0],E[1]+v*1.5,E[2]],v*.165,u,v*.2,-2),v*=1.58,b=E}let w=.32+l()*.32;a(.86*t*p,w*.8,.86*t*m,.48,w,.43,c,3),d&&(s([p*t*.84,w,m*t*.84],[p*t*.63,.69+l()*.42,m*t*.63],.107,f,.012),a(p*t*.52,.47+l()*.18,m*t*.52,.21,.17,.19,u,-2))}),d)i(0,.46,0,t*.73,.11,Rn,t*.69,24,3),r(0,.54,0,t*.47,.036,u,void 0,!0),oo(9,(p,m,x,g)=>{let y=l()*.5,b=.48+l()*.21;a(p*y,b,m*y,.338,.481,.31,c,3),a(p*y+.092,b+.108,m*y+.085,.13,.22,.14,u,-2)});else if(h){o(0,.51,0,1.33,.77,1.33,cn,1);for(let p of ir)for(let m of ir)for(let x=0;x<5;x++){let g=.576-x*.075,y=.82+x*.441,b=g-.075,v=[p*g,y,m*g];s(v,[p*b,y+.441,m*b],.059,cn,.045,1),s(v,[p*b,y+.441,-m*b],.024,Rn),s(v,[-p*b,y+.441,m*b],.028,Rn),s(v,[p*g,y,-m*g],.023,cn)}i(0,1.87,0,.323,2.64,c,.12,12,3);for(let p=0;p<23;p++){let m=.68+p*.104,x=.59-p*.013,g=p*.446,y=[Math.cos(g)*x,m,Math.sin(g)*x];s(y,[Math.cos(g+.46)*x,m+.111,Math.sin(g+.46)*x],.098,c,.1,3),a(...y,.097,.161,.142,u,-2)}i(0,3.15,0,.451,.22,cn,.431,14,1),oo(4,(p,m,x,g)=>{let y=3.14+g%2*.39,b=v=>[p*v,y+.15*v,m*v];s(b(0),b(.863),.089,cn,.355,1,24),s(b(.853),b(.879),.31,Rn,.31,-1,24),s(b(.881),b(.915),.173,u,.117,-2,16)}),s([0,3.14,0],[0,4.05,0],.091,cn,.029),a(0,4.048,0,.128,.128,.128,u,-2)}else{i(0,.93,0,1.051,1.476,cn,.712,24,1),i(0,2.05,0,.712,.788,7357753,.899,24,0),i(0,2.453,0,.844,.047,Rn,.851),r(0,2.43,0,.893,.083,Rn),r(0,2.467,0,.694,.065,u,void 0,!0),oo(13,(p,m,x,g)=>{s([p*1.067,.36,m*1.067],[p*.718,1.72,m*.718],.073,Rn,.053,1),s([p*.718,1.72,m*.718],[p*.87,2.44,m*.87],.049,Rn,.062,1);let y=l()*1.18+.71,b=1.203-y*.209;a(p*b,y,m*b,.48,.76,.49,c,3),a(p*(b+.185),y,m*(b+.185),.184,.39,.18,u,-2),g%2&&s([p*.69,2.46,m*.69],[p*.87,2.68+l()*.711,m*.87],.146,c,.024,3)});for(let p of ir){i(p*.996,1.842,-.757,.183,2.66,cn,.166,18,1);for(let m=0;m<6;m++)r(p*.996,1.19+m*.354,-.757,.191,.04,m===5?a5:Rn)}}return!0}function ac(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=s3(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let m=0;m<o[u].length;++m)h.push(o[u][m][d]);let p=s3(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function s3(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Yn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new wn(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<e;p++){let m=u.getComponent(d,p);a.setComponent(d+f,p,m)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var u5=new Float64Array(1),tE=new Int32Array(u5.buffer);var lc=new D;function rr(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;lc.copy(t),lc[i]=0,lc.normalize();let c=.5*o/(o+a),u=1-lc.angleTo(n)/l;return Math.sign(lc[e])===1?u*c:a/(o+a)+c+c*(1-u)}var uh=class n extends fi{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,u=new D(t,e,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,m=new D,x=.5/o;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*s,f[g+1]=u.y*Math.sign(l.y)+c.y*s,f[g+2]=u.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),h[y+0]=rr(m,c,"z","y",s,i),h[y+1]=1-rr(m,c,"y","z",s,e);break;case 1:m.set(-1,0,0),h[y+0]=1-rr(m,c,"z","y",s,i),h[y+1]=1-rr(m,c,"y","z",s,e);break;case 2:m.set(0,1,0),h[y+0]=1-rr(m,c,"x","z",s,t),h[y+1]=rr(m,c,"z","x",s,i);break;case 3:m.set(0,-1,0),h[y+0]=1-rr(m,c,"x","z",s,t),h[y+1]=1-rr(m,c,"z","x",s,i);break;case 4:m.set(0,0,1),h[y+0]=1-rr(m,c,"x","y",s,t),h[y+1]=1-rr(m,c,"y","x",s,e);break;case 5:m.set(0,0,-1),h[y+0]=rr(m,c,"x","y",s,t),h[y+1]=1-rr(m,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var o3=n=>new Vt(n),De=2238250,Xt=4475211,$t=8818320,co=1128008,Hi=13292502,lo=15196102,ta=11805464,cc=16739098,ao=4717311,Mi=12877860,Qp=1513756,dh=[7566679,13753313,7810095],hh=[16758571,3537663,16726804],Ko,u3,f3,Kp=new Map;function h3(n,t,e,i,r,s,o,a){let l=document.createElement("canvas");l.width=4096,l.height=2048;let c=l.getContext("2d");for(let m=0;m<4;m++)c.drawImage(o,m%2*512,Math.floor(m/2)*512,512,512,m*512,0,512,512);for(let m=0;m<3;m++)c.drawImage(a,m%2*512,Math.floor(m/2)*512,512,512,2048+m*512,0,512,512);let u=oe(182);for(let[m,[x,g]]of[["港 区 急 诊","#29565b"],["EVAC   02","#a4462a"],["南 岸 油 站","#8e4628"],["WARD   C","#24595b"]].entries()){c.save(),c.translate(3584,m*128),c.fillStyle=g,c.fillRect(0,0,512,128),c.fillStyle="#eee4c8",c.font="bold 81px system-ui",c.textAlign="center",c.fillText(x,256,93,445);for(let y of[9,117])c.fillRect(8,y,496,3);for(let y=0;y<1357;y++)c.fillStyle=y%2?"#241c16a8":"#cd996e83",c.fillRect(u()*512,u()*128,u()*5,u()**7*19);c.restore()}c.translate(0,512),c.fillStyle="white",c.fillRect(0,0,1536,1536),c.drawImage(n,0,0,1536,1536),c.drawImage(e,1536,0,1536,1536),c.drawImage(i,3072,0,1024,512),c.drawImage(r,3072,512,1024,768);let f=oe(119);for(let[m,x]of["HQ 07","GT–2","ORE","BAY 3","W–07","E–04","S–12","P 04"].entries()){c.save(),c.translate(3072+m%4*256,1280+Math.floor(m/4)*128),c.fillStyle=["#464e3f","#333e43","#504a41","#823927"][m%4],c.fillRect(0,0,256,128),c.fillStyle="#dad8bd",c.font="900 76px monospace",c.textAlign="center",c.fillText(x,128,92,224),c.fillRect(0,11,256,5),c.fillRect(0,111,256,5),c.fillStyle="#28272689";for(let g=0;g<704;g++)c.fillRect(f()*253,f()*126,f()*6,f()*2);c.restore()}c.fillStyle="#fff",c.fillRect(0,0,16,16);let d=new ui(l);d.colorSpace=an,d.anisotropy=8,d.repeat.y=.75,Ko=new xn({map:d,vertexColors:!0,metalness:.19,roughness:.73});let h=d.clone();h.colorSpace=Fi,h.needsUpdate=!0,Ko.bumpMap=h,Ko.bumpScale=.026,Ko.metalness=.32,Ko.roughness=.63;let p=new un(t);p.wrapS=p.wrapT=Os,p.anisotropy=4,p.needsUpdate=!0,Ko.onBeforeCompile=m=>{m.uniforms.gritMap={value:p},m.vertexShader=`varying vec3 rawP; varying vec3 rawN; varying float clothMat;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rawP=position;rawN=normal;clothMat=step(.375,uv.x)*(1.-step(.75,uv.x)*step(uv.y,.66666));`),m.fragmentShader=`varying vec3 rawP; varying vec3 rawN; varying float clothMat; uniform sampler2D gritMap;
`+m.fragmentShader.replace("#include <color_fragment>",`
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
    roughnessFactor=clamp(.61+.33*muddy-.24*chip+.16*(wearNoise-.4),.31,.93);roughnessFactor=mix(roughnessFactor,.87,clothMat);
    `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-.92*clothMat;`).replace("#include <opaque_fragment>",`
 #ifdef USE_SKINNING
 float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.25);
 outgoingLight=outgoingLight*1.115 + vec3(.096,.109,.126)*edgeLight*(.62+.38*normal.y);
 #endif
 #include <opaque_fragment>
 `)},f3=lx(s),u3=new Xn({vertexColors:!0})}function ve(n,t){if(Kp.has(n))return Kp.get(n);let e=/^(gun)?0(tank|arty)$|^track:/.test(n),i=[[],[]];function r(h,p,m,x,g,y,b,v,w=[0,0,0],S=-1){h.index&&(h=h.toNonIndexed()),h.scale(g,y,b).applyMatrix4(new ee().makeRotationFromEuler(new Ki(...w))).translate(p,m,x);let _=o3(v),M=[],E=h.attributes.uv;if(e&&S!==-2){let T=S===7?2:S===0?0:1,A=new Float32Array(E.count*2);for(let R=0;R<E.count;R++)A[R*2]=T,A[R*2+1]=+!n.startsWith("gun");h.setAttribute("armour",new wn(A,2)),S=-1}S===0&&/^(mobile|portCrane|0plant|0tank|gun0tank|gun0arty|0arty|0truck)$/.test(n)&&(S=11),S===1&&/^(arms0|helmet:|field:|0|gun0|truck:|port|ruin:|mobile|coast:)/.test(n)&&(S=13),S>=29?_.multiplyScalar(1.65):S>=22?_.multiplyScalar([1.58,1.55,1.69,1.64,1.05,1.06,1.15][S-22]):S>=14?_.multiplyScalar(2.05):S>=10?_.multiplyScalar([3.06,2.29,3.01,5.18][S-10]):S>=8?_.multiplyScalar(S===8?.78:.88):S>=0&&_.multiplyScalar(S>=4?[5.32,3.28,2.19,5.07][S-4]:S===0?2.2:S===1?1.95:S===3?1.7:1.15),S===3&&_.copy(o3(16767169)).multiplyScalar(1.65);for(let T=0;T<E.count;T++){let A=h.attributes.color;A?M.push(_.r*A.getX(T),_.g*A.getY(T),_.b*A.getZ(T)):M.push(_.r,_.g,_.b),S>=29?E.setXY(T,(7+.012+.976*E.getX(T))/8,1+(32-S+.026+.948*E.getY(T))/12):S>=22?E.setXY(T,(S-22+.012+.976*E.getX(T))/8,1+(.012+.976*E.getY(T))/3):S>=14?E.setXY(T,.75+((S-14)%4+.012+.976*E.getX(T))/16,((S<18?1:0)+.012+.976*E.getY(T))/12):S>=10?E.setXY(T,.75+(S%2+.012+.976*E.getX(T))/8,1/6+((S<12?1:0)+.012+.976*E.getY(T))/4):S>=8?E.setXY(T,.75+(S-8+E.getX(T))*.125,2/3+E.getY(T)/3):S>=0?E.setXY(T,((S>=4?.5:0)+.01+S%2*.25+E.getX(T)*.23)*.75,.02+(1-Math.floor(S%4/2))*.5+E.getY(T)*.46):E.setXY(T,S===-3?.003:.002,.996)}h.setAttribute("color",new Wt(M,3)),i[+(S===-2)].push(h)}let s=(h,p,m,x,g,y,b,v=-1,w)=>r(new fi,h,p,m,x,g,y,b,w,v),o=(h,p,m,x,g,y,b,v=0)=>r(new uh(x,g,y,2,Math.min(x,g,y)*.19),h,p,m,1,1,1,b,void 0,v),a=(h,p,m,x,g,y,b=x,v=24,w=-1,S)=>r(new hi(b,x,g,v),h,p,m,1,1,1,y,S,w),l=(h,p,m,x,g,y,b,v=-1)=>r(new di(.5,16,12),h,p,m,x,g,y,b,void 0,v),c=(h,p,m,x,g,y,b=[Math.PI/2,0,0],v=!1)=>r(new ps(x,g,8,36),h,p,m,1,1,1,y,b,v?-2:-1);function u(h,p,m,x,g=m,y=-1,b=7){let v=new D(...h),w=new D(...p),S=v.clone().lerp(w,.5),_=new hi(g,m,v.distanceTo(w),b);_.applyQuaternion(new ci().setFromUnitVectors(new D(0,1,0),w.sub(v).normalize())),r(_,S.x,S.y,S.z,1,1,1,x,void 0,y)}let f=(h,p,m,x,g,y,b)=>s(h,p,m,x,g,y,b,-2),d=new gn;t({box:s,pad:o,ball:l,tube:a,rod:u,ring:c,led:f,put:r,group:d});for(let h=0;h<2;h++)if(i[h].length){let p=new me(ac(i[h]),h?u3:e?f3:Ko);if(mt[n]?.house){let m=0;p.geometry.userData.segments=i[h].map(x=>m+=x.attributes.position.count)}p.castShadow=!h,p.receiveShadow=!h,d.add(p)}return Kp.set(n,d),d}var ue=[-1,1];function Ke(n,t,e,i,r,s,o=1){let a=e.clone();a.name=t,a.position.set(i,r,s),a.scale.setScalar(o),n.add(a)}function fh(){return ve("dish",({put:n,box:t,tube:e,rod:i,ball:r,ring:s,led:o})=>{e(0,.131,0,.277,.219,Xt,.18,16,1);for(let d of ue)i([0,.155,.122*d],[.047,.524,.25*d],.077,$t);let a=1.04,l=(d,h)=>[.06+d*Math.cos(a)+h*Math.sin(a),.676-d*Math.sin(a)+h*Math.cos(a),0],c=new yr(Array.from({length:17},(d,h)=>new it(h*.041,h*h*86e-5)),42),u=c.clone();u.scale(1,-1,1),u.rotateX(Math.PI),n(u,.06,.676,0,1,1,1,Xt,[0,0,-a],1),n(c,.06,.679,0,1,1,1,Hi,[0,0,-a],0),s(...l(0,.217),.658,.032,$t,[e1/2,0,-a,"ZXY"]);let f=l(0,.691);Qo(12,(d,h,p,m)=>{let x=l(d*.65,.217);x[2]=h*.65,i(x,[.06,.66,0],.011,$t),m%4||i(x,f,.014,Xt)}),r(...f,.128,.123,.123,Xt),o(...l(0,.768),.044,.044,.044,cc)})}function t1(n){return ve("gun"+n.id,t=>{let{box:e,pad:i,rod:r,led:s,tube:o,ring:a}=t,l=n.key,c=n.side,u=l==="arty"?9007961:l==="tank"?5264705:dh[c],f=["arty","heavy","ship","fort","orb"].includes(l);if(n.side===0&&["tank","arty"].includes(l)&&_x(t,l,u),n.id==="0tank")return ax(t);if(n.id==="0arty")vx(t);else{o(0,0,0,.48,.19,Xt,.42,12,0),i(-.07,.18,0,1.05,.36,.85,u),e(-.18,.373,0,.55,.025,.66,Hi,1);for(let d of ue){e(.01,.221,.424*d,.55,.23,.082,$t,0),e(.14,.234,.468*d,.126,.19,.022,hh[c]);for(let h=0;h<4;h++)r([-.42+h*.07,.34,.36*d],[-.43+h*.07,.47,.48*d],.032,Xt)}r([-.21,.44,-.24],[.34,.47,-.24],.034,De),e(-.09,.47,-.24,.22,.121,.115,Xt,1),s(.396,.26,.27,.1,.07,.22,hh[c])}if(l==="arty"){let d=(p,m=0,x=0)=>[.196+p*.872-m*.49,.213+p*.49+m*.872,x],h=(p,m,x,g,y=0,b=0,v=x,w=0)=>r(d(p,y,b),d(m,y,b),x,g,v,w,20);h(.01,2.186,.111,4801334,0,0,.072,1),h(.05,.605,.184,6706752,0,0,.145);for(let p=0;p<6;p++)h(.625+p*.096,.679+p*.096,.121,5262144,0,0,.121,1);for(let p of ue)e(.223,.355,.208*p,.504,.402,.154,u,0,[0,0,.397]),h(.016,.889,.068,Xt,-.119,p*.103),h(.738,1.432,.041,$t,-.115,p*.093);h(.717,1.596,.092,6641988,0,0,.083,1),h(1.657,1.885,.085,4013625,0,0,.079,1),h(1.586,1.656,.09,6839107),h(1.853,2.174,.113,5131329);for(let p=0;p<3;p++)h(1.886+.089*p,1.931+.089*p,.115,2697768,0,0,.115,1);h(2.182,2.19,.059,1118736,0,0,.078,1);return}else if(["aa","at","jam","fort"].includes(l))for(let d of ue){e(.06,.33,d*.43,.94,.37,.4,u,0,[0,0,.25]);for(let h of[.31,.48])for(let p of[-.1,.1])r([.48,h,d*.43+p],[.56,h+.02,d*.43+p],.078,Qp)}else{let d=f?2.06:l==="tank"?1.65:1.09;for(let h of l==="tower"||l==="heavy"?ue:[0]){let p=h*.14;r([.27,.2,p],[d,.36,p],.081,Xt,.049),r([.42,.22,p],[.84,.267,p],.112,$t,.081),r([d-.2,.34,p],[d,.36,p],.09,De,.085),c===1&&s(d-.06,.424,p,.15,.03,.06,ao)}}o(-.16,.396,.08,.18,.06,De),r([-.44,.3,-.3],[-.52,.91,-.3],.013,De)})}var e1=Math.PI,Qo=(n,t)=>{for(let e=0;e<n;e++){let i=e*e1*2/n;t(Math.cos(i),Math.sin(i),i,e)}};function a3(n,t=!1,e=0){let i=n.side===2,r=t?"patient":n.key,s=n.side===1,o=["brute","rex"].includes(r),a=o||r==="bomb",l=["gas","spit"].includes(r),c={runner:10429479,inf:[4544361,8879210,10460555,5653049,5977656][e],gas:12880417,howl:12891579,brute:3686732,spit:5661491,bomb:8863001,rex:7352113,patient:4802378}[r]||De,u=r==="howl"?9728891:r==="runner"?8484219:i?9470062:n.id==="0inf"?8409661:12092780,f=i?c:s?dh[1]:r==="at"?7827555:4607303,d=i?cc:hh[n.side],h=a?1.51:1,p=n.id+(t?"initial":"")+(e?"v"+e:"");return ve(p,({box:m,pad:x,tube:g,ball:y,rod:b,led:v,group:w,ring:S,put:_})=>{let M=i?.187+.015*e:.083,E=i?.233:.24,T={head:M,r:h,c:f,z:i,lab:s,giant:o,mask:l,fat:a,skin:u,k:r,variant:e};if(Hx({put:_,rod:b,box:m},T),r==="runner"){let A=ve("mask"+p,R=>{sh(R,T),Mx(R,M)});Ke(w,"mask",A,0,0,0)}else!i&&!s?(Ke(w,"portrait",ve("portrait:"+r,R=>sh(R,T)),M*(1-.848),1.086*(1-.848)+.033,0,.848),Ke(w,"nape",ve("nape:"+r,R=>qx(R,T)),0,0,0)):sh({put:_,rod:b,box:m,ball:y},T);for(let A of ue){let R=ve("stride"+p+A,N=>Wx(N,T,A));Ke(w,"leg"+A,R,0,.576,h*.108*A);let P=ve("arms"+p+A,({ball:N,rod:F,box:B,led:O,put:Y,pad:G})=>{let J=i?[.16,-.261,.068*A]:!s&&A<0?[r==="at"?.205:.241,-.208,.061]:[.084,-.235,.076*A],q=i?[.467,A===1?-.184:-.094,.062*A]:r==="at"?[A===1?.184:.43,A===1?-.007:.019,A===1?.032:.472]:[A===1?.212:.515,A===1?-.162:-.126,A===1?-.099:.349];if(Xx({put:Y,box:B,ball:N,rod:F},T,A,J,q),!i&&!s)Ke(w,"glove"+A,ve("field:hand"+r+A,et=>Cx(et,T,A,q,J)),0,.979,E*A);else if(!i){for(let et=0;et<3;et++)B(.058,-.09-.041*et,A*.096,.139,.019,.085,Xt,1);for(let et=0;et<4;et++)B(q[0]+et*.024-.039,q[1]-.017,q[2]+A*.046,.021,.07,.028,Xt)}if(r==="brute"){let[et,St,X]=q,ut=7759713;for(let ft=0;ft<3;ft++){let gt=ft*.077;F([et-.32+gt,St-.097+gt*.42,X],[et-.23+gt,St-.065+gt*.42,X],.167-ft*.012,ut,.144-ft*.011,0,16),F([et-.31+gt,St-.093+gt*.42,X],[et-.3+gt,St-.088+gt*.42,X],.167-ft*.012,$t,.169-ft*.012,1,16)}G(et,St,X,.208,.18,.222,4337965,7);for(let ft=-1.5;ft<2;ft++){let gt=X+ft*.058,ht=et+.118-Math.abs(ft)*.012;G(ht,St+.017,gt,.089,.154,.058,4733490,7),G(ht-.024,St+.083,gt,.115,.071,.056,ut,0),F([ht-.02,St+.067,gt],[ht+.031,St+.066,gt],.013,$t,.011,1,8)}if(A<0){let ft=X-.005;G(et+.182,St-.058,ft,.06,.624,.355,ut,0);for(let gt of[-1,1]){B(et+.149,St-.058,ft+gt*.218,.05,.584,.103,ut,0,[0,gt*.55,0]);for(let ht=0;ht<4;ht++)F([et+.211,St+.195-.138*ht,ft+gt*.134],[et+.229,St+.195-.138*ht,ft+gt*.134],.013,$t,.013,1)}B(et+.217,St+.086,ft,.015,.079,.302,4406329,1);for(let gt=-1;gt<2;gt++)B(et+.228,St+.086,ft+.063*gt,.011,.07,.032,11963217,0,[.38,0,0])}}if(r==="gas"&&A===1)for(let et=0;et<7;et++)N(.531+.051*Math.sin(et),-.167+.08*Math.cos(et),.09+.067*Math.sin(2*et),.091,.106,.095,13084461,0);if(!i&&s){G(0,.012,A*.088,.208,.165,.094,f,s?2:0);for(let et of[-1,1])F([.093*et,-.052,A*.083],[.084*et,.07,A*.088],.013,$t,.017,1);O(.01,.04,A*.151,.143,.026,.017,d)}});Ke(w,"arm"+A,P,i?.09:0,.979,E*h*A)}if(i){if(r==="inf"||t){let A=oe(341+e*71);for(let R=0;R<9;R++){let P=A()*.18-.07,N=.807+A()*.24;y(P,N,-.19,.056,.095,.057,f,3),b([P,N,.207],[P+.029,N-A()*.149,.23],.024,7414056,.006)}for(let R=0;R<6;R++){let P=R*1.05;b([Math.sin(P)*.17,.73,Math.cos(P)*.173],[Math.sin(P)*.21,.61-.16*A(),Math.cos(P)*.187],.047,f,.009,6)}b([M-.14,1.221,.045],[M-.05,1.303,.045],.065,f,.043,3),y(-.083,1.042,-.11,.29,.24,.22,ta,3);for(let R=0;R<3;R++)y(-.176,1.093+R*.021,-.19+.07*R,.064,.073,.065,16729620,-2);if(e===2&&(m(.117,1.313,0,.183,.077,.247,Hi),m(.114,1.355,0,.051,.015,.124,ta)),e===4)for(let R of ue)b([.014,1.03,R*.133],[-.159,1.215,R*.2],.06,lo,.004)}for(let A of ue)b([M*.55,.99,A*.084],[.16,.712,A*.077],.025,5384490,.008);if(r==="howl"&&(Ke(w,"mane",ve("mane",A=>Dx(A,M)),0,0,0),Nx({put:_,rod:b,box:m,ball:y})),r==="runner")for(let A of ue)b([.059,1.05,A*.101],[-.088,.694,A*.114],.009,4989984);if(r==="patient"){S(.123,1.084,0,.178,.041,Mi);for(let A=0;A<4;A++)m(-.082,.738+A*.075,0,.26,.042,.411,A===3?Mi:Xt)}if(l||r==="bomb"){y(M-.047,1.22,0,.37,.399,.357,f),y(M+.122,1.223,0,.156,.215,.276,De),y(M+.183,1.153,0,.122,.138,.143,Xt,1);for(let A of ue){let R=r==="spit"?9808961:r==="gas"?14664263:16744750;b([M+.159,1.235,A*.064],[M+.211,1.235,A*.064],.054,Xt,.052,1,14),v(M+.215,1.235,A*.064,.015,.034,.051,R),b([M+.162,1.137,.034*A],[M+.205,1.121,.123*A],.046,Xt,.049,1,12),b([M+.205,1.121,.123*A],[M+.215,1.12,.146*A],.041,$t),b([-.198,.819,A*.134],[.126,.775,A*.252],.021,De),b([.126,.775,A*.252],[.311,1.112,A*.122],.021,Xt),b([-.185,1.083,A*.137],[.131,1.101,A*.149],.04,Xt,.038,1),b([.131,1.101,A*.149],[.277,.76,A*.166],.033,De);for(let P=0;P<3;P++)m(-.037,.851+P*.051,A*.223,.164,.022,.041,Xt,1);r==="spit"&&(b([M+.171,1.127,A*.033],[M+.353,1.107,A*.036],.039,Xt,.032,0,12),b([M+.352,1.107,A*.036],[M+.402,1.101,A*.036],.029,R,.023,-2)),g(-.167*h,.922,A*.108,.102,.535,f,.104,12,0);for(let P of[.721,.963,1.116])g(-.167*h,P,A*.108,.105,.041,Xt)}}if(a){Yx({put:_,rod:b,box:m,pad:x},T),r!=="brute"&&y(.152,.813,0,.637,.543,.654,f,r==="rex"?3:-1);for(let A of ue)if(y(.07,1.049,A*.347,.409,.356,.369,Xt,r==="rex"?3:0),r==="rex")for(let R=-2;R<=2;R++)b([R*.075,1.15,A*.34],[R*.15-.11,1.49-Math.abs(R)*.081,A*.56],.077,lo,.004)}if(r==="spit"||r==="bomb"||r==="rex")for(let A=0;A<7;A++){let R=.056*(A%3)+.075;y(-.138*h,.913+.16*Math.sin(A),Math.cos(A)*.189,R*1.6,R*1.8,R*1.63,r==="spit"?10928946:cc,-2)}}else{let A=!s;if(s&&qp({put:_,box:m,pad:x,rod:b,ball:y,led:v},T),A)Ex({rod:b,box:m,pad:x,put:_,ball:y},T),mx({rod:b,box:m,put:_,ball:y},r==="at"),gx({put:_,rod:b,box:m},r==="at"),Ke(w,"fieldHelmet",ve("helmet:"+r,R=>{qp(R,T),Ax(R,T),xx(R,M,r==="at")}),M*(1-.848),1.086*(1-.848)+.033,0,.848);else{for(let R of ue){b([-.142,.943,.147*R],[.083,1.083,.154*R],.039,Xt,.032,1),b([.083,1.083,.154*R],[.226,.87,.17*R],.035,Xt,.032,0);for(let P=0;P<3;P++)m(.163,.722+P*.044,.128*R,.064,.019,.137,$t,1);m(-.089,1.332,.096*R,.118,.081,.121,De,1),b([M+.026,1.219,R*.132],[M+.109,1.12,R*.062],.016,De),A||b([M+.115,1.128,R*.059],[M+.17,1.11,R*.071],.038,Xt,.034,1,12),m(-.267,.937,R*.084,.046,.102,.098,4544064,0);for(let P=0;P<3;P++)m(-.297,.904+P*.03,R*.084,.021,.011,.061,$t)}if(A||(m(M+.123,1.132,0,.068,.093,.14,De,1),m(M+.101,1.24,0,.074,.1,.239,co,2),m(M+.06,1.357,0,.116,.113,.132,Xt,1)),s&&r!=="at"){for(let R=0;R<5;R++)m(.438+R*.033,.962,.137,.018,.024,.125,$t,1);b([.303,1.026,.137],[.493,1.026,.137],.053,Xt,.046,1,12),b([.493,1.026,.137],[.51,1.026,.137],.044,ao,.039,-2,12),b([.832,.918,.137],[.965,.922,.137],.053,De,.048,1,10)}x(-.132,.897,0,.25,.396,.344,Xt,1),m(.179,.91,0,.129,.35,.389,s?Hi:f,s?2:0);for(let R=-1;R<=1;R++)m(.248,.831,.122*R,.083,.15,.11,De,0);for(let R of ue)b([-.225,.96,R*.157],[-.274,1.427,R*.148],.006,Xt),m(-.28,.904,R*.104,.062,.282,.086,f,0),m(-.041,.72,R*.207,.136,.135,.096,Xt,1),y(M,1.24,R*.136,.148,.145,.069,De,0);r==="frost"?(y(M-.052,1.216,0,.324,.38,.376,lo,2),y(M+.098,1.211,0,.128,.204,.243,co),g(-.205,1.032,0,.142,.461,Hi,.142,12,2)):A||(y(M-.031,1.296,0,.33,.208,.35,f,s?2:0),m(M+.086,1.288,0,.232,.039,.311,De),m(M-.085,1.395,0,.15,.028,.064,d)),A||v(M+.14,1.235,0,.031,.031,.174,d)}r==="at"?Ke(w,"launcher",ve("field:launcher",R=>{Rx(R),px(R)}),0,0,0):s?(m(.354,.889,.137,.594,.141,.126,De,0),b([.512,.9,.137],[.912,.92,.137],r==="frost"?.09:.036,Xt),m(.372,.994,.137,.224,.076,.084,co),m(.385,.752,.137,.08,.17,.084,Xt),v(.658,.941,.16,.242,.026,.043,d)):Ke(w,"carbine",ve("field:carbine",dx),0,0,0)}})}function l3(n,t=!1){let e=t?"mobile":n.key,i=e==="arty"?9007961:e==="tank"?5264705:dh[n.side],r=!t,s=t?1.84:1.24,o=t?.883:.69;return ve(t?"mobile":n.id,a=>{let{box:l,ball:c,tube:u,pad:f,rod:d,led:h,ring:p,group:m}=a,x=n.side===1;if(e==="truck")return h2(a,ve,Ke);if(e==="drone")return fx(a,ve,Ke);if(e==="mech")return cx(a,ve,Ke);if(n.id==="0tank"||n.id==="0arty"){ox(a,ve,e==="arty"),Ke(m,"turret",t1(n),-.043,.926,0,e==="arty"?1.39:1.22);return}f(0,.579,0,s*1.94,.56,o*1.68,i,x?2:0);for(let g of ue){let y=g*o,b=r?7:5,v=.204;if(r){f(0,.347,y,2.48,.518,.315,De,1);for(let w=0;w<19;w++){let S=(w-9)*.118;l(S,.076,y,.112,.072,.448,Xt,1),l(S,.65,y,.112,.058,.432,Qp,1),l(S,.076,y+g*.222,.063,.029,.026,$t)}for(let w of ue)for(let S=-4;S<=4;S++){let _=S*.341;l(w*(1.044+.228*Math.cos(_)),.339+.236*Math.sin(_),y,.081,.094,.442,Xt,1,[0,0,_*w])}l(.969,.83,g*.281,.62,.16,.59,i,0,[0,0,-.29]);for(let w=0;w<4;w++)l(.846+w*.081,.943-w*.024,g*.276,.042,.039,.45,Xt,1,[0,0,-.29]);l(.015,.798,y,1.231,.057,.396,$t,0);for(let w=0;w<7;w++)l(-.501+w*.161,.842,y,.137,.049,.381,i,0);l(-.79,.84,y,.455,.215,.37,i,1);for(let w=0;w<3;w++)l(-.903+w*.123,.956,y,.032,.04,.358,Xt)}for(let w=0;w<b;w++){let S=(w/(b-1)-.5)*(r?2:2.94);if(!r){Ke(m,"axle"+w+":"+g,ve("truck:tire",xp),S,.331,y,1.059),g<0&&(m.children.at(-1).rotation.y=Math.PI);continue}if(d([S,v+.038,y-.184],[S,v+.038,y+.184],v,Qp,v,1,20),d([S,v+.038,y-.19],[S,v+.038,y+.19],v*.68,r&&!x?6313026:$t,v*.68,0,16),d([S,v+.038,y-.209],[S,v+.038,y+.209],v*.31,De),r)for(let _ of[-1,1])d([S,.26,y+_*.205],[S,.26,y+_*.234],.055,$t,.051,1,12)}if(l(0,.729,y,s*2,.108,.455,i,0),r)for(let w=0;w<10;w++)l((w-4.5)*.231,.609,y+g*.209,.212,.267,.084,i,0,[.18*g,0,0]),l((w-4.5)*.231,.624,y+g*.258,.091,.042,.014,$t);for(let w=0;w<3;w++)l(s*.6-w*.142,.786,y,.059,.021,.29,Mi,0,[0,.45,0]);h(s,.68,y*.792,.068,.066,.145,16771512)}if(l(-s*.61,.875,0,.717,.055,o*1.39,Xt,1),r)if(e==="orb"){for(let g of ue)f(-.118,1.037,g*.63,1.846,.52,.416,Hi,2);for(let g=0;g<3;g++)p(.311*g-.265,1.326,0,.465,.069,g===1?14320383:$t,[0,e1/2,0],g===1);c(0,1.31,0,.431,.436,.433,13731071,-2)}else{if(e==="arty")for(let g of ue)l(-.559,1.171,g*.593,1.186,.756,.289,Xt,0);Ke(m,"turret",t1(n),-.043,.926,0,e==="arty"?1.39:1.22);for(let g of ue)for(let y=0;y<4;y++)l(-1.046+y*.132,.917,g*.328,.068,.044,.42,$t)}else{f(s*.631,1.09,0,s*.7,.811,o*1.62,i),l(s*.657,1.269,0,s*.73,.307,o*1.656,co),l(s*.646,1.493,0,s*.76,.108,o*1.77,i,0),l(s*.991,.82,0,.094,.294,o*1.15,De,1),l(s*1.013,1.27,0,.041,.35,.056,i);for(let g of ue){for(let y=0;y<4;y++)l(s*.82-y*.146,.526,g*o*.56,.084,.225,.073,Mi,-1,[0,0,-.39]);d([s*.75,1.101,o*.8*g],[s*.869,1.321,o*1.112*g],.025,$t),l(s*.87,1.35,o*1.1*g,.086,.211,.109,De),h(s*.804,1.59,o*.59*g,.13,.092,.13,Mi)}if(t){zx({box:l,pad:f,tube:u,rod:d,led:h}),kx(a),l(-1.579,1.357,1.011,.372,.202,.021,14671830,14);for(let g of ue)for(let y of ue)Ke(m,"jack"+g+":"+y,ve("legmount"+g,b=>Gx(b,g)),y*.913,.676,.973*g);for(let g of ue){for(let y=0;y<8;y++)l(-1.52+y*.245,1.683,g*.605,.074,.06,.284,Xt,1),l(-1.56+y*.244,1.172,g*.831,.07,.67,.08,$t);l(1.08,.828,g*.949,.72,.07,.193,$t,1);for(let y=0;y<3;y++)l(1.11+.113*y,1.566,g*.095,.066,.023,.19,Xt);l(1.183,1.269,g*.745,.052,.375,.032,i),d([.455,.76,g*.72],[.455,1.88,g*.72],.074,Xt);for(let y=0;y<4;y++)u(.455,1.81-y*.074,g*.72,.083,.028,$t);l(-1.58,1.737,.291*g,.28,.17,.391,$t,0);for(let y=0;y<3;y++)l(.818,1.323,.811*g+y*.001,.128,.077,.069,De)}l(-.923,1.69,0,1.28,.09,.972,Xt,1),u(-.469,1.737,0,.42,.093,$t,.39,24,0),f(-.69,1.16,0,2.18,.991,1.492,i);for(let g of ue){l(-.684,1.316,g*.76,1.978,.277,.104,Xt,1);for(let y=0;y<3;y++)l(-.53+y*.263,1.318,g*.814,.159,.278,.044,Mi,-1,[0,0,-.59]);u(-1.24,1.91,g*.496,.021,1.722,$t),h(-1.24,2.772,g*.496,.057,.072,.057,ta)}Ke(m,"radar",fh(),-.469,1.79,0,.928)}}})}function c3(n,t=!1){let e=n.key,i=n.side,r=dh[i],s=n.rad*.92,o=hh[i],a=oe(702+n.slot);return ve(n.id+(t?"pod":""),({box:l,pad:c,tube:u,ball:f,rod:d,ring:h,led:p,group:m,put:x})=>{let g={box:l,pad:c,tube:u,ball:f,rod:d,ring:h,led:p,group:m,put:x,forge:ve,mount:Ke,dish:fh};if(i===2){if(r3(e,s,g))return;let _=3;u(0,.17,0,s,.34,Xt,s*.9,12,1);{c(.01,_*.37,-.18,s*1.4,_*.69,s*1.14,6579809,1);for(let M=0;M<5;M++)l(0,_*.1+M*_*.12,0,s*1.45,.09,s*1.21,De);for(let M of ue)l(.53*M*s,_*.51,-.52*s,.2,_,.18,$t,1,[0,0,M*.18])}Qo(23,(M,E,T,A)=>{let R=[M*s*(1.3+a()*.3),.02,E*s*(1.3+a()*.3)],P=a();for(let B=1;B<=6;B++){let O=1-B/7,Y=[M*s*O*1.49+Math.sin(T+B)*.17,_*P*(1-O)**2+.17,E*s*O*1.46+Math.cos(B+T)*.15];d(R,Y,.014*B*B,5118496,.021*B*B,3,9),B>2&&A%2&&d([R[0],R[1]+.016*(B-1)**2,R[2]],[Y[0],Y[1]+.02*B*B,Y[2]],.022,cc,.016,-2),R=Y}let N=_*(.54+P*.4),F=[M*s*.59,N,E*s*.59];f(...F,.69,.82,.65,r,3),A%3===0&&d(F,[M*s*.84,N+.3+P*.56,E*s*.84],.151,14465430,.001),A%2&&f(M*s*.7,N+.2,E*s*.7,.24,.25,.24,16738610,-2)});for(let M of ue){l(M*.926,2.23,-.8,.361,2.091,.37,$t,1);for(let E=0;E<5;E++)l(M*.949,1.34+E*.36,-.592,.261,.186,.084,E===2?15874575:De,E===2?-2:1)}Ke(m,"dish",fh(),-.9,3.23,-.813,.56);{let M=0,E=_+.14-Math.abs(M);f(M,E,0,.83,1.12,.92,ta,3),f(M,E,.318,.47,.69,.35,16732962,-2);for(let T of ue)for(let A=0;A<4;A++)d([M+.47*T,E-.42+A*.241,0],[M+.08*T,E-.56+A*.24,.59],.087,lo,.01)}return}if(n.id!=="0plant"&&u(0,.092,0,s*1.12,.184,De,s*1.09,8,i===0?10:1),i===0&&n3(e,s,g)||i===1&&i3(e,s,g))return;if(i===1&&e==="hq"&&!t){u(0,.511,0,s*.961,.68,Hi,s*.829,12,2),u(0,1.12,0,s*.846,.573,co,s*.636,12,1),h(0,1.41,0,.961,.054,ao,void 0,!0),f(0,1.348,0,1.911,1.511,1.911,co,2),Qo(10,(_,M,E,T)=>{let A=T%2?.998:1.808;l(_*s*.729,A/2+.411,M*s*.729,.318,A,.485,Hi,2,[0,-E,.214]),l(_*s*.823,A/2+.411,M*s*.823,.067,A*.86,.234,Xt,1,[0,-E,.214]),d([_*.918,1.367,M*.918],[_*.231,2.077,M*.231],.041,$t,.021)});for(let _=0;_<3;_++)h(0,2.244+_*.162,0,.578+.23*_,.026,ao,void 0,!0);return}if(i===1){let _=e==="hq"||e==="tech",M=e==="air"||e==="camp",E=t?.75:M?.44:_?2.14:e==="tower"?2.52:1.68;if(u(0,.33,0,s,.35,$t,s*.96,16,2),h(0,.51,0,s*.87,.038,ao,void 0,!0),u(0,E/2+.2,0,s*.54,E,co,s*.32,12,2),Qo(e==="mine"?7:4,(T,A,R,P)=>{let N=e==="mine",F=N?.75:M?1.03:.9;if(l(T*s*.71,F/2+.39,A*s*.71,.41,F,.61,lo,2,[0,-R,-.21]),N||M){l(T*s*.9,F+.55,A*s*.9,N?.94:.66,.116,N?.54:1,Hi,2,[0,-R,.39]);for(let B=-2;B<=2;B++)l(T*s*.9-A*B*.093,F+.62,A*s*.9+T*B*.093,.81,.031,.079,2380667,-1,[0,-R,.39])}else d([T*s*.88,.7,A*s*.88],[T*s*.54,E+.54,A*s*.54],.153,Hi,.081,2,9),d([T*s*.73,.66,A*s*.73],[T*s*.47,E+.51,A*s*.47],.04,ao,.038,-2)}),M){if(u(0,.72,0,s*.66,.16,Xt,s*.69,24,1),h(0,.82,0,s*.56,.028,ao,void 0,!0),e==="camp")for(let T of ue)l(T*.56,1.24,0,.12,1.5,.47,$t,2)}else{let T=_?.66:.42;f(0,E+.34,0,T*1.65,T*1.65,T*1.65,e==="tech"?11961087:ao,-2);let A=ve("torus"+e,({ring:R,box:P})=>{for(let N of ue)R(0,0,0,T*1.25,.085,Hi,[N*.55,0,.4]);Qo(8,(N,F,B)=>P(N*T*1.48,0,F*T*1.48,.16,.19,.32,lo,2,[0,-B,0]))});Ke(m,"radar",A,0,E+.34,0)}return}let y=e==="tower",b=e==="hq",v=e==="camp",w=e==="grid",S=y?.65:v?1.05:1.33;c(0,.26,0,s*1.82,.35,s*1.76,$t,1),c(0,S*.5+.36,0,s*1.65,S,s*1.4,r,0);for(let _ of ue){l(_*s*.783,.91,0,.26,1.16,s*1.48,Xt,1);for(let M=0;M<4;M++)l(_*s*.807,.91,s*(M*.42-.63),.31,1.31,.143,$t,0),l(_*s*.81,.59,s*(M*.42-.63),.33,.14,.15,Mi)}if(y){Ke(m,"turret",t1(n),0,1.06,0,1.23),Qo(14,(_,M,E,T)=>{for(let A=0;A<2;A++)l(_*s,.24+A*.21,M*s,.31,.2,.41,11969401,0,[0,-E,0])});return}if(v){for(let M=-4;M<=4;M++){let E=M*.245;l(Math.sin(E)*s*.98,1.31+Math.cos(E)*s*.98-s*.55,0,s*.255,.131,s*1.52,r,0,[0,0,-E]);for(let T of ue)l(Math.sin(E)*s*.98,1.31+Math.cos(E)*s*.98-s*.55,T*s*.74,s*.265,.174,.094,Xt,-1,[0,0,-E])}for(let M=-2;M<=2;M++)for(let E=-4;E<=4;E++){let T=E*.245;l(Math.sin(T)*s*.98,1.31+Math.cos(T)*s*.98-s*.55,M*s*.324,s*.27,.167,.046,Xt,-1,[0,0,-T])}if(v){l(0,1.31+.44*s+.121,0,.51,.04,.72,lo),l(0,1.31+.44*s+.151,0,.14,.03,.47,ta),l(0,1.31+.44*s+.152,0,.39,.03,.126,ta);for(let M of ue)for(let E=0;E<4;E++)c(M*s*.84,.423,s*(E*.39-.51),.332,.588,.44,8745808,1)}else{l(0,1.31+.46*s+.13,0,.846,.22,s*1.33,Xt,1);for(let M=-5;M<=5;M++)l(0,1.31+.46*s+.258,M*.178,.72,.075,.089,$t)}}else{c(0,1.665,0,s*1.74,.195,s*1.54,$t,0);for(let _ of ue){for(let M=-2;M<=2;M++)d([_*s*.834,1.71,M*s*.355],[_*s*.834,2.04,M*s*.355],.023,Mi);l(_*s*.834,2.035,0,.04,.046,s*1.46,Mi)}}for(let _ of ue){for(let M=0;M<6;M++){let E=s*(M*.236-.587);l(_*s*.856,.912,E,.15,.628,.15,Xt,0);for(let T=0;T<5;T++)l(_*s*.924,.69+T*.11,E,.034,.04,.121,$t)}l(_*s*.93,.344,0,.159,.164,1.45*s,De,1),d([_*s*.911,.46,-.74*s],[_*s*.911,.46,.747*s],.048,12029010)}if(w)for(let _ of ue){let M=_*s*.408,E=s*.655;u(M,1,E,s*.41,1.5,$t,s*.377,32,1),u(M,1.77,E,s*.377,.096,Xt,s*.35,32);for(let T=0;T<5;T++)h(M,.447+T*.297,E,s*(.41-T*.007),.034,T===3?Mi:$t);for(let T=0;T<8;T++)l(M,.52+T*.146,E+s*.405,.214,.03,.036,Hi);for(let T of ue)l(M+T*.114,1.003,E+s*.42,.029,1.2,.03,$t);d([M,1.838,E],[M,2.14,E],.061,$t),d([M,2.14,E],[M,2.14,-.12],.061,$t),p(M+.23,1.413,E+s*.327,.081,.162,.065,o)}else if(b){c(0,1.067,s*.698,1.16*s,1.267,.78,Xt,1),l(0,.873,s*.704+.404,.84,1.122,.072,De);for(let _ of ue){l(_*.204,.863,s*.708+.456,.375,1.01,.054,$t,0),p(_*.203,1.095,s*.71+.498,.29,.112,.027,16762234),l(_*.539*s,1.11,s*.781,.211,1.57,.416,$t,0);for(let M=0;M<4;M++)l(_*.536*s,.682+M*.194,s*.78+.224,.16,.084,.028,Xt);for(let M=0;M<4;M++)l(_*(.59+M*.12),1.001,s*.655+.4,.095,.76,.121,11049080,1)}for(let _=0;_<5;_++)l(0,.346-.076*_,s*.91+.263+_*.13,1.29,.076,.135,$t,1);l(0,1.663,s*.847+.232,1.48,.097,.742,r,0),p(0,1.589,s*.847+.521,1.12,.041,.036,16756568)}else{l(0,.889,s*.717,s*1.19,1.116,.149,De,1);for(let _ of ue){for(let M=0;M<4;M++){let E=s*.816+M*.166;l(_*s*.51,.311-M*.062,E,.253,.111,.213,Xt,1),l(_*s*.51,.372-M*.062,E,.18,.015,.055,Mi)}for(let M=0;M<5;M++)l(_*s*.647,.49+M*.172,s*.876,.1,.081,.035,M%2?De:Mi,-1,[0,0,-.4])}p(0,1.527,s*.844,.74,.058,.049,16763761);for(let _=0;_<(v?7:4);_++)l(0,1.383-_*.119,s*.805,s*1.08,.09,.047,Xt,1);for(let _ of ue)l(s*.598*_,.88,s*.831,.106,1.09,.119,$t),p(s*.6*_,1.51,s*.839,.16,.076,.119,o);for(let _=-4;_<=4;_++)l(_*s*.128,.435,s*.863,.083,.026,.261,_%2?Mi:De,-1,[0,.35,0])}if(w){for(let _ of ue){let M=_*s*.41,E=-s*.37,T=_===1?3.3:2.71,A=.31;u(M,T/2,E,A,T,$t,A*.81,20,1);for(let R=0;R<4;R++)u(M,T-.164*R,E,A*.91,.09,R%2?ta:lo);u(M,T+.052,E,A*.76,.017,De),h(M,T+.038,E,A*.841,.032,Xt);for(let R of ue)d([M+R*.146,1.79,E],[M+R*.146,1.787,E+.96],.116,R===1?Xt:13007397)}for(let _ of ue){let M=_*s*.396;u(M,1.85,.431,.321,.16,De),h(M,1.95,.431,.33,.04,$t);let E=ve("fan",({box:T,tube:A})=>{Qo(7,(R,P,N)=>T(R*.157,0,P*.157,.26,.043,.103,$t,-1,[.37,-N,0])),A(0,0,0,.074,.1,Mi)});Ke(m,"rotor",E,M,1.967,.431)}}else if(b){c(0,2.043,-.13,s*1.22,.81,s*1.02,r),c(0,2.36,-.13,s*1.31,.411,s*1.083,co,2);for(let _=-4;_<=4;_++)p(_*s*.137,2.35,s*.54-.1,s*.104,.139,.039,10083054);c(0,2.631,-.13,s*1.392,.176,s*1.147,Hi,0),Ke(m,"radar",fh(),.11,2.753,-.1,1.08);for(let _ of ue){let M=s*.55*_,E=_===1?3.22:4.04;d([M,1.77,-.59],[M,E,-.59],.069,$t,.021),p(M,E,-.59,.091,.094,.094,cc),l(M,2.77,.35,.31,.136,.62,Xt,1);for(let T=0;T<6;T++)l(M,2.847,.1+T*.093,.281,.051,.039,$t)}}})}function Lr(n,t=!1,e=0){let i=It[n.side].model;return i?i({d:n,initial:t,id:e,forge:ve}):t?n.side===0?l3(n,!0):n.side===2?a3(n,!0):c3(n,!0):n.house?c3(n):n.side===2||n.body==="inf"?a3(n,!1,n.id==="2inf"?e%5:0):l3(n)}function d3(n){if(n.index)return n;let{position:t}=n.attributes,e=t.count,i=Object.values(n.attributes),r=2**Math.ceil(Math.log2(2*e)),s=new Uint32Array(r),o=new Uint32Array(e),a=new Uint32Array(t.array.buffer,t.array.byteOffset,3*e);function l(u,f){for(let{array:d,itemSize:h}of i)for(let p=0;p<h;p++)if(d[u*h+p]!==d[f*h+p])return!1;return!0}let c=0;for(let u=0;u<e;u++){let f=(Math.imul(a[3*u],73856093)^Math.imul(a[3*u+1],19349663)^Math.imul(a[3*u+2],83492791))&r-1;for(;s[f]&&!l(u,s[f]-1);)f=f+1&r-1;if(!s[f]){if(s[f]=c+1,u!==c)for(let{array:d,itemSize:h}of i)for(let p=0;p<h;p++)d[c*h+p]=d[u*h+p];c++}o[u]=s[f]-1}for(let[u,{array:f,itemSize:d,normalized:h}]of Object.entries(n.attributes))n.setAttribute(u,new wn(f.slice(0,c*d),d,h));return n.setIndex(new wn(c<65535?new Uint16Array(o):o,1)),n}var b0,n1=new WeakMap;function p3(n){b0=new un(n),b0.colorSpace=an,b0.anisotropy=4,b0.needsUpdate=!0}function m3(n,t){if(!b0||n.isMeshBasicMaterial)return n;n1.has(n)||n1.set(n,[]);let e=n1.get(n);if(e[+t])return e[+t];let i=n.clone();return i.customProgramCacheKey=()=>"patrol:cloth:"+Number(t),i.onBeforeCompile=r=>{n.onBeforeCompile(r),r.uniforms.fabric={value:b0},r.vertexShader=`varying vec2 region;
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
    `)},e[+t]=i,i}var uo=Math.PI;function ea(n){let t=Zt(n,0,1);return t*t*(3-2*t)}var uc=(n,t,e)=>n+(t-n)*e;function g3(n,t,e,i,r,s){let o=n["shin"+t],a=n["foot"+t],l=n["thigh"+t],c=Math.hypot(o.position.x,o.position.y),u=Math.hypot(a.position.x,a.position.y),f=e+l.position.y-r,d=Zt(Math.hypot(i,f),Math.abs(c-u)+.001,c+u-1e-4),h=Math.acos(Zt((d*d-c*c-u*u)/(2*c*u),-1,1)),p=Math.atan2(i,f)+Math.atan2(u*Math.sin(h),c+u*Math.cos(h));l.rotation.z=p-Math.atan2(o.position.x,-o.position.y),o.rotation.z=p-h-Math.atan2(a.position.x,-a.position.y)-l.rotation.z,a.rotation.z=s-o.rotation.z-l.rotation.z}function x3(n,t,e,i,r,s,o,a){let l=n.bones,c=n.cycle+t.id*.79,u=t.leap?e-t.leap.t:0,f=bp(e,t.leap?.t??e),d=1-ea((e-(t.landed??-10))/.24),h=t.leap?ea(u/En.wind)*(1-ea(f*4)):0,p=Math.sin(uo*f),m=1-i;if(l.ponytail){let b=Zt(e-(n.tailTime??e),0,.066);n.tailTime=e;let v=.48*m+.23*r-.29*i+.18*Math.cos(c*2)*i-.63*p+.57*d;n.vTail??=0;for(let w=b;w>0;w-=.008){let S=Math.min(.008,w);n.vTail+=((v-l.ponytail.rotation.z)*243-19*n.vTail)*S,l.ponytail.rotation.z+=n.vTail*S}l.ponytail.rotation.y=.22*Math.sin(c-.72)*i+.14*r}let x=.36+.28*i+h*.28+p*.38+d*.28+o*.25,g=.5+.5*Math.sin(c*2),y=.664-.19*h-.123*d+.008*r+.058*g*i+.036*p;l.pelvis.position.set(.035+.075*o-.058*h,y,0),l.pelvis.rotation.set(.024*i*Math.cos(c),.112*i*Math.sin(c),0),l.spine.rotation.set(.032*r+.068*i*Math.sin(c),-.33*m-.32*i*Math.sin(c)+.32*o,-x+.23*s),l.head.rotation.set(.042*r,.23*m+.23*i*Math.sin(c),x*.72-.043*r);for(let b of[-1,1]){let v=(c/(2*uo)+(b===1?.5:0))%1,w=.37,S=Zt((v-w)/(1-w),0,1),_=Math.sin(S*uo),M=v<w?.268-.536*v/w:-.268+.536*ea(S)-.116*Math.sin(S*2*uo),E=uc(-b*.161,M,i)+b*.086*(h+p),T=.146+.272*i*_*_+p*(b>0?.18:.28);g3(l,b,y,E,T,-i*.96*_+.13*M-p*.35);let A=Zt(-M*3.42,-1,1),R=uc(b*.78-.45,A*.98-.09,i),P=Zt(p+.67*o,0,1);l["shoulder"+b].rotation.set(b*(-.14-.3*h-.33*p),-.18*b+A*.08,uc(R-.66*h,.98+b*.12,P)-a*.94),l["forearm"+b].rotation.z=uc(.21+i*.13,-.35,P)-.18*h}return p*.71}function y3(n,t,e,i,r,s,o){if(n==="brute"||n==="rex"){let a=n==="brute",l=r*r;t.spine.rotation.y+=a?-.23+.49*l:0,t.spine.rotation.z+=.09-.18*l;for(let c of[-1,1]){let u=a&&c===-1;t["shoulder"+c].rotation.z=(u?.22:-.5+.99*l)+i*c*e*(u?.065:.19)-o*.87,t["forearm"+c].rotation.z=u?.03:.24-.5*l}}if(n==="howl"||n==="spit"){let a=n==="howl"?.5+.5*Math.sin(s*3.6):r;t.spine.rotation.z+=.22*a,t.head.rotation.z+=.43*a;for(let l of[-1,1])t["shoulder"+l].rotation.x-=l*(.46+.19*a),t["shoulder"+l].rotation.z-=.68-.36*a,n==="howl"&&l===1&&(t.shoulder1.rotation.x=-.22,t.shoulder1.rotation.z=-.28+.1*a+.6*r,t.forearm1.rotation.z=.14+.14*a-.49*r)}}function _3(n,t,e,i,r,s,o,a){let l=n.bones,c=l.weapon,u=c.position.z>.18,f=e-(t.fired??-10),d=Math.max(ea(t.prepare||0),1-ea((f-(u?.82:.58))/.42))*(1-a),h=r*(1-.72*d),p=(n.cycle+t.id*.79)/(2*uo),m=Math.sin(p*2*uo),x=Math.cos(p*2*uo),g=u?.691:.705,y=h*.027*Math.cos(4*uo*p),b=-s*(u?.031:.019);l.pelvis.position.set(b,g-.023*h-y-(u?.027:.019)*d-.057*a,0),l.pelvis.rotation.set(0,0,0);for(let w of[-1,1]){let S=(p+(w>0?.5:0))%1,_=S<.334?S/.334:(S-.334)/.666,M=S<.334?0:Math.sin(Math.PI*_),E=u?.226:.251,T=uc(-w*(u?.159:.115)-.025,E*(S<.334?1-2*_:2*ea(_)-1),h)-b;g3(l,w,l.pelvis.position.y,T,.15+h*M*.177,h*M*(-.62+.86*_)),l["foot"+w].rotation.y=-w*(.136*(1-h)+.066),l["shoulder"+w].rotation.set(w*(o*.026+a*.094),-.024*h*m*w,0),l["forearm"+w].rotation.set(0,0,0)}let v=(u?-.033:-.071)-h*.131+(u?.078:.083)*s-.043*d+.015*i+.129*o;l.spine.rotation.set((u?.075:-.026)+h*.038*x,(u?-.06:.092)*(1-d)-.076*h*m,v),l.head.rotation.set((u?.12:.095)*d,-l.spine.rotation.y+.098*i*(1-d),-v-(u?.127:.167)*d+.03*i),l.head.position.z=(u?.047:.038)*d,c.position.x=(u?.035:.074)-s*(u?.025:.037),c.position.y=((u?1.106:.91)-.687)*.922+(u?.018:.149)*d,c.rotation.set(0,-l.spine.rotation.y*.78+h*.052*m,-v+(u?-.123:-.316)*(1-d)+h*(u?.137:-.199)+.021*i*(1-d)+(u?-.058:-.012)*d+s*(u?.052:.071)-a*.72)}var i1=new WeakMap,Wi=(n,t,e)=>tr.smoothstep(n,t,e),bs=(...n)=>new D(...n);function v3(n,t){n.updateMatrixWorld(!0);let e=[["pelvis",-1,bs(0,.6,0)],["spine",0,bs(.01,.687,0)],["head",1,bs(t?.147:.073,1.095,0)]];for(let u of[-1,1]){let f=n.getObjectByName("leg"+u).position,d=n.getObjectByName("arm"+u).position,h=e.length;e.push(["thigh"+u,0,f],["shin"+u,h,bs(.056,.32,f.z+u*.023)],["foot"+u,h+1,bs(-.018,.12,f.z+u*.04)],["shoulder"+u,1,d],["forearm"+u,h+3,bs(d.x+(t?.16:.084),d.y-(t?.261:.235),d.z+u*.07)])}let i=!!n.getObjectByName("fieldHelmet"),r=!!n.getObjectByName("launcher");i&&e.push(["weapon",1,r?bs(.045,1.106,.274):bs(.084,.91,.137)]);let s=!!n.getObjectByName("mask");s&&e.push(["ponytail",2,bs(.001,1.35,0)]);let o=u=>u<=.605?u*1.219:.737495+(u-.605)*.922;for(let u of e){let f=u[2].clone();f.y=o(f.y),f.z*=.855,s&&(f.z*=/thigh|shin|foot/.test(u[0])?.94:.9),u[2]=f}let a=[[],[]],l=[];n.traverse(u=>{if(!u.isMesh)return;let f=u.parent.name,d=f.startsWith("leg"),h=f.startsWith("arm"),p=f.endsWith("-1")?3:8,m=u.material.isMeshBasicMaterial?1:0,x=u.geometry.clone().applyMatrix4(u.matrixWorld),g=x.attributes.position,y=new Uint16Array(g.count*4),b=new Float32Array(g.count*4);for(let v=0;v<g.count;v++){let w=g.getX(v),S=g.getY(v),_=g.getZ(v),M=0,E=1,T=Wi(S,.62,.76);if(d){let O=S<.212;M=p+Number(O),E=M+1,T=1-Wi(S,O?.075:.26,O?.164:.385)}else i&&(f==="launcher"||f==="carbine"||f.startsWith("glove"))?(M=1,E=13,T=1):i&&h?(M=p+3,E=13,T=p===3?Wi(w,.025,r?.399:.473):Wi(w,.015,r?.161:.184)):h?(M=p+3,E=M+1,T=t?Wi(w,.202,.315):Wi(w,.039,.137)*(1-Wi(S,.84,.915))):f==="launcher"?(M=0,E=1,T=1):f==="fieldHelmet"||f==="portrait"||f==="mane"?(M=1,E=2,T=1):f==="nape"?(M=1,E=2,T=Wi(S,1.046,1.133)):f==="mask"?(M=1,E=2,T=Wi(S,1.018,1.112)):!i&&S>1.07&&Math.abs(_)<.2&&w>-.06&&w<.406&&(M=1,E=2,T=Wi(S,1.07,1.154));s&&f==="mask"&&w<0&&S>1.11&&(M=2,E=13,T=Wi(-w,.015,.22));let A=s?d?.94:h?.9:f==="mask"?1:.91:1;g.setXYZ(v,w,o(S),_*.855*A);let R=x.attributes.normal,P=R.getY(v)/(S<=.605?1.219:.922),N=R.getZ(v)/(.855*A),F=R.getX(v),B=Math.hypot(F,P,N)||1;R.setXYZ(v,F/B,P/B,N/B),y[v*4]=M,y[v*4+1]=E,b[v*4]=1-T,b[v*4+1]=T}x.setAttribute("skinIndex",new Bs(y,4)),x.setAttribute("skinWeight",new Wt(b,4)),a[m].push(x),l[m]=i?m3(u.material,r):u.material});let c={joints:e,layers:a.map((u,f)=>u.length?{geo:i?d3(ac(u)):ac(u),mat:l[f]}:null).filter(Boolean)};return i1.set(n,c),c}function r1(n,t){n.getObjectByName("arm1")&&!i1.has(n)&&v3(n,t)}function ph(n,t){let{joints:e,layers:i}=i1.get(n)||v3(n,t),r=new gn,s=[],o={};for(let[l,c,u]of e){let f=new za;f.name=l,f.position.copy(u),c!==-1&&f.position.sub(e[c][2]),(s[c]||r).add(f),s.push(f),o[l]=f}r.updateMatrixWorld(!0);let a=new al(s);for(let l of i){let c=new ol(l.geo,l.mat);c.bind(a,new ee),c.castShadow=c.receiveShadow=!l.mat.isMeshBasicMaterial,c.frustumCulled=!1,r.add(c)}return r.rig={bones:o,skeleton:a,infected:t,cycle:0,blend:0},r}function fc(n,t,e,i,r,s=0,o=1){let a=n.rig,l=a.bones,c=a.infected,u=t.type?.slice(1),d=(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(u==="runner"?20.6:u==="brute"||u==="rex"?8.15:c?12.7:l.weapon?13.55*o:11.9);a.blend+=((t.walk?1:0)-a.blend)*(1-Math.exp(-r*16));let h=a.blend*(1-s),p=Math.sin(e*3.15+t.id);a.cycle+=r*d;let m=a.cycle+t.id*.79,x=Math.sin(m),g=Math.cos(m),y=1-Wi(i-(t.fired??-10),0,c?.45:.19),b=1-Wi(i-t.lastHit,0,.24);l.pelvis.position.set(-y*(c?-.072:.048),.735+.006*p-h*(.016+.034*g*g),0),l.pelvis.rotation.set(.025*h*g,.11*h*x,0),l.spine.rotation.set((c?.13:.035)*Math.sin(m*.5)*h+.04*b,-x*h*.178+(c?.22:.03)*y,(c?-.135:-.021)-(c?.23:.12)*h+y*(c?-.26:.078)+.19*b+p*.018),l.head.rotation.set(c?.09*Math.cos(t.id):0,-.066*x*h+.09*p,.1*h+(c?.038:0)-.06*b);for(let v of[-1,1]){let w=v*x*h,S=Math.max(0,g*v)*h,_=.08+S*(c?.91:.78)+s*.43;l["thigh"+v].rotation.z=.048+w*(c?.68:.57)+.43*_+v*.041*(c?1:0),l["shin"+v].rotation.z=-_,l["foot"+v].rotation.z=.48*_-.52*w-.18*S,l["shoulder"+v].rotation.set(v*(.07*b+.38*s),(t.type==="0inf"||t.type==="0at"?-.015:-.12)*w,c?-.26-.43*w+.21*Math.sin(e*3+t.id+v)+y*.58-s*.86:-.035*w+.039*y-s*.81),l["forearm"+v].rotation.z=c?.09+.34*w-.22*y:.036*w}if(l.weapon&&_3(a,t,i,p,h,y,b,s),c&&y3(u,l,x,h,y,e,s),u==="howl"&&t.screamed!=null){let v=Math.sin(Math.PI*Zt((i-t.screamed)/.76,0,1))*(1-s);l.head.rotation.z+=.37*v,l.spine.rotation.z+=.29*v,l.shoulder1.rotation.z+=.61*v,l["shoulder-1"].rotation.z+=.75*v}n.position.y=u==="runner"?x3(a,t,i,h,p,b,y,s)*(1-s):0,n.rotation.z=s*1.48,n.position.x=-s*.29}function M3(n,t){return Zt((n-t)/.46,0,1)**1.45}function b3(n,t,e){let i=n.attributes.position,r=0;for(let s=0;s<i.count;s++){let o=i.getY(s);o>.27&&(r=Math.max(r,(.79*i.getX(s)+.91*i.getZ(s))/t+.79*o))}return e===2?Math.min(1.437,r*.583):Math.min(1.99,r*.812)}function S3(n,t,e,i,r){let s=n.userData.segments||[n.attributes.position.count],{position:o,normal:a,color:l,uv:c}=n.attributes,u=[],f=[],d=[],h=[],p=1/t,m=new D(.79*p,.79,.91*p).normalize(),x=0,g=oe(8182);function y(T){let A=o.getX(T),R=o.getY(T),P=o.getZ(T),N=e+.225*(x-.5)-(.79*A+.91*P)*p-.79*R,F=M?1:N;return[A,R,P,a.getX(T),a.getY(T),a.getZ(T),l.getX(T),l.getY(T),l.getZ(T),c.getX(T),c.getY(T),F]}function b(T,A){let R=T[11]/(T[11]-A[11]),P=T.map((F,B)=>F+(A[B]-F)*R),N=.017+.035*Math.sin(17*P[0]+21*P[2])+.026*Math.sin(33*P[1]+13*P[0]);return P[0]-=N*m.x,P[1]-=N*m.y,P[2]-=N*m.z,P[11]=0,P}function v(T,A=!1){let[R,P,N,F,B,O,Y,G,J,q,et,St]=T;if(u.push(R,P,N),A){f.push(...w);let X=(.009+.029*x)*(T[3]||.6);d.push(X*1.36,X,X*.819),h.push(.126+.074*Math.sin(1.62*R+N+x*7),.7+.12*Math.cos(P*3-N))}else{let ut=1-Zt(1-St*1.54,0,1)*(.78+.17*Math.sin(16*R+9*P+14*N));d.push(Y*ut,G*ut**1.22,J*ut**1.45),f.push(F,B,O),h.push(q,et)}}let w;function S(T,A,R){let P=new D().fromArray(T),N=new D().fromArray(A),F=new D().fromArray(R),B=N.sub(P).cross(F.sub(P)).normalize();B.dot(m)<0&&B.negate(),w=B.addScaledVector(m,.13).normalize().toArray(),v(T,!0),v(A,!0),v(R,!0)}let _=0,M=!1;for(let T of s){x=g(),M=!0;for(let R=_;R<T;R++)if(o.getY(R)>.264){M=!1;break}let A=[];for(let R=_;R<T;R+=3){let P=[y(R),y(R+1),y(R+2)];if(P.every(O=>O[11]>=0)){v(P[0]),v(P[1]),v(P[2]);continue}if(P.every(O=>O[11]<0))continue;let N=[],F,B;for(let O=0;O<3;O++){let Y=P[O],G=P[(O+1)%3];Y[11]>=0?(N.push(Y),G[11]<0&&N.push(B=b(Y,G))):G[11]>=0&&N.push(F=b(Y,G))}F&&B&&A.push([F,B]);for(let O=1;O<N.length-1;O++)v(N[0]),v(N[O]),v(N[O+1])}if(A.length&&!i){let R=[0,0,0];for(let[B]of A)for(let O=0;O<3;O++)R[O]+=B[O]/A.length;R[1]>.42&&r.push(A[0][0]);let P=Math.min(.48,Math.max(...A.map(([B])=>Math.hypot(B[0]-R[0],B[1]-R[1],B[2]-R[2])))),N=(B,O,Y,G)=>{let J=[0,0,0,G],q=P*Y;return J[0]=R[0]+O*(B[0]-R[0])-q*m.x,J[1]=R[1]+O*(B[1]-R[1])-q*m.y,J[2]=R[2]+O*(B[2]-R[2])-q*m.z,J},F=N(R,0,.724,.081);for(let[B,O]of A){let Y=N(B,.83,.13,.74),G=N(O,.83,.13,.71),J=N(B,1,0,1.32),q=N(O,1,0,1.27);S(F,Y,G),S(Y,J,q),S(q,G,Y)}}_=T}let E=new Ge;for(let[T,A,R]of[["position",u,3],["normal",f,3],["uv",h,2],["color",d,3]])E.setAttribute(T,new Wt(A,R));return E}function w3(n,t,e,{rod:i,box:r,ball:s}){let o=oe(82+n.slot),a=new D(.79/n.rad,.79,.91/n.rad).normalize();for(let l=0;l<e.length;l+=Math.max(1,Math.floor(e.length/38))){let[c,u,f]=e[l];if(c<-.1&&f<-.1)continue;let d=(h,p=0)=>[c+h*a.x+.91*p,u+h*a.y,f+h*a.z-.79*p];if(n.side===2)i(d(-.12),d(.14,.1),.057,8856858,.01,3),l%4===0&&s(...d(.124,.096),.065,.074,.063,16599308,-2);else{let h=o(),p=o(),m=o();r(...d(-.039),.072+h*.179,.059+.071*p,.053+.1*m,l%2?3354411:4471601,1,[p,m,-h]),h>.51&&(i(d(-.181),d(.119),.021,4862242,.018,1),i(d(.119),d(.157,p*.188),.017,5520433,.011,1)),l%5===0&&i(d(-.019,-.018),d(.072,.022),.016,n.side===1?7720959:16740387,.009,-2)}}}var s1=new WeakMap,hc=n=>n.build||n.sleep?0:n.hp<=.33*n.max?2:n.hp<=.68*n.max?1:0;function S0(n,t,e){if(!e)return n;s1.has(n)||s1.set(n,[]);let i=s1.get(n);if(i[e])return i[e];let r=n.clone(),s=t.rad,o=b3(r.children.find(c=>c.isMesh).geometry,s,e),a=[];r.traverse(c=>{c.name.startsWith("bridge:")&&(c.visible=!1),c.name==="radar"&&e===2&&(c.rotation.x=.86,c.position.y*=.61),c.name==="rotor"&&e===2&&(c.visible=!1),!(!c.isMesh||c.parent!==r)&&(c.geometry=S3(c.geometry,s,o,c.material.isMeshBasicMaterial,a),c.geometry.attributes.position.count||(c.visible=!1))});let l=ve("wound"+t.id+e,({rod:c,box:u,ball:f})=>{w3(t,e,a,{rod:c,box:u,ball:f});let d=oe(334+t.slot*77+e);for(let h=0;h<e*11;h++){let p=(.06+.89*d())*s,m=(.72+.29*d())*s,x=.32+d()*.74;t.side===2?(c([p,x,m],[p+.22,x*.65,m+.24],.084,10238253,.018,3),f(p,x,m,.12,.12,.12,16731926,-2)):(u(p,.18,m,.25+d()*.3,.15+.22*d(),.14+d()*.37,h%2?4731430:2369066,1,[d(),d(),d()]),c([p,.21,m],[p+.22*d(),x,m+.12],.024,3286561),h%3===0&&c([p,.23,m],[p-.11,.25,m+.17],.022,t.side===1?7722751:16742187,.009,-2))}});return r.add(l.clone()),i[e]=r,r}function T3(n){let e=new On(new fi,new xn({roughness:.88,metalness:.32}),768),i=new qe,r=new Vt;return e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,n.add(e),s=>{let o=0;for(let a=s.scars.length-1;a>=0&&o<768;a--){let l=s.scars[a],c=s.clock-l.t;if(s.known[Ie(l)]!==2||c>24)continue;let u=l.r,f=oe(37+Math.round(l.x*40+l.y*130)),d=Math.min(1,(24-c)/4);for(let h=0;h<(u>1?32:12)&&o<768;h++){let p=f()*6.283,m=.44+f()*.76,x=Math.min(1,c/m),g=u*(.32+f()*.92)*x,y=(1-x)*u*(.74+x*3.8),b=u*(.04+f()*.092)*d;i.position.set(l.x+Math.cos(p)*g,b*.53+y,l.y+Math.sin(p)*g),i.scale.set(b*(.9+f()*2.6),b,b*(.42+f())),i.rotation.set(p+x*7,f()*3+x*6,p*.46+x*4),i.updateMatrix(),e.setMatrixAt(o,i.matrix),e.setColorAt(o++,r.setHex(h%3===0?7886663:h%4?3749432:7634045))}}e.count=o,e.visible=o>0,o&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}var A3=.727,Qe=Math.sin(A3),bi=Math.cos(A3);function E3(n,t,e){let i=Math.max(t/64,e/(44*Qe),Math.min(t/(t<600?13:21),e/13)*n.z),r=t/(2*i),s=e/(2*Qe*i),o=.345*Zt((n.z-.48)*2.25,0,1),a=Math.cos(o),l=Math.sin(o),c=r*a+s*l,u=s*a+r*l;Object.assign(n,{w:t,h:e,dx:r,dy:s,u:i,a,b:l,extentX:c,extentY:u}),n.x=Zt(n.x,r*.88,64-r*.88),n.y=Zt(n.y,s*.88,44-s*.88)}function R3(n,t,e=0){let i=t.x-n.x,r=t.y-n.y;return rt(n.w/2+(i*n.a-r*n.b)*n.u,n.h/2+((i*n.b+r*n.a)*Qe-e*bi)*n.u)}function C3(n,t){let e=(t.x-n.w/2)/n.u,i=(t.y-n.h/2)/(Qe*n.u);return rt(n.x+e*n.a+i*n.b,n.y-e*n.b+i*n.a)}var f5=(bi*bi-Qe*Qe)/(2*Qe*bi);function P3(){let n=oe(270468),t=256,e=new Uint8Array(t*t*4),i=o=>{let a=Float32Array.from({length:o*o},n);return(l,c)=>{l*=o/t,c*=o/t;let u=Math.floor(l),f=Math.floor(c),d=(u+1)%o,h=(f+1)%o,p=l-u,m=c-f;return p*=p*(3-2*p),m*=m*(3-2*m),((1-p)*a[f*o+u]+p*a[f*o+d])*(1-m)+((1-p)*a[h*o+u]+p*a[h*o+d])*m}},r=[4,9,18,36,72,144].map(i);for(let o=0;o<t*t;o++){let a=o%t,l=Math.floor(o/t),c=0,u=0;for(let f=0;f<6;f++){let d=r[f](a,l);c+=d*.52**f,f>1&&(u+=d*.54**(f-2))}e[o*4]=Math.round(c*124),e[o*4+1]=Math.round(u*127),e[o*4+2]=Math.floor(n()*256),e[o*4+3]=255}let s=new ks(e,t,t,gi);return s.wrapS=s.wrapT=Os,s.minFilter=Od,s.magFilter=Fn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var o1=[[20.19,17.12,1.31,.68],[13.47,40,.48,.51],[5.77,35,.72,.447]],I3={blast:1.18,shell:.85,lob:.87,bullet:.53,missile:.62},mh=6;function L3(n,t,e){e.fill(0);let i=0;function r(s){return Math.abs(s.x-t.x)<t.extentX+3&&Math.abs(s.y-t.y)<t.extentY+3&&n.known[Ie(s)]===2}for(let s=n.fx.length-1;s>=0&&i<12;s--){let o=n.fx[s],a=n.clock-o.t,l=Math.min(o.life,o.kind==="blast"?.51:.155);!I3[o.kind]||a>=l||a<0||!r(o)||(e.set([o.x,o.y,o.air?2.5:o.h||.74,I3[o.kind]*(1-a/l)**2],i),i+=4)}for(let[s,o,a,l]of o1)r({x:s,y:o})&&(e.set([s,o,a,l*(.9+.13*Math.sin(n.clock*15+o))],i),i+=4);return i/4}var D3=`
 uniform sampler2D weather;
 uniform vec4 flames[${mh}];
 uniform vec4 site;
 uniform vec2 span;
 uniform float elapsed;
 const float pitchS=${Qe},pitchC=${bi},rise=${f5};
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
   vec3 sun=mix(vec3(.759,.864,.97),vec3(1.34,1.185,1.021),shaft);
   lit*=mix(vec3(.96,1.,1.04),sun,.57+mid*.43);
   if(abs(h)<.009&&p.x>0.&&p.x<64.&&p.y>0.&&p.y<44.){
     vec2 q=p*vec2(.084,.151);
     vec3 grit=texture2D(weather,q*2.714).rgb;
     float road=min(min(abs(p.y-30.)*.69,abs(p.y-10.)),min(abs(p.y-38.),min(abs(p.x-18.),abs(p.x-46.))));
     float pave=1.-smoothstep(1.25,1.82,road);
     float field=texture2D(weather,q).r*.61+texture2D(weather,p*.052+.332).g*.24+grit.g*.15;
     float pool=field+.082*pave+.043*(grit.b-.5);
     float wet=smoothstep(.671,.712,pool);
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
   for(int i=0;i<${mh};i++){
     vec4 lamp=flames[i];
     if(lamp.w<=0.)break;
     vec3 delta=vec3(p,h)-lamp.xyz;
     float fall=max(0.,1.-dot(delta,delta)*.237);
     bounce+=vec3(1.,.483,.198)*fall*fall*lamp.w;
   }
   lit+=(lit*.84+vec3(.29,.192,.125))*min(bounce,vec3(1.28));
   // A restrained wash into distant smoke, fixed to the upper edge.
   return mix(lit,vec3(.30,.348,.376),.054*smoothstep(.67,1.,coord.y));
 }`;function N3(n){let t=new fn({transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:`varying vec2 v;varying vec3 ink;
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
 }`}),e=new On(new Re(1,1),t,384);e.instanceMatrix.setUsage(ko),e.frustumCulled=!1,e.renderOrder=2,n.add(e);let i=new qe,r=new Vt;return i.rotation.x=-Math.PI/2,(s,o)=>{let a=0,l=new Set(o.ids),c=o.hoverRole&&new Set(o.roster||o.ids);for(let{unit:u}of s.values()){if(!u||u.hp<=0||a===384)continue;let f=yt(u);if(!l.has(u.id)&&!(c?.has(u.id)&&o.hoverRole===u.type)&&!u.sleep&&!(u.team&&(f.side!==2||f.house))&&!(u.rage>0&&f.body!=="inf"))continue;let d=2*(f.rad+.11)/.83;i.position.set(u.x,.057,u.y),i.scale.setScalar(d),i.updateMatrix(),e.setMatrixAt(a,i.matrix),e.setColorAt(a,r.setHex(c?.has(u.id)&&o.hoverRole===u.type?16766581:u.rage>0?16730391:u.team?16736852:7667660)),a++}e.count=a,e.visible=a>0,a&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}var a1=new WeakMap;function U3(n){if(!a1.has(n)){let t=new ti().setFromObject(n);a1.set(n,Math.max(.1,t.max.y))}return a1.get(n)}function h5(n,t,e){let i=Zt(1-t/(n.key==="hq"?2.85:n.time),0,1);return e*(.044+.956*i)}function F3(n,t){let e=n.clone(),i={tint:{value:new Vt},seconds:{value:0},front:{value:-1},bio:{value:Number(It[t.side].swarm||!1)}},r=new fn({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 world;varying vec3 n;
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
  }`});return e.traverse(s=>{s.isMesh&&(s.material=r,s.castShadow=s.receiveShadow=!1,s.renderOrder=4)}),{mesh:e,mat:r,uniforms:i}}function O3(n,t,e,i){let r=F3(n,e),s=new Ii(new D(0,-1,0),0),o=new Map,a=new Map,l=U3(n);return i.add(r.mesh),t.traverse(c=>{if(!c.isMesh)return;let u=c.material;if(a.set(c,u),!o.has(u)){let f=u.clone();f.onBeforeCompile=u.onBeforeCompile,f.clippingPlanes=[s],f.clipShadows=!0,o.set(u,f)}c.material=o.get(u)}),r.uniforms.tint.value.setHex(It[e.side].color),{update(c,u){let f=h5(e,c,l);s.constant=f,r.uniforms.seconds.value=u,r.uniforms.front.value=f,r.mesh.rotation.copy(t.rotation),r.mesh.scale.copy(t.scale);for(let d of r.mesh.children)d.name==="radar"&&(d.rotation.y=u*.86)},dispose(){i.remove(r.mesh),r.mat.dispose();for(let[c,u]of a)c.material=u;for(let c of o.values())c.dispose()}}}var ts;function B3(n,t,e,i){let r=e.plan,s=e.cursor;if(ts&&(!r||ts.d!==r||!s)&&(n.remove(ts.mesh),ts.mat.dispose(),ts=null),!r||!s)return;if(!ts){let c=Lr(r);ts={...F3(c,r),d:r,height:U3(c)},n.add(ts.mesh)}let{mesh:o,uniforms:a}=ts;o.rotation.y=-.33,o.position.set(s.x,.025,s.y),a.seconds.value=i;let l=Sr(t,0,r,s);return a.tint.value.setHex(l?16721173:2490326),ts.height}var pc=[-1,1],bn=4342849,d5=2434853,fo=7630438,Mn=13089190,dc=3758679;var l1=14142389;function na({put:n,box:t},e,i,r,s,o,a){let l=oe(e);for(let c=0;c<a;c++){let u=i+(l()-.5)*s,f=r+(l()-.5)*o,d=.038+l()**2*.152,h=[l()*.77,l()*6,l()*.52];c%4===0?t(u,.043,f,d*1.74,.054,d*.85,c%3===0?9457465:5261632,1,h):n(new qn(1,0),u,d*.21,f,d*.91,d*.48,d*.7,c%2?fo:Mn,h,28)}}function k3({box:n,rod:t},e,i,r,s,o,a,l=!1){let c=oe(4587+a*263);for(let u of pc)n(e,i+u*o*.5,r,s+.084,.064,.114,u===1?bn:fo,28),n(e+s*.5*u,i,r,.045,o,.072,bn,1);for(let u=-2;u<=2;u++)n(e+u*s/6,i,r,.019,o,.033,bn,1);n(e,i+.09,r,s,.026,.048,bn,1);for(let u=0;u<6;u++){let f=e+s*(u-2.5)/6;c()<.73&&n(f,i+o*.25+.046,r-.018,s/6-.01,o*.5-.114,.016,c()>.28?5136735:2700343,1),c()<(l?.81:.43)?n(f,i-o*.25+.04,r-.018,s/6-.01,o*.5+.053,.017,c()>.4?3357755:1515556,1):u%2&&t([f,i-o*.48,r],[f-.092,i-.032,r+.11],.012,bn)}}function c1(n,t,e,i,r,s,o){let a=oe(o),l=Ye(n),c=[[t,e],[t+r,e],[t+r,e+.15*s]];for(let u=1;u<=13;u++){let f=u/13,d=t+r*(1-f),h=e+s*(.09+.85*f+.16*(a()-.46));c.push([d,h]),u%3===1&&(n.rod([d,h-.09,i],[d+.013,h+.17,i],.011,bn),n.rod([d+.013,h+.17,i],[d+.159,h+.23,i+.039],.011,bn))}l(c,i,.109,Mn,28,.004)}function z3({box:n,rod:t},e,i,r){for(let s of pc){t([e+s*.22,i+.043,r-.116],[e-s*.22,i+.295,r-.116],.014,bn),t([e+s*.22,i+.043,r+.116],[e-s*.22,i+.295,r+.116],.014,bn);for(let o of pc)t([e+s*.22,i+.047,r+.108*o],[e+s*.22,i+.047,r+.136*o],.045,d5,.045,1,10)}n(e,i+.312,r,.731,.042,.306,bn,1),n(e,i+.351,r,.69,.052,.276,9213050,7),n(e-.241,i+.391,r,.165,.042,.275,l1,7,[0,0,-.13])}function G3(n){let{box:t,rod:e,tube:i}=n;t(0,.067,-.086,3.894,.134,1.726,fo,28),t(-1.109,1.15,-.866,1.596,2.145,.119,Mn,27),t(-1.879,1.258,-.112,.132,2.43,1.58,Mn,26),t(-1.081,1.347,-.107,1.621,.123,1.609,Mn,28);for(let r=0;r<10;r++)t(1.164-r*.142,.192+r*.12,-.491,.16,.075,.5,10065037,28),r%3===0&&t(1.164-r*.142,.348+r*.12,-.23,.023,.384,.019,bn,1);e([1.206,.497,-.23],[-.132,1.659,-.23],.016,bn),c1(n,-.372,.108,-.871,2.231,2.19,83),c1(n,-1.892,2.215,-.886,1.773,.536,17),t(-1.762,1.303,.578,.244,2.399,.162,Mn,26),t(-.484,1.179,.578,.269,2.164,.173,Mn,26);for(let r=0;r<2;r++){let s=r*1.228;t(-1.129,.323+s,.583,1.091,.397,.154,Mn,26),k3(n,-1.122,.888+s,.608,.991,.668,r+2),t(-1.117,1.29+s,.566,1.341,.127,.203,Mn,28)}t(-1.142,2.547,-.087,1.524,.138,1.67,Mn,28,[.013,0,-.036]),t(-1.149,2.67,-.862,1.538,.109,.109,fo,28),t(-1.875,2.743,-.149,.102,.233,1.478,Mn,28),t(-.34,1.747,-.073,.097,.724,1.388,12369076,27),t(1.803,.587,-.428,.136,.948,.914,Mn,26),t(1.525,.492,.521,.683,.723,.163,Mn,27,[0,0,-.097]);for(let r=0;r<11;r++){let s=.077+r*.154;e([s,1.209,-.815],[s,.784-.335*Math.sin(r*.219),-.047],.015,bn)}t(.826,.509,-.095,1.291,.116,.674,9736845,28,[.31,.126,-.427]);for(let r of pc){let s=-1.823+r*.044;e([s,.13,.745],[s,2.428,.745],.031,dc);for(let o=0;o<4;o++)i(s,.291+.46*o,.745,.037,.035,bn,.037,10,1)}for(let r of pc){let s=-.327+r*.94;t(s,.745,.79,.049,1.242,.055,dc,1),e([s,.993,.788],[s-.232,1.286,.788],.019,bn)}t(-.322,1.325,.497,2.017,.073,.88,8356983,23,[.034,0,-.035]),t(-.322,1.424,.932,2.018,.283,.062,bn,1,[0,0,-.035]),t(-.327,1.425,.972,1.787,.268,.021,15330273,29,[0,0,-.035]),t(-1.756,1.594,.809,.355,.701,.069,dc,1);for(let r=0;r<3;r++)t(-1.756,1.682,.853,.054,.264,.021,l1,-1,[0,0,r*Math.PI/3]);z3(n,-.756,.131,.512);for(let r=0;r<3;r++){let s=.799+.142*r;i(s,.363,.392,.063,.46,r%2?dc:bn,.064,12,1),i(s,.628,.392,.061,.071,l1,.017,12,1)}t(.339,.204,.594,.411,.323,.323,dc,1,[.08,.281,.075]),t(1.498,.178,.834,.748,.068,.118,bn,1,[0,-.091,-.199]),na(n,7773,1.136,.312,1.245,1.136,58),na(n,391,-.961,.808,1.523,.294,19)}function V3(n){let{box:t,rod:e,tube:i}=n;t(0,.089,0,5.833,.178,2.791,fo,28),t(-1.42,1.66,-1.258,2.793,3.113,.143,Mn,27),t(-2.793,1.719,.013,.115,3.246,2.665,Mn,26);for(let r=0;r<3;r++){let s=.2+r*1.12,o=4.231-.884*r;t(-2.8+o/2,s,.021,o,.124,2.54,Mn,28);for(let l=0;l<3-r;l++){let c=-2.192+1.319*l;t(c,s+.183,1.254,1.321,.314,.14,12696496,26),k3(n,c,s+.686,1.229,1.141,.624,r*6+l),t(c-.613,s+.563,1.273,.129,1.093,.17,Mn,26),t(c,s+1.046,1.238,1.323,.143,.209,fo,28),l||z3(n,c,s+.074,.487)}let a=-2.8+o;for(let l=0;l<6;l++){let c=.4*l-1.093;e([a-.148,s,c],[a+.168+l*.017,s-.052,c],.016,bn)}t(a-.239,s+.291,-.781,.121,.507,.906,Mn,27)}c1(n,-.078,.179,-1.276,2.916,2.943,702),t(-2.291,3.566,.017,1.065,.165,2.672,Mn,28),t(-2.179,3.748,-.011,.718,.297,.743,bn,13),i(-2.195,3.931,.061,.267,.092,fo,.352,16,1),t(-1.872,1.457,1.408,1.709,.411,.049,16777215,32,[0,0,.043]);for(let r=0;r<4;r++){let s=-.839+.457*r;t(1.591,.837,s,2.422,.147,.418,Mn,28,[.072,.062,-.517])}t(1.667,.263,1.16,2.092,.137,.438,fo,28,[.29,.02,.132]),na(n,2611,1.461,.046,2.515,2.472,104)}var ia=[-1,1],He=4671040,es=2566435,mc=2372407,ns=10107174,ho=12893616,u1=9794386,p5=15326405;function H3({rod:n},t,e,i){for(let r of ia){let s=o=>[t,i,e*r+r*o];n(s(-.114),s(.066),i,es,i,1,16),n(s(.065),s(.071),i*.73,He,i*.73,1,14),n(s(.071),s(.086),i*.472,u1,i*.417,1,12);for(let o=0;o<6;o++){let a=o*Math.PI/3,l=[t+.052*Math.cos(a),i+.052*Math.sin(a)];n([...l,r*(e+.086)],[...l,r*(e+.096)],.012,He,.013,1,5)}}}function m5(n){let{box:t,rod:e,tube:i}=n,r=Ye(n);H3(n,-.85,.464,.241),H3(n,.95,.464,.241),t(0,.304,0,2.795,.211,.938,He,1),t(-.516,.844,0,1.693,1.159,1.082,14076331,26),r([[.34,.34],[.34,1.226],[.698,1.207],[1.083,.741],[1.373,.677],[1.402,.383]],0,.963,ho,11,.024),t(.846,.983,0,.037,.538,.906,mc,1,[0,0,.631]);for(let s of ia){t(-.526,.685,.546*s,1.683,.158,.024,ns,1),t(-1.146,1.127,.55*s,.267,.308,.019,3757907,1);for(let o=0;o<3;o++)t(-1.146,1.127,.568*s,.052,.252,.019,ho,-1,[0,0,o*1.047]);t(-.381,1.105,.556*s,.901,.327,.02,mc,1);for(let o of ia)t(-.381+.218*o,1.105,.57*s,.389,.273,.018,4411216,1);t(.624,.918,.494*s,.413,.429,.018,mc,1),t(.553,.62,.492*s,.438,.123,.021,ns,1),e([.808,.784,.509*s],[.658,1.162,.507*s],.018,He),t(1.407,.561,s*.37,.026,.117,.174,9472894,1),t(.219,1.506,s*.277,.132,.081,.323,s===1?6105629:2704218,1)}t(1.414,.485,0,.024,.148,.503,es,13),t(1.415,.313,0,.09,.11,.983,He,1,[.022,-.036,.07]),t(-.483,1.44,0,1.843,.041,1.118,11183514,25);for(let s=0;s<8;s++)t(-.87+.067*s,1.485,0,.038,.056,.483,He,13);t(-1.37,.974,.236,.025,.873,.476,8157026,25),t(-1.397,.947,-.681,.04,1.014,.501,ho,26,[0,-.091,-.018]),t(-1.415,.998,-.679,.062,.144,.51,ns,1,[0,-.091,-.018]),t(-1.404,.879,-.23,.019,.821,.415,es,1),na(n,71,.041,.654,2.491,.311,44)}function g5(n){let{box:t,rod:e,tube:i,ball:r}=n,s=Ye(n);s([[-2.58,.439],[-2.695,.746],[-2.441,1.043],[-1.908,1.365],[-.586,1.329],[-.019,1.055],[.431,.641],[-.017,.338],[-1.67,.18]],0,1.292,9339251,25,.046),s([[-2.652,.629],[-2.626,.835],[-2.491,1.033],[-1.929,1.38],[-1.541,1.365],[-1.743,.704]],0,1.325,mc,1,.017);for(let a of ia){let l=a*.689;for(let c of[-2.235,-1.721])e([c,.716,l],[c+.119,c<-2?1.274:1.378,l],.028,ho,.036,1);e([-2.572,.693,l],[-1.531,.709,l],.033,ho,.034,1),e([-2.502,1.011,l],[-1.946,1.376,l],.037,ho,.037,1),e([-1.966,1.38,l],[-1.423,1.358,l],.033,ho,.038,1),t(-1.986,.515,l,.972,.149,.047,ns,1,[0,0,.101]),t(-1.072,.825,l,.908,.916,.063,es,1);for(let c=0;c<3;c++)t(-1.294+c*.225,.605,l+.052*a,.174,.258,.071,5131584,7);t(-.274,.844,l,.574,.843,.121,9406328,25,[0,.095*a,-.103]),t(-.291,1.016,l+.073*a,.43,.275,.038,mc,1),t(-.29,.641,l+.066*a,.55,.117,.03,ns,1),t(-1.038,.372,.763*a,1.132,.065,.307,He,1,[.047*a,0,.079]),e([-1.792,.243,.49*a],[-1.624,.109,.751*a],.055,He),e([-.19,.329,.42*a],[-.265,.132,.736*a],.055,He),e([-2.327,.089,.762*a],[.23,.113,.734*a],.052,He,.047,1,12),e([-2.514,.224,.766*a],[-2.325,.087,.76*a],.051,He),e([-1.384,1.334,.325*a],[.038,1.294,.293*a],.265,He,.206,1,16),e([-.204,1.31,.305*a],[.183,1.396,.306*a],.182,6834485,.152,1,16),e([.184,1.396,.306*a],[.19,1.398,.306*a],.124,es,.119,1,16);for(let c=0;c<7;c++)t(-1.355+c*.081,1.41,.568*a,.041,.129,.023,es,1,[0,0,-.272])}e([-2.699,.736,0],[-1.93,1.398,0],.03,He),r(-2.629,.518,.093,.263,.238,.241,He,1),e([-.162,.772,0],[.974,.654,.042],.444,6642511,.225,1,14),e([1.141,.473,.161],[2.705,.479,.49],.208,11510925,.096,11,14);for(let a=0;a<7;a++)e([.883,.522+a*.038,.046],[1.344,.344+.038*a,.201],.022,a%2?He:u1);for(let a of[1.74,1.962,2.159])e([a,.481,.161+(a-1.14)*.21],[a+.113,.481,.183+(a-1.14)*.21],.181-(a-1.74)*.087,ns,.177-(a-1.74)*.087,1,12);s([[2.317,.443],[2.694,.404],[2.878,1.27],[2.68,1.244]],.494,.105,ns,1,.009),t(2.332,.542,.357,.237,.055,1.165,He,1,[-.27,-.162,.07]);for(let a=0;a<3;a++)t(2.651,.852,.563,.076,.663,.046,es,1,[0,0,a*1.047+.328]);e([2.653,.852,.414],[2.653,.852,.646],.072,He),i(-.94,1.655,0,.081,.392,He,.092,12,1);for(let a of[1.564,1.688,1.805])i(-.94,a,0,.227,.061,He,.204,12,1);for(let[a,l,c]of[[1.863,.616,.453],[-1.588,-.64,.265],[.388,-1.176,.426],[-.449,1.301,.482]]){let f=Math.hypot(a,l),d=(h,p=0)=>[-.94+h*a-p*l/f,1.811-h*c,h*l+p*a/f];for(let h of ia)e(d(.039,h*.038),d(.32,h*.079),.027,He);t(...d(.634),Math.hypot(f,c)*.709,.041,.194,3486770,1,[0,-Math.atan2(l,a),-Math.atan(c/f),"YXZ"]),t(...d(.953),.068,.047,.182,u1,1,[0,-Math.atan2(l,a),-Math.atan(c/f),"YXZ"])}na(n,814,.036,.116,5.451,2.477,96)}function x5(n){let{box:t,rod:e,tube:i}=n;t(0,.081,0,4.789,.162,1.482,W3,28);for(let r of[-1.96,-.635,.805]){t(r,1.115,-.438,.128,1.965,.124,He,1,[.035,0,.025]),t(r,.319,-.397,.255,.413,.301,W3,28),t(r,.674,.043,.481,.962,.372,r>0?He:ns,1),t(r,.898,.254,.407,.384,.097,ho,1),t(r,.969,.311,.294,.105,.038,es,1),t(r,.804,.316,.219,.047,.038,He,13);for(let s of ia)e([r+s*.195,1.051,.204],[r+s*.327,.459,.306],.019,es),e([r+s*.327,.459,.306],[r+s*.241,.324,.326],.019,es)}for(let r=0;r<14;r++)t(-2.24+r*.23,2.087,-.091,.229,.083,1.443,11905176,23,[.026,0,.038]);t(-.762,2.098,.623,3.223,.304,.073,ns,1),t(-1.129,2.118,.674,1.854,.277,.032,p5,31);for(let r of ia){let s=r*.544;for(let o=0;o<8;o++)e([-2.235+o*.399,1.876,s],[-2.034+o*.399,2.051,s],.018,He);t(-.723,1.893,s,3.261,.053,.064,He),e([.813,1.908,s],[2.395,.406,s],.058,He)}t(1.628,1.263,-.015,2.012,.085,1.154,9864564,23,[.033,0,-.774]),t(1.65,1.352,.579,2.109,.265,.092,ns,1,[.059,0,-.78]),na(n,913,1.616,.284,1.349,.719,43)}var W3=8485747;function X3(n){let t=n.x<32;switch(n.i){case 0:return t?null:V3;case 2:return t?g5:null;case 3:return t?G3:null;case 6:return t?m5:null;case 7:return t?x5:null;default:return null}}var gc=8864035,ri=3157032,y5=2039839,sr=5065796,ra=9735031,Si=7750709,f1=12629396,gh=4610391,is=[-1,1];function q3(n,t,e,i,r,s,o){for(let a=0;a<e;a++){let l=t(),c=t(),u=.02+.18*t()**2;a%4===0?n.box(i+(l-.5)*s,u*.33,r+(c-.5)*o,u*1.7,u*.66,u*.88,a%8===0?Si:ri,12,[.274,l*7,.12]):n.put(new qn,i+(l-.5)*s,.027+u*.16,r+(c-.5)*o,u,u*.43,u*.91,a%2===1?sr:ra,[.4,5*l,.64],10)}}function Y3(n){let{box:t,rod:e,put:i}=n,r=Ye(n),s=oe(4568);r([[-1.91,.22],[-1.92,.54],[-1.73,.649],[1.78,.71],[1.923,.58],[1.881,.218],[1.56,.173],[-1.51,.144]],0,1.22,5130556,11,.024),t(0,.585,0,3.68,.104,1.191,ri,13);for(let o of is){for(let l of is){let c=l*1.263,u=f=>[c,.263,f*o];e(u(.45),u(.68),.266,y5,.26,13,24),e(u(.669),u(.692),.176,Si,.16,11,20),e(u(.69),u(.709),.103,sr,.096,13,16);for(let f=0;f<6;f++){let d=f*1.0472;t(c+.13*Math.cos(d),.262+.13*Math.sin(d),.699*o,.031,.031,.024,ri,13)}}let a=.599*o;t(.03,.65,a,3.678,.078,.059,f1,11),t(.106,1.309,a,3.412,.099,.065,Si,11,[.006,.004,.026]);for(let l=0;l<8;l++){let c=-1.794+l*.457;l>1&&!(o===1&&l===7)&&(t(c+.212,.484,a+.023*o,.436,.208,.054,l>2?gh:gc,11),t(c+.211,.591,a+.052*o,.434,.033,.015,f1,11)),!(l===1||l===2&&o===1)&&(e([c,.612,a],[c+.028+s()*.034,1.32+c*.021,a+.018*o],.034,l<3?ri:f1,.026,11,7),(l===4||l===6&&o<0)&&(t(c+.251,.992,a,.413,.575,.019,2569784,13),e([c+.064,1.179,a+.019*o],[c+.269,1.043,a+.019*o],.006,ra),e([c+.269,1.043,a+.019*o],[c+.392,.757,a+.019*o],.005,ra)),l<6&&(t(c+.138,.79,.388*o,.083,.447,.302,l<3?ri:4405039,7,[.04,0,.113+s()*.24]),t(c+.268,.694,.389*o,.225,.086,.295,ri,7)))}for(let l of[-1.813,1.81])e([l,.539,a],[l*.956,1.34,a],.046,sr,.035,11);t(1.925,.547,.482*o,.03,.113,.173,ri,13),e([1.933,.552,.505*o],[1.955,.552,.505*o],.045,ra,.049,11,12)}t(1.903,.279,0,.083,.098,1.253,sr,13),t(1.799,1.337,0,.066,.166,1.218,gh,11),t(1.841,1.333,0,.034,.119,.862,2697506,13),e([1.902,.625,.079],[1.775,1.304,.057],.027,sr);for(let o=0;o<8;o++){let a=-1.563+o*.441;if(o===1||o===2)continue;let l=o===0?1.136:1.368+a*.024;t(a,l,0,.449,.077,1.261,o===0?gc:o===3?ri:ra,11,[o===0?.33:0,0,o===0?-.341:.021]),o>2&&e([a,l+.031,-.595],[a,l+.031,.595],.022,sr,.023,11)}t(.64,1.456,.048,.801,.132,.839,8418904,11);for(let o=0;o<10;o++)t(.328+.064*o,1.53,.048,.026,.023,.675,ri,13);for(let o=0;o<4;o++){let a=-1.566+o*.269,l=[a-.078,1.105+s()*.15,.16];e([a,1.265,-.572],l,.024,Si,.019,11),e(l,[a+.043,1.116,.61],.018,Si,.02,11)}t(1.491,.708,.787,.063,1.114,.412,gh,11,[0,.376,.153]),t(1.527,.974,.791,.071,.409,.369,ri,13,[0,.376,.153]),t(1.532,.148,.71,.375,.091,.32,ri,13),q3(n,s,78,-1.21,0,1.54,1.866)}function Z3(n){let{rod:t,box:e,tube:i,ring:r,put:s}=n,o=oe(754);e(0,.128,0,5.73,.246,2.684,sr,10);for(let l of is){let c=l*1.218;for(let u=0;u<5;u++){let f=-2.701+u*1.335,h=u===3&&l===1?.851:2.388;e(f,h*.5,c,.155,h,.165,ra,10);for(let p of is)e(f+.079*p,h*.5,c,.025,h,.179,gc,11);if(u!==4&&(e(f+.666,.556,c,1.206,.644,.129,u===0?gc:Si,12),!(u===2&&l===1)&&(e(f+.666,1.081,c,1.208,.393,.143,ra,10),!(u===3&&l===1)))){e(f+.674,2.229,c,1.192,.19,.137,Si,11);for(let p=0;p<5;p++){let m=f+.104+p*.267;u!==1&&p<4&&o()>.37&&e(m+.133,1.7,c,.256,.831,.011,2370603,13),t([m,1.28,c],[m+o()*.029,2.151,c],.018,ri)}e(f+.667,1.827,c,1.226,.035,.035,ri,11)}}for(let u=0;u<7;u++){let f=-2.6+u*.841,d=[f,3.104,0];if(u>3&&l===1||(t([f,2.279,c],d,.049,Si,.043,11),t([f,2.29,c],[f,2.29,0],.036,sr),t([f,2.29,.593*l],[f,2.67,.593*l],.036,Si),u===6||u===4||u===2&&l===1))continue;let h=new Re(1,1,32,6),p=h.attributes.position;for(let m=0;m<p.count;m++){let x=p.getX(m)+.5,g=p.getY(m)+.5,y=l===1?1-g:g,b=u===3?(.627+.347*o())*x*x:u===5?.301*y*x:0;p.setXYZ(m,.89*x,3.117-.84*y+.024*Math.cos(x*50.265)-b,l*1.355*y)}h.computeVertexNormals(),s(h,f-.043,0,0,1,1,1,u%3===0?Si:6911351,void 0,11)}}for(let l=0;l<4;l++){let c=-1.947+l*.821;e(c,.406,.261,.662,.36,1.02,ri,10),t([c,.863,-.5],[c,.863,.759],.306,l===2?gc:gh,.306,11,16),t([c,.863,.751],[c,.863,.802],.232,sr,.217,13,16),t([c,.9,.05],[c,1.513,.05],.078,Si,.079,11)}t([-2.3,1.486,.06],[1.118,1.486,.06],.107,Si,.109,11);let a=2.016;i(a,2.253,-.384,.478,4.438,7422002,.342,24,12),i(a,4.481,-.384,.351,.13,ri,.359,24,11),i(a,4.552,-.384,.312,.014,1316374,.31,24,13);for(let l=0;l<7;l++)r(a,.719+l*.582,-.384,.46-l*.018,.027,sr);for(let l=0;l<15;l++)t([a-.159,.53+.257*l,.134],[a+.159,.53+.257*l,.134],.017,sr);for(let l of is)t([a+l*.158,.374,.134],[a+l*.158,4.251,.134],.021,Si);for(let l=0;l<7;l++)e(.483+.147*l,.739-.036*l,.719,.16,.042,1.383,l%2===0?sr:Si,11,[.574,.041,.104]);q3(n,o,159,.898,.677,3.923,1.574)}function j3(n,t){let e=oe(713128),i=(o,a,l,c,u,f=0)=>{n.save(),n.translate(o,a),n.rotate(f),n.fillStyle=u,n.fillRect(-l/2,-c/2,l,c);let d=Math.floor(l*c*75);for(let h=0;h<d;h++)n.fillStyle=h%3?"#322e2887":"#483c3296",n.fillRect((e()-.5)*l,(e()-.5)*c,.016+e()*.064,.014+e()*.026);n.restore()},r="#e4d9b787",s="#d1a05193";for(let[o,a,l,c]of t){let u=Math.hypot(l-o,c-a),f=a===c,d=a===30?2.19:1.48,h=m=>f?Math.abs(m+o-18)<1.76||Math.abs(m+o-46)<1.76:Math.abs(m-10)<1.82||Math.abs(m-38)<1.82||Math.abs(m-30)<2.52;n.save(),n.translate(o,a),n.rotate(f?0:Math.PI/2);let p=n.createLinearGradient(0,-d,0,d);for(let[m,x]of[[0,"#201a17a0"],[.115,"#161a226e"],[.4,"#1c1c1d2a"],[.57,"#191e2035"],[.93,"#16182269"],[1,"#231d18a0"]])p.addColorStop(m,x);n.fillStyle=p,n.fillRect(0,-d,u,2*d);for(let m=.17;m<u;m+=.932){if(h(m))continue;let x=m%2<1?1:-1;for(let g of is){let y=g*(d-.206);if(e()<.88&&i(m,y,.87,.044,"#e4dfbc76"),e()<.86){let b=g*(d-.066);i(m,b,.906,.116,"#24231fd9"),i(m,b,.859,.084,e()<.21?"#887967aa":"#81796c7a")}}if(x===1&&e()<.85&&i(m,0,.761,.049,f?s:r),e()<.145){let g=x*(d-.34);i(m,g,.416,.244,"#1b191a");for(let y=0;y<7;y++)i(m-.169+y*.056,g,.024,.201,"#98928bd0")}}for(let m=0;m<15;m++){let x=e()*u,g=(e()-.5)*d*1.5;if(!h(x))for(let y of is)n.beginPath(),n.lineWidth=.032+e()*.038,n.strokeStyle="#211f2153",n.moveTo(x,g+y*.33),n.quadraticCurveTo(x+.867,g+y*.33,x+1.66,g+.237+y*.33),n.stroke()}n.restore()}for(let o of[18,46])for(let a of[10,30,38]){let l=a===30?2.21:1.466;for(let c of is)i(o+.665*c,a+(l+.237)*c,1.302,.093,r),i(o+1.853*c,a-.63*c,.092,1.217,r);for(let c=0;c<9;c++)e()<.16||i(o+(c-4)*.272,a-(l+.813),.162,.711,"#d3d3c394")}for(let o of[10,30])for(let a of[28.37,35.63]){let l=a<30?-1:1,c=o===10?1.39:2.12;for(let u of is)for(let f=0;f<5;f++)i(a+l*(f*.184),o+u*(c-.273),.093,.407,s,l*u*.51);i(a+l*1.102,o,.075,1.6*c,r)}for(let o=0;o<16;o++)i(7.224+o*.256,21.286,.093,.371,s,-.51);i(9.142,21.561,4.236,.08,r);for(let o=0;o<3;o++)i(11.437+o*.334,21.584,.189,1.22,r);for(let[o,a,l]of[[19.29,29.08,0],[42.897,30.98,Math.PI],[22.12,9.351,0],[39.132,10.692,Math.PI],[17.351,19.524,Math.PI/2]]){n.save(),n.translate(o,a),n.rotate(l),i(0,0,1.186,.116,r);for(let c of is)i(.46,.123*c,.489,.123,r,-c*.61);n.restore()}}function J3(){let n=Array.from({length:2},()=>new Pn(320,1536)),t={value:new it},e=new Pi,i=new Lo;i.projectionMatrix.identity();let r=new fn({uniforms:{slope:t},side:pi,vertexColors:!0,vertexShader:`uniform vec2 slope;
  varying vec3 c;
  void main(){
   vec3 p=(modelMatrix*vec4(position,1.)).xyz;
   vec2 q=p.xz+(p.y-.03)*slope;
   gl_Position=vec4((q.x-32.)/4.,1.-q.y/22.,.82-.23*p.y,1.);
   c=min(color.rgb*.36,vec3(.55));
  }`,fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"}),s={time:{value:0},eye:{value:new D},reflection:{value:n[0].texture},shade:{value:n[1].texture}},o=1/0;function a(h){h.updateWorldMatrix(!0,!0),h.traverse(p=>{if(!p.isMesh||!p.geometry.hasAttribute("color"))return;let m=new me(p.geometry,r);m.matrixAutoUpdate=!1,m.matrix.copy(p.matrixWorld),m.frustumCulled=!1,e.add(m)})}function l(h,p,m){if(s.time.value=m,s.eye.value.set(p.b*bi,Qe,p.a*bi),Math.abs(o-p.b)<.024)return;let x=!Number.isFinite(o);o=p.b;let g=h.getRenderTarget(),y=h.getClearColor(new Vt),b=h.getClearAlpha();h.setClearColor(0,0);for(let v=0;v<(x?2:1);v++)v===1?t.value.set(31/29,21/29):t.value.set(p.b*bi/Qe,p.a*bi/Qe),h.setRenderTarget(n[v]),h.clear(),h.render(e,i);h.setRenderTarget(g),h.setClearColor(y,b)}let c=new fn({uniforms:s,vertexShader:`varying vec2 p;void main(){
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
  }`}),u=Xr.tiles.flatMap((h,p)=>h===2?[js(p)]:[]),f=new Re(1.001,1.001);f.rotateX(-Math.PI/2);let d=new On(f,c,u.length);return u.forEach(({x:h,y:p},m)=>d.setMatrixAt(m,new ee().makeTranslation(h,.034,p))),{mesh:d,register:a,refresh:l,dispose(){for(let h of n)h.dispose();e.clear(),r.dispose(),c.dispose(),f.dispose(),d.dispose()}}}var wi=8996146,_5=12818256,rs=6448486,T0=2631464,v5=10263439,mo=5723730,xh=13879469,w0=2633006,po=[-1,1];function $3(n,t){let{box:e,rod:i,tube:r,ring:s}=n,o=t==="washout",a=t==="deck";if(e(0,.135,0,1.989,.253,.352,v5,10),e(0,.244,0,2.001,.047,.381,7829877,10),a){for(let l of[-.941,-.381,.381,.941])e(l,.396,0,.057,.362,.076,rs,13),e(l,.31,.046,.098,.128,.036,w0,13);for(let l of po)e(0,.418,.086*l,2,.121,.042,8882304,11);e(0,.593,0,2,.054,.081,mo,13);for(let l=0;l<6;l++)e((l-2.5)*.33,.444,.114,.125,.067,.015,l%2?12158005:xh,13,[0,0,.09])}else{for(let l=0;l<6;l++)e(-.825+l*.33,.088,.174,.258,.173,.064,6898991,13);for(let l of po){let c=.543*l;s(c,.157,.289,.201,.064,2368033,[0,0,.1]);for(let u=0;u<9;u++){let f=u*Math.PI*2/9;e(c+.263*Math.cos(f),.157+.263*Math.sin(f),.288,.029,.053,.104,T0,13,[0,0,f])}i([c,.348,.361],[c,.306,.026],.016,rs),r(c,.298,.031,.076,.109,T0,.075,10,13),r(c,.366,.031,.092,.039,wi,.092,12,13)}o?i([-.994,.51,0],[.23,.083,.344],.022,wi,.022,13):(e(-.965,.36,0,.067,.233,.078,mo,13),e(.11,.385,0,.065,.259,.075,mo,13),i([-1,.504,0],[1,.504,0],.024,wi,.024,13))}}function K3(n){let{box:t,rod:e,tube:i,ring:r}=n;Ye(n)([[-1.95,-.452],[-2.18,.315],[-1.83,.301],[-1.762,.227],[-.91,.271],[.355,.317],[1.704,.436],[2.206,.602],[1.758,-.311]],0,1.238,8406317,11),t(0,.348,0,3.326,.077,1.249,4866359,13),t(-.352,.623,.05,1.566,.61,.987,9472375,11),t(.017,1.117,.04,.986,.439,1.03,4737345,13),t(.017,1.185,.04,1.02,.273,1.074,1581091,13),t(.014,1.358,.04,1.204,.073,1.148,11906972,11);for(let o of po){for(let a=0;a<4;a++)t(-.485+a*.33,1.173,o*.543+.04,.032,.309,.043,11249295,13);for(let a=0;a<3;a++)t(.53*o,1.167,.04+(a-1)*.493,.057,.325,.033,xh,13);for(let a=0;a<5;a++){let l=-1.659+a*.776;a===1&&o>0||(e([l,.273,.632*o],[l,.552+.043*a,.654*o],.022,wi,.022,13),a<4&&e([l,.552+.043*a,.654*o],[l+.778,.593+.043*a,.652*o],.017,mo),r(l,.153,o*.689,.178,.069,T0,[0,0,.085]))}e([.167,.394,o*.461],[.086,2.03,0],.012,T0)}e([.112,1.346,0],[.059,2.343,0],.031,rs,.017,13),e([.062,2.245,0],[.517,2.065,-.123],.021,wi,.013),e([-.926,.897,-.087],[-1.054,1.741,-.06],.174,wi,.166,11,16),i(-1.061,1.702,-.06,.176,.118,w0,.191,16,13,[0,0,.147]);for(let o=0;o<4;o++)t(-.803,.632+o*.073,.55,.44,.034,.027,w0,13)}function Q3(n){let{rod:t,box:e,ring:i,tube:r,led:s}=n;for(let o of po){e(0,.104,o*.747,3.94,.19,.153,mo,13);for(let a of po){e(a*1.268,.286,o*.748,.737,.323,.302,wi,11);for(let l of po)t([1.27*a+l*.219,.291,.654*o],[1.27*a+l*.219,.291,.96*o],.133,T0,.133,13,12);t([1.277*a,.32,.767*o],[.722*a,2.73,.571*o],.166,wi,.116,11,8),t([1.277*a,.621,.751*o],[.066*a,2.411,.571*o],.059,rs,.059,13),t([1.277*a,.476,.74*o],[.722*a,2.44,-.57*o],.045,wi,.045,13)}e(0,2.43,o*.646,2.36,.251,.164,wi,11)}r(0,2.715,0,.903,.358,5327168,.93,22,13),e(0,2.988,0,3.571,.206,1.865,rs,13),e(-.946,3.475,0,1.59,.838,1.439,6846329,11);for(let o=0;o<6;o++)e(-1.669+o*.254,3.919,0,.031,.048,1.396,rs,13);for(let o of po){e(-1.192,3.552,o*.731,.719,.372,.041,w0,1),t([-.348,3.28,.515*o],[-.102,5.784,.161*o],.081,wi,.069,13),t([-.102,5.784,.161*o],[5.265,4.738,.297*o],.022,w0),t([-.102,5.784,.161*o],[-1.684,3.911,.65*o],.028,w0);for(let a of[3.291,3.495])e(.019,a,o*.934,3.51,.027,.028,mo,13);for(let a=0;a<10;a++)e(-1.716+a*.386,3.306,o*.928,.026,.451,.023,mo);for(let a=0;a<2;a++)e(2.17,4.094+a*.594,o*.35,6.443,.091,.076,wi,13);for(let a=0;a<16;a++){let l=a*.396-.981,c=4.096+a%2*.591;t([l,c,o*.352],[l+.396,8.783-c,o*.352],.039,a%4===0?rs:wi,.037,13,6),a%2===1&&e(l,4.68,0,.069,.067,.703,rs,13)}t([4.95,4.035,o*.33],[4.862,2.027,o*.125],.017,T0)}e(.784,3.302,1.015,.616,.231,.015,xh,21),e(4.96,4.046,0,.532,.192,.907,_5,11),e(4.86,2.031,0,.328,.242,.315,9791288,11),i(4.859,1.823,0,.136,.038,rs,[0,0,0]),e(.784,3.568,.528,1.17,1.051,.902,wi,11),e(.784,3.728,.528,1.214,.548,.944,2570307,13);for(let o=0;o<5;o++)e(.197+.293*o,3.72,1.014,.038,.586,.032,9602421,13);e(.786,4.055,.521,1.343,.087,1.083,xh,11);for(let o=0;o<12;o++)e(1.527-o*.031,.397+o*.217,.875,.507,.043,.042,rs,13);for(let o of po)t([1.524+o*.24,.313,.88],[1.17+o*.24,2.897,.887],.026,mo);s(-.099,5.869,0,.114,.146,.107,16737089)}var yh=10195589,M5=8668722,go=4077362,sa=7552553,xo=5392708,ty=1778469,_h=[-1,1];function ey(n,t){let{put:e,box:i,rod:r}=n,s=oe(174+t*79),o=(p,m,x,g)=>{let y=new qn(1,0);e(y,p,m,x,g,.4*g,g*.68,[xo,M5,yh,go,6905944][Math.floor(s()*5)],[s()*.3,s()*6,s()*.25],1)};if(t===1||t===6){Ye(n)([[-1.3,.23],[-1.26,.53],[-.84,.62],[.304,.607],[1.168,.491],[1.28,.285],[1.2,.173],[-1.14,.163]],0,.949,t===6?7554873:4346708,1,.027),i(-.29,.547,0,1.361,.07,.897,go,1);for(let m of _h){let x=.422*m;r([.079,.948,x],[.536,.54,x],.032,sa,.027,1),r([-.956,.918,x],[-1.21,.508,x],.033,go,.039,1),r([-.434,.523,x],[-.476,.938,x],.04,go,.035,1),i(-.879,.717,x,.407,.234,.017,ty,1,[0,0,.13]),i(-.19,.429,m*.486,.021,.327,.023,go),i(-.022,.475,m*.491,.091,.017,.023,xo);for(let g of _h){let y=g*.853;r([y,.246,x-.13],[y,.246,x+.13],.238,2170653,.224,1,15),r([y,.247,x-.143],[y,.246,x+.143],.121,sa,.128,1,12)}i(-.095,.661,.206*m,.164,.291,.265,3353379,1,[0,0,.15])}i(-.429,.939,0,1.13,.055,.947,t===6?8667689:xo,1,[0,0,-.047]),i(.822,.702,0,.708,.068,.917,sa,1,[0,0,.485]),i(1.263,.341,0,.099,.141,.811,1579034,1),i(1.215,.175,0,.126,.134,.994,a(),1,[.107,-.106,.1]);for(let m=0;m<52;m++)o(s()*2.77-1.39,.04,(s()-.5)*1.497,.034+s()*.153);return}function a(){return s()>.5?go:xo}if(t===7){for(let p of[-1,0,1]){let m=p*1.42;i(m,.208,0,1.366,.399,.58,xo,1,[.017,.09*p,0]),i(m,.514,0,1.332,.3,.252,yh,1,[.04,.09*p,.021*p]);for(let x=0;x<4;x++)i(m-.461+x*.289,.535,.139,.161,.259,.024,3093299,1,[0,.09*p,-.46]);for(let x of _h)r([m+x*.52,.545,.038],[m+x*.529,.93+s()*.2,.012],.026,sa,.021,1)}for(let p=0;p<92;p++){let m=p*.775,x=(p+1)*.775;r([p*.047-2.1,.864+.2*Math.cos(m),Math.sin(m)*.24],[(p+1)*.047-2.1,.864+.2*Math.cos(x),Math.sin(x)*.24],.014,go,.013,1,4)}for(let p=0;p<78;p++)o((s()-.5)*4.68,.063,(s()-.5)*1.41,.066+s()*.16);return}let l=t===0||t===2?5.63:3.66,c=t===0||t===2?2.63:1.68,u=l>5?6:4,f=l/u,d=t===3?1:t===0?3:2,h=t===0?7356725:t===2?9012597:6706250;i(0,.107,0,l,.212,c,xo,1);for(let p=0;p<u;p++){let m=-l*.5+f*(p+.5),x=Math.max(0,d-Math.floor((1+Math.cos((p+t)*1.28))*1.24));for(let g=0;g<x;g++){let y=g*1.094+.214;(g===0||s()>.55)&&i(m,y,0,f,.106,c,a(),10);for(let b of _h){let v=(c*.5-.112)*b;if(!(b===1&&g>0&&s()<.57)&&(i(m-.391,y+.526,v,.139,1.069,.214,8484976,10),i(m+.379,y+.526,v,.175,1.056,.238,h,10),i(m,y+.161,v,.931,.259,.191,11835529,12),i(m,y+.974,v,.923,.147,.219,8879730,10),i(m,y+.274,v+.008*b,.651,.052,.275,yh,1),s()<.43&&i(m,y+.581,v-.071*b,.66,.591,.014,ty,1),s()<.83&&r([m-.128,y+.225,v],[m-.121,y+.977,v],.016,go),s()<.77&&i(m,y+.644,v,.702,.039,.064,sa,1,[0,0,.07]),g===x-1))for(let w=0;w<6;w++){let S=m+(w-2.5)*.141,_=.049+.46*s()**2;i(S,y+1.047+_/2,v,.133,_,.149,s()<.62?h:xo,1),s()<.52&&r([S,y+1.071,v],[S+s()*.3-.15,y+1.198+_,v+s()*.12],.015,sa,.009,1,5)}}if((p===0||p===u-1)&&i(m+Math.sign(m)*.382,y+.562,0,.154,1.102,c,h,1),g===x-1&&s()<.65){i(m,y+.925,.06,f,.113,c*.75,xo,1,[.277,0,-.04]);for(let b=0;b<8;b++)o(m+(s()-.5)*.81,y+1.04,(s()-.5)*c*.45,.056+s()*.204)}}x===0&&(i(m,.412,.031,.873,.183,c*.82,yh,1,[.251,.14,-.105]),r([m-.227,.224,-c*.45],[m+.174,1.139,c*.39],.071,sa,.057,1));for(let g=0;g<43;g++){let y=(s()-.5)*c,b=.177+s()*.509;o(m+(s()-.5)*f,b*.61,y,.075+s()*(x?.151:.266))}}for(let p=0;p<5;p++){let m=(s()-.5)*l*.73;i(m,.496,s()-.5,.109,.112,1.252,a(),1,[s()*.5,s()*3,s()*.25])}}function ny(n,t,e,i){let r=oe(571752),s=[];for(let a=0;a<4;a++){let l=document.createElement("canvas");l.width=l.height=610;let c=l.getContext("2d"),u=t.width/2,f=t.height/2;c.drawImage(t,a%2*u+4,Math.floor(a/2)*f+4,u-8,f-8,0,0,610,610),c.globalCompositeOperation="destination-in";let d=c.createRadialGradient(305,305,85,305,305,303);d.addColorStop(0,"#000"),d.addColorStop(.55,"#000d"),d.addColorStop(1,"#0000"),c.fillStyle=d,c.fillRect(0,0,610,610),s.push(l)}function o(a,l,c,u,f,d,h=1){n.save(),n.globalAlpha=h,n.translate(l,c),n.rotate(d),n.drawImage(s[a],-u/2,-f/2,u,f),n.restore()}for(let a=0;a<172;a++){let l=1+r()*62,c=1+r()*42;if(l>29&&l<35)continue;i.some(([f,d,h,p])=>Math.abs(f===h?l-f:c-d)<1.4)||o(r()<.57?3:2,l,c,3.4+r()*6,4+r()*4,r()*6,.41+r()*.48)}for(let[a,l,c,u]of i){let f=l===u,d=Math.hypot(c-a,u-l);for(let h=0;h<d;h+=1.53+r()*1.3){let p=f?a+h:a,m=f?l:l+h;if(p>28&&p<36)continue;let x=(r()<.5?-1:1)*(l===30?2.12:1.63);o(0,p,m,3.36+r()*3,3+r()*1.46,r()*4,.44+r()*.3),o(r()<.58?2:1,p+(f?0:x),m+(f?x:0),3.2+r()*2.6,1.6+r()*1.7,f?0:Math.PI/2,.54+r()*.33)}}for(let{x:a,y:l,w:c,h:u,i:f}of e){o(1,a,l,c*1.85+2,u*1.96+1,0,.96);for(let d=0;d<4;d++)o(f===6||f===1?0:1,a+(r()-.5)*c*1.1,l+(r()-.5)*u*1.22,1.9+r()*2,1.6+r()*2,r()*6,.79)}for(let a of[8.8,55.2])o(2,a,23.9,6,3.94,.41,.7),o(3,a,26.8,5.3,5.3,1.1,.94),o(1,a+(a<32?4:-4),32.46,5.75,2.13,.17,.74);for(let[a,l,c]of[[6.1,31.05,1.01],[14.6,24.85,1.24],[20.7,30.97,.79],[26.7,27.3,.9],[11,18,1.26],[26,9,.92],[9,12,1.46],[40,11,.82],[46.6,27.5,1.41],[50.3,31.08,1.23],[58.9,26,.89],[37,31,.69],[15,38,.87],[48,37,1.32]]){o(1,a,l,c*3.42,c*3.76,r(),.77),n.save(),n.translate(a,l),n.rotate(r()*6),n.scale(c,c*.857);for(let f=0;f<110;f++){n.rotate(2.402);let d=r();n.fillStyle=f%4?"#1c171849":"#1e19176a",n.fillRect(.22,-.046,d*d*1.617,.014+r()*.071)}let u=n.createRadialGradient(0,0,.07,0,0,1.45);for(let[f,d]of[[0,"#110f0efa"],[.25,"#221d18e0"],[.45,"#42392aa2"],[.62,"#37271d8f"],[1,"#221c1800"]])u.addColorStop(f,d);n.fillStyle=u,n.fillRect(-1.45,-1.45,2.9,2.9);for(let f=0;f<189;f++){n.rotate(.916);let d=.51+r()**2*.94;n.fillStyle=f%3?"#1b1a19bf":"#b3a793a4",n.fillRect(d,0,r()*.104,r()*.073)}n.restore()}}function yo(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function b5(n,t){let e=yo(4096,2816),i=e.getContext("2d"),r=oe(738);i.scale(64,64);for(let c=0;c<64;c+=15)for(let u=0;u<44;u+=10){let f=c%30?-1:1,d=u%20?-1:1;i.save(),i.translate(c+(f<0?15:0),u+(d<0?10:0)),i.scale(f,d),i.drawImage(t.wild,0,0,15,10),i.restore()}let s=yo(896,608),o=s.getContext("2d");o.drawImage(t.paving,0,0,896,608),o.globalCompositeOperation="destination-in";for(let[c,u]of[[896,0],[0,608]]){let f=o.createLinearGradient(0,0,c,u);f.addColorStop(0,"#0000"),f.addColorStop(.139,"#000"),f.addColorStop(.853,"#000"),f.addColorStop(1,"#0000"),o.fillStyle=f,o.fillRect(0,0,896,608)}for(let c of[1,15,37,51])for(let u of[2,22,31])i.drawImage(s,c-.72,u-.62,15.44,10.74);i.globalAlpha=.38;for(let c=0;c<1200;c++){let u=r()*64,f=r()*44,d=r()*1.4+.2,h=i.createRadialGradient(u,f,0,u,f,d);h.addColorStop(0,c%4?"#101b23":"#9aaeb0"),h.addColorStop(1,"#1e1c2200"),i.fillStyle=h,i.fillRect(u-d,f-d,d*2,d*2)}i.globalAlpha=1;for(let[c,u,f,d]of Go){let h=Math.hypot(f-c,d-u),p=Math.atan2(d-u,f-c),m=u===30?2.19:1.48;i.save(),i.translate(c,u),i.rotate(p),i.fillStyle="#302e2ab3",i.fillRect(0,-m-.21,h,2*m+.42);for(let x=0;x<h;x+=8){i.save(),i.translate(x,0),x/8%2&&(i.translate(8,0),i.scale(-1,1));let g=528+Math.floor(67*(1+Math.sin(x*1.12+u)));i.drawImage(t.district,525,g,481,318,0,-m,8,m*2),i.restore()}i.fillStyle="#2029364a",i.fillRect(0,-m,h,m*2);for(let x of[-1,1]){i.fillStyle="#c8c0a484",i.fillRect(0,x*(m-.19),h,.077);for(let g=0;g<h;g+=1.65)i.fillRect(g,x*.092,.94,.052);for(let g=0;g<8;g++)i.fillStyle="#0a0c1218",i.fillRect(0,x*(r()+.46),h,.062)}for(let x=6;x<h;x+=13)i.fillStyle="#d4cfaf79",i.font="bold .62px monospace",i.fillText("➜",x,.98);i.restore()}i.save(),i.translate(21.76,16.51),i.fillStyle="#36363563",i.fillRect(-2.392,-2.874,4.917,5.721),i.strokeStyle=i.fillStyle="#c8c5a687",i.lineWidth=.133,i.beginPath(),i.arc(0,0,2.164,0,2*Math.PI),i.stroke();for(let c of[-1,1])i.fillRect(.683*c-.111,-1.016,.222,2.032);i.fillRect(-.7,-.123,1.4,.246);for(let c=0;c<4;c++)i.rotate(Math.PI*.5),i.fillRect(-.427,-2.476,.854,.121);i.restore(),i.save(),i.fillStyle="#d8c9a272";for(let c=19.69;c<22.12;c+=.332)i.fillRect(c,20.07,.158,1.526);for(let c=22.24;c<26.28;c+=.442)i.fillRect(c,22.52,.28,.125);i.restore(),ny(i,t.blight,xs,Go),i.font="900 1.44px monospace",i.fillStyle="#dad6bf6b",i.fillText("W–07",11.3,25.7),i.fillText("E–04",49,25.7);for(let c=0;c<3500;c++){let u=r()*64,f=r()*44;i.fillStyle=c%2?"#14121682":"#c5ada252",i.fillRect(u,f,r()*.13,r()*.064)}for(let c of[...xs,...xi,...Js]){i.save(),i.translate(c.x,c.y),i.scale(c.w||2,c.h||2);let u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,"#11131ac9"),u.addColorStop(1,"#11141500"),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()}j3(i,Go);let a=oe(781);for(let[c,u,f]of[[20.42,16.92,2.47],[5.38,34.821,1.93],[13.622,39.903,1.857],[24.81,20.84,1.617]])for(let d=0;d<60;d++){let h=a()*6.283,p=a()*f,m=c+Math.cos(h)*p,x=u+Math.sin(h)*p,g=i.createRadialGradient(m,x,0,m,x,.33+a()*.61);g.addColorStop(0,"#1b140e83"),g.addColorStop(1,"#2d211600"),i.fillStyle=g,i.fillRect(m-1,x-1,2,2)}for(let c of[10,30,38])for(let u=0;u<18;u++){let f=r()*64,d=c+(r()-.5)*2.4;i.save(),i.translate(f,d),i.rotate(r()*.24-.12),i.fillStyle="#0f141d26";for(let h=0;h<34;h++)for(let p of[-1,1])i.fillRect(.083*h,p*.35,.043,.148);i.restore()}for(let c=0;c<84;c++){let u=r()*64,f=r()*44;if(!Xr.tiles[Ie({x:u,y:f})]&&f<22)continue;i.save(),i.translate(u,f),i.scale(.2+r()*2,.08+r()*.48);let d=i.createLinearGradient(0,-1,0,1);d.addColorStop(0,"#1923236b"),d.addColorStop(.86,"#8a949418"),d.addColorStop(1,"#ebf2da2e"),i.fillStyle=d,i.beginPath();for(let h=0;h<25;h++){let p=h/24*Math.PI*2;i.lineTo(Math.cos(p)*(.75+r()*.3),Math.sin(p)*(.42+r()*.56))}i.closePath(),i.fill(),i.restore()}for(let c of[8,12,27.58,32.45,39.72])for(let u of[16,48]){i.save(),i.translate(u,c),i.scale(1,1.6);let f=i.createRadialGradient(0,0,.07,0,0,2.1);f.addColorStop(0,"#ffc26e30"),f.addColorStop(1,"#ffab4200"),i.fillStyle=f,i.fillRect(-2.1,-2.1,4.2,4.2),i.restore()}i.save(),i.globalCompositeOperation="soft-light",i.globalAlpha=.32;for(let c=0;c<64;c+=6)for(let u=0;u<44;u+=6){i.save(),i.translate(c+(c%12?6:0),u+(u%12?6:0)),i.scale(c%12?-1:1,u%12?-1:1);let f=t.scale.width*.5;i.drawImage(t.scale,5,f+5,f-10,f-10,0,0,6,6),i.restore()}i.restore();let l=new ui(e);return l.colorSpace=an,l.anisotropy=8,l}var xc=5595239,vh=2567218,iy=9851702;function ry(n){return n==="ore"?ve("portOre",Fx):n==="crane"?ve("portCrane",Q3):n==="tug"?ve("portTug",K3):["deck","pier","washout"].includes(n)?ve("port"+n,t=>$3(t,n)):ve("port"+n,({box:t,rod:e,ring:i,led:r,tube:s,ball:o,pad:a})=>{if(n==="post"||n==="lamp"){let l=n==="post";if(!l){s(0,.36,0,.26,.7,xc,.194,12,1);for(let c=0;c<3;c++)s(0,.34+.14*c,0,.247-c*.014,.076,iy)}l&&(s(0,.24,0,.7,.48,xc,.51,8,0),i(0,.42,0,.52,.044,iy));for(let c of[-1,1])if(e([c*.093,0,0],[0,2.9,0],.071,vh,.046),t(.32*c,2.89,0,.74,.071,.11,vh),t(.622*c,2.9,0,.336,.126,.25,xc),r(.62*c,2.83,.076,.244,.104,.15,l?16760900:16772809),l){t(0,2.1,.18*c,.99,.676,.063,xc,11),t(0,2.117,.219*c,.909,.414,.028,14078141,20);for(let u=0;u<4;u++)t((u-1.5)*.199,1.836,.222*c,.099,.08,.037,u%2?vh:14201202,13,[0,0,-.483])}}else{let l=[10240811,3301751,12032603,7698772][n];t(0,.55,0,2.86,1.1,1.24,l,0);for(let c=-1;c<=1;c+=2){t(c*1.435,.53,0,.08,1.06,1.19,xc,1);for(let u=-1;u<=1;u+=2)t(c*1.482,.56,u*.27,.055,.97,.041,12238260);for(let u=-8;u<=8;u++)t(u*.152,.56,.622*c,.059,.96,.049,l);t(.65,.68,c*.66,.58,.24,.013,14010283,0),t(0,1.104,c*.63,2.95,.055,.042,vh)}}})}function sy(n){let t=Xr,e=n.foliage,i=oe(932),r=new gn,s=[],o=[],a=J3(),l=new Map,c=[],u=[[],[],[],[]],f=b5(t,n),d=f.clone();d.colorSpace=Fi,d.needsUpdate=!0;let h=new me(new Re(64,44),new xn({map:f,roughness:.83,bumpMap:d,bumpScale:.137,metalness:.06}));h.rotation.x=-Math.PI/2,h.position.set(64/2,0,44/2),h.receiveShadow=!0,r.add(h);function p(E,T,A,R=0,P=0){let N=ry(E).clone();return N.position.set(T,P,A),N.rotation.y=R,r.add(N),Math.abs(T-32)<=7&&E!=="ore"&&a.register(N),N}for(let E of xi)p("ore",E.x,E.y);for(let E of Js)p("post",E.x,E.y);for(let E of xs){let{x:T,y:A,w:R,h:P,i:N}=E;if([0,1,2,3,6,7,8,10].includes(N)){let B=X3(E);if(B){let J=ve("coast:district"+N,B).clone();J.rotation.y=N===2?-Math.PI/2:N===6?.036:0,J.position.set(T,0,A),r.add(J);continue}let O=N===10&&T<32||N===1&&T>32,G=(N===0&&T<32||N===2&&T>32?ve("coast:pump",Z3):O?ve("coast:bus",Y3):ve("ruin:"+N,J=>ey(J,N))).clone();N===10&&s.push(G),G.position.set(T,0,A),G.rotation.y=(P>R?Math.PI/2:0)+(T>32?Math.PI:0)+(O?-.039:[1,6].includes(N)?.15:0),r.add(G);continue}if(N===4||N===5){p("crane",T,A,(T>32?Math.PI:0)+(N===5?T>32?.98:-.98:0));continue}let F=P>R;for(let B=0;B<Math.max(1,Math.floor(Math.max(R,P)/3));B++)for(let O=0;O<Math.floor(Math.min(R,P)/1.21);O++){let Y=B*3-(Math.max(R,P)>=6?1.5:0),G=O*1.3-(Math.min(R,P)>=2.43?.65:0);for(let J=0;J<1+(N+B+O)%2;J++)p((N+O+B+J)%4,T+(F?G:Y),A+(F?Y:G),F?1.57:0,J*1.13)}}for(let[E,T]of[[29,Math.PI/2],[35,-Math.PI/2]]){for(let[A,R]of[[0,8],[12,27],[33,44]])for(let P=A+1;P<R;P+=2)p((P+E)%5?"pier":"washout",E,P,T);for(let A of[8,12,27,33])if(p("lamp",E,A),E===29)for(let R=0;R<3;R++)p("deck",30+2*R,A,A===8||A===27?Math.PI:0)}for(let[E,T,A]of[[30.364,23.72,1.16],[33.34,36.83,-1.35]]){let R=ry("tug").clone();R.position.set(E,-.094,T),R.rotation.set(.248,A,-.127,"YXZ"),r.add(R),a.register(R)}let m=[];for(let E of[16,48])for(let T of[8,12,27.58,32.45,39.72])m.push(p("lamp",E,T));for(let E=0;E<Xr.tiles.length;E++){let T=js(E);(T.x<1||T.x>63||T.y<1||T.y>43)&&Xr.tiles[E]===3&&i()<.61&&u[0].push([T.x,T.y,2+i()*3])}for(let E=0;E<850;E++){let T=i()*64,A=i()*44,R=Xr.tiles[Ie({x:T,y:A})];!R&&(A<22||A>31||T<2||T>62||i()<.055)&&u[i()<.6?1:3].push([T,A,.39+i()**2*1.5]),!R&&A<21&&i()<.23&&u[0].push([T,A,2+i()*2]),R===1&&i()<.09&&u[3].push([T,A,.35+i()*.44])}let x=oe(5827),g=[[],[],[]],y=[[],[],[]];for(let[E,T]of u[0].entries()){let A=T[0]<1.1||T[0]>62.9||T[1]<1.1||T[1]>42.9;if(xs.some(R=>Math.abs(T[0]-R.x)<R.w*.5+.35&&Math.abs(T[1]-R.y)<R.h*.5+.37)){T[2]=0;continue}if(!(x()<(A?.56:.17))){if(!A&&x()<.35){T[2]=0;continue}g[E%3].push(new ee().makeRotationY(x()*6).scale(new D(.94,T[2]/2.76,.94)).setPosition(T[0],0,T[1])),T[2]=0}}u[0]=u[0].filter(E=>E[2]>0);for(let[E,T]of[[11.7,22.4],[7.2,21.1],[15.38,21.22],[20.36,24.53],[2.78,35.96],[40.83,24.2],[48.42,23.45],[50.33,22.562],[56,21.1]])for(let A=0;A<2;A++)g[A].push(new ee().makeRotationY(x()*6).scale(new D(.868,.482+x()*.679,.98)).setPosition(E+x()*.867,0,T+.528*x()));for(let[E,T]of[[6.1,31.05],[14.6,24.85],[20.7,30.97],[26.7,27.3],[5,35],[9,20],[24,21],[43,17],[40,21],[37,31],[59,35],[55,20],[8.4,23.41],[52,24],[16,32.5],[46,27.3]]){let A=2+Math.floor(x()*6),R=x()*6.283;for(let P=0;P<A;P++){let N=R+(x()-.5)*3.82,F=.529+x()*1.186,B=.366+x()*.593;y[P%3].push(new ee().makeRotationY(N).scale(new D(B*(.62+x()*.8),B*(.39+x()*.58),B)).setPosition(E+Math.cos(N)*F,0,T+Math.sin(N)*F))}}for(let E=0;E<3;E++)for(let[T,A,R]of[["tree",Ox,g],["debris",Bx,y]]){let P=ve("port"+T+E,N=>A(N,E)).children[0];_(P.geometry,P.material,R[E])}let b=yo(1240,1240),v=b.getContext("2d");v.drawImage(e,0,0,1240,1240);let w=v.getImageData(0,0,1240,1240),S=w.data;for(let E=0;E<S.length;E+=4){let T=Math.min(S[E],S[E+2])-S[E+1];T>21&&(S[E+3]=Math.max(0,255-(T-21)*6),S[E]=Math.min(S[E],S[E+1]+22),S[E+2]=Math.min(S[E+2],S[E+1]+6))}v.putImageData(w,0,0);for(let[E,T]of u.entries()){let A=yo(600,600);A.getContext("2d").drawImage(b,E%2*620+10,Math.floor(E/2)*620+10,600,600,0,0,600,600);let R=new ui(A);R.colorSpace=an,R.anisotropy=4;let P=new Re(1,1);P.rotateX(-.74);let N=new Xn({map:R,side:pi,alphaTest:.48,color:E===0?9669751:E===1?8617591:10395546});c.push(R,P,N),_(P,N,T.map(([F,B,O],Y)=>new ee().makeScale((Y%2?-1:1)*O*(.917+.214*Math.cos(F*2.16)),O*(E?.79+.192*Math.sin(B*7):1),O).setPosition(F,O*.34,B-.15*O)))}function _(E,T,A,R=!0){let P=new On(E,T,A.length);A.forEach((N,F)=>P.setMatrixAt(F,N)),R&&o.push([P,A]),P.receiveShadow=!0,P.castShadow=R,r.add(P)}for(let[E,T]of l)_(E.geometry,E.material,T);r.add(a.mesh);let M=[];return{g:r,lampVisible(E,T){return!M.some(A=>Math.abs(A.x-E)<A.r&&Math.abs(A.y-T)<A.r)},sea:a,land:h,layout(E){for(let T of s)T.visible=Bi(E)===Xr},clearSites(E){M=E;for(let T of m)T.visible=this.lampVisible(T.position.x,T.position.z);for(let[T,A]of o){let R=0;for(let P of A){let N=P.elements[12],F=P.elements[14];E.some(B=>Math.abs(B.x-N)<B.r&&Math.abs(B.y-F)<B.r)||T.setMatrixAt(R++,P)}T.count=R,T.instanceMatrix.needsUpdate=!0,T.boundingSphere=null}},dispose(){for(let E of r.children)E.isInstancedMesh&&E!==a.mesh&&E.dispose();c.forEach(E=>E.dispose()),h.material.map.dispose(),h.material.dispose(),h.geometry.dispose(),a.dispose()}}}var h1=6;function oy(n,t){let e=0,i=new Set(t);for(let[r,s]of n){if(!s.mesh.rig)continue;let o=s.unit,a=i.has(r)&&o.team===0&&o.hp>0&&!o.in&&!o.sleep&&!s.fellAt;a&&e++,s.highlight!==a&&(s.highlight=a,s.mesh.traverse(l=>{l.isSkinnedMesh&&(a?l.layers.enable(h1):l.layers.disable(h1))}))}return e}function ay(n){let t=new Pn(1,1,{depthTexture:new Qi(1,1),samples:0}),e=new Pn(1,1,{depthTexture:new Qi(1,1),samples:0}),i=new Xn({colorWrite:!1}),r=new it,s={image:{value:t.texture},range:{value:t.depthTexture},personnel:{value:e.depthTexture},showThrough:{value:!1},lineWidth:{value:1},pixel:{value:new it},weather:{value:P3()},site:{value:new Ae},span:{value:new it},elapsed:{value:0},flames:{value:new Float32Array(mh*4)},radius:{value:1},strength:{value:1}},o=new Pi,a=new _r(-1,1,1,-1,0,2),l=new fn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;
 uniform sampler2D image, range, personnel;
 uniform bool showThrough;
 uniform float lineWidth;
 uniform vec2 pixel;
 uniform float radius,strength;
 vec3 color(vec2 p){return texture2D(image,p).rgb;}
 float depth(vec2 p){return texture2D(range,p).x*234.;}
 ${D3}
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
 exposed=harbour(exposed,z);
 float l=dot(exposed,vec3(.2126,.7152,.0722));
 exposed=mix(vec3(l),exposed,1.087);
 exposed*=mix(vec3(.81,.946,1.14),vec3(1.09,1.02,.89),smoothstep(.035,.52,l));
 exposed=exposed/(.8+exposed*.43);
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
 }`}),c=new me(new Re(2,2),l);return c.frustumCulled=!1,o.add(c),(u,f,d,h,p,m)=>{if(!h){n.render(u,f);return}if(s.site.value.set(d.x,d.y,d.a,d.b),s.span.value.set(d.w/d.u,d.h/d.u),s.elapsed.value=m.clock,L3(m,d,s.flames.value),n.getDrawingBufferSize(r),(t.width!==r.x||t.height!==r.y)&&t.setSize(r.x,r.y),s.pixel.value.set(1/r.x,1/r.y),s.radius.value=Math.max(3,d.u*n.getPixelRatio()*.38),s.strength.value=h===2?1:.9,n.setRenderTarget(t),n.render(u,f),s.showThrough.value=p>0,p){e.setSize(r.x,r.y),s.lineWidth.value=n.getPixelRatio()*1.45;let x=f.layers.mask,g=n.shadowMap.autoUpdate,y=u.overrideMaterial;try{f.layers.set(h1),n.shadowMap.autoUpdate=!1,u.overrideMaterial=i,n.setRenderTarget(e),n.render(u,f)}finally{u.overrideMaterial=y,n.shadowMap.autoUpdate=g,f.layers.mask=x}}n.setRenderTarget(null),n.render(o,a)}}var ly=12,cy=840,S5=new Set(["0tank","0arty","0truck"]);function w5(){let n=[],t=new Map,e,i=-1;return(r,s)=>{if(e!==r&&(e=r,n=[],t.clear(),i=-1),r.frame===i)return n;i=r.frame;let o=new Set;for(let l of s){if(!S5.has(l.type)||l.hp<=0||r.known[Ie(l)]!==2)continue;o.add(l.id);let c=t.get(l.id);if(c){let u=l.x-c.x,f=l.y-c.y,d=Math.hypot(u,f);if(d<.188)continue;if(d<.975){let h=l.type==="0truck",p=Math.atan2(f,u);for(let m of[-1,1]){let x=(l.x+c.x)*.5-m*f/d*.68,g=(l.y+c.y)*.5+m*u/d*.68;!Oi(x,g)&&r.known[Ie({x,y:g})]===2&&n.push({x,y:g,t:r.clock,angle:p,length:d+.018,width:h?.217:.335,truck:h})}}}t.set(l.id,{x:l.x,y:l.y})}for(let l of t.keys())o.has(l)||t.delete(l);let a=Math.max(0,n.length-cy);for(;a<n.length&&r.clock-n[a].t>=ly;)a++;return a&&(n=n.slice(a)),n}}function uy(n){let t=w5(),e=new fn({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 uv0;varying vec3 param;
 void main(){uv0=uv;param=instanceColor;
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 uv0;varying vec3 param;
 void main(){
 vec2 p=uv0-.5;
 float side=abs(p.y)*2.;
 float groove=fract(uv0.x*param.x*9.+side*param.y);
 float v=(1.-smoothstep(.62,.97,side))*(.12+.21*(1.-smoothstep(.41,.56,groove)));
 gl_FragColor=vec4(.026,.016,.009,v*param.z);
 #include <colorspace_fragment>
 }`}),i=new On(new Re(1,1),e,cy);i.frustumCulled=!1,i.renderOrder=-2,i.instanceMatrix.setUsage(ko),n.add(i);let r=new qe,s=new Vt;return(o,a)=>{let l=t(o,Array.from(a.values(),u=>u.unit)),c=0;for(let u of l)o.known[Ie(u)]===2&&(r.rotation.set(-Math.PI/2,-u.angle,0,"YXZ"),r.position.set(u.x,.012,u.y),r.scale.set(u.length,u.width,1),r.updateMatrix(),i.setMatrixAt(c,r.matrix),i.setColorAt(c++,s.setRGB(u.length,u.truck?.547:.07,1-((o.clock-u.t)/ly)**2)));i.visible=c>0,i.count=c,c&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}}function fy(n,t){let e=t?.[n];if(!e)return"media/"+n;if(!e.startsWith("data:image/webp;base64,"))return e;let i=atob(e.slice(e.indexOf(",")+1)),r=new Uint8Array(i.length);for(let o=0;o<r.length;o++)r[o]=i.charCodeAt(o);let s=URL.createObjectURL(new Blob([r],{type:"image/webp"}));return t[n]=s,s}var d1=n=>document.querySelector(n),gy,xy,yy,_y,vy=Math.PI,dt={x:17,y:53,z:1,u:30},Xi=new Map;var qi,A0,Ti;var E0,p1,Ai,si,$n,st,Jn;var T5,x1,m1,y1;var R0=n=>fy(n,window.bundle),Mh=1,hy,My,_1;function v1(n){Mh=n,qi&&(qi.shadowMap.enabled=n!==0,st.canvas.width=1)}var dy;function M1(){return dy??=(async()=>{let n={};return await Promise.all(["alloy","paving","weave","fabrics","crew","dock","scale","industrial","district"].map(async t=>{let e=new Image;e.src=R0(t+".webp"),await e.decode(),n[t]=e})),p3(n.fabrics),h3(n.alloy,n.paving,n.weave,n.crew,n.dock,n.scale,n.industrial,n.district),n})().catch(n=>{throw dy=null,n})}async function by(){let n=await M1();await Promise.all(["wild","foliage","blight"].map(async a=>{let l=new Image;l.src=R0(a+".webp"),await l.decode(),n[a]=l})),qi=new t0({canvas:d1("#scene"),antialias:!0,alpha:!0,powerPreference:"high-performance"}),qi.shadowMap.enabled=!0,qi.localClippingEnabled=!0,qi.shadowMap.type=ms,j2(),yy=ay(qi),Ti=new Pi,Ti.background=new Vt(1383971),A0=new _r(-1,1,1,-1,1,235),p1=new Po(14018047,9074523,1.32),Ai=new Ws(16769453,2.39),Ai.castShadow=!0,Ai.shadow.mapSize.set(2048,2048),Ai.shadow.bias=-23e-5,Ai.shadow.normalBias=.03,Object.assign(Ai.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:1,far:150}),Ti.add(p1,Ai,Ai.target),st=d1("#hud").getContext("2d"),Jn=d1("#radar").getContext("2d"),T5=yo(64,44),x1=yo(64,44);let t=new g0,e=new Zs(qi);Ti.environment=e.fromScene(t,.08).texture,Ti.environmentIntensity=.34,e.dispose(),t.dispose();let i=new Ws(9292799,1.35);i.position.set(12,5,-6),Ti.add(i),Ai.color.setHex(16767658),Ai.intensity=3.3,p1.intensity=1.05,qi.toneMapping=Fo,qi.toneMappingExposure=1.04,E0=sy(n),Ti.add(E0.g),xy=T3(Ti),_y=uy(Ti),gy=N3(Ti);let r=yo(128,128),s=r.getContext("2d"),o=s.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"#060604ea"),o.addColorStop(.47,"#08070abb"),o.addColorStop(1,"#110c0e00"),s.fillStyle=o,s.fillRect(0,0,128,128),My=new xn({map:new ui(r),transparent:!0,depthWrite:!1}),_1=new Re(1,1),_1.rotateX(-vy/2)}function A5(n=Le[0]){dt.z=.88,dt.x=n.x+2,dt.y=n.y-2.5,_c()}function _c(){let n=st.canvas,t=Math.min(devicePixelRatio,innerWidth<750?1.5:[1,1.55,2][Mh]);si=n.clientWidth,$n=n.clientHeight,!(!$n||!si)&&((n.width!==Math.round(si*t)||n.height!==Math.round($n*t))&&(qi.setPixelRatio(t),qi.setSize(si,$n,!1),n.width=Math.round(si*t),n.height=Math.round($n*t),st.setTransform(t,0,0,t,0,0)),E3(dt,si,$n))}var Kt=(n,t=0)=>R3(dt,n,t),Ts=n=>C3(dt,n),Sy=(n,t)=>Yi(Ts(rt(si/2+n,$n/2+t)));function Sh(n,t=rt(si/2,$n/2)){let e=Ts(t);dt.z=Zt(dt.z*n,.38,3.1),_c();let i=Ts(t);dt.x+=e.x-i.x,dt.y+=e.y-i.y,_c()}function Yi(n){n&&(dt.x=n.x,dt.y=n.y,_c())}var bh=n=>yt(n).fly?2.35:yt(n).house?yt(n).rad*.59:yt(n).body==="inf"?.58:.53;function wy(n,t){let e=null,i=1/0;for(let r of n.all){if(!no(n,r))continue;let s=Kt(r,bh(r)),o=yt(r),a=Ct(t,s)/(Math.max(14,dt.u*(o.rad+.15))*(o.house?1.1:1));a<=1.12&&a<i&&(i=a,e=r)}return e}function Un(n,t,e,i=1,r=!1){let s=Kt(n);st.beginPath(),st.ellipse(s.x,s.y,t*dt.u,t*dt.u*Qe,0,0,7),r?(st.fillStyle=e,st.fill()):(st.lineWidth=i,st.strokeStyle=e,st.stroke())}function Cn(n,t,e,i=1){st.strokeStyle=e,st.lineWidth=i,st.beginPath(),st.moveTo(n.x,n.y),st.lineTo(t.x,t.y),st.stroke()}function or(n,t,e="#fff"){st.font="bold 12px sans-serif",st.textAlign="center";let i=st.measureText(t).width;st.fillStyle="#0a1015da",st.fillRect(n.x-i/2-5,n.y-13,i+10,19),st.fillStyle=e,st.fillText(t,n.x,n.y)}function E5(n){if(y1!==n.frame){let e=x1.getContext("2d"),i=e.createImageData(64,44);for(let r=0;r<n.known.length;r++)i.data[4*r]=4,i.data[4*r+1]=13,i.data[4*r+2]=21,i.data[4*r+3]=[179,110,0][n.known[r]];e.putImageData(i,0,0),y1=n.frame}let t=Kt(rt(0,0));st.save(),st.translate(t.x,t.y),st.transform(dt.a,dt.b*Qe,-dt.b,dt.a*Qe,0,0),st.drawImage(x1,0,0,64*dt.u,44*dt.u),st.restore()}function tn(n,t,e,i){if(t<=0)return;let r=st.createRadialGradient(n.x,n.y,0,n.x,n.y,t);r.addColorStop(0,"#fff3d8"),r.addColorStop(.25,e),r.addColorStop(1,e+"00"),st.globalAlpha=i,st.fillStyle=r,st.fillRect(n.x-t,n.y-t,2*t,2*t),st.globalAlpha=1}function yc(n,t,e,i=!1){let r=er.half,s=i?wp:er.width,o=[[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,l])=>Kt(Xo(n,a,l)));st.beginPath();for(let a of o)st.lineTo(a.x,a.y);if(st.closePath(),st.fillStyle=e,st.fill(),st.strokeStyle=t,st.lineWidth=1.6,st.stroke(),!i)for(let a=-3;a<=3;a++){let l=Kt(Xo(n,a,-.64));Cn(l,Kt(Xo(n,a+.37,.38)),t,1.2)}}function R5(n,t){for(let e of n.lines||[]){if(n.clock>e.end||e.i&&n.known[Ie(e)]!==2)continue;let i=n.clock-e.start,r=vi(n,e.from);if(i<0){let o=e.i?"#ff7560":"#ffb34a";if(yc(e,o,"#ff662322"),r){let a=1+i/er.arm;for(let l=-3;l<=3;l++){let c=Xo(e,l*1.01,0),u=f=>Kt(rt(r.x+(c.x-r.x)*f,r.y+(c.y-r.y)*f),1.1*(1-f)+Math.sin(f*vy)*2.8);Cn(u(Math.max(0,a-.067)),u(a),o,1.9),tn(u(a),.212*dt.u,o,.95)}}or(Kt(e,.63),e.i?"燃烧弹来袭 · 立即分散":"封锁准备",o);continue}let s=Math.min(1,(e.end-n.clock)*2);for(let o=0;o<31;o++){let a=o*73.37%1,l=(o/30-.5)*6.95,c=.703*Math.sin(o*5.49),u=Xo(e,l,c);if(Oi(u.x,u.y))continue;let f=Kt(u,.09),d=(i*(1.38+a*.72)+a)%1,h=dt.u*(.68+.21*Math.sin(a*6.28+i*6));tn(f,h*1.48,"#ff5c0e",s*.31),nr(st,o,0,f.x+d*d*h*.74,f.y-h*(.38+d*1.55),h*(.61+.63*d),s*.39*(1-d),a+d),st.save(),st.globalCompositeOperation="lighter",nr(st,o,2,f.x+d*h*.24,f.y-h*d*.83,h*(.8-d*.52),s*(.9-.65*d),a*3+d*.91),st.restore();let p=Kt(u,d*(1.47+a));Cn(rt(p.x+h*.22*d,p.y),rt(p.x+h*.25*d,p.y-.05*dt.u),"#ffc87f",.92)}}}function b1(n,t,e){return rt(n.x+Math.cos(-.33)*t+Math.sin(-.33)*e,n.y+Math.cos(-.33)*e-Math.sin(-.33)*t)}var C5={hq:[.359,1.517,1.492],camp:[0,1.104,1.096],plant:[1.086,2.123,.775],tech:[-.178,.817,1.057]};function I5(n,t){R5(n,t),st.save();let e=(i,r,s,o,a)=>{if(!r||Math.abs(dt.x-i.x)>dt.extentX+4||Math.abs(dt.y-i.y)>dt.extentY+7)return;let l=Kt(i,o);a&&tn(l,s*dt.u*(.54+.12*Math.sin(t*15+i.y)),"#ff7112",r*.74);for(let c=0;c<7;c++){let u=(t*.45+c/7+i.x)%1,f=s*dt.u*(.19+u*.58),d=l.x+dt.u*(u*u*1.86+Math.sin(c*4)*.14),h=l.y-u*dt.u*s*2.95;nr(st,c,a?0:1,d,h,f*1.39,r*(1-u)*.88,c*2.63+u),a&&u<.36&&nr(st,c,2,d,h,f*1.59,r*(1-u/.36),c-u*3)}st.globalAlpha=1};if(n.map!=="port-before-annex")for(let i of[9,55]){let r=rt(i,20);n.known[Ie(r)]===2&&e(r,.63,1.08,.58,!1)}for(let[i,r,s,o]of o1){let a=rt(i,r);n.known[Ie(a)]===2&&e(a,.79,o,s,!0)}for(let i of n.scars||[])n.clock-i.t<13&&n.known[Ie(i)]===2&&e(i,1-(n.clock-i.t)/13,i.r,.16,!0);for(let i of n.all){let r=yt(i);if(!(i.build||!no(n,i)))if((r.house||r.body==="armor")&&hc(i)){let s=hc(i)===2,o=r.house?rt(i.x+.32*r.rad,i.y+.71*r.rad):i;e(o,1-i.hp/i.max,r.rad*.76,bh(i),s),s&&r.house&&e(rt(i.x-.41*r.rad,i.y-.26*r.rad),.88,.55*r.rad,1.02,!0)}else if(i.type==="0grid")for(let[s,o,a]of Zp)e(b1(i,s,a),.36,.696,o,!1);else i.walk&&r.body==="armor"&&!r.boat&&r.side===0&&e(rt(i.x-Math.cos(i.angle)*.91,i.y-Math.sin(i.angle)*.91),.32,.35,.08,!1)}for(let i of n.fx){if(n.known[Ie(i)]!==2&&n.known[Ie({x:i.tx,y:i.ty})]!==2)continue;let r=Kt(i,i.air?2.5:i.h||.74),s=Kt({x:i.tx,y:i.ty},i.up?2.38:.55),o=i.kind,a=(n.clock-i.t)/i.life,l=(i.r||.8)*dt.u;if(o==="claws"){let d=dt.u*(.4+.49*a);if(i.contact){for(let h=-1;h<=1;h++){let p=rt(s.x+h*d*.22,s.y);Cn(rt(p.x-.3*d,p.y+.42*d),rt(p.x+.35*d,p.y-.42*d),"#ff693d",2*(1-a)+.4)}tn(s,d,"#e93216",1-a)}nr(st,1,0,r.x,r.y,d,.53*(1-a),a);continue}if(o==="cry"){let d=i.count>0?"#ff6751":"#ffbb85";for(let h of[a,a-.18,a-.36])h>0&&Un(i,i.r*h,d+Math.max(16,Math.round(216*(1-h))).toString(16),2.2);tn(r,dt.u*(.5+a),d,.68*(1-a)),or(rt(r.x,r.y-.7*dt.u-34-18*a),"破冰奔袭 × "+i.count,d);continue}if(o==="money"){or(rt(r.x,r.y-a*33),i.text,"#ffe481");continue}if(o==="down")continue;if(["spawn","turn"].includes(o)){let d=o==="turn"||o==="down"?"#ff4825":It[i.f]?.hue||"#ffbb48";Un(i,.2+a*1.3,d+"77",2),tn(r,dt.u*a,d,.49*(1-a)),o==="turn"&&or(rt(r.x,r.y-a*34),"同化","#ff7e5a");continue}if(["acidBurst","orbBurst","boom","blast","spore","emp"].includes(o)){let d=o==="emp"?"#24cafa":o==="acidBurst"?"#a4db43":o==="orbBurst"?"#ce76ff":"#ff6b12";tn(r,l*(.25+a)*1.52,d,Math.min(1,1.6-1.6*a)),Un(i,(i.r||.7)*a,d+"b0",1.6);for(let h=0;h<13;h++){let p=a*l*(.77+h%5*.15),m=Math.sin(h*43)*p,x=Math.cos(h*43)*p*Qe-l*a*.6;if(Cn(rt(r.x+m*.87,r.y+x*.87),rt(r.x+m,r.y+x),"#ffde98",1.46),h%3===0){let g=r.x+m*.581,y=r.y+x*.741;nr(st,h,0,g,y,l*(.18+a*.713),Math.sin(Math.PI*a)*.87,h*3+a),(o==="boom"||o==="blast")&&nr(st,h,2,g,y,l*(.19+a*.9),Math.max(0,1.32-a*1.84),h*2.11+a*2)}}continue}if(o==="bullet"||o==="missile"||o==="lob"||o==="shell"){let d=i.soldier?$2(i,Xi.get(i.soldier)?.mesh):null,h=d?Kt(rt(d.x,d.z),d.y):r;K2(st,i,h,s,dt.u,n.clock-i.t,Cn,tn);continue}let c={laser:"#50e6ff",arc:"#78eaff",ice:"#9bdfff",acid:"#beff43",heal:"#75ff85",drain:"#fa4671",spike:"#c9f75a",rail:"#ffe4d3"}[o]||"#ffaf40",u=d=>rt(r.x+(s.x-r.x)*d,r.y+(s.y-r.y)*d),f=i.emitter&&Xi.get(i.emitter)?.mesh;if(f){for(let d of[-1,1]){let h=i.air?f.localToWorld(new D(.365,-.23,d*.416)):f.getObjectByName("cutter"+d).localToWorld(new D(.892,0,0)),p=Kt(rt(h.x,h.z),h.y);Cn(p,s,c+"65",5),Cn(p,s,c,1.4),tn(p,dt.u*.38,c,1-a)}continue}if(o==="arc"){let d=r;for(let h=1;h<11;h++){let p=u(h/10);p.y+=Math.sin(t*44+h*2)*5,Cn(d,p,c,1.7),d=p}}else if(["laser","heal","drain","rail"].includes(o))Cn(r,s,c+"65",6),Cn(r,s,c,2);else if(o==="fire")for(let d=0;d<6;d++)tn(u((a+d*.14)%1),dt.u*.72,"#ff6614",.68);else if(o==="bite")tn(s,16,c,1-a);else{let d=u(a);Cn(u(Math.max(0,a-.16)),d,c,2),tn(d,9,c,1)}tn(r,dt.u*.62,c,(1-a)*.78)}for(let i of n.events)i.f!==2&&(Un(i,5,i.i?"#ff6246":"#91ebff",2),or(Kt(i),"打击  "+Math.ceil(i.due-n.clock)+"s"));st.restore()}var Ss="#71efc2",ws="#ff6454",py=0;function g1(n){ec(n.mesh),f0(n.mesh),n.assembly?.dispose(),Ti.remove(n.root),n.mesh.rig?.skeleton.dispose()}function P5(n,t,e){let i=Zt(t-py,0,.08);if(py=t,hy!==n){for(let o of Xi.values())g1(o);Xi.clear(),y1=-1,hy=n,m1=-1}Object.assign(A0,{left:-dt.dx,right:dt.dx,top:dt.dy*Qe,bottom:-dt.dy*Qe}),A0.position.set(dt.x+75*bi*dt.b,75*Qe,dt.y+75*bi*dt.a),A0.lookAt(dt.x,0,dt.y),A0.updateProjectionMatrix(),Ai.position.set(dt.x-31,29,dt.y-21),Ai.target.position.set(dt.x,0,dt.y);let r=Math.max(12,dt.extentX+3,dt.extentY+3);if(Object.assign(Ai.shadow.camera,{left:-r,right:r,top:r,bottom:-r}),Ai.shadow.camera.updateProjectionMatrix(),E0.sea.refresh(qi,dt,t),m1!==n.rev){m1=n.rev,E0.layout(n.map);let o=n.all.filter(a=>yt(a).house).map(a=>({...a,r:yt(a).rad+.44}));for(let a of n.all)a.type==="0plant"&&o.push({...b1(a,0,2.87),r:1.67});E0.clearSites(o)}let s=new Set;for(let o of n.all){if(!no(n,o)||Math.abs(o.x-dt.x)>dt.extentX+3||Math.abs(o.y-dt.y)>dt.extentY+5)continue;s.add(o.id);let a=Xi.get(o.id),l=yt(o),c=l.key,u=l.side===2,f=o.sleep||c==="hq"&&o.build>2.85,d=l.house?hc(o):0;if(!a||a.start!==f||d!==a.level){a&&g1(a);let v=new gn,w=S0(Lr(l,f,o.id),l,d),S=w.getObjectByName("arm1")?ph(w,u):w.clone(),_=new me(_1,My);v.add(S,_),Ti.add(v),_.position.y=.044,_.scale.setScalar(f&&u?2:l.rad*3.42),a={root:v,mesh:S,start:f,level:d,heading:-o.angle},l.house&&o.build&&!f&&(a.assembly=O3(w,S,l,v)),Xi.set(o.id,a)}let{root:h,mesh:p}=a;a.unit=o;let m=f&&u?1.36:l.id==="2inf"?.94+o.id%6*.026:{rex:1.9,brute:1.45,bomb:1.18,howl:1.12}[c]||1,x=t*(o.rage>0?19:13)+o.id,g=o.walk?Math.sin(x):0;h.position.set(o.x,0,o.y),p.scale.set(m,m*(u&&l.house?1+.021*Math.sin(t*3+o.id):1),m),p.position.y=l.fly?2.1+.11*Math.sin(3*t):o.walk&&!["0truck","0arty","0tank"].includes(o.type)?.064*Math.abs(g):0;let y=l.house&&!f,b=y?-.33:-o.angle;if(a.heading+=Math.atan2(Math.sin(b-a.heading),Math.cos(b-a.heading))*(1-Math.exp(-i*14)),p.rotation.y=y?b:a.heading,p.rotation.z=u&&(!l.house||f)?-.055-.13*Math.max(0,o.cd)-Math.abs(g)*.088:0,a.assembly&&(o.build?a.assembly.update(o.build,t):(a.assembly.dispose(),a.assembly=null)),p.rig){let v=p.rig.bones.weapon&&o.walk?Bi(n.map).tiles[Ie(o)]:0;fc(p,o,t,n.clock,i,0,v===1||v===4?1.18:1);continue}if(l.id==="0plant"&&!o.build){let v=o.team===0?o.q[0]:null;Kf(p,v,Lr,!!(v&&v.left<2.6&&Rp(n,o,mt[v.type])),d)}if((l.id==="0tank"||l.id==="0arty")&&sx(p,o),l.id==="0truck"){d2(p,o);continue}if(l.id==="1mech"){rc(p,o,t,i,n.clock);continue}if(l.id==="1drone"){Qf(p,o,t,i,n.clock);continue}for(let v of p.children){let w=v.name;if(w==="radar"&&(v.rotation.y=t*.86),w.startsWith("jack")){let[S,_]=w.slice(4).split(":").map(Number),M=o.sleep?0:Zt((4-o.build)/.83,0,1);v.rotation.y=S*_*1.54*(1-M*M*(3-2*M)),v.position.y=.676+.24*(1-M),v.position.z=S*(.977+.18*M)}if(w==="turret"){let S=Math.max(0,1-(n.clock-(o.fired??-5))/.25);v.rotation.y=-o.angle-p.rotation.y,v.position.x=(l.house?0:-.043)-S*.145*Math.cos(v.rotation.y),v.position.z=S*.145*Math.sin(v.rotation.y)}w==="rotor"&&(v.rotation.y=t*14),w.startsWith("leg")&&(v.rotation.z=g*(w==="leg1"?1:-1)*.58),w.startsWith("arm")&&(v.rotation.z=(w==="arm1"?-1:1)*g*(u?.37:.095)+(u?.28*Math.sin(x*.45)+o.cd*.36:0))}}for(let[o,a]of Xi)if(!s.has(o)){if(a.mesh.rig&&a.unit.hp<=0&&n.known[Ie(a.unit)]===2&&(a.fellAt??=n.clock,n.clock-a.fellAt<1.28)){let l=M3(n.clock,a.fellAt);fc(a.mesh,a.unit,t,n.clock,i,l),a.mesh.position.y-=Math.max(0,n.clock-a.fellAt-.82)*.8;continue}g1(a),Xi.delete(o)}e.ghostHeight=B3(Ti,n,e,t),xy(n),_y(n,Xi),gy(Xi,e),yy(Ti,A0,dt,Mh,Mh&&oy(Xi,e.ids),n)}function L5(n){let t=Jn.canvas.width/64,e=Jn.canvas.height/44;Jn.setTransform(t,0,0,e,0,0);for(let r=0;r<2816;r++){let s=r%64,o=Math.floor(r/64);Jn.fillStyle=["#31423f","#545753","#173c4b","#202b2d","#a3916e"][Bi(n.map).tiles[r]],Jn.fillRect(s,o,1,1),Jn.fillStyle=["#05101e99","#08111e52","#00000000"][n.known[r]],Jn.fillRect(s,o,1,1)}let i=(r,s,o)=>{Jn.fillStyle=o,Jn.fillRect(r.x-s,r.y-s,2*s,2*s)};for(let r of xi)i(r,1,"#ffbb3c");for(let r of n.posts)i(r,1.1,[Ss,ws][r.owner]||"#eee5c8");for(let r of n.all)(no(n,r)||yn(r)==="hq")&&i(r,yn(r)==="hq"?1.6:yt(r).house?.91:.54,r.team?ws:Ss);Jn.strokeStyle="white",Jn.lineWidth=.36,Jn.beginPath();for(let r of[rt(0,0),rt(si,0),rt(si,$n),rt(0,$n)]){let s=Ts(r);Jn.lineTo(s.x,s.y)}Jn.closePath(),Jn.stroke()}function S1(n,t,e){_c(),P5(n,e,t),st.clearRect(0,0,si,$n);for(let o of n.scars){if(n.known[Ie(o)]!==2||n.clock-o.t>50)continue;let a=Kt(o),l=o.r*dt.u;st.save(),st.globalAlpha=Math.min(.54,(50-(n.clock-o.t))/9),st.translate(a.x,a.y),st.scale(1,Qe);let c=st.createRadialGradient(0,0,0,0,0,l*1.32);c.addColorStop(0,"#161213db"),c.addColorStop(.56,"#191516b9"),c.addColorStop(1,"#110d0b00"),st.fillStyle=c,st.fillRect(-l*1.4,-l*1.4,l*2.8,l*2.8);for(let u=0;u<23;u++)st.rotate(2.39),st.fillStyle=u%2?"#171515b3":"#322722a6",st.fillRect(l*(.18+u%8*.087),0,l*.147,l*.09);st.restore()}let i=st.createRadialGradient(si*.45,$n*.44,$n*.12,si*.45,$n*.44,Math.max(si,$n)*.72);i.addColorStop(0,"#ffedc905"),i.addColorStop(.53,"#0b1c310e"),i.addColorStop(1,"#000818aa"),st.fillStyle=i,st.fillRect(0,0,si,$n),E5(n),st.save(),st.globalCompositeOperation="screen";for(let o of[16,48])for(let a of[8,12,27.58,32.45,39.72])if(!(!E0.lampVisible(o,a)||n.known[Ie({x:o,y:a})]!==2))for(let l of[-1,1])tn(Kt({x:o+l*.622,y:a},2.87),dt.u*.32,"#ffce8e",.19);for(let o of n.all){if(!Xi.has(o.id)||!yt(o).house||!Fe(o)||Ze(n,o))continue;let a=yt(o),l=a.rad;if(a.side===0&&(a.key==="camp"||a.key==="plant"||a.key==="hq"||a.key==="tech")){let[c,u,f]=C5[a.key],d=b1(o,c,f);tn(Kt(d,u),dt.u*.352,"#ffd797",.315),tn(Kt(d,.21),dt.u*.68,"#ffac58",.145)}a.side===1&&tn(Kt(o,l),dt.u*l,"#43baff",.16)}st.restore(),I5(n,e);for(let o of n.posts){let a=[Ss,ws][o.owner]||"#ffdc8c";Un(o,2.8,a+"9c",2),or(Kt(o,3.18),o.name+(o.meter?" "+Math.round(100*o.meter)+"%":o.owner===-1?" · 争夺":o.owner?" · 敌占":" · 我方"),a)}n.teams[0].side===0&&dt.z>.65&&or(Kt(xi[0],1.43),"琥珀矿","#ffd984");let r=_n(n);if(t.plan){let o=[...r.sites.map(a=>[a,6]),...r.list.filter(a=>Fe(a)&&yt(a).house).map(a=>[a,Ap(a)])];st.beginPath();for(let[a,l]of o){let c=Kt(a),u=dt.u*l;st.moveTo(c.x+u,c.y),st.ellipse(c.x,c.y,u,u*Qe,0,0,Math.PI*2)}st.fillStyle=Ss+"0f",st.fill(),st.save();for(let a=0;a<o.length;a++){let[l,c]=o[a],u=!1;st.beginPath();for(let f=0;f<=144;f++){let d=f*Math.PI/72,h=rt(l.x+Math.cos(d)*c,l.y+Math.sin(d)*c);if(o.some(([m,x])=>l!==m&&Ct(m,h)<x)){u=!1;continue}let p=Kt(h);u?st.lineTo(p.x,p.y):st.moveTo(p.x,p.y),u=!0}st.strokeStyle=Ss+"ac",st.lineWidth=1.35,st.stroke()}st.restore()}for(let o of n.all){if(!Xi.has(o.id))continue;let a=yt(o),l=a.side===2,c=t.ids.includes(o.id),u=o.team?ws:t.hoverRole===o.type&&(t.roster||t.ids).includes(o.id)?"#ffda83":Ss,f=a.rad;if(o.leap){let p=o.leap,m=Zt((n.clock-p.t)/En.wind,0,1),x=o.team?"#ff6949":"#ffbd68";st.setLineDash([4,4]),Cn(Kt(o),Kt(p),x+"88",1.25),st.setLineDash([]);let g=p.radius??En.radius;Un(p,g,x+"7d",1.1),Un(p,g*(1-m*.77),x,1.65)}if(c){if(o.type==="2howl"&&t.ids.length===1&&(Un(o,s0,Ze(n,o)?"#88888896":"#ff835aba",1.75),!Ze(n,o)))for(let g of r.list)!yt(g).house&&Fe(g)&&Ct(o,g)<=s0&&!Ze(n,g)&&Un(g,yt(g).rad+.09,g.chill>0?"#9fe8ff":"#ff975891",1.6);if(o.type==="1tower"&&Fe(o)){for(let g of r.list)g!==o&&g.type===o.type&&Fe(g)&&Ct(o,g)<=8&&!Ze(n,g)&&Cn(Kt(o,1.6),Kt(g,1.6),r.supply-r.load>=18?"#89f3ff":"#ff7a43",2);Un(o,6,"#68ebff96",1.4)}let p=ys[a.gun];st.setLineDash([5,5]),p&&t.ids.length===1&&!o.sleep&&Un(o,p.reach+f,u+"79");let m=o,x=t.ids.length<=4||t.ids[0]===o.id;for(let g of x?o.rally?[o.rally]:o.cmds:[])Cn(Kt(m),Kt(g),u,1.4),Un(g,.28,u),m=g;st.setLineDash([])}let d=Kt(o,a.fly?3.24:a.house?f*1.3+1:f*1.4+1.14),h=Zt(dt.u*f*1.42,17,104);if(o.burning>n.clock){let p=Kt(o,.52);nr(st,o.id,2,p.x,p.y,dt.u*.405,.74,e*4)}if(n.clock-o.blocked<.15){let p=Kt(o,.98);tn(p,dt.u*.45,"#ffdc8d",.96)}if(o.sleep){if(!a.side){let p=Math.cos(o.angle),m=Math.sin(o.angle);for(let x of[-1,1]){let g=rt(o.x+2*p-x*.609*m,o.y+2*m+x*.609*p);tn(Kt(g,.98),dt.u*.18,"#ffdda6",.46),tn(Kt(rt(o.x+1.572*p-x*.38*m,o.y+1.572*m+x*.38*p),1.708),dt.u*.26,"#ffe2a9",.33);let y=Kt(rt(g.x+p*.82,g.y+m*.82),.02);st.save(),st.translate(y.x,y.y),st.scale(1,Qe),st.rotate(o.angle+Math.atan2(dt.b,dt.a)),st.scale(1.94,.66),tn(rt(0,0),dt.u*.96,"#ffc26c",.24),st.restore()}}or(Kt(o,a.side===0?4.21:a.side===2?2.52:3.58),It[a.side].seed,"#ffe4a1");continue}if((c||t.hoverRole===o.type&&(t.roster||t.ids).includes(o.id)||o.team&&(!l||a.house)||o.build||o.hp<o.max-.01||o.q.length)&&(st.fillStyle="#090f14",st.fillRect(d.x-h/2-1,d.y-1,h+2,6),st.fillStyle=o.build?"#ffe286":u,st.fillRect(d.x-h/2,d.y,h*(o.build?1-o.build/a.time:o.hp/o.max),4),o.shield>0&&(st.fillStyle="#69dcff",st.fillRect(d.x-h/2,d.y-3,h*o.shield/(o.max*.32),2))),(Ze(n,o)||!r.on&&!o.team&&a.power<0)&&or(rt(d.x,d.y-9),Ze(n,o)?"失能":"缺电",ws),o.disease>n.clock&&or(rt(d.x,d.y-7),"感染",ws),l&&o.team&&!a.house){let p=Kt(o,bh(o)+.72);tn(p,dt.u*.33,"#ff3009",.29)}o.shield>0&&n.clock-o.lastHit<.3&&tn(Kt(o,bh(o)),dt.u*(f+.56),"#42cffe",.46),a.house&&a.side===2&&!o.sleep&&tn(Kt(o,f),dt.u*f,"#ff3413",.17+.06*Math.sin(e*6))}if(t.plan&&t.cursor){let o=t.cursor,a=t.plan,l=Sr(n,0,a,o),c=l?ws:Ss;Un(o,a.rad,c+"5b",1,!0),Un(o,a.rad,c,2);for(let f of[-1,1])for(let d of[-1,1]){let h=f*(a.rad+.06),p=d*(a.rad+.06),m=Kt(rt(o.x+h,o.y+p));Cn(m,Kt(rt(o.x+h*.56,o.y+p)),c,2),Cn(m,Kt(rt(o.x+h,o.y+p*.56)),c,2)}let u=Kt(o,(t.ghostHeight||a.rad)+.28);if(u.y=Math.max(24,u.y),or(u,l||"可放置 · "+a.name,c),a.id==="1tower"){Un(o,8,"#7dd6ff8a",1.3);for(let f of r.list)f.type===a.id&&Fe(f)&&Ct(f,o)<=8&&!Ze(n,f)&&Cn(Kt(o,1.5),Kt(f,1.5),"#82edff",2)}}let s=n.teams[0].ambush;if(s&&!t.skill){let o=s.paused?"#ff8a67":"#ffcd6a";st.setLineDash([5,4]),yc(Xf(s),o+"ae","#ffbd5814",!0),st.setLineDash([]),yc(s,o,"#ff8c2026"),or(Kt(s,.4),s.paused?"预设暂停":"预设 · 等待敌群",o)}if(t.skill==="line"||t.skill==="standby"){let o=Yl(r,n.clock);for(let a of o)Un(a,er.range,"#ffb253c0",1.6);if(t.cursor&&o.length){let a=t.cursor,l=o.sort((u,f)=>Ct(a,u)-Ct(a,f))[0],c=Ct(a,l)<=er.range&&!Oi(a.x,a.y);t.skill==="standby"&&c&&(st.setLineDash([6,5]),yc(Xf(Wf(l,a)),"#ffcf8c","#ffbd581e",!0),st.setLineDash([])),yc(Wf(l,a),c?"#ffb253":ws,c?"#ff991922":"#ff33002c"),Cn(Kt(l,1.2),Kt(a),c?"#ffb253":ws)}}else t.skill&&t.cursor&&Un(t.cursor,5,"#ffbb5c",2);if(t.marker&&e-t.marker.t<.7&&Un(t.marker,.23+(e-t.marker.t)*1.16,Ss,2),t.box){let{a:o,b:a}=t.box;st.fillStyle="#65d7cc22",st.fillRect(o.x,o.y,a.x-o.x,a.y-o.y),st.strokeStyle=Ss,st.strokeRect(o.x,o.y,a.x-o.x,a.y-o.y)}(n.frame%3===0||t.mapTime===void 0||e-t.mapTime>.14)&&(L5(n),t.mapTime=e)}function Ty(){let{x:n,y:t,z:e}=dt;return{x:n,y:t,z:e}}function Ay(n){let t=n.view;if(t&&[t.x,t.y,t.z].every(Number.isFinite)?(dt.z=Zt(t.z,.38,3.1),Yi(t)):A5(),n.started)for(let e of n.all){let i=yt(e),r=Lr(i,e.sleep||i.key==="hq"&&e.build>2.85,e.id);r1(r,i.side===2),i.house&&S0(r,i,hc(e))}}var my=0;function Ey(n){let t=++my;if(!window.requestIdleCallback||navigator.deviceMemory<4)return;let e=n.teams.flatMap(s=>qr[s.side]||[]).filter(s=>s.side<3),i=[];for(let s of e)for(let o=0;o<(s.id==="2inf"?5:1);o++)i.push(()=>r1(Lr(s,!1,o),s.side===2));for(let s of[1,2])for(let o of e)o.house&&i.push(()=>S0(Lr(o),o,s));function r(s){t!==my||!i.length||n.won!==null||((s.didTimeout||s.timeRemaining()>3)&&!document.hidden&&i.shift()(),requestIdleCallback(r,{timeout:550}))}requestIdleCallback(r,{timeout:550})}var N5=new hi(.016,.039,3,10).rotateZ(-Math.PI/2).translate(1.5,0,0),U5=new Xn({color:5569279}),ar,ss,C0,Oe,Ei,os,wh=0,Zi=document.createElement("canvas");Zi.tabIndex=0;Zi.setAttribute("aria-label","拖动或按左右键旋转模型，滚轮缩放");function F5(){ar=new t0({canvas:Zi,antialias:!0,alpha:!0,powerPreference:"high-performance"}),ar.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.4),2)),ar.shadowMap.enabled=!0,ar.shadowMap.type=ms,ar.toneMapping=Fo,ar.toneMappingExposure=1.16,ss=new Pi,C0=new _r(-1,1,1,-1,.01,40);let n=new Zs(ar),t=new g0;ss.environment=n.fromScene(t,.06).texture,n.dispose(),t.dispose(),ss.environmentIntensity=.49,ss.add(new Po(13098495,5982528,1.09));for(let[c,u,f,d,h]of[[16772832,2.53,4,6,3],[12702948,3.05,-4,3,-5],[9940419,.73,0,1,4]]){let p=new Ws(c,u);p.position.set(f,d,h),f===4&&(p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.normalBias=.004,p.shadow.bias=-24e-5,ss.userData.key=p),ss.add(p)}os=new gn,ss.add(os),Ei=new gn,ss.add(Ei);let e=new me(new hi(.728,.733,.021,96),new xn({color:857886,roughness:.91,metalness:.08,envMapIntensity:.16}));e.position.y=-.012,e.receiveShadow=!0,Ei.add(e);for(let c of[.58,.707]){let u=new me(new Al(c-.004,c,96),new Xn({transparent:!0,opacity:.62}));u.rotation.x=-Math.PI/2,u.position.y=.001,Ei.add(u)}let i=[];for(let c=0;c<72;c++){let u=c*Math.PI/36;for(let f of[.666,c%6?.689:.705])i.push(f*Math.cos(u),.001,f*Math.sin(u))}let r=new Ge;r.setAttribute("position",new Wt(i,3));let s=document.createElement("canvas");s.width=s.height=128;let o=s.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"#01060cf5"),a.addColorStop(.53,"#03081280"),a.addColorStop(1,"#01040900"),o.fillStyle=a,o.fillRect(0,0,128,128);let l=new me(new Re(1,1),new Xn({transparent:!0,map:new ui(s),depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.002,Ei.add(l),Ei.add(new ll(r,new Va({color:11977928})))}var w1;function Th(){w1?.remove(),w1=null,wh++,Oe&&(ec(Oe),f0(Oe),Oe.rig?.skeleton.dispose(),os.remove(Oe),Oe=null),Zi.remove()}async function Ry(n,t,e=0,i=!1){Th();let r=wh;if(await M1(),!n.isConnected||r!==wh)return;ar||F5();let s=S0(Lr(t,i),t,i?0:e);if(Oe=s.getObjectByName("arm1")?ph(s,t.side===2):s.clone(),i&&t.id==="0hq")for(let q of Oe.children){if(!q.name.startsWith("jack"))continue;let[et,St]=q.name.slice(4).split(":").map(Number);q.rotation.y=et*St*1.54,q.position.y=.916}t.id==="0tank"&&(Oe.position.x=-.219),t.id==="0arty"&&(Oe.position.x=-.646),os.add(Oe),os.rotation.y=i&&t.id==="0hq"?.245:["0grid","0hq","0mine","0camp","0plant"].includes(t.id)?.74:t.id==="0at"?-.602:t.id==="0tank"?.204:t.id==="0arty"?-1.534:t.id==="0inf"?.055:t.miner?.54:t.fly?.22:t.id==="1mech"||t.id==="2runner"?-.11:Oe.rig?.23:.48;let o=new ti().setFromObject(Oe),a=o.max.y,l=Math.max(o.max.z-o.min.z,o.max.x-o.min.x),c=Math.max(a*1.22,l*(t.id==="0tank"?1.02:.94))*(t.house&&!i?1.12:1),u=ss.userData.key,f=u.shadow.camera,d=c*.93;Object.assign(f,{top:d,bottom:-d,left:-d,right:d,near:.1,far:25}),u.shadow.normalBias=.0028*c,f.updateProjectionMatrix(),Ei.children[3].scale.setScalar(Oe.rig?.63:1.12),Ei.visible=!t.fly,Ei.scale.setScalar(c*.916),Ei.position.y=t.fly?-.28*c:Math.min(0,o.min.y);for(let q=1;q<=2;q++)Ei.children[q].material.color.setHex(It[t.side].color);n.replaceChildren(Zi);let h=["0camp","0plant","0tower"].includes(t.id)?.246:t.id==="0tank"?.146:t.id==="0arty"?.142:t.miner?.19:t.fly?-.44:t.house&&!i?.49:Oe.rig?.145:.36,p=t.id==="0plant"?.896:t.id==="0arty"?.948:1,m,x=0,g=!1;Zi.onpointerdown=q=>{m={x:q.clientX,y:q.clientY},Zi.setPointerCapture(q.pointerId)},Zi.onpointermove=q=>{m&&(os.rotation.y+=(q.clientX-m.x)*.012,h=tr.clamp(h+(q.clientY-m.y)*.006,t.fly?-.51:.044,1.37),m={x:q.clientX,y:q.clientY})},Zi.onlostpointercapture=()=>{m=null},Zi.onwheel=q=>{q.preventDefault(),p=tr.clamp(p*Math.exp(-q.deltaY*.0018),.75,y?2.74:2.3)},Zi.onkeydown=q=>{["ArrowLeft","ArrowRight"].includes(q.key)&&(os.rotation.y+=q.key==="ArrowRight"?.24:-.24,q.preventDefault(),q.stopPropagation())};let y=n.parentElement.querySelector("[data-portrait]");y&&(y.onclick=()=>{let q=p<1.79;p=q?2.74:1,h=q?.045:.145,y.textContent=q?"全身":"近看"});let b=n.parentElement.querySelector("[data-profile]");if(b){let q=os.rotation.y,et=0;b.onclick=()=>{et=(et+(t.id==="0at"?2:1))%3,os.rotation.y=[q,Math.PI*.5-.43,-Math.PI*.5-.43][et],b.textContent=["侧面","另一侧","复位"][t.id==="0at"?(3-et)%3:et]}}let v=n.parentElement.querySelector("[data-cargo]"),w=!1,S=-100,_=0;v&&(v.onclick=()=>{w||(S=performance.now()*.001),w=!w,v.textContent=w?"装满":"卸货"});let M=n.parentElement.querySelector("[data-leap],[data-strike]"),E=[];if(t.id==="1drone"||t.id==="1mech")for(let q of[-1,1]){let et=t.fly?Oe:Oe.getObjectByName("cutter"+q),St=new me(N5,U5);St.position.set(t.fly?.365:.892,t.fly?-.23:0,t.fly?.416*q:0),St.scale.setScalar(t.fly?.6:1),et.add(St),E.push(St)}let T=Oe.rig?.bones.weapon?tx(Oe,t.id==="0at"):null,A=-100;M&&(M.onclick=()=>{let q=performance.now()*.001;T&&q<A+.27||(A=q+(T?.42:0))});let R=n.parentElement.querySelector("[data-assemble]"),P=n.parentElement.querySelector("[data-order]"),N="0tank",F=.71,B=!1,O=!0,Y;if(R){let q=document.createElement("label");w1=q,q.className="assemblySlider",q.innerHTML='<b></b><input type="range" min="0" max="1000" step="1" aria-label="装甲车间装配进度"><output></output>',(n.closest(".pairGrid")||n.closest(".showcase")).after(q);let et=q.querySelector("input"),St=q.querySelector("b"),X=q.querySelector("output");et.oninput=()=>{F=Number(et.value)/1e3,O=!1,B=!1,R.textContent=F>=1?"重播":"继续"},Y=()=>{let ut=mt[N].name,gt=(F<.22?"底盘就位":F<.587?"吊装炮塔":F<.69?"解除吊索":F<.825?"收回吊钩":"整车待发")+" · "+Math.round(100*F)+"%";St.textContent!==ut&&(St.textContent=ut),X.textContent!==gt&&(X.textContent=gt,et.setAttribute("aria-valuetext",gt)),et.value=String(Math.round(F*1e3))},R.onclick=()=>{(O||F>=1)&&(F=0,O=!1),B=!B,R.textContent=B?"暂停":"继续"},P.onclick=()=>{N=N==="0tank"?"0arty":"0tank",P.textContent=N==="0tank"?"换自行炮":"换坦克"}}let G=n.parentElement.querySelector("[data-preview]");G&&(G.onclick=()=>{g=!g,G.textContent=g?"静止":Oe.rig||t.miner||t.id==="0tank"||t.id==="0arty"||t.id==="1mech"?"行进":"旋转"});function J(q){if(r!==wh||!n.isConnected||(requestAnimationFrame(J),document.hidden||q-x<30))return;let et=n.clientWidth,St=n.clientHeight;if(!et||!St)return;let X=x?Math.min(.065,(q-x)/1e3):0;x=q,(Zi.width!==Math.floor(et*ar.getPixelRatio())||Zi.height!==Math.floor(St*ar.getPixelRatio()))&&ar.setSize(et,St,!1);let ut=q*.001,ft=ut-A,gt=t.id==="2runner",ht=En.wind+En.flight,kt=gt&&ft<ht,Ne=gt&&ft<ht+.55?Math.sin(Math.PI*ft/(ht+.55))**2:0,qt=et/St,le=Math.max(c*.521,l*.587/qt)*(1+.36*Ne)/p;Object.assign(C0,{left:-le*qt,right:le*qt,bottom:-le,top:le}),C0.updateProjectionMatrix();let Me=t.fly?0:a*(t.id==="0plant"?.434:.49)+.34*Ne+Math.max(0,p-1)*a*(T?.167:.173);if(C0.position.set(Math.cos(.43)*Math.cos(h)*12,Me+Math.sin(h)*12,Math.sin(.43)*Math.cos(h)*12),Ei.visible=!t.fly||h>.07,C0.lookAt(0,Me,0),Oe.rig)fc(Oe,{id:3,type:t.id,walk:g&&!kt,prepare:T&&ft<0?1+ft/.42:0,lastHit:-10,leap:kt?{t:A}:null,landed:gt&&!kt?A+ht:-10,fired:gt||ft<0?-10:A},ut,ut,X);else if(t.id==="0tank"||t.id==="0arty")g&&(_+=X*1.47,u0(Oe,_));else if(t.id==="0truck"){let Q=w?Math.min(1,(ut-S)/1.65):0;g&&!(Q>0&&Q<1)&&(_+=X*1.64),yp(Oe,_,Math.min(1,Math.max(0,1-(Q-.32)*4)),Q)}else t.id==="1mech"?rc(Oe,{id:3,walk:g,fired:A},ut,X,ut):(t.id==="1drone"&&Qf(Oe,{id:3,fired:A},ut,X,ut),!m&&g&&(os.rotation.y+=X*.57));R&&(B&&(F=Math.min(1,F+X/mt[N].time),F>=1&&(B=!1,R.textContent="重播")),Y(),Kf(Oe,{type:N,left:mt[N].time*(1-F)},Lr,!1,e)),T&&T(ft);for(let Q of E)Q.visible=ut-A<.29;for(let Q of Oe.children)Q.name==="radar"&&(Q.rotation.y+=X*.6),Q.name==="rotor"&&(Q.rotation.y+=X*15);Oe.rig?Ei.children[3].material.opacity=1-Math.min(1,Oe.position.y)*.84:Ei.children[3].material.opacity=1,ar.render(ss,C0)}requestAnimationFrame(J)}var ge=n=>document.querySelector(n),O5=n=>[...document.querySelectorAll(n)],ne=(n,t,e="")=>'<button data-action="'+n+'" class="'+e+'">'+t+"</button>";function oa(n){try{return JSON.parse(localStorage.getItem("af3.r13."+n))}catch{return null}}function Ph(n,t){try{return t==null?localStorage.removeItem("af3.r13."+n):localStorage.setItem("af3.r13."+n,JSON.stringify(t)),!0}catch{return!1}}function Tc(n){return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")}var Z=null,ot={},$e=0,_o=2,Cy=!1,bc=!1,Is=oa("mute")||!1,lr,I0=oa("quality")??1,Iy=0,Lh=0,Ah=0,Py="",I1=0,la=!0,Ly=-1,P0=1,Eh=-1,E1=0,Rs=new Set,vo=ge("#hud"),ur=ge("#modal"),vc=ge("#radar"),Dh=new Audio(R0("harbor.m4a")),Nh=new Audio(R0("alarm.m4a"));Dh.loop=!0;Dh.volume=.26;Nh.volume=.47;for(let n of new Set([...It.map(t=>t.atlas),"cover"]))document.body.style.setProperty("--"+n,'url("'+R0(n+".webp")+'")');function Ac(){O5('[data-action="mute"]').forEach(n=>n.textContent=Is?"静音":"声音开"),Is||!Z||ur.open?(Dh.pause(),Nh.pause()):Dh.play().catch(()=>{})}function P1(){Is||(Nh.currentTime=0,Nh.play().catch(()=>{}))}window.addEventListener("pointerdown",()=>{!Is&&window.AudioContext&&(lr??=new AudioContext,lr.resume().catch(()=>{}))});function D0(n,t=.12,e=.035,i=!1){if(!lr||Is)return;let r=lr.currentTime,s=lr.createGain(),o=lr.createOscillator();if(o.type=i?"triangle":"sine",o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(n*.32,r+t),s.gain.setValueAtTime(e,r),s.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(s).connect(lr.destination),o.start(),o.stop(r+t),i){let a=lr.createBuffer(1,Math.ceil(lr.sampleRate*t),lr.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=Math.random()*2-1;let c=lr.createBufferSource(),u=lr.createBiquadFilter();u.frequency.value=n*5,c.buffer=a,c.connect(u).connect(s),c.start()}}var Ps=n=>'<div class="pic" style="background-image:var(--'+It[n.side].atlas+");background-position:"+n.slot%4*100/3+"% "+Math.floor(n.slot/4)*50+'%"></div>';function L1(n){let t=ys[n.gun];return Ps(n)+"<h3>"+n.name+"　<small>"+n.cost+" "+It[n.side].resource+" / "+n.time+" 秒</small></h3><p>"+n.tip+"</p><small>耐久 "+n.hp+(n.power?"　电力 "+(n.power>0?"+":"")+n.power:"")+(n.count>1?"　每批 "+n.count+" 人":"")+"</small><p>"+(t?t.name+" · "+t.damage+" 伤害 / "+t.cd+" 秒 · 射程 "+t.reach+"<br>":"")+(n.id==="2runner"?"飞扑 · "+En.damage+" 基础伤害 · 蓄势 "+En.wind+" 秒 · 冷却 "+En.cooldown+" 秒<br>":"")+"前置　"+(n.needs.map(e=>to(n.side,e)).join(" ＋ ")||"起始核心")+(Z&&$e===n.side&&Jl(n,_n(Z)).length?'<br><span class="alert">尚缺　'+Jl(n,_n(Z)).join("、")+"</span>":"")+"</p>"}function Dy(n){if(!Z||Z.won!==null||$e!==n.side||!Z.started||n.key==="hq")return"";let t=_n(Z),e=Np(t,n),i=t.have.has(n.key),r=t.team.track===n.key;return'<section class="routePanel"><small>本局条件　'+e.filter(s=>s.done).length+" / "+e.length+'</small><div class="branches">'+e.map(s=>{let o=s.item&&o0(Z,t,s.item),a=(s.done?"✓ ":o?"◷ ":"◇ ")+s.name+(!s.done&&o?" "+o.seconds+"s":"");return s.item?ne("info"+s.item.id,a,s.done?"done":""):"<span>"+a+"</span>"}).join("")+"</div>"+(i?"<b>已在战场部署</b>":r?ne("unpin","停止追踪"):ne("track"+n.id,"追踪"+n.name+"　→","gold"))+"</section>"}function Rh(n){n&&(ji([n]),Yi(n))}function Ny(){ai();let n=Fp(Z);if(n.job)return Rh(vi(Z,n.job.unit));if(n.post){Yi(n.post),n.post.name&&rn("选中地面部队，点击"+n.post.name+"金圈并守满 6 秒");return}if(n.skill)return L0("skill");if(n.reason&&n.d)return Ch($e,n.d.id);n.d&&N1(n.d)}function B5(){let n=_n(Z),t=Ql(Z,n);if(!t)return;let e=t.origin?.name,i=t.wait>0&&t.wait<=25?"尸潮预警　"+t.wait+" 秒":"拦截尸潮",r=e?t.origin.name+"已被感染群落占领。":"敌方目前从东岸感染源增援。";as(i,'<div class="brief"><div class="theater"><canvas width="640" height="440" id="board"></canvas><div><i></i>我军　<i></i>敌军　<i></i>聚集区</div></div><section><small>断潮港　 /　防守方案</small><h3>01　守住桥口</h3><p>'+t.text+"</p>"+ne("intercept",t.action,"gold")+"<h3>02　切断兵源</h3><p>"+r+"派地面部队夺取"+t.station.name+"，独守 6 秒。"+(e?"占领后，尚未出现的援兵会中断。":"守住据点，迫使尸群从对岸出发。")+"</p>"+ne("outpost","定位"+t.station.name)+ne("close","返回战场")+"</section></div>",!0),q2(ge("#board").getContext("2d"),Z,t)}function k5(){let n=_n(Z),t=Ql(Z,n);if(Es(),!t)return;if(!n.on)return Ny();let e=n.list.find(o=>o.type===t.tower?.id&&Fe(o));if(t.line&&e)return Rh(e),L0("standby");if(e&&$e===1&&n.supply-n.load>=18)return Rh(e);let i=e?$e===1?mt["1grid"]:mt["0plant"]:t.tower;if(!i)return Yi(Le[0]);let r=o0(Z,n,i);if(r)return Rh(vi(Z,r.unit));let s=Yr(Z,0,i,n);if(!s)return N1(i);Up(Z,i)?rn("已追踪"+i.name+" · "+s):rn(s)}function Uy(){let n=Z.teams[0],t=Object.entries(n.first||{}).filter(([e])=>mt[$e+e]||e==="post");return t.length?'<details class="timeline"><summary>本局进度　'+t.length+" 项</summary><ol>"+t.map(([e,i])=>"<li><time>"+Tc(i)+"</time>　"+(e==="post"?"首次占站":mt[$e+e].name)+"</li>").join("")+"</ol></details>":""}function z5(n,t,e){let i=It[$e],r=ot.plan,s=t.title,o=t.body,a="",l=t.pin?"追踪　"+t.pin.name:"下一步",c=Z.teams[1],u=Z.started&&It[c.side].swarm&&Jo(Z)<=25;if(!Z.started)l="部署　/　01";else if(r)l="选址　/　"+r.name,s="确认建造位置",o="点战场放置，或用下方推荐位置。红色区域无法施工。",r.id==="1tower"&&(o="8 格内连线可联动。完工后剩余 "+(n.supply-n.load+r.power)+" 电力，放电需要 18。");else if(ot.skill||ot.go||ot.boxMode)l="战术指令",s=ot.skill?ot.skill==="standby"?"预设火带":ot.skill==="line"?"燃烧封锁":i.skill:ot.go?"指定进攻路线":"框选部队",o=ot.skill==="standby"?"在桥口点选火带位置。3 个可见地面敌人进入虚线区后自动开火。":ot.skill==="line"?"点击机枪堡圈内地面。火带垂直于炮塔射击方向。":ot.skill?i.tip:ot.go?"点击战场或小地图，部队沿途交战。":"拖动方框，松开选中。";else if(u&&!t.emergency){let h=Ql(Z,n);l="警报　/　"+(h.origin?.name||"东岸"),s="拦截尸潮",o=h.text,a=ne("defense","看方案")}else t.action&&(a=ne("next",t.action));t.pin&&!e&&!u&&(a+=ne("unpin","取消追踪"));let f=t.needs?.filter(h=>h.done&&t.d?.needs.includes(h.key))||[],d=!e&&!u&&f.length>=2&&!t.busy&&!t.reason?'<div class="requisites">'+f.map(h=>"<em>✓ "+h.name+"</em>").join("")+"</div>":"";As("#guide",'<div class="directive"><div><small>'+l+"</small><b>"+s+"</b></div><div>"+a+"</div></div><span>"+o+"</span>"+d),ge("#guide").classList.toggle("urgent",!!t.emergency||!!u&&!e)}function D1(){ge("#teams").innerHTML=It.map((n,t)=>'<button data-action="side'+t+'" style="--hue:'+n.hue+'" class="faction '+($e===t?"on":"")+'">'+Ps(mt[t+n.portrait])+"<div><b>"+n.name+"</b><br><span>"+n.tag+"</span></div><small>"+n.code+"</small></button>").join(""),_o===$e&&(_o=$e===2?0:2),ge("#rival").innerHTML=It.map((n,t)=>t===$e?"":'<option value="'+t+'" '+(_o===t?"selected":"")+">"+n.name+"</option>").join(""),ge("#resume").hidden=!oa("auto")&&!oa("manual"),Ac()}ge("#rival").onchange=n=>_o=+n.target.value;function as(n,t,e=!1){Th(),ur.className=e?"wide":"",ur.innerHTML="<header><h2>"+n+"</h2>"+ne("close","×")+"</header>"+t,ur.open||ur.showModal(),Rs.clear(),Ac(),ge("#tip").hidden=!0}function Es(){Th(),ur.close(),Ac(),Lh=performance.now(),la=!0}var wc=!1;function Sc(n,t=0,e=n==="0hq"||n==="2hq"){let i=mt[n],r=ge("#detail .showroom"),s=ge("#detail [data-action=preview]");wc=!0,s&&(s.textContent="查看原画"),r.innerHTML='<div class="shelf">模型载入中…</div><div class="tools">'+(i.key==="hq"?ne("toggleBase",e?"展开后":"展开前"):"")+(["0inf","0at"].includes(i.id)?"<button data-portrait>近看</button><button data-profile>侧面</button><button data-strike>开火</button>":"")+(["0tank","0arty"].includes(i.id)?"<button data-profile>侧面</button>":"")+(n==="0plant"&&!t?"<button data-assemble>装配</button><button data-order>换自行炮</button>":"")+(i.miner?"<button data-cargo>卸货</button>":"")+(i.house&&!e?ne("damaged",t?"修复":"重损"):"")+"<button data-preview>"+(i.id==="0tank"||i.id==="0arty"||i.id==="0truck"||i.id==="1mech"||i.body==="inf"||i.side===2&&(!i.house||e)?"行进":"旋转")+"</button>"+(n==="2runner"?"<button data-leap>扑击</button>":i.id==="1mech"||i.id==="1drone"?"<button data-strike>开火</button>":i.side===2&&!i.house?"<button data-strike>攻击</button>":"")+"<small>拖动查看</small></div>",r.dataset.damage=String(t),r.dataset.initial=String(e),Ry(r.firstElementChild,i,t,e).catch(()=>{r.isConnected&&(r.innerHTML="<p>当前设备无法预览模型。</p>")})}function G5(n){let t=mt[n],e=qr[t.side],i=e.findIndex(r=>r.id===n);wc=!0,as(t.name+"　 /　"+It[t.side].name,'<nav class="pairNav">'+ne("info"+n,"‹ 返回档案")+"<div>"+ne("pair"+e[(i+e.length-1)%e.length].id,"上一项")+"<small>"+String(i+1).padStart(2,"0")+" / "+e.length+"</small>"+ne("pair"+e[(i+1)%e.length].id,"下一项")+'</div></nav><section id="detail" class="paired"><div class="pairGrid"><div class="board">'+Ps(t)+'<b>原画</b></div><div class="showcase" data-unit="'+n+'"><div class="showroom"></div><b>实机模型</b></div></div>'+L1(t).slice(Ps(t).length)+Dy(t)+"</section>",!0),Sc(n)}function Ch(n=$e,t=n+"hq",e=!1){wc=!1,as("作战档案",It.map((i,r)=>ne("atlas"+r,i.name,r===n?"on":"")).join("")+"<p>"+It[n].tag+"　 /　"+It[n].skill+" · "+It[n].tip+'</p><div class="catalog"><div class="gallery">'+qr[n].map(i=>ne("info"+i.id,Ps(i)+"<b>"+i.name+"</b>",i.id===t?"on":"")).join("")+'</div><section id="detail"><div data-unit="'+t+'" class="showcase">'+ne("pair"+t,"并排对照","pairOpen")+ne("preview","查看实机模型")+'<div class="showroom">'+Ps(mt[t])+"</div></div>"+L1(mt[t]).slice(Ps(mt[t]).length)+Dy(mt[t])+"</section></div><p>占领北站或南站需要地面战斗单位驻守 6 秒，可增加收入并扩展建造范围。摧毁对岸核心即胜利。</p>"+ne("close",Z?"返回战场":"返回部署"),!0),e&&Sc(t)}function ai(){ot.plan=null,ot.skill=!1,ot.boxMode=!1,ot.go=!1,ot.box=null,ot.cursor=null,la=!0}function ji(n){ai(),ot.roster=null,ot.role=null,ot.hoverRole=null,ot.ids=[...new Set(n.map(t=>t.id))],D0(490,.082,.017)}var cr=()=>ot.ids.map(n=>vi(Z,n)).filter(n=>n&&n.hp>0);function rn(n){Py=n,I1=performance.now()+2450,la=!0}function aa(n="auto"){if(!Z||Z.won!==null)return!1;Z.view=Ty();let t=Ph(n,Z);return t||rn("存储不可用，无法保存战局"),t}function Fy(){return["auto","manual"].map(n=>{let t=oa(n);return t?.version===3?ne("load"+n,(n==="auto"?"自动":"手动")+" · "+It[t.teams[0].side].name+" "+Tc(t.clock)):""}).join("")}function Mc(){!Z||Z.won!==null||(aa(),as("战局暂停　"+Tc(Z.clock),"<p>地面点击为沿途交战，右键强制移动。点敌人集火，点己方设施再点地面设集结点。拖框选兵，拖空白平移可用右键或触控。Shift 追加，Ctrl + 数字编队，数字调用。方向键平移，滚轮缩放，空格定位警报。</p>"+ne("close","继续战斗","gold")+ne("save","手动存档")+ne("atlas","作战档案")+(Z.started&&It[_o].swarm?ne("defense","尸潮防守"):"")+Uy()+"<p>读取进度</p>"+Fy()+"<p>显示与节奏</p>"+ne("grade","画质 · "+["流畅","标准","高"][I0])+ne("rate","速度 × "+P0)+ne("mute",Is?"静音":"声音开")+"<hr>"+ne("restart","重新开始")+ne("menu","返回部署")))}function R1(){Ph("auto",null);let n=Z.teams[0];as(Z.won?"行动成功":"核心失守","<p>"+It[n.side].name+"　 /　"+Tc(Z.clock)+"　击毁 "+n.kills+"　损失 "+n.deaths+"</p><p>"+(It[n.side].summary?.(n)??It[n.side].resource+"收入 "+Math.floor(n.income))+"</p>"+Uy()+ne("again","再战一次","gold")+ne("menu","返回部署")+ne("review","查看战场"))}function Oy(){aa(),Z=null,Es(),ge("#battle").hidden=!0,ge("#menu").hidden=!1,D1()}async function T1(n){if(!bc){bc=!0,Es(),ge("#error").textContent="正在装载断潮港…";try{Cy||(await by(),v1(I0),Cy=!0),Z=n,$e=Z.teams[0].side,_o=Z.teams[1].side,ge("#menu").hidden=!0,ge("#battle").hidden=!1,ge("#error").textContent="",document.body.style.setProperty("--hue",It[$e].hue),ot={ids:[],marker:null},ai(),Eh=-1,E1=Z.clock,P0=1,Ah=0,I1=0,Ay(n),ji([Gi(Z)]),C1(),S1(Z,ot,performance.now()/1e3),Lh=performance.now(),Ey(n),aa(),Ac()}catch(t){console.error(t),Oy(),ge("#error").innerHTML='战区加载失败，请确认浏览器支持 WebGL 2。<a href="https://outbreak.mission-july.com/classic/">打开经典版</a>'}finally{bc=!1}}}function N1(n){let t=Yr(Z,0,n);if(t)return rn(t);if(n.house)ai(),ot.plan=n,ot.cursor=Zl(Z,0,n),ot.cursor&&(Math.abs(ot.cursor.x-dt.x)>dt.dx-2||Math.abs(ot.cursor.y-dt.y)>dt.dy-2)&&Yi(ot.cursor);else{let e=qo(Z,0,n,ot.ids[0]);if(e)return rn(e);let i=vi(Z,Z.teams[0].lastFactory);i&&ji([i]),rn(n.name+" 已加入队列"),D0(810,.15)}la=!0}function By(n){if(!ot.plan||!n)return;let t=qf(Z,0,ot.plan,n);if(t){rn(t),ot.cursor=n;return}ji([Z.all.at(-1)]),D0(178,.28,.09,!0),rn("施工开始"),ge("#tip").hidden=!0}function L0(n){if(la=!0,n==="mute"){Is=!Is,Ph("mute",Is),Ac();return}if(n==="close"){if(Z?.won!=null){Es();return}Es();return}if(n.startsWith("side"))return $e=+n.slice(4),D1();if(n.startsWith("pair"))return G5(n.slice(4));if(n==="toggleBase")return Sc(ge("#detail .showcase").dataset.unit,0,ge("#detail .showroom").dataset.initial!=="true");if(n==="preview"||n==="damaged"){let e=ge("#detail .showcase").dataset.unit;return n==="damaged"?Sc(e,Number(ge("#detail .showroom").dataset.damage)?0:2,!1):wc?Ch(mt[e].side,e):Sc(e)}if(n.startsWith("atlas"))return Ch(n.length===5?$e:Number(n.slice(5)));if(n.startsWith("info"))return Ch(mt[n.slice(4)].side,n.slice(4),wc);if(n==="resume")return as("继续作战",Fy());if(n==="start"&&oa("auto"))return as("开始新战局？","<p>将覆盖自动存档。手动存档保持不变。</p>"+ne("new","确认进入","gold")+ne("close","取消"));if(n==="start"||n==="new")return T1(Tp($e,_o,ge("#level").selectedIndex));if(n.startsWith("load")){let e=oa(n.slice(4));if(e?.version===3)try{return T1(W2(e))}catch(i){return as("无法读档",i.message)}return as("无法读档","此存档不可用。")}if(!Z)return;if(Z.won!==null&&!["menu","again","review","pause","home","in","out"].includes(n))return R1();if(n.startsWith("role-")){let e=ot.roster||ot.ids,i=Op(Z,e),r=n.slice(5);r==="all"||r===ot.role?ji([...i.values()].flat()):i.has(r)&&(ji(i.get(r)),ot.roster=e,ot.role=r);return}let t=cr()[0];switch(n){case"defense":return B5();case"intercept":return k5();case"outpost":{let e=Ql(Z);Es(),ai(),e&&(Yi(e.station),rn("地面部队在金圈内独守 6 秒"));return}case"next":return Ny();case"unpin":delete Z.teams[0].track,ur.open&&Es();return;case"pause":return Z.won===null?Mc():R1();case"menu":return Oy();case"save":{let e=aa("manual");Mc(),ur.querySelector("h2").textContent=e?"已保存手动进度":"保存失败";break}case"restart":return as("确认重新开始？","<p>将替换当前战局和自动存档。</p>"+ne("again","重新部署","gold")+ne("close","取消"));case"again":return T1(Tp($e,_o,Z.difficulty));case"review":Es();return;case"grade":return I0=(I0+1)%3,v1(I0),Ph("quality",I0),Mc();case"rate":return P0=P0===1?1.5:P0===1.5?.75:1,Mc();case"deploy":D2(Z)&&(D0(126,.47,.16,!0),Yi(Le[0]),aa());break;case"home":Yi(Gi(Z)||Le[0]);break;case"all":ji(br(Z)),ot.ids.length||rn("暂无作战部队");break;case"box":ai(),ot.boxMode=!0;break;case"go":if(cr().some(e=>yt(e).speed)||ji(br(Z)),!ot.ids.length)return rn("需要先生产作战单位");ai(),ot.go=!0;break;case"cry":{let e=Ip(Z,0,t);e?rn(e):(P1(),rn("已解除范围内减速 · 奔袭 4 秒"));return}case"hold":case"stop":yi(Z,cr(),n),rn(n==="stop"?"已停止":"原地驻守");break;case"in":case"out":Sh(n==="in"?1.24:.806);break;case"danger":Yi(Z.danger||Z.posts[1]);break;case"cancel":ai();break;case"auto":{let e=Zl(Z,0,ot.plan);e?By(e):rn("推荐位置已满，请在战场空地选址");break}case"repair":t&&(t.repair=!t.repair);break;case"sell":t&&(N2(Z,t),ji([]));break;case"disarm":delete Z.teams[0].ambush,rn("预设已解除，未消耗燃烧弹");return;case"standby":case"line":if(Z.teams[0].lineReady>Z.clock)return rn("燃烧弹尚未补充");if(!_n(Z).on)return rn("先恢复电网");ai(),ot.skill=n;break;case"skill":ai(),ot.skill=!0;break;default:if(n.startsWith("track")){let e=mt[n.slice(5)];Up(Z,e)&&(Es(),ai(),rn("追踪目标 · "+e.name));return}n.startsWith("buy")&&N1(mt[n.slice(3)]),n.startsWith("refund")&&t&&Ep(Z,t,+n.slice(6))}}document.addEventListener("click",n=>{let t=n.target.closest("[data-action]");t&&!bc&&L0(t.dataset.action)});ur.addEventListener("cancel",n=>{n.preventDefault(),L0("close")});function As(n,t){let e=ge(n);e._html!==t&&(e.innerHTML=t,e._html=t)}function C1(){let n=_n(Z),t=n.team,e=Z.teams[1],i=It[$e],r=Fp(Z,n),s=cr()[0],o=ot.skill||ot.plan||ot.go||ot.boxMode,a=w=>"<b>"+w+"</b>";As("#metrics",M2(n).map(w=>'<span class="'+(w.alert?"alert":"")+'">'+w.name+" "+a(w.value)+(w.max==null?"":"/"+w.max)+"</span>").join("")+"<span>"+Tc(Z.clock)+"</span>"),As("#identity","<b>"+i.name+"</b><small>"+i.code+" / 07</small>"),z5(n,r,o);let l=Z.started?qr[$e].filter(w=>$l(w,n)):[mt[$e+"hq"]],c=l.map(w=>{let S=o0(Z,n,w),_=S?.count||0,M=S?.remaining||0,E=Yr(Z,0,w,n),T=!Z.started;return'<button data-id="'+w.id+'" data-action="'+(T?"deploy":"buy"+w.id)+'" class="card '+(T?"big on":(E?"dim ":"")+(r.d===w&&!r.busy?"on":""))+'">'+Ps(w)+'<div class="text">'+(T?i.deploy:w.name)+"<small><span>"+(T?"开始行动　→":"◆ "+w.cost)+"</span><span>"+w.time+"s</span></small></div>"+(_?"<i>× "+_+" · "+(vi(Z,S.unit)?.q[0]?.blocked?"受阻":S.seconds+"s")+'</i><u style="width:'+Math.round((1-M/w.time)*100)+'%"></u>':r.d===w&&!T?"<i>下一步</i>":"")+"</button>"}).join("");!l.length&&Z.started&&Gi(Z)&&(c="<p>核心正在展开 · "+Math.ceil(Gi(Z).build)+" 秒</p>");let u=ge("#cards").dataset.next!==r.d?.id,f=ge("#cards"),d=l.map(w=>w.id).join();if(!l.length||f.dataset.batch!==d)f.dataset.batch=d,As("#cards",c);else if(f._html!==c){let w=document.createElement("template");w.innerHTML=c;for(let[S,_]of Array.from(f.children).entries()){let M=w.content.children[S];_.className=M.className,_.innerHTML!==M.innerHTML&&_.replaceChildren(...M.childNodes)}f._html=c}if(u&&r.d){ge("#cards").dataset.next=r.d.id;let w=ge("#cards .on");w&&w.scrollIntoView({block:"nearest",inline:"nearest"})}let h="";if(Z.started&&Fe(Gi(Z))&&!ot.plan&&!o&&l.length<=3&&innerHeight>620&&innerWidth>950&&(h='<div class="tactics"><small>战术提示</small><p>'+(["点建筑卡后在空地放置，或选推荐位置。尽快造出第一辆矿车，再守住基地东侧的路口。","用富余电力制造算力，保持供电可让部队脱战回盾。用无人机越过河道。","让行尸驻留南站 6 秒，夺取前线兵源。狂躁达到 60 后，从离目标最近的巢区发起奔袭。"][$e]||i.tag)+"</p></div>"),s){let w=yt(s);if(h+=cr().length>1?"已选择 "+cr().length+" 个单位":(s.sleep?i.seed:w.name)+"　"+Math.ceil(s.hp)+" / "+s.max+(s.shield?"　盾 "+Math.ceil(s.shield):""),w.miner&&cr().length===1&&(h+="<br>"+(s.dump?"卸货中":s.cargo?"满载返程":s.work?"装矿中 · "+Math.floor(gp(s)*100)+"%":"空载采集")),s.type==="2howl"&&cr().length===1){let S=Yf(Z,s);h+="<br>"+(Ze(Z,s)?"尖啸失能":"覆盖 "+S.length+" · 减速 "+S.filter(_=>_.chill>0).length)+ne("cry",s.nextCry>Z.clock?"恢复 "+Math.ceil(s.nextCry-Z.clock)+" 秒":"破冰奔袭 · 20 狂躁","gold")}s.type==="2runner"&&cr().length===1&&(h+="<br>飞扑 · "+(s.leap?"已锁定落点":s.chill>0||Ze(Z,s)?"受阻":s.hold?"驻守中":s.nextLeap>Z.clock?Math.ceil(s.nextLeap-Z.clock)+" 秒":"就绪")),w.house&&Fe(s)&&(s.type==="1tower"&&(h+="<br>"+(Cp(Z,n,s)?"双塔联动":"过载放电")+" · "+(n.supply-n.load<18?"需要 18 余电":s.discharge>Z.clock?Math.ceil(s.discharge-Z.clock)+" 秒":"就绪")),s.type==="0tower"&&!n.have.has("plant")&&(h+="<br>装甲车间解锁燃烧封锁"),s.hp<s.max&&(h+=ne("repair",s.repair?"停止修理":"维修")),w.key!=="hq"&&(h+=ne("sell","拆除"))),s.q.length&&(h+="<br>"+(s.q[0]?.blocked?"出口受阻，请移开车间周围的部队<br>":"")+s.q.map((S,_)=>ne("refund"+_,"× "+mt[S.type].name)).join("")),s.build&&w.key!=="hq"&&(h+=ne("sell","取消施工"))}if(ot.roster||ot.ids.length>1){let w=Op(Z,ot.roster||ot.ids);if(w.size>1||ot.roster&&w.size){let S=[...w.values()].reduce((E,T)=>E+T.length,0),_=ot.role?mt[ot.role].name+" · "+(w.get(ot.role)?.length||0):"已选 "+S+" 个单位",M=[...w].map(([E,T])=>{let A=mt[E];return'<button data-action="role-'+E+'" aria-pressed="'+(E===ot.role)+'" title="单选'+A.name+'">'+Ps(A)+"<span>"+A.name+"</span><b>"+T.length+"</b></button>"}).join("");h='<div class="squadHead"><b>'+_+"</b>"+(ot.role?ne("role-all","选回全队 "+S):"<span>点头像单选兵种</span>")+'</div><div class="squad">'+M+"</div>"+(ot.role&&s&&cr().length===1?h:"")}}As("#focus",h),ot.hoverRole=ge("#focus .squad button:hover")?.dataset.action.slice(5);let p=$e===0&&n.have.has("plant")&&n.have.has("tower");As("#orders",(ot.plan?ne("auto","推荐位置建造","gold"):"")+(ot.skill==="line"?ne("standby","改为预设"):ot.skill==="standby"?ne("line","改为手动"):"")+(t.ambush&&!o?ne("disarm","撤伏"):"")+(o?ne("cancel","取消"):(n.have.has(i.requires)?ne("skill",i.skill+(t.ability>Z.clock?" "+Math.ceil(t.ability-Z.clock)+"s":i.skillCost?" "+i.skillCost:""),"on"):"")+(p?ne("line","燃烧封锁"+(t.lineReady>Z.clock?" "+Math.ceil(t.lineReady-Z.clock)+"s":""),t.lineReady>Z.clock?"":"fire-order"):"")+ne("atlas","档案")));let m=Kl(Z,1,Le[0]),x=It[e.side].swarm,g=x?Jo(Z):Math.ceil(e.attack-Z.clock),y=!Z.started||Z.won!==null?"":g<=25&&g>0?(x?(m?.name||"东岸")+" · 第 "+(e.waves+1)+" 波尸潮":"敌军即将出击")+"　"+g+" 秒":x&&g<=0?(m?.name||"东岸")+"尸潮正在集结":"";g>25&&(Eh=-1),Z.started&&x&&g<=18&&Eh!==e.waves&&(Eh=e.waves,m&&(Z.danger=rt(m.x,m.y)),P1());let b=x&&Z.started&&g<=25&&Z.won===null;ge("#warning").dataset.action=b?"defense":"danger";let v=Z.logs.find(w=>w.warn&&Z.clock-w.t<6);As("#warning",b?y+"　防守方案 ›":v?.text||y),As("#hint",performance.now()<I1?Py:ot.plan?"点空地放置 · "+ot.plan.name:ot.skill?ot.skill==="standby"?"预设火带 · 3 个敌人进入虚线区时开火":ot.skill==="line"?"点击机枪堡圈内 · 横向燃烧 6.5 秒":"指定目标 · "+i.skill:ot.go?"点击战场或小地图进攻":ot.boxMode?"拖框选择部队":Z.started?"":"点击「"+i.deploy+"」开始　·　现在可自由观察"),As("#messages",Z.logs.filter(w=>!w.warn&&Z.clock-w.t<5).slice(0,2).map(w=>"<div>"+w.text+"</div>").join("")),la=!1,Ly=Iy}ge("#cards").addEventListener("pointerover",n=>{let t=n.target.closest("[data-id]");if(!t||n.pointerType==="touch")return;let e=mt[t.dataset.id],i=Yr(Z,0,e);ge("#tip").innerHTML=L1(e)+(i&&Z.started?'<p class="alert">'+i+"</p>":""),ge("#tip").hidden=!1});ge("#cards").onpointerleave=()=>ge("#tip").hidden=!0;ge("#cards").onclick=()=>ge("#tip").hidden=!0;function Ec(n,t=vo){let e=t.getBoundingClientRect();return rt(n.clientX-e.left,n.clientY-e.top)}var Cs=new Map,oi,Ih,A1;function ky(n,t=!1,e=!1,i=!1){let r=i?n:Ts(n),s=i?null:wy(Z,n),o=cr();if(t&&(ot.plan||ot.skill||ot.boxMode||ot.go))return ai();if(Z.won===null){if(ot.plan)return By(r);if(ot.skill){let a=ot.skill==="line"||ot.skill==="standby"?G2(Z,0,r,ot.skill==="standby"):i0(Z,0,r);if(!a&&ot.skill==="standby"&&rn("火带已预设 · 等待敌群"),a)return rn(a);It[$e].swarm&&P1(),ai()}else if(!t&&s&&!s.team&&!ot.go){let a=A1?.id===s.id&&performance.now()-A1.time<345;A1={id:s.id,time:performance.now()},ji(a?jo(Z).filter(l=>l.type===s.type):e?[...o,s]:[s]);return}else if(o.length&&Z.started){let a=s?.team===1?s:null;yi(Z,o,a?"focus":t?"move":"attack",a||r,a,e),D0(330,.1),ai()}else{ji([]);return}ot.marker={...r,t:performance.now()/1e3}}}vo.oncontextmenu=n=>n.preventDefault();vo.onpointerdown=n=>{n.isTrusted&&vo.setPointerCapture(n.pointerId);let t=Ec(n);if(Cs.set(n.pointerId,t),Cs.size===2){Ih=Ct(...Cs.values()),oi=null,ot.box=null;return}oi={a:t,last:t,pan:!ot.boxMode&&(n.pointerType==="touch"||n.button!==0||n.altKey),right:n.button===2}};vo.onpointermove=n=>{let t=Ec(n);if(Cs.has(n.pointerId)&&Cs.set(n.pointerId,t),Cs.size===2){let[e,i]=Cs.values(),r=Ct(e,i);r&&Ih&&Sh(r/Ih,rt((e.x+i.x)/2,(e.y+i.y)/2)),Ih=r;return}if((ot.plan||ot.skill)&&(ot.cursor=Ts(t)),!(!oi||Ct(oi.a,t)<6&&!oi.moved)){if(oi.moved=!0,oi.pan){let e=Ts(oi.last),i=Ts(t);Yi(rt(dt.x+e.x-i.x,dt.y+e.y-i.y))}else ot.box={a:oi.a,b:t};oi.last=t}};vo.onpointerup=n=>{if(Cs.delete(n.pointerId),!!oi){if(ot.box){let{a:t,b:e}=ot.box,i=jo(Z).filter(r=>{let s=Kt(r,yt(r).fly?2:.5);return!yt(r).house&&(s.x-t.x)*(s.x-e.x)<=0&&(s.y-t.y)*(s.y-e.y)<=0});ji(n.shiftKey?cr().concat(i):i)}else oi.moved||ky(Ec(n),oi.right,n.shiftKey);oi=null}};vo.onpointercancel=n=>{Cs.delete(n.pointerId),oi=null,ot.box=null};vo.onwheel=n=>{n.preventDefault(),Sh(Math.exp(-n.deltaY*.0016),Ec(n))};vc.oncontextmenu=n=>n.preventDefault();vc.onpointerdown=n=>{let t=Ec(n,vc),e=rt(t.x/vc.clientWidth*64,t.y/vc.clientHeight*44);ot.skill||ot.go||n.button===2?ky(e,n.button===2,n.shiftKey,!0):Yi(e)};window.addEventListener("keydown",n=>{if(!Z||ur.open)return;let t=n.key.toLowerCase();if(t==="escape"){ot.plan||ot.go||ot.skill||ot.boxMode?ai():L0("pause");return}if(t.startsWith("arrow")){n.preventDefault(),Rs.add(t);return}if(n.repeat)return;if(/^\d$/.test(t)){n.preventDefault(),n.ctrlKey||n.metaKey?(Z.groups[t]=ot.ids.slice(),rn("已保存编队 "+t)):ji((Z.groups[t]||[]).map(i=>vi(Z,i)).filter(Boolean));return}if(t===" "&&n.target.matches?.("button:focus-visible"))return;let e={f:"all",h:"home",a:"go",g:"hold",s:"stop"," ":"danger","=":"in","-":"out",p:"pause"}[t];e&&(n.preventDefault(),L0(e))});window.onkeyup=n=>Rs.delete(n.key.toLowerCase());window.onblur=()=>Rs.clear();document.addEventListener("visibilitychange",()=>{document.hidden&&Z?.won===null&&!ur.open&&Mc()});window.addEventListener("pagehide",()=>aa());function zy(n){requestAnimationFrame(zy),Iy=n;let t=Math.min(.16,(n-Lh)/1e3);if(Lh=n,!Z||ur.open||document.hidden||bc)return;let e=t*665;if(Rs.size&&Sy(e*(Rs.has("arrowright")-Rs.has("arrowleft")),e*(Rs.has("arrowdown")-Rs.has("arrowup"))),Z.won===null){for(Ah+=t*P0;Ah>=.05;)H2(Z),Ah-=.05,Z.frame&&Z.frame%300===0&&Z.won===null&&aa();Z.won!==null&&(C1(),R1());let i=Z.fx.find(r=>r.t>E1&&Z.known[Ie(r)]===2);if(i){let r=["blast","missile","shell","lob"].includes(i.kind);D0(r?122:i.kind==="bite"?207:i.kind==="spawn"?830:520,r?.34:.127,r?.11:.031,i.kind!=="spawn"),E1=Z.clock}}(la||n-Ly>210)&&C1(),S1(Z,ot,n/1e3)}D1();requestAnimationFrame(zy);})();
