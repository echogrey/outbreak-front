(()=>{var Zm=0,Fd=1,jm=2;var bs=1,Jm=2,t0=3,$s=0,zn=1,yi=2,Oo=0,e0=1,n0=2,Od=3,Bd=4,$m=5;var Bo=100,Km=101,Qm=102,tg=103,eg=104,ng=200,ig=201,rg=202,sg=203,kd=204,zd=205,og=206,ag=207,lg=208,cg=209,fg=210,ug=211,hg=212,dg=213,pg=214,Sf=0,wf=1,Tf=2,Da=3,Af=4,Ef=5,Rf=6,Cf=7,ru=0,mg=1,gg=2,qr=0,Gd=1,Vd=2,Hd=3,ko=4,Wd=5,Xd=6,qd=7,wd="attached",xg="detached",Yd=300,Ss=301,Ks=302,zl=303,Gl=304,Hs=1e3,Vr=1001,If=1002,rn=1003,su=1004;var Zd=1005;var Bn=1006,yg=1007;var zo=1008,jd=1008,_i=1009,Jd=1010,$d=1011,i0=1012,ou=1013,br=1014,Jn=1015,Sr=1016,au=1017,lu=1018,Go=1020,Kd=35902,Qd=35899,tp=1021,ep=1022,vi=1023,Wr=1026,Yr=1027,cu=1028,fu=1029,Qs=1030,uu=1031;var hu=1033,Vl=33776,Hl=33777,Wl=33778,Xl=33779,du=35840,pu=35841,mu=35842,gu=35843,xu=36196,yu=37492,_u=37496,vu=37488,Mu=37489,ql=37490,bu=37491,Su=37808,wu=37809,Tu=37810,Au=37811,Eu=37812,Ru=37813,Cu=37814,Iu=37815,Pu=37816,Lu=37817,Du=37818,Nu=37819,Uu=37820,Fu=37821,Ou=36492,Bu=36494,ku=36495,zu=36283,Gu=36284,Yl=36285,Vu=36286;var ll=2300,Pf=2301,Mf=2302,Td=2303,Ad=2400,Ed=2401,Rd=2402;var _g=3200;var Zl=0,vg=1,Bi="",ln="srgb",cl="srgb-linear",fl="linear",Fe="srgb";var bf=7680;var Mg=519,bg=512,Sg=513,wg=514,np=515,Tg=516,Ag=517,ip=518,rp=519,sp=35044,Vo=35048;var op="300 es",Ki=2e3,Na=2001;function e_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var n_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(n_.Float16Array=Float16Array);function i_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ul(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Eg(){let n=ul("canvas");return n.style.display="block",n}var em={},Ua=null;function hl(...n){let t="THREE."+n.shift();Ua?Ua("log",t,...n):console.log(t,...n)}function Rg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=Rg(n);let t="THREE."+n.shift();if(Ua)Ua("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=Rg(n);let t="THREE."+n.shift();if(Ua)Ua("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hr(...n){let t=n.join(" ");t in em||(em[t]=!0,$t(...n))}function Cg(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Ig={[Sf]:Sf,[Tf]:Rf,[Af]:Af,[Da]:Ef,[wf]:wf,[Rf]:Tf,[Cf]:Cf,[Ef]:Da},Xr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nm=1234567,rl=Math.PI/180,Fa=180/Math.PI;function Zr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function ap(n,t){return(n%t+t)%t}function r_(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function s_(n,t,e){return n!==t?(e-n)/(t-n):0}function sl(n,t,e){return(1-e)*n+e*t}function o_(n,t,e,i){return sl(n,t,1-Math.exp(-e*i))}function a_(n,t=1){return t-Math.abs(ap(n,t*2)-t)}function l_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function c_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function f_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function u_(n,t){return n+Math.random()*(t-n)}function h_(n){return n*(.5-Math.random())}function d_(n){n!==void 0&&(nm=n);let t=nm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function p_(n){return n*rl}function m_(n){return n*Fa}function g_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function x_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function jl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function y_(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),f=s((t+i)/2),c=o((t+i)/2),u=s((t-i)/2),h=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*c,l*u,l*h,a*f);break;case"YZY":n.set(l*h,a*c,l*u,a*f);break;case"ZXZ":n.set(l*u,l*h,a*c,a*f);break;case"XZX":n.set(a*c,l*p,l*d,a*f);break;case"YXY":n.set(l*d,a*c,l*p,a*f);break;case"ZYZ":n.set(l*p,l*d,a*c,a*f);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function cp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var er={DEG2RAD:rl,RAD2DEG:Fa,generateUUID:Zr,clamp:pe,euclideanModulo:ap,mapLinear:r_,inverseLerp:s_,lerp:sl,damp:o_,pingpong:a_,smoothstep:l_,smootherstep:c_,randInt:f_,randFloat:u_,randFloatSpread:h_,seededRandom:d_,degToRad:p_,radToDeg:m_,isPowerOfTwo:g_,ceilPowerOfTwo:x_,floorPowerOfTwo:jl,setQuaternionFromProperEuler:y_,normalize:cp,denormalize:lp},st=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],f=i[r+1],c=i[r+2],u=i[r+3],h=s[o+0],d=s[o+1],p=s[o+2],m=s[o+3];if(u!==m||l!==h||f!==d||c!==p){let x=l*h+f*d+c*p+u*m;x<0&&(h=-h,d=-d,p=-p,m=-m,x=-x);let g=1-a;if(x<.9995){let y=Math.acos(x),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+h*a,f=f*g+d*a,c=c*g+p*a,u=u*g+m*a}else{l=l*g+h*a,f=f*g+d*a,c=c*g+p*a,u=u*g+m*a;let y=1/Math.sqrt(l*l+f*f+c*c+u*u);l*=y,f*=y,c*=y,u*=y}}t[e]=l,t[e+1]=f,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],f=i[r+2],c=i[r+3],u=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+c*u+l*d-f*h,t[e+1]=l*p+c*h+f*u-a*d,t[e+2]=f*p+c*d+a*h-l*u,t[e+3]=c*p-a*u-l*h-f*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,f=a(i/2),c=a(r/2),u=a(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*c*u+f*d*p,this._y=f*d*u-h*c*p,this._z=f*c*p+h*d*u,this._w=f*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+f*d*p,this._y=f*d*u-h*c*p,this._z=f*c*p-h*d*u,this._w=f*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-f*d*p,this._y=f*d*u+h*c*p,this._z=f*c*p+h*d*u,this._w=f*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-f*d*p,this._y=f*d*u+h*c*p,this._z=f*c*p-h*d*u,this._w=f*c*u+h*d*p;break;case"YZX":this._x=h*c*u+f*d*p,this._y=f*d*u+h*c*p,this._z=f*c*p-h*d*u,this._w=f*c*u-h*d*p;break;case"XZY":this._x=h*c*u-f*d*p,this._y=f*d*u-h*c*p,this._z=f*c*p+h*d*u,this._w=f*c*u+h*d*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],f=e[2],c=e[6],u=e[10],h=i+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-f)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(c-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+f)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-f)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+f)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,f=e._z,c=e._w;return this._x=i*c+o*a+r*f-s*l,this._y=r*c+o*l+s*a-i*f,this._z=s*c+o*f+i*l-r*a,this._w=o*c-i*a-r*l-s*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let f=Math.acos(a),c=Math.sin(f);l=Math.sin(l*f)/c,e=Math.sin(e*f)/c,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(im.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(im.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,f=2*(o*r-a*i),c=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*f+o*u-a*c,this.y=i+l*c+a*f-s*u,this.z=r+l*u+s*c-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jh.copy(this).projectOnVector(t),this.sub(jh)}reflect(t){return this.sub(jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jh=new N,im=new di,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,s,o,a,l,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,f)}set(t,e,i,r,s,o,a,l,f){let c=this.elements;return c[0]=t,c[1]=r,c[2]=a,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],f=i[1],c=i[4],u=i[7],h=i[2],d=i[5],p=i[8],m=r[0],x=r[3],g=r[6],y=r[1],v=r[4],M=r[7],T=r[2],S=r[5],_=r[8];return s[0]=o*m+a*y+l*T,s[3]=o*x+a*v+l*S,s[6]=o*g+a*M+l*_,s[1]=f*m+c*y+u*T,s[4]=f*x+c*v+u*S,s[7]=f*g+c*M+u*_,s[2]=h*m+d*y+p*T,s[5]=h*x+d*v+p*S,s[8]=h*g+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],f=t[7],c=t[8];return e*o*c-e*a*f-i*s*c+i*a*l+r*s*f-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],f=t[7],c=t[8],u=c*o-a*f,h=a*l-c*s,d=f*s-o*l,p=e*u+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(r*f-c*i)*m,t[2]=(a*i-r*o)*m,t[3]=h*m,t[4]=(c*e-r*l)*m,t[5]=(r*s-a*e)*m,t[6]=d*m,t[7]=(i*l-f*e)*m,t[8]=(o*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),f=Math.sin(s);return this.set(i*l,i*f,-i*(l*o+f*a)+o+t,-r*f,r*l,-r*(-f*o+l*a)+a+e,0,0,1),this}scale(t,e){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jh.makeScale(t,e)),this}rotate(t){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jh.makeRotation(-t)),this}translate(t,e){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jh=new le,rm=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sm=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function __(){let n={enabled:!0,workingColorSpace:cl,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Fe&&(r.r=vs(r.r),r.g=vs(r.g),r.b=vs(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(r.r=La(r.r),r.g=La(r.g),r.b=La(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?fl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cl]:{primaries:t,whitePoint:i,transfer:fl,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:Fe,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Te=__();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function La(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pa,Lf=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pa===void 0&&(pa=ul("canvas")),pa.width=t.width,pa.height=t.height;let r=pa.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=pa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ul("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vs(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},v_=0,Oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($h(r[o].image)):s.push($h(r[o]))}else s=$h(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function $h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var M_=0,Kh=new N,dn=class n extends Xr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vr,r=Vr,s=Bn,o=zo,a=vi,l=_i,f=n.DEFAULT_ANISOTROPY,c=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=Zr(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case Vr:t.x=t.x<0?0:1;break;case If:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case Vr:t.y=t.y<0?0:1;break;case If:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Yd;dn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,f=l[0],c=l[4],u=l[8],h=l[1],d=l[5],p=l[9],m=l[2],x=l[6],g=l[10];if(Math.abs(c-h)<.01&&Math.abs(u-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(f+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(f+1)/2,M=(d+1)/2,T=(g+1)/2,S=(c+h)/4,_=(u+m)/4,b=(p+x)/4;return v>M&&v>T?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=_/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=S/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=b/s),this.set(i,r,s,e),this}let y=Math.sqrt((x-p)*(x-p)+(u-m)*(u-m)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-m)/y,this.z=(h-c)/y,this.w=Math.acos((f+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Df=class extends Xr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new dn({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Oa(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Df{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dl=class extends dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nf=class extends dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,s,o,a,l,f,c,u,h,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,f,c,u,h,d,p,m,x)}set(t,e,i,r,s,o,a,l,f,c,u,h,d,p,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=f,g[6]=c,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/ma.setFromMatrixColumn(t,0).length(),s=1/ma.setFromMatrixColumn(t,1).length(),o=1/ma.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),f=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=o*c,d=o*u,p=a*c,m=a*u;e[0]=l*c,e[4]=-l*u,e[8]=f,e[1]=d+p*f,e[5]=h-m*f,e[9]=-a*l,e[2]=m-h*f,e[6]=p+d*f,e[10]=o*l}else if(t.order==="YXZ"){let h=l*c,d=l*u,p=f*c,m=f*u;e[0]=h+m*a,e[4]=p*a-d,e[8]=o*f,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=m+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*c,d=l*u,p=f*c,m=f*u;e[0]=h-m*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=m-h*a,e[2]=-o*f,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*c,d=o*u,p=a*c,m=a*u;e[0]=l*c,e[4]=p*f-d,e[8]=h*f+m,e[1]=l*u,e[5]=m*f+h,e[9]=d*f-p,e[2]=-f,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*f,p=a*l,m=a*f;e[0]=l*c,e[4]=m-h*u,e[8]=p*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-f*c,e[6]=d*u+p,e[10]=h-m*u}else if(t.order==="XZY"){let h=o*l,d=o*f,p=a*l,m=a*f;e[0]=l*c,e[4]=-u,e[8]=f*c,e[1]=h*u+m,e[5]=o*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*c,e[10]=m*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b_,t,S_)}lookAt(t,e,i){let r=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),ks.crossVectors(i,Ii),ks.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),ks.crossVectors(i,Ii)),ks.normalize(),zc.crossVectors(Ii,ks),r[0]=ks.x,r[4]=zc.x,r[8]=Ii.x,r[1]=ks.y,r[5]=zc.y,r[9]=Ii.y,r[2]=ks.z,r[6]=zc.z,r[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],f=i[12],c=i[1],u=i[5],h=i[9],d=i[13],p=i[2],m=i[6],x=i[10],g=i[14],y=i[3],v=i[7],M=i[11],T=i[15],S=r[0],_=r[4],b=r[8],E=r[12],w=r[1],A=r[5],R=r[9],C=r[13],L=r[2],U=r[6],B=r[10],O=r[14],W=r[3],G=r[7],J=r[11],Z=r[15];return s[0]=o*S+a*w+l*L+f*W,s[4]=o*_+a*A+l*U+f*G,s[8]=o*b+a*R+l*B+f*J,s[12]=o*E+a*C+l*O+f*Z,s[1]=c*S+u*w+h*L+d*W,s[5]=c*_+u*A+h*U+d*G,s[9]=c*b+u*R+h*B+d*J,s[13]=c*E+u*C+h*O+d*Z,s[2]=p*S+m*w+x*L+g*W,s[6]=p*_+m*A+x*U+g*G,s[10]=p*b+m*R+x*B+g*J,s[14]=p*E+m*C+x*O+g*Z,s[3]=y*S+v*w+M*L+T*W,s[7]=y*_+v*A+M*U+T*G,s[11]=y*b+v*R+M*B+T*J,s[15]=y*E+v*C+M*O+T*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],f=t[13],c=t[2],u=t[6],h=t[10],d=t[14],p=t[3],m=t[7],x=t[11],g=t[15],y=l*d-f*h,v=a*d-f*u,M=a*h-l*u,T=o*d-f*c,S=o*h-l*c,_=o*u-a*c;return e*(m*y-x*v+g*M)-i*(p*y-x*T+g*S)+r*(p*v-m*T+g*_)-s*(p*M-m*S+x*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],f=t[6],c=t[10];return e*(o*c-a*f)-i*(s*c-a*l)+r*(s*f-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],f=t[7],c=t[8],u=t[9],h=t[10],d=t[11],p=t[12],m=t[13],x=t[14],g=t[15],y=e*a-i*o,v=e*l-r*o,M=e*f-s*o,T=i*l-r*a,S=i*f-s*a,_=r*f-s*l,b=c*m-u*p,E=c*x-h*p,w=c*g-d*p,A=u*x-h*m,R=u*g-d*m,C=h*g-d*x,L=y*C-v*R+M*A+T*w-S*E+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*C-l*R+f*A)*U,t[1]=(r*R-i*C-s*A)*U,t[2]=(m*_-x*S+g*T)*U,t[3]=(h*S-u*_-d*T)*U,t[4]=(l*w-o*C-f*E)*U,t[5]=(e*C-r*w+s*E)*U,t[6]=(x*M-p*_-g*v)*U,t[7]=(c*_-h*M+d*v)*U,t[8]=(o*R-a*w+f*b)*U,t[9]=(i*w-e*R-s*b)*U,t[10]=(p*S-m*M+g*y)*U,t[11]=(u*M-c*S-d*y)*U,t[12]=(a*E-o*A-l*b)*U,t[13]=(e*A-i*E+r*b)*U,t[14]=(m*v-p*T-x*y)*U,t[15]=(c*T-u*v+h*y)*U,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,f=s*o,c=s*a;return this.set(f*o+i,f*a-r*l,f*l+r*a,0,f*a+r*l,c*a+i,c*l-r*o,0,f*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,f=s+s,c=o+o,u=a+a,h=s*f,d=s*c,p=s*u,m=o*c,x=o*u,g=a*u,y=l*f,v=l*c,M=l*u,T=i.x,S=i.y,_=i.z;return r[0]=(1-(m+g))*T,r[1]=(d+M)*T,r[2]=(p-v)*T,r[3]=0,r[4]=(d-M)*S,r[5]=(1-(h+g))*S,r[6]=(x+y)*S,r[7]=0,r[8]=(p+v)*_,r[9]=(x-y)*_,r[10]=(1-(h+m))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=ma.set(r[0],r[1],r[2]).length(),a=ma.set(r[4],r[5],r[6]).length(),l=ma.set(r[8],r[9],r[10]).length();s<0&&(o=-o),mr.copy(this);let f=1/o,c=1/a,u=1/l;return mr.elements[0]*=f,mr.elements[1]*=f,mr.elements[2]*=f,mr.elements[4]*=c,mr.elements[5]*=c,mr.elements[6]*=c,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,e.setFromRotationMatrix(mr),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,r,s,o,a=Ki,l=!1){let f=this.elements,c=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),d=(i+r)/(i-r),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===Ki)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Na)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return f[0]=c,f[4]=0,f[8]=h,f[12]=0,f[1]=0,f[5]=u,f[9]=d,f[13]=0,f[2]=0,f[6]=0,f[10]=p,f[14]=m,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Ki,l=!1){let f=this.elements,c=2/(e-t),u=2/(i-r),h=-(e+t)/(e-t),d=-(i+r)/(i-r),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===Ki)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===Na)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return f[0]=c,f[4]=0,f[8]=0,f[12]=h,f[1]=0,f[5]=u,f[9]=0,f[13]=d,f[2]=0,f[6]=0,f[10]=p,f[14]=m,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ma=new N,mr=new ne,b_=new N(0,0,0),S_=new N(1,1,1),ks=new N,zc=new N,Ii=new N,om=new ne,am=new di,Qi=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],f=r[5],c=r[9],u=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,f),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,f),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return om.makeRotationFromQuaternion(t),this.setFromRotationMatrix(om,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return am.setFromEuler(this),this.setFromQuaternion(am,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var pl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},w_=0,lm=new N,ga=new di,ms=new ne,Gc=new N,X0=new N,T_=new N,A_=new di,cm=new N(1,0,0),fm=new N(0,1,0),um=new N(0,0,1),hm={type:"added"},E_={type:"removed"},xa={type:"childadded",child:null},Qh={type:"childremoved",child:null},td=!0,ed=!0,Je=class n extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Qi,i=new di,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ne},normalMatrix:{value:new le}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=ed,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ga.setFromAxisAngle(t,e),this.quaternion.multiply(ga),this}rotateOnWorldAxis(t,e){return ga.setFromAxisAngle(t,e),this.quaternion.premultiply(ga),this}rotateX(t){return this.rotateOnAxis(cm,t)}rotateY(t){return this.rotateOnAxis(fm,t)}rotateZ(t){return this.rotateOnAxis(um,t)}translateOnAxis(t,e){return lm.copy(t).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cm,t)}translateY(t){return this.translateOnAxis(fm,t)}translateZ(t){return this.translateOnAxis(um,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gc.copy(t):Gc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),X0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(X0,Gc,this.up):ms.lookAt(Gc,X0,this.up),this.quaternion.setFromRotationMatrix(ms),r&&(ms.extractRotation(r.matrixWorld),ga.setFromRotationMatrix(ms),this.quaternion.premultiply(ga.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hm),xa.child=t,this.dispatchEvent(xa),xa.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E_),Qh.child=t,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hm),xa.child=t,this.dispatchEvent(xa),xa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X0,t,T_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X0,A_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let f=0,c=l.length;f<c;f++){let u=l[f];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,f=this.material.length;l<f;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),f=o(t.textures),c=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let f in a){let c=a[f];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed=t}};Je.DEFAULT_UP=new N(0,1,0);var bn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},R_={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(f,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let c=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;f.inputState.pinching&&h>d+p?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&h<=d-p&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function nd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Te.workingColorSpace){if(t=ap(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=nd(o,s,t+1/3),this.g=nd(o,s,t),this.b=nd(o,s,t-1/3)}return Te.colorSpaceToWorking(this,r),this}setStyle(t,e=ln){function i(s){s!==void 0&&parseFloat(s)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=Pg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=La(t.r),this.g=La(t.g),this.b=La(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Te.workingToColorSpace(Yn.copy(this),t),Math.round(pe(Yn.r*255,0,255))*65536+Math.round(pe(Yn.g*255,0,255))*256+Math.round(pe(Yn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Yn.copy(this),e);let i=Yn.r,r=Yn.g,s=Yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,f,c=(a+o)/2;if(a===o)l=0,f=0;else{let u=o-a;switch(f=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=f,t.l=c,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=ln){Te.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,i=Yn.g,r=Yn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(gr),this.setHSL(gr.h+t,gr.s+e,gr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gr),t.getHSL(Eo),gr.s===0&&(gr.h=Eo.h),Eo.s===0&&(Eo.h=gr.h);let i=sl(gr.h,Eo.h,e),r=sl(gr.s,Eo.s,e),s=sl(gr.l,Eo.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ht;Ht.NAMES=Pg;var Di=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xr=new N,gs=new N,id=new N,xs=new N,ya=new N,_a=new N,dm=new N,rd=new N,sd=new N,od=new N,ad=new Ae,ld=new Ae,cd=new Ae,ka=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),xr.subVectors(t,e),r.cross(xr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){xr.subVectors(r,e),gs.subVectors(i,e),id.subVectors(t,e);let o=xr.dot(xr),a=xr.dot(gs),l=xr.dot(id),f=gs.dot(gs),c=gs.dot(id),u=o*f-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(f*l-a*c)*h,p=(o*c-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return ad.setScalar(0),ld.setScalar(0),cd.setScalar(0),ad.fromBufferAttribute(t,e),ld.fromBufferAttribute(t,i),cd.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ad,s.x),o.addScaledVector(ld,s.y),o.addScaledVector(cd,s.z),o}static isFrontFacing(t,e,i,r){return xr.subVectors(i,e),gs.subVectors(t,e),xr.cross(gs).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xr.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),xr.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;ya.subVectors(r,i),_a.subVectors(s,i),rd.subVectors(t,i);let l=ya.dot(rd),f=_a.dot(rd);if(l<=0&&f<=0)return e.copy(i);sd.subVectors(t,r);let c=ya.dot(sd),u=_a.dot(sd);if(c>=0&&u<=c)return e.copy(r);let h=l*u-c*f;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(i).addScaledVector(ya,o);od.subVectors(t,s);let d=ya.dot(od),p=_a.dot(od);if(p>=0&&d<=p)return e.copy(s);let m=d*f-l*p;if(m<=0&&f>=0&&p<=0)return a=f/(f-p),e.copy(i).addScaledVector(_a,a);let x=c*p-d*u;if(x<=0&&u-c>=0&&d-p>=0)return dm.subVectors(s,r),a=(u-c)/(u-c+(d-p)),e.copy(r).addScaledVector(dm,a);let g=1/(x+m+h);return o=m*g,a=h*g,e.copy(i).addScaledVector(ya,o).addScaledVector(_a,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yr):yr.fromBufferAttribute(s,o),yr.applyMatrix4(t.matrixWorld),this.expandByPoint(yr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vc.copy(i.boundingBox)),Vc.applyMatrix4(t.matrixWorld),this.union(Vc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yr),yr.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(q0),Hc.subVectors(this.max,q0),va.subVectors(t.a,q0),Ma.subVectors(t.b,q0),ba.subVectors(t.c,q0),!fd(C_,va,Ma,ba,Hc)))return!1;zs.subVectors(Ma,va),Gs.subVectors(ba,Ma),Ro.subVectors(va,ba);let e=[0,-zs.z,zs.y,0,-Gs.z,Gs.y,0,-Ro.z,Ro.y,zs.z,0,-zs.x,Gs.z,0,-Gs.x,Ro.z,0,-Ro.x,-zs.y,zs.x,0,-Gs.y,Gs.x,0,-Ro.y,Ro.x,0];return fd(e,va,Ma,ba,Hc)?(Wc.crossVectors(zs,Gs),e=[Wc.x,Wc.y,Wc.z],fd(e,va,Ma,ba,Hc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new N,new N,new N,new N,new N,new N,new N,new N],yr=new N,Vc=new oi,va=new N,Ma=new N,ba=new N,zs=new N,Gs=new N,Ro=new N,q0=new N,Hc=new N,Wc=new N,Co=new N,C_=[1,0,0,0,1,0,0,0,1];function fd(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Co.fromArray(n,s);let a=r.x*Math.abs(Co.x)+r.y*Math.abs(Co.y)+r.z*Math.abs(Co.z),l=t.dot(Co),f=e.dot(Co),c=i.dot(Co);if(Math.max(-Math.max(l,f,c),Math.min(l,f,c))>a)return!1}return!0}var Mn=new N,Xc=new st,I_=0,In=class extends Xr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sp,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xc.fromBufferAttribute(this,e),Xc.applyMatrix3(t),this.setXY(e,Xc.x,Xc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cp(t,this.array)}};var Ws=class extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var za=class extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}},P_=new oi,Y0=new N,ud=new N,Ni=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):P_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Y0.subVectors(t,this.center);let e=Y0.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Y0,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ud.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Y0.copy(t.center).add(ud)),this.expandByPoint(Y0.copy(t.center).sub(ud))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L_=0,$i=new ne,hd=new Je,Sa=new N,Pi=new oi,Z0=new oi,zr=new N,qc=new N,Yc=new N,He=class n extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e_(t)?za:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new le().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,e,i){return $i.makeTranslation(t,e,i),this.applyMatrix4($i),this}scale(t,e,i){return $i.makeScale(t,e,i),this.applyMatrix4($i),this}lookAt(t){return hd.lookAt(t),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(qc.addVectors(this.boundingBox.min,Pi.min),Yc.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(qc),this.boundingBox.expandByPoint(Yc)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Z0.setFromBufferAttribute(a),this.morphTargetsRelative?(qc.addVectors(Pi.min,Z0.min),Yc.addVectors(Pi.max,Z0.max),Pi.expandByPoint(qc),Pi.expandByPoint(Yc)):(Pi.expandByPoint(Z0.min),Pi.expandByPoint(Z0.max))}Pi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)zr.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(zr));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let f=0,c=a.count;f<c;f++)zr.fromBufferAttribute(a,f),l&&(Sa.fromBufferAttribute(t,f),zr.add(Sa)),r=Math.max(r,i.distanceToSquared(zr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],f=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new N,l[E]=new N;let c=new N,u=new N,h=new N,d=new st,p=new st,m=new st,x=new N,g=new N;function y(E,w,A){f[E]=f[w]=f[A]=1,c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,A),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,A),u.sub(c),h.sub(c),p.sub(d),m.sub(d);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(R),a[E].add(x),a[w].add(x),a[A].add(x),l[E].add(g),l[w].add(g),l[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,w=v.length;E<w;++E){let A=v[E],R=A.start,C=A.count;for(let L=R,U=Math.min(t.count,R+C);L<U;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new N,T=new N,S=new N,_=new N;function b(E){S.fromBufferAttribute(r,E),_.copy(S);let w=a[E];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),T.crossVectors(_,w);let R=T.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,w=i.count;E<w;++E)f[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,f=new N,c=new N,u=new N;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),m=t.getX(h+1),x=t.getX(h+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),c.subVectors(o,s),u.subVectors(r,s),c.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),f.fromBufferAttribute(i,x),a.add(c),l.add(c),f.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(x,f.x,f.y,f.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),c.subVectors(o,s),u.subVectors(r,s),c.cross(u),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)zr.fromBufferAttribute(t,e),zr.normalize(),t.setXYZ(e,zr.x,zr.y,zr.z)}toNonIndexed(){function t(a,l){let f=a.array,c=a.itemSize,u=a.normalized,h=new f.constructor(l.length*c),d=0,p=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let g=0;g<c;g++)h[p++]=f[d++]}return new In(h,c,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],f=t(l,i);e.setAttribute(a,f)}let s=this.morphAttributes;for(let a in s){let l=[],f=s[a];for(let c=0,u=f.length;c<u;c++){let h=f[c],d=t(h,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let f=i[l];t.data.attributes[l]=f.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],c=[];for(let u=0,h=f.length;u<h;u++){let d=f[u];c.push(d.toJSON(t.data))}c.length>0&&(r[l]=c,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let f in r){let c=r[f];this.setAttribute(f,c.clone(e))}let s=t.morphAttributes;for(let f in s){let c=[],u=s[f];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(e));this.morphAttributes[f]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let f=0,c=o.length;f<c;f++){let u=o[f];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sp,this.updateRanges=[],this.version=0,this.uuid=Zr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function pm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var si=new N,Ga=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Hu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){hl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){hl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cp(t,this.data.array)}},dd=new N,D_=new N,N_=new le,Li=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=dd.subVectors(i,e).cross(D_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(dd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||N_.getNormalMatrix(t),r=this.coplanarPoint(dd).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},U_=0,_r=class extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=e0,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=zd,this.blendEquation=Bo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bf,this.stencilZFail=bf,this.stencilZPass=bf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Va=class extends _r{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wa,j0=new N,Ta=new N,Aa=new N,Ea=new st,J0=new st,Lg=new ne,Zc=new N,$0=new N,jc=new N,mm=new st,pd=new st,gm=new st,Ha=class extends Je{constructor(t=new Va){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ml(e,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new Ga(i,3,0,!1)),wa.setAttribute("uv",new Ga(i,2,3,!1))}this.geometry=wa,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ta.setFromMatrixScale(this.matrixWorld),Lg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Aa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ta.multiplyScalar(-Aa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Jc(Zc.set(-.5,-.5,0),Aa,o,Ta,r,s),Jc($0.set(.5,-.5,0),Aa,o,Ta,r,s),Jc(jc.set(.5,.5,0),Aa,o,Ta,r,s),mm.set(0,0),pd.set(1,0),gm.set(1,1);let a=t.ray.intersectTriangle(Zc,$0,jc,!1,j0);if(a===null&&(Jc($0.set(-.5,.5,0),Aa,o,Ta,r,s),pd.set(0,1),a=t.ray.intersectTriangle(Zc,jc,$0,!1,j0),a===null))return;let l=t.ray.origin.distanceTo(j0);l<t.near||l>t.far||e.push({distance:l,point:j0.clone(),uv:ka.getInterpolation(j0,Zc,$0,jc,mm,pd,gm,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Jc(n,t,e,i,r,s){Ea.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(J0.x=s*Ea.x-r*Ea.y,J0.y=r*Ea.x+s*Ea.y):J0.copy(Ea),n.copy(t),n.x+=J0.x,n.y+=J0.y,n.applyMatrix4(Lg)}var _s=new N,md=new N,$c=new N,Kc=new N,Wa=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){md.copy(t).add(e).multiplyScalar(.5),$c.copy(e).sub(t).normalize(),Kc.copy(this.origin).sub(md);let s=t.distanceTo(e)*.5,o=-this.direction.dot($c),a=Kc.dot(this.direction),l=-Kc.dot($c),f=Kc.lengthSq(),c=Math.abs(1-o*o),u,h,d,p;if(c>0)if(u=o*l-a,h=o*a-l,p=s*c,u>=0)if(h>=-p)if(h<=p){let m=1/c;u*=m,h*=m,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+f}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+f;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+f;else h<=-p?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+f):h<=p?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+f):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+f);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(md).addScaledVector($c,h),d}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let i=_s.dot(this.direction),r=_s.dot(_s)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,f=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return f>=0?(i=(t.min.x-h.x)*f,r=(t.max.x-h.x)*f):(i=(t.max.x-h.x)*f,r=(t.min.x-h.x)*f),c>=0?(s=(t.min.y-h.y)*c,o=(t.max.y-h.y)*c):(s=(t.max.y-h.y)*c,o=(t.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,i,r,s){let o=this.origin,a=this.direction,l=a.x,f=a.y,c=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,x=e.z-o.z,g=i.x-o.x,y=i.y-o.y,v=i.z-o.z,M=Math.abs(l),T=Math.abs(f),S=Math.abs(c),_,b,E,w,A,R,C,L,U,B,O,W;if(M>=T&&M>=S?(E=l,R=u,U=p,W=g,l>=0?(_=f,b=c,w=h,A=d,C=m,L=x,B=y,O=v):(_=c,b=f,w=d,A=h,C=x,L=m,B=v,O=y)):T>=S?(E=f,R=h,U=m,W=y,f>=0?(_=c,b=l,w=d,A=u,C=x,L=p,B=v,O=g):(_=l,b=c,w=u,A=d,C=p,L=x,B=g,O=v)):(E=c,R=d,U=x,W=v,c>=0?(_=l,b=f,w=u,A=h,C=p,L=m,B=g,O=y):(_=f,b=l,w=h,A=u,C=m,L=p,B=y,O=g)),E===0)return null;let G=_/E,J=b/E,Z=1/E,nt=w-G*R,wt=A-J*R,q=C-G*U,ft=L-J*U,ut=B-G*W,xt=O-J*W,ht=ut*ft-xt*q,zt=nt*xt-wt*ut,Ue=q*wt-ft*nt;if(r){if(ht<0||zt<0||Ue<0)return null}else if((ht<0||zt<0||Ue<0)&&(ht>0||zt>0||Ue>0))return null;let qt=ht+zt+Ue;if(qt===0)return null;let ce=Z*(ht*R+zt*U+Ue*W);return(qt>0?ce<0:ce>0)?null:this.at(ce/qt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends _r{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xm=new ne,Io=new Wa,Qc=new Ni,ym=new N,tf=new N,ef=new N,nf=new N,_m=new N,vm=new N,Mm=new N,rf=new st,sf=new st,of=new st,gd=new Ae,af=new Ae,bm=new N,lf=new N,ge=class extends Je{constructor(t=new He,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],a=r.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){af.setScalar(0);for(let f=0,c=o.length;f<c;f++){let u=l[f];u!==0&&(gd.fromBufferAttribute(o[f],e),a?af.addScaledVector(gd,u):af.addScaledVector(gd.sub(i),u))}i.add(af)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(s),Io.copy(t.ray).recast(t.near),!(Qc.containsPoint(Io.origin)===!1&&(Io.intersectSphere(Qc,ym)===null||Io.origin.distanceToSquared(ym)>(t.far-t.near)**2))&&(xm.copy(s).invert(),Io.copy(t.ray).applyMatrix4(xm),!(i.boundingBox!==null&&Io.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Io)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,f=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=o[x.materialIndex],y=Math.max(x.start,d.start),v=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=y,T=v;M<T;M+=3){let S=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);r=cf(this,g,t,i,f,c,u,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let y=a.getX(x),v=a.getX(x+1),M=a.getX(x+2);r=cf(this,o,t,i,f,c,u,y,v,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=o[x.materialIndex],y=Math.max(x.start,d.start),v=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let M=y,T=v;M<T;M+=3){let S=M,_=M+1,b=M+2;r=cf(this,g,t,i,f,c,u,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let y=x,v=x+1,M=x+2;r=cf(this,o,t,i,f,c,u,y,v,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function F_(n,t,e,i,r,s,o,a){let l;if(t.side===zn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===$s,a),l===null)return null;lf.copy(a),lf.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(lf);return f<e.near||f>e.far?null:{distance:f,point:lf.clone(),object:n}}function cf(n,t,e,i,r,s,o,a,l,f){n.getVertexAttribute("position",a,tf),n.getVertexAttribute("position",l,ef),n.getVertexAttribute("position",f,nf);let c=F_(n,t,e,i,tf,ef,nf,bm);if(c){let u=new N;ka.getBarycoord(bm,tf,ef,nf,u),r&&(n.getVertexAttribute("uv",a,rf),n.getVertexAttribute("uv",l,sf),n.getVertexAttribute("uv",f,of),c.uv=new st().addScaledVector(rf,u.x).addScaledVector(sf,u.y).addScaledVector(of,u.z)),s&&(n.getVertexAttribute("uv1",a,rf),n.getVertexAttribute("uv1",l,sf),n.getVertexAttribute("uv1",f,of),c.uv1=new st().addScaledVector(rf,u.x).addScaledVector(sf,u.y).addScaledVector(of,u.z)),o&&(n.getVertexAttribute("normal",a,_m),n.getVertexAttribute("normal",l,vm),n.getVertexAttribute("normal",f,Mm),c.normal=new N().addScaledVector(_m,u.x).addScaledVector(vm,u.y).addScaledVector(Mm,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:l,c:f,normal:new N,materialIndex:0};ka.getNormal(tf,ef,nf,h.normal),c.face=h,c.barycoord=u}return c}var K0=new Ae,Sm=new Ae,wm=new Ae,Tm=new Ae,Q0=new Ae,ff=new N,xd=new Ni,Am=new ne,yd=new Wa,gl=class extends ge{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wd,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ff),this.boundingBox.expandByPoint(ff)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ff),this.boundingSphere.expandByPoint(ff)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xd.copy(this.boundingSphere),xd.applyMatrix4(r),t.ray.intersectsSphere(xd)!==!1&&(Am.copy(r).invert(),yd.copy(t.ray).applyMatrix4(Am),!(this.boundingBox!==null&&yd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yd)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Q0.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Q0),i.x=Q0.x,i.y=Q0.y,i.z=Q0.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xg?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,r=this.geometry;Sm.fromBufferAttribute(r.attributes.skinIndex,t),wm.fromBufferAttribute(r.attributes.skinWeight,t),e.isVector4?(K0.copy(e),e.set(0,0,0,0)):(K0.set(e.x,e.y,e.z,1),e.set(0,0,0)),K0.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=wm.getComponent(s);if(o!==0){let a=Sm.getComponent(s);Tm.copy(K0).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Tm,o)}}return e.isVector4&&(e.w=K0.w),e.applyMatrix4(this.bindMatrixInverse)}},Xa=class extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xs=class extends dn{constructor(t=null,e=1,i=1,r,s,o,a,l,f=rn,c=rn,u,h){super(null,o,a,l,f,c,r,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Em=new ne,O_=new ne,xl=class n{constructor(t=[],e=[]){this.uuid=Zr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ne;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:O_;Em.multiplyMatrices(a,e[s]),Em.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Xs(e,t,t,vi,Jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],o=e[s];o===void 0&&($t("Skeleton: No bone found with UUID:",s),o=new Xa),this.bones.push(o),this.boneInverses.push(new ne().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=i[r];t.boneInverses.push(a.toArray())}return t}},qa=class extends In{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ra=new ne,Rm=new ne,uf=[],Cm=new oi,B_=new ne,tl=new ge,el=new Ni,kn=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,B_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ra),Cm.copy(t.boundingBox).applyMatrix4(Ra),this.boundingBox.union(Cm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ra),el.copy(t.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(el)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(i),t.ray.intersectsSphere(el)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ra),Rm.multiplyMatrices(i,Ra),tl.matrixWorld=Rm,tl.raycast(t,uf);for(let o=0,a=uf.length;o<a;o++){let l=uf[o];l.instanceId=s,l.object=this,e.push(l)}uf.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(r*this.count),r,this.count,cu,Jn));let s=this.morphTexture.source.data.data,o=0;for(let f=0;f<i.length;f++)o+=i[f];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Po=new Ni,k_=new st(.5,.5),hf=new N,qs=class{constructor(t=new Li,e=new Li,i=new Li,r=new Li,s=new Li,o=new Li){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ki,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],f=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],m=s[9],x=s[10],g=s[11],y=s[12],v=s[13],M=s[14],T=s[15];if(r[0].setComponents(f-o,d-c,g-p,T-y).normalize(),r[1].setComponents(f+o,d+c,g+p,T+y).normalize(),r[2].setComponents(f+a,d+u,g+m,T+v).normalize(),r[3].setComponents(f-a,d-u,g-m,T-v).normalize(),i)r[4].setComponents(l,h,x,M).normalize(),r[5].setComponents(f-l,d-h,g-x,T-M).normalize();else if(r[4].setComponents(f-l,d-h,g-x,T-M).normalize(),e===Ki)r[5].setComponents(f+l,d+h,g+x,T+M).normalize();else if(e===Na)r[5].setComponents(l,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Po.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Po.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Po)}intersectsSprite(t){Po.center.set(0,0,0);let e=k_.distanceTo(t.center);return Po.radius=.7071067811865476+e,Po.applyMatrix4(t.matrixWorld),this.intersectsSphere(Po)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(hf.x=r.normal.x>0?t.max.x:t.min.x,hf.y=r.normal.y>0?t.max.y:t.min.y,hf.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(hf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Im=new ne,Uf=class n{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Im.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new qs),i[r].setFromProjectionMatrix(Im,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new qs),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ya=class extends _r{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ff=new N,Of=new N,Pm=new ne,nl=new Wa,df=new Ni,_d=new N,Lm=new N,Bf=class extends Je{constructor(t=new He,e=new Ya){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Ff.fromBufferAttribute(e,r-1),Of.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Ff.distanceTo(Of);t.setAttribute("lineDistance",new Xt(i,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),df.copy(i.boundingSphere),df.applyMatrix4(r),df.radius+=s,t.ray.intersectsSphere(df)===!1)return;Pm.copy(r).invert(),nl.copy(t.ray).applyMatrix4(Pm);let a=s/r.getMaxScaleOnAxis(),l=a*a,f=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=d,x=p-1;m<x;m+=f){let g=c.getX(m),y=c.getX(m+1),v=pf(this,t,nl,l,g,y,m);v&&e.push(v)}if(this.isLineLoop){let m=c.getX(p-1),x=c.getX(d),g=pf(this,t,nl,l,m,x,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,x=p-1;m<x;m+=f){let g=pf(this,t,nl,l,m,m+1,m);g&&e.push(g)}if(this.isLineLoop){let m=pf(this,t,nl,l,p-1,d,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function pf(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Ff.fromBufferAttribute(a,r),Of.fromBufferAttribute(a,s),e.distanceSqToSegment(Ff,Of,_d,Lm)>i)return;_d.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(_d);if(!(f<t.near||f>t.far))return{distance:f,point:Lm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Dm=new N,Nm=new N,yl=class extends Bf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Dm.fromBufferAttribute(e,r),Nm.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Dm.distanceTo(Nm);t.setAttribute("lineDistance",new Xt(i,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _l=class extends dn{constructor(t=[],e=Ss,i,r,s,o,a,l,f,c){super(t,e,i,r,s,o,a,l,f,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends dn{constructor(t,e,i,r,s,o,a,l,f){super(t,e,i,r,s,o,a,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tr=class extends dn{constructor(t,e,i=br,r,s,o,a=rn,l=rn,f,c=Wr,u=1){if(c!==Wr&&c!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,r,s,o,a,l,c,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vl=class extends tr{constructor(t,e=br,i=Ss,r,s,o=rn,a=rn,l,f=Wr){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,r,s,o,a,l,f),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ml=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class n extends He{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],f=[],c=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2));function p(m,x,g,y,v,M,T,S,_,b,E){let w=M/_,A=T/b,R=M/2,C=T/2,L=S/2,U=_+1,B=b+1,O=0,W=0,G=new N;for(let J=0;J<B;J++){let Z=J*A-C;for(let nt=0;nt<U;nt++){let wt=nt*w-R;G[m]=wt*y,G[x]=Z*v,G[g]=L,f.push(G.x,G.y,G.z),G[m]=0,G[x]=0,G[g]=S>0?1:-1,c.push(G.x,G.y,G.z),u.push(nt/_),u.push(1-J/b),O+=1}}for(let J=0;J<b;J++)for(let Z=0;Z<_;Z++){let nt=h+Z+U*J,wt=h+Z+U*(J+1),q=h+(Z+1)+U*(J+1),ft=h+(Z+1)+U*J;l.push(nt,wt,ft),l.push(wt,q,ft),W+=6}a.addGroup(d,W,E),d+=W,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bl=class n extends He{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],f=new N,c=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let d=i+u/e*r;f.x=t*Math.cos(d),f.y=t*Math.sin(d),o.push(f.x,f.y,f.z),a.push(0,0,1),c.x=(o[h]/t+1)/2,c.y=(o[h+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class n extends He{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let f=this;r=Math.floor(r),s=Math.floor(s);let c=[],u=[],h=[],d=[],p=0,m=[],x=i/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function y(){let M=new N,T=new N,S=0,_=(e-t)/i;for(let b=0;b<=s;b++){let E=[],w=b/s,A=w*(e-t)+t;for(let R=0;R<=r;R++){let C=R/r,L=C*l+a,U=Math.sin(L),B=Math.cos(L);T.x=A*U,T.y=-w*i+x,T.z=A*B,u.push(T.x,T.y,T.z),M.set(U,_,B).normalize(),h.push(M.x,M.y,M.z),d.push(C,1-w),E.push(p++)}m.push(E)}for(let b=0;b<r;b++)for(let E=0;E<s;E++){let w=m[E][b],A=m[E+1][b],R=m[E+1][b+1],C=m[E][b+1];(t>0||E!==0)&&(c.push(w,A,C),S+=3),(e>0||E!==s-1)&&(c.push(A,R,C),S+=3)}f.addGroup(g,S,0),g+=S}function v(M){let T=p,S=new st,_=new N,b=0,E=M===!0?t:e,w=M===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,x*w,0),h.push(0,w,0),d.push(.5,.5),p++;let A=p;for(let R=0;R<=r;R++){let L=R/r*l+a,U=Math.cos(L),B=Math.sin(L);_.x=E*B,_.y=x*w,_.z=E*U,u.push(_.x,_.y,_.z),h.push(0,w,0),S.x=U*.5+.5,S.y=B*.5*w+.5,d.push(S.x,S.y),p++}for(let R=0;R<r;R++){let C=T+R,L=A+R;M===!0?c.push(L,L+1,C):c.push(L+1,L,C),b+=3}f.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class n extends gi{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class n extends He{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),f(i),c(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new N,M=new N,T=new N;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],M),d(e[S+2],T),l(v,M,T,y)}function l(y,v,M,T){let S=T+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let E=y.clone().lerp(M,b/S),w=v.clone().lerp(M,b/S),A=S-b;for(let R=0;R<=A;R++)R===0&&b===S?_[b][R]=E:_[b][R]=E.clone().lerp(w,R/A)}for(let b=0;b<S;b++)for(let E=0;E<2*(S-b)-1;E++){let w=Math.floor(E/2);E%2===0?(h(_[b][w+1]),h(_[b+1][w]),h(_[b][w])):(h(_[b][w+1]),h(_[b+1][w+1]),h(_[b+1][w]))}}function f(y){let v=new N;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(y),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function c(){let y=new N;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let M=x(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(M,1-T)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],T=o[y+4],S=Math.max(v,M,T),_=Math.min(v,M,T);S>.9&&_<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function d(y,v){let M=y*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let y=new N,v=new N,M=new N,T=new N,S=new st,_=new st,b=new st;for(let E=0,w=0;E<s.length;E+=9,w+=6){y.set(s[E+0],s[E+1],s[E+2]),v.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),S.set(o[w+0],o[w+1]),_.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),T.copy(y).add(v).add(M).divideScalar(3);let A=x(T);m(S,w+0,y,A),m(_,w+2,v,A),m(b,w+4,M,A)}}function m(y,v,M,T){T<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=T/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},jn=class n extends Za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,f;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),f=i[r]-o,f<0)a=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let c=i[r],h=i[r+1]-c,d=(o-c)/h;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new st:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,r=[],s=[],o=[],a=new N,l=new ne;for(let d=0;d<=t;d++){let p=d/t;r[d]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let f=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=f&&(f=c,i.set(1,0,0)),u<=f&&(f=u,i.set(0,1,0)),h<=f&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(pe(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ja=class extends Ui{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=f-this.aY;l=h*c-d*u+this.aX,f=h*u+d*c+this.aY}return i.set(l,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kf=class extends ja{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fp(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,f){r(o,a,f*(a-s),f*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,f,c,u){let h=(o-s)/f-(a-s)/(f+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+u)+(l-a)/u;h*=c,d*=c,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Um=new N,Fm=new N,vd=new fp,Md=new fp,bd=new fp,ai=class extends Ui{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new N){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let f,c;this.closed||a>0?f=r[(a-1)%s]:(Fm.subVectors(r[0],r[1]).add(r[0]),f=Fm);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Um.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Um),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),vd.initNonuniformCatmullRom(f.x,u.x,h.x,c.x,p,m,x),Md.initNonuniformCatmullRom(f.y,u.y,h.y,c.y,p,m,x),bd.initNonuniformCatmullRom(f.z,u.z,h.z,c.z,p,m,x)}else this.curveType==="catmullrom"&&(vd.initCatmullRom(f.x,u.x,h.x,c.x,this.tension),Md.initCatmullRom(f.y,u.y,h.y,c.y,this.tension),bd.initCatmullRom(f.z,u.z,h.z,c.z,this.tension));return i.set(vd.calc(l),Md.calc(l),bd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Om(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function z_(n,t){let e=1-n;return e*e*t}function G_(n,t){return 2*(1-n)*n*t}function V_(n,t){return n*n*t}function ol(n,t,e,i){return z_(n,t)+G_(n,e)+V_(n,i)}function H_(n,t){let e=1-n;return e*e*e*t}function W_(n,t){let e=1-n;return 3*e*e*n*t}function X_(n,t){return 3*(1-n)*n*n*t}function q_(n,t){return n*n*n*t}function al(n,t,e,i,r){return H_(n,t)+W_(n,e)+X_(n,i)+q_(n,r)}var wl=class extends Ui{constructor(t=new st,e=new st,i=new st,r=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new st){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(t,r.x,s.x,o.x,a.x),al(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zf=class extends Ui{constructor(t=new N,e=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(t,r.x,s.x,o.x,a.x),al(t,r.y,s.y,o.y,a.y),al(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends Ui{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gf=class extends Ui{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Ui{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(t,r.x,s.x,o.x),ol(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends Ui{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(t,r.x,s.x,o.x),ol(t,r.y,s.y,o.y),ol(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],f=r[o],c=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Om(a,l.x,f.x,c.x,u.x),Om(a,l.y,f.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new st().fromArray(r))}return this}},Vf=Object.freeze({__proto__:null,ArcCurve:kf,CatmullRomCurve3:ai,CubicBezierCurve:wl,CubicBezierCurve3:zf,EllipseCurve:ja,LineCurve:Tl,LineCurve3:Gf,QuadraticBezierCurve:Al,QuadraticBezierCurve3:El,SplineCurve:Rl}),Hf=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),f=l===0?0:1-o/l;return a.getPointAt(f,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let f=0;f<l.length;f++){let c=l[f];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Vf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Cl=class extends Hf{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Tl(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Al(this.currentPoint.clone(),new st(t,e),new st(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new wl(this.currentPoint.clone(),new st(t,e),new st(i,r),new st(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let f=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+f,e+c,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let f=new ja(t,e,i,r,s,o,a,l);if(this.curves.length>0){let u=f.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(f);let c=f.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ja=class extends Cl{constructor(t){super(t),this.uuid=Zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Cl().fromJSON(r))}return this}};function Y_(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=Dg(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,f;if(i&&(s=K_(n,t,s,e)),n.length>80*e){a=n[0],l=n[1];let c=a,u=l;for(let h=e;h<r;h+=e){let d=n[h],p=n[h+1];d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p)}f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Il(s,o,e,a,l,f,0),o}function Dg(n,t,e,i,r){let s;if(r===cv(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Bm(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Bm(o/i|0,n[o],n[o+1],s);return s&&$a(s,s.next)&&(Ll(s),s=s.next),s}function Do(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($a(e,e.next)||nn(e.prev,e,e.next)===0)){if(Ll(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Il(n,t,e,i,r,s,o){if(!n)return;!o&&s&&iv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,f=n.next;if(s?j_(n,i,r,s):Z_(n)){t.push(l.i,n.i,f.i),Ll(n),n=f.next,a=f.next;continue}if(n=f,n===a){o?o===1?(n=J_(Do(n),t),Il(n,t,e,i,r,s,2)):o===2&&$_(n,t,e,i,r,s):Il(Do(n),t,e,i,r,s,1);break}}}function Z_(n){let t=n.prev,e=n,i=n.next;if(nn(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,f=i.y,c=Math.min(r,s,o),u=Math.min(a,l,f),h=Math.max(r,s,o),d=Math.max(a,l,f),p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=h&&p.y>=u&&p.y<=d&&il(r,a,s,l,o,f,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j_(n,t,e,i){let r=n.prev,s=n,o=n.next;if(nn(r,s,o)>=0)return!1;let a=r.x,l=s.x,f=o.x,c=r.y,u=s.y,h=o.y,d=Math.min(a,l,f),p=Math.min(c,u,h),m=Math.max(a,l,f),x=Math.max(c,u,h),g=Cd(d,p,t,e,i),y=Cd(m,x,t,e,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==o&&il(a,c,l,u,f,h,v.x,v.y)&&nn(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==r&&M!==o&&il(a,c,l,u,f,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==o&&il(a,c,l,u,f,h,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==r&&M!==o&&il(a,c,l,u,f,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function J_(n,t){let e=n;do{let i=e.prev,r=e.next.next;!$a(i,r)&&Ug(i,e,e.next,r)&&Pl(i,r)&&Pl(r,i)&&(t.push(i.i,e.i,r.i),Ll(e),Ll(e.next),e=n=r),e=e.next}while(e!==n);return Do(e)}function $_(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ov(o,a)){let l=Fg(o,a);o=Do(o,o.next),l=Do(l,l.next),Il(o,t,e,i,r,s,0),Il(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function K_(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,f=Dg(n,a,l,i,!1);f===f.next&&(f.steiner=!0),r.push(sv(f))}r.sort(Q_);for(let s=0;s<r.length;s++)e=tv(r[s],e);return e}function Q_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function tv(n,t){let e=ev(n,t);if(!e)return t;let i=Fg(e,n);return Do(i,i.next),Do(e,e.next)}function ev(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if($a(n,e))return e;do{if($a(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,f=o.y,c=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ng(r<f?i:s,r,l,f,r<f?s:i,r,e.x,e.y)){let u=Math.abs(r-e.y)/(i-e.x);Pl(e,n)&&(u<c||u===c&&(e.x>o.x||e.x===o.x&&nv(o,e)))&&(o=e,c=u)}e=e.next}while(e!==a);return o}function nv(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function iv(n,t,e,i){let r=n;do r.z===0&&(r.z=Cd(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,rv(r)}function rv(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let f=0;f<e&&(a++,o=o.nextZ,!!o);f++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Cd(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function sv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ng(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function il(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Ng(n,t,e,i,r,s,o,a)}function ov(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!av(n,t)&&(Pl(n,t)&&Pl(t,n)&&lv(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||$a(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $a(n,t){return n.x===t.x&&n.y===t.y}function Ug(n,t,e,i){let r=gf(nn(n,t,e)),s=gf(nn(n,t,i)),o=gf(nn(e,i,n)),a=gf(nn(e,i,t));return!!(r!==s&&o!==a||r===0&&mf(n,e,t)||s===0&&mf(n,i,t)||o===0&&mf(e,n,i)||a===0&&mf(e,t,i))}function mf(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function gf(n){return n>0?1:n<0?-1:0}function av(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ug(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Pl(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function lv(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Fg(n,t){let e=Id(n.i,n.x,n.y),i=Id(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Bm(n,t,e,i){let r=Id(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Id(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cv(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Pd=class{static triangulate(t,e,i=2){return Y_(t,e,i)}},Lo=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];km(t),zm(i,t);let o=t.length;e.forEach(km);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,zm(i,e[l]);let a=Pd.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function km(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function zm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Dl=class n extends He{constructor(t=new Ja([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let f=t[a];o(f)}this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function o(a){let l=[],f=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:fv,v,M=!1,T,S,_,b;if(g){v=g.getSpacedPoints(c),M=!0,h=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(c,tt),S=new N,_=new N,b=new N}h||(x=0,d=0,p=0,m=0);let E=a.extractPoints(f),w=E.shape,A=E.holes;!Lo.isClockWise(w)&&(w=w.reverse());for(let tt=0,Mt=A.length;tt<Mt;tt++){let yt=A[tt];Lo.isClockWise(yt)&&(A[tt]=yt.reverse())}function C(tt){let yt=10000000000000001e-36,Ut=tt[0];for(let Rt=1;Rt<=tt.length;Rt++){let fe=Rt%tt.length,Yt=tt[fe],xe=Yt.x-Ut.x,Se=Yt.y-Ut.y,Pe=xe*xe+Se*Se,z=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Ut.x),Math.abs(Ut.y)),_n=yt*z*z;if(Pe<=_n){tt.splice(fe,1),Rt--;continue}Ut=Yt}}C(w),A.forEach(C);let L=A.length,U=w;for(let tt=0;tt<L;tt++){let Mt=A[tt];w=w.concat(Mt)}function B(tt,Mt,yt){return Mt||ee("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Mt,yt)}let O=w.length;function W(tt,Mt,yt){let Ut,Rt,fe,Yt=tt.x-Mt.x,xe=tt.y-Mt.y,Se=yt.x-tt.x,Pe=yt.y-tt.y,z=Yt*Yt+xe*xe,_n=Yt*Pe-xe*Se;if(Math.abs(_n)>Number.EPSILON){let ye=Math.sqrt(z),Ge=Math.sqrt(Se*Se+Pe*Pe),_t=Mt.x-xe/ye,on=Mt.y+Yt/ye,te=yt.x-Pe/Ge,ae=yt.y+Se/Ge,D=((te-_t)*Pe-(ae-on)*Se)/(Yt*Pe-xe*Se);Ut=_t+Yt*D-tt.x,Rt=on+xe*D-tt.y;let I=Ut*Ut+Rt*Rt;if(I<=2)return new st(Ut,Rt);fe=Math.sqrt(I/2)}else{let ye=!1;Yt>Number.EPSILON?Se>Number.EPSILON&&(ye=!0):Yt<-Number.EPSILON?Se<-Number.EPSILON&&(ye=!0):Math.sign(xe)===Math.sign(Pe)&&(ye=!0),ye?(Ut=-xe,Rt=Yt,fe=Math.sqrt(z)):(Ut=Yt,Rt=xe,fe=Math.sqrt(z/2))}return new st(Ut/fe,Rt/fe)}let G=[];for(let tt=0,Mt=U.length,yt=Mt-1,Ut=tt+1;tt<Mt;tt++,yt++,Ut++)yt===Mt&&(yt=0),Ut===Mt&&(Ut=0),G[tt]=W(U[tt],U[yt],U[Ut]);let J=[],Z,nt=G.concat();for(let tt=0,Mt=L;tt<Mt;tt++){let yt=A[tt];Z=[];for(let Ut=0,Rt=yt.length,fe=Rt-1,Yt=Ut+1;Ut<Rt;Ut++,fe++,Yt++)fe===Rt&&(fe=0),Yt===Rt&&(Yt=0),Z[Ut]=W(yt[Ut],yt[fe],yt[Yt]);J.push(Z),nt=nt.concat(Z)}let wt;if(x===0)wt=Lo.triangulateShape(U,A);else{let tt=[],Mt=[];for(let yt=0;yt<x;yt++){let Ut=yt/x,Rt=d*Math.cos(Ut*Math.PI/2),fe=p*Math.sin(Ut*Math.PI/2)+m;for(let Yt=0,xe=U.length;Yt<xe;Yt++){let Se=B(U[Yt],G[Yt],fe);zt(Se.x,Se.y,-Rt),Ut===0&&tt.push(Se)}for(let Yt=0,xe=L;Yt<xe;Yt++){let Se=A[Yt];Z=J[Yt];let Pe=[];for(let z=0,_n=Se.length;z<_n;z++){let ye=B(Se[z],Z[z],fe);zt(ye.x,ye.y,-Rt),Ut===0&&Pe.push(ye)}Ut===0&&Mt.push(Pe)}}wt=Lo.triangulateShape(tt,Mt)}let q=wt.length,ft=p+m;for(let tt=0;tt<O;tt++){let Mt=h?B(w[tt],nt[tt],ft):w[tt];M?(_.copy(T.normals[0]).multiplyScalar(Mt.x),S.copy(T.binormals[0]).multiplyScalar(Mt.y),b.copy(v[0]).add(_).add(S),zt(b.x,b.y,b.z)):zt(Mt.x,Mt.y,0)}for(let tt=1;tt<=c;tt++)for(let Mt=0;Mt<O;Mt++){let yt=h?B(w[Mt],nt[Mt],ft):w[Mt];M?(_.copy(T.normals[tt]).multiplyScalar(yt.x),S.copy(T.binormals[tt]).multiplyScalar(yt.y),b.copy(v[tt]).add(_).add(S),zt(b.x,b.y,b.z)):zt(yt.x,yt.y,u/c*tt)}for(let tt=x-1;tt>=0;tt--){let Mt=tt/x,yt=d*Math.cos(Mt*Math.PI/2),Ut=p*Math.sin(Mt*Math.PI/2)+m;for(let Rt=0,fe=U.length;Rt<fe;Rt++){let Yt=B(U[Rt],G[Rt],Ut);zt(Yt.x,Yt.y,u+yt)}for(let Rt=0,fe=A.length;Rt<fe;Rt++){let Yt=A[Rt];Z=J[Rt];for(let xe=0,Se=Yt.length;xe<Se;xe++){let Pe=B(Yt[xe],Z[xe],Ut);M?zt(Pe.x,Pe.y+v[c-1].y,v[c-1].x+yt):zt(Pe.x,Pe.y,u+yt)}}}ut(),xt();function ut(){let tt=r.length/3;if(h){let Mt=0,yt=O*Mt;for(let Ut=0;Ut<q;Ut++){let Rt=wt[Ut];Ue(Rt[2]+yt,Rt[1]+yt,Rt[0]+yt)}Mt=c+x*2,yt=O*Mt;for(let Ut=0;Ut<q;Ut++){let Rt=wt[Ut];Ue(Rt[0]+yt,Rt[1]+yt,Rt[2]+yt)}}else{for(let Mt=0;Mt<q;Mt++){let yt=wt[Mt];Ue(yt[2],yt[1],yt[0])}for(let Mt=0;Mt<q;Mt++){let yt=wt[Mt];Ue(yt[0]+O*c,yt[1]+O*c,yt[2]+O*c)}}i.addGroup(tt,r.length/3-tt,0)}function xt(){let tt=r.length/3,Mt=0;ht(U,Mt),Mt+=U.length;for(let yt=0,Ut=A.length;yt<Ut;yt++){let Rt=A[yt];ht(Rt,Mt),Mt+=Rt.length}i.addGroup(tt,r.length/3-tt,1)}function ht(tt,Mt){let yt=tt.length;for(;--yt>=0;){let Ut=yt,Rt=yt-1;Rt<0&&(Rt=tt.length-1);for(let fe=0,Yt=c+x*2;fe<Yt;fe++){let xe=O*fe,Se=O*(fe+1),Pe=Mt+Ut+xe,z=Mt+Rt+xe,_n=Mt+Rt+Se,ye=Mt+Ut+Se;qt(Pe,z,_n,ye)}}}function zt(tt,Mt,yt){l.push(tt),l.push(Mt),l.push(yt)}function Ue(tt,Mt,yt){ce(tt),ce(Mt),ce(yt);let Ut=r.length/3,Rt=y.generateTopUV(i,r,Ut-3,Ut-2,Ut-1);Me(Rt[0]),Me(Rt[1]),Me(Rt[2])}function qt(tt,Mt,yt,Ut){ce(tt),ce(Mt),ce(Ut),ce(Mt),ce(yt),ce(Ut);let Rt=r.length/3,fe=y.generateSideWallUV(i,r,Rt-6,Rt-3,Rt-2,Rt-1);Me(fe[0]),Me(fe[1]),Me(fe[3]),Me(fe[1]),Me(fe[2]),Me(fe[3])}function ce(tt){r.push(l[tt*3+0]),r.push(l[tt*3+1]),r.push(l[tt*3+2])}function Me(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return uv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Vf[r.type]().fromJSON(r)),new n(i,t.options)}},fv={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],f=t[r*3],c=t[r*3+1];return[new st(s,o),new st(a,l),new st(f,c)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],f=t[i*3],c=t[i*3+1],u=t[i*3+2],h=t[r*3],d=t[r*3+1],p=t[r*3+2],m=t[s*3],x=t[s*3+1],g=t[s*3+2];return Math.abs(a-c)<Math.abs(o-f)?[new st(o,1-l),new st(f,1-u),new st(h,1-p),new st(m,1-g)]:[new st(a,1-l),new st(c,1-u),new st(d,1-p),new st(x,1-g)]}};function uv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nl=class n extends Za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vr=class n extends He{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=pe(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],f=[],c=1/e,u=new N,h=new st,d=new N,p=new N,m=new N,x=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-x,d.z=g*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-x,d.z=g*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let y=0;y<=e;y++){let v=i+y*c*r,M=Math.sin(v),T=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),h.x=y/e,h.y=S/(t.length-1),a.push(h.x,h.y);let _=l[3*S+0]*M,b=l[3*S+1],E=l[3*S+0]*T;f.push(_,b,E)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let M=v+y*t.length,T=M,S=M+t.length,_=M+t.length+1,b=M+1;s.push(T,S,b),s.push(_,b,S)}this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ul=class n extends Za{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ce=class n extends He{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),f=a+1,c=l+1,u=t/a,h=e/l,d=[],p=[],m=[],x=[];for(let g=0;g<c;g++){let y=g*h-o;for(let v=0;v<f;v++){let M=v*u-s;p.push(M,-y,0),m.push(0,0,1),x.push(v/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+f*g,M=y+f*(g+1),T=y+1+f*(g+1),S=y+1+f*g;d.push(v,M,S),d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(m,3)),this.setAttribute("uv",new Xt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Fl=class n extends He{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],f=[],c=[],u=t,h=(e-t)/r,d=new N,p=new st;for(let m=0;m<=r;m++){for(let x=0;x<=i;x++){let g=s+x/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),f.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}u+=h}for(let m=0;m<r;m++){let x=m*(i+1);for(let g=0;g<i;g++){let y=g+x,v=y,M=y+i+1,T=y+i+2,S=y+1;a.push(v,M,S),a.push(M,T,S)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xi=class n extends He{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),f=0,c=[],u=new N,h=new N,d=[],p=[],m=[],x=[];for(let g=0;g<=i;g++){let y=[],v=g/i,M=o+v*a,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e,w=r+E*s;u.x=-S*Math.cos(w),u.y=T,u.z=S*Math.sin(w),p.push(u.x,u.y,u.z),h.copy(u).normalize(),m.push(h.x,h.y,h.z),x.push(E+_,1-v),y.push(f++)}c.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let v=c[g][y+1],M=c[g][y],T=c[g+1][y],S=c[g+1][y+1];(g!==0||o>0)&&d.push(v,M,S),(g!==i-1||l<Math.PI)&&d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(m,3)),this.setAttribute("uv",new Xt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ms=class n extends He{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],f=[],c=[],u=[],h=new N,d=new N,p=new N;for(let m=0;m<=i;m++){let x=o+m/i*a;for(let g=0;g<=r;g++){let y=g/r*s;d.x=(t+e*Math.cos(x))*Math.cos(y),d.y=(t+e*Math.cos(x))*Math.sin(y),d.z=e*Math.sin(x),f.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),u.push(g/r),u.push(m/i)}}for(let m=1;m<=i;m++)for(let x=1;x<=r;x++){let g=(r+1)*m+x-1,y=(r+1)*(m-1)+x-1,v=(r+1)*(m-1)+x,M=(r+1)*m+x;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fi=class n extends He{constructor(t=new El(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,f=new st,c=new N,u=[],h=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function m(){for(let v=0;v<e;v++)x(v);x(s===!1?e:0),y(),g()}function x(v){c=t.getPointAt(v/e,c);let M=o.normals[v],T=o.binormals[v];for(let S=0;S<=r;S++){let _=S/r*Math.PI*2,b=Math.sin(_),E=-Math.cos(_);l.x=E*M.x+b*T.x,l.y=E*M.y+b*T.y,l.z=E*M.z+b*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let M=1;M<=r;M++){let T=(r+1)*(v-1)+(M-1),S=(r+1)*v+(M-1),_=(r+1)*v+M,b=(r+1)*(v-1)+M;p.push(T,S,b),p.push(S,_,b)}}function y(){for(let v=0;v<=e;v++)for(let M=0;M<=r;M++)f.x=v/e,f.y=M/r,d.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Vf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ho(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Gm(r))r.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Gm(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function $n(n){let t={};for(let e=0;e<n.length;e++){let i=Ho(n[e]);for(let r in i)t[r]=i[r]}return t}function Gm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function up(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Og={clone:Ho,merge:$n},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends _r{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ho(t.uniforms),this.uniformsGroups=hv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(r.value);break;case"v2":this.uniforms[i].value=new st().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(r.value);break;case"m3":this.uniforms[i].value=new le().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wf=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends _r{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ol=class extends _r{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=ru,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xf=class extends _r{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qf=class extends _r{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ys=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yf=class extends Ys{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ed:s=t,a=2*e-i;break;case Rd:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ed:o=t,l=2*i-e;break;case Rd:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let f=(i-e)*.5,c=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(l-i),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(r-e),m=p*p,x=m*p,g=-h*x+2*h*m-h*p,y=(1+h)*x+(-1.5-2*h)*m+(-.5+h)*p+1,v=(-1-d)*x+(1.5+d)*m+.5*p,M=d*x-d*m;for(let T=0;T!==a;++T)s[T]=g*o[c+T]+y*o[f+T]+v*o[l+T]+M*o[u+T];return s}},Zf=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,c=(i-e)/(r-e),u=1-c;for(let h=0;h!==a;++h)s[h]=o[f+h]*u+o[l+h]*c;return s}},jf=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Jf=class extends Ys{interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(i-e)/(r-e),m=1-p;for(let x=0;x!==a;++x)s[x]=o[f+x]*m+o[l+x]*p;return s}let h=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[f+p],x=o[l+p],g=d*h+p*2,y=u[g],v=u[g+1],M=t*h+p*2,T=c[M],S=c[M+1],_=gv(i,e,y,T,r);s[p]=Bg(_,m,v,S,x)}return s}};function Bg(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function mv(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function gv(n,t,e,i,r){let s=(n-t)/(r-t);for(let o=0;o<8;o++){let a=Bg(s,t,e,i,r)-n;if(Math.abs(a)<1e-10)break;let l=mv(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Oi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),xf(t.settings)&&(i.settings={inTangents:Ca(t.settings.inTangents,Array),outTangents:Ca(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jf(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ll:e=this.InterpolantFactoryMethodDiscrete;break;case Pf:e=this.InterpolantFactoryMethodLinear;break;case Mf:e=this.InterpolantFactoryMethodSmooth;break;case Td:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ll;case this.InterpolantFactoryMethodLinear:return Pf;case this.InterpolantFactoryMethodSmooth:return Mf;case this.InterpolantFactoryMethodBezier:return Td}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;xf(this.settings)&&(Vm(this.settings.inTangents,t),Vm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;xf(this.settings)&&(Hm(this.settings.inTangents,t),Hm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&i_(r))for(let a=0,l=r.length;a!==l;++a){let f=r[a];if(isNaN(f)){ee("KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Mf,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,f=t[a],c=t[a+1];if(f!==c&&(a!==1||f!==t[0]))if(r)l=!0;else{let u=a*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[h+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,h=o*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,f=0;f!==i;++f)e[l+f]=e[a+f];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,xf(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Vm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Hm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Pf;var Zs=class extends Oi{constructor(t,e,i){super(t,e,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=ll;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var $f=class extends Oi{constructor(t,e,i,r){super(t,e,i,r)}};$f.prototype.ValueTypeName="color";var Kf=class extends Oi{constructor(t,e,i,r){super(t,e,i,r)}};Kf.prototype.ValueTypeName="number";var Qf=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),f=t*a;for(let c=f+a;f!==c;f+=4)di.slerpFlat(s,0,o,f-a,o,f,l);return s}},Bl=class extends Oi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Qf(this.times,this.values,this.getValueSize(),t)}};Bl.prototype.ValueTypeName="quaternion";Bl.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Oi{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=ll;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends Oi{constructor(t,e,i,r){super(t,e,i,r)}};tu.prototype.ValueTypeName="vector";var eu=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,s===!1&&r.onStart!==void 0&&r.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return f.push(c,u),this},this.removeHandler=function(c){let u=f.indexOf(c);return u!==-1&&f.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=f.length;u<h;u+=2){let d=f[u],p=f[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kg=new eu,nu=class{constructor(t){this.manager=t!==void 0?t:kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},No=class extends Ka{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sd=new ne,Wm=new N,Xm=new N,kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wm),Xm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Sd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,f=r?r.y/s.y:0;t.coordinateSystem===Na||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+f,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+f,0,0,.5,.5,0,0,0,1),e.multiply(Sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yf=new N,_f=new di,Gr=new N,Uo=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yf,_f,Gr),Gr.x===1&&Gr.y===1&&Gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,_f,Gr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(yf,_f,Gr),Gr.x===1&&Gr.y===1&&Gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,_f,Gr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Vs=new N,qm=new st,Ym=new st,hi=class extends Uo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,qm,Ym),e.subVectors(Ym,qm)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,f=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/f,r*=o.width/l,i*=o.height/f}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ld=class extends kl{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}},Fo=class extends Ka{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ld}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Mr=class extends Uo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dd=class extends kl{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Dd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ia=-90,Pa=1,Qa=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hi(Ia,Pa,t,e);r.layers=this.layers,this.add(r);let s=new hi(Ia,Pa,t,e);s.layers=this.layers,this.add(s);let o=new hi(Ia,Pa,t,e);o.layers=this.layers,this.add(o);let a=new hi(Ia,Pa,t,e);a.layers=this.layers,this.add(a);let l=new hi(Ia,Pa,t,e);l.layers=this.layers,this.add(l);let f=new hi(Ia,Pa,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let f of e)this.remove(f);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,f,c]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},iu=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hp="\\[\\]\\.:\\/",xv=new RegExp("["+hp+"]","g"),dp="[^"+hp+"]",yv="[^"+hp.replace("\\.","")+"]",_v=/((?:WC+[\/:])*)/.source.replace("WC",dp),vv=/(WCOD+)?/.source.replace("WCOD",yv),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dp),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dp),Sv=new RegExp("^"+_v+vv+Mv+bv+"$"),wv=["material","materials","bones","map"],vf=["__proto__","constructor","prototype"],Nd=class{constructor(t,e,i){let r=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(t){let e=Sv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);wv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(vf.includes(i)||vf.includes(e.objectIndex)||vf.includes(r)||vf.includes(s)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===f){f=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let o=t[r];if(o===void 0){let f=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Nd;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q5=new Float32Array(1);var Ud=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function pp(n,t,e,i){let r=Tv(i);switch(e){case tp:return n*t;case cu:return n*t/r.components*r.byteLength;case fu:return n*t/r.components*r.byteLength;case Qs:return n*t*2/r.components*r.byteLength;case uu:return n*t*2/r.components*r.byteLength;case ep:return n*t*3/r.components*r.byteLength;case vi:return n*t*4/r.components*r.byteLength;case hu:return n*t*4/r.components*r.byteLength;case Vl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pu:case gu:return Math.max(n,16)*Math.max(t,8)/4;case du:case mu:return Math.max(n,8)*Math.max(t,8)/2;case xu:case yu:case vu:case Mu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _u:case ql:case bu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Su:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Au:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Iu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Du:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ou:case Bu:case ku:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zu:case Gu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yl:case Vu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tv(n){switch(n){case _i:case Jd:return{byteLength:1,components:1};case i0:case $d:case Sr:return{byteLength:2,components:1};case au:case lu:return{byteLength:2,components:4};case br:case ou:case Jn:return{byteLength:4,components:1};case Kd:case Qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function a2(){let n=null,t=!1,e=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Iv(n){let t=new WeakMap;function e(l,f){let c=l.array,u=l.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(f,d),n.bufferData(f,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,f,c){let u=f.array,h=f.updateRanges;if(n.bindBuffer(c,l),h.length===0)n.bufferSubData(c,0,u);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let m=h[d],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(l,f){return l.start-f.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=t.get(l);f&&(n.deleteBuffer(f.buffer),t.delete(l))}function a(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,f));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,f),c.version=l.version}}return{get:s,remove:o,update:a}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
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
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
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
#endif`,Bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Xv=`#ifdef USE_BUMPMAP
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tM=`#define PI 3.141592653589793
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
} // validated`,eM=`vec3 transformedNormal = objectNormal;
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
#endif`,nM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oM="gl_FragColor = linearToOutputTexel( gl_FragColor );",aM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lM=`#ifdef USE_ENVMAP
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
#endif`,cM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,dM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xM=`#ifdef USE_GRADIENTMAP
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
}`,yM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bM=`#ifdef USE_ANISOTROPY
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
#endif`,SM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,EM=`PhysicalMaterial material;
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
#endif`,RM=`uniform sampler2D dfgLUT;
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
}`,CM=`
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
#endif`,IM=`#if defined( RE_IndirectDiffuse )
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
#endif`,PM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zM=`#if defined( USE_POINTS_UV )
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
#endif`,GM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WM=`#if defined( USE_MORPHCOLORS )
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
#endif`,XM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`#ifdef USE_MORPHTARGETS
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
#endif`,YM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QM=`#ifdef USE_NORMALMAP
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
#endif`,t4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m4=`float getShadowMask() {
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
}`,g4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x4=`#ifdef USE_SKINNING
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
#endif`,y4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_4=`#ifdef USE_SKINNING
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
#endif`,v4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w4=`#ifdef USE_TRANSMISSION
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
#endif`,T4=`#ifdef USE_TRANSMISSION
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
#endif`,A4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P4=`uniform sampler2D t2D;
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
}`,L4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D4=`uniform float backgroundBlurriness;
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
}`,N4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F4=`#include <common>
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
}`,O4=`#if DEPTH_PACKING == 3200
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
}`,B4=`#define DISTANCE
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
}`,k4=`#define DISTANCE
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
}`,z4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V4=`uniform float scale;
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
}`,H4=`uniform vec3 diffuse;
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
}`,W4=`#include <common>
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
}`,X4=`uniform vec3 diffuse;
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
}`,q4=`#define LAMBERT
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
}`,Y4=`#define LAMBERT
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
}`,Z4=`#define MATCAP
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
}`,j4=`#define MATCAP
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
}`,J4=`#define NORMAL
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
}`,$4=`#define NORMAL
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
}`,K4=`#define PHONG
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
}`,Q4=`#define PHONG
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
}`,tb=`#define STANDARD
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
}`,eb=`#define STANDARD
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
}`,nb=`#define TOON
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
}`,ib=`#define TOON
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
}`,rb=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,lb=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Pv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Nv,alphatest_fragment:Uv,alphatest_pars_fragment:Fv,aomap_fragment:Ov,aomap_pars_fragment:Bv,batching_pars_vertex:kv,batching_vertex:zv,begin_vertex:Gv,beginnormal_vertex:Vv,bsdfs:Hv,iridescence_fragment:Wv,bumpmap_pars_fragment:Xv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:Yv,clipping_planes_pars_vertex:Zv,clipping_planes_vertex:jv,color_fragment:Jv,color_pars_fragment:$v,color_pars_vertex:Kv,color_vertex:Qv,common:tM,defaultnormal_vertex:eM,displacementmap_pars_vertex:nM,displacementmap_vertex:iM,emissivemap_fragment:rM,emissivemap_pars_fragment:sM,colorspace_fragment:oM,colorspace_pars_fragment:aM,envmap_fragment:lM,envmap_common_pars_fragment:cM,envmap_pars_fragment:fM,envmap_pars_vertex:uM,envmap_physical_pars_fragment:bM,envmap_vertex:hM,fog_vertex:dM,fog_pars_vertex:pM,fog_fragment:mM,fog_pars_fragment:gM,gradientmap_pars_fragment:xM,lightmap_pars_fragment:yM,lights_lambert_fragment:_M,lights_lambert_pars_fragment:vM,lights_pars_begin:MM,lights_toon_fragment:SM,lights_toon_pars_fragment:wM,lights_phong_fragment:TM,lights_phong_pars_fragment:AM,lights_physical_fragment:EM,lights_physical_pars_fragment:RM,lights_fragment_begin:CM,lights_fragment_maps:IM,lights_fragment_end:PM,lightprobes_pars_fragment:LM,logdepthbuf_fragment:DM,logdepthbuf_pars_fragment:NM,logdepthbuf_pars_vertex:UM,logdepthbuf_vertex:FM,map_fragment:OM,map_pars_fragment:BM,map_particle_fragment:kM,map_particle_pars_fragment:zM,metalnessmap_fragment:GM,metalnessmap_pars_fragment:VM,morphinstance_vertex:HM,morphcolor_vertex:WM,morphnormal_vertex:XM,morphtarget_pars_vertex:qM,morphtarget_vertex:YM,normal_fragment_begin:ZM,normal_fragment_maps:jM,normal_pars_fragment:JM,normal_pars_vertex:$M,normal_vertex:KM,normalmap_pars_fragment:QM,clearcoat_normal_fragment_begin:t4,clearcoat_normal_fragment_maps:e4,clearcoat_pars_fragment:n4,iridescence_pars_fragment:i4,opaque_fragment:r4,packing:s4,premultiplied_alpha_fragment:o4,project_vertex:a4,dithering_fragment:l4,dithering_pars_fragment:c4,roughnessmap_fragment:f4,roughnessmap_pars_fragment:u4,shadowmap_pars_fragment:h4,shadowmap_pars_vertex:d4,shadowmap_vertex:p4,shadowmask_pars_fragment:m4,skinbase_vertex:g4,skinning_pars_vertex:x4,skinning_vertex:y4,skinnormal_vertex:_4,specularmap_fragment:v4,specularmap_pars_fragment:M4,tonemapping_fragment:b4,tonemapping_pars_fragment:S4,transmission_fragment:w4,transmission_pars_fragment:T4,uv_pars_fragment:A4,uv_pars_vertex:E4,uv_vertex:R4,worldpos_vertex:C4,background_vert:I4,background_frag:P4,backgroundCube_vert:L4,backgroundCube_frag:D4,cube_vert:N4,cube_frag:U4,depth_vert:F4,depth_frag:O4,distance_vert:B4,distance_frag:k4,equirect_vert:z4,equirect_frag:G4,linedashed_vert:V4,linedashed_frag:H4,meshbasic_vert:W4,meshbasic_frag:X4,meshlambert_vert:q4,meshlambert_frag:Y4,meshmatcap_vert:Z4,meshmatcap_frag:j4,meshnormal_vert:J4,meshnormal_frag:$4,meshphong_vert:K4,meshphong_frag:Q4,meshphysical_vert:tb,meshphysical_frag:eb,meshtoon_vert:nb,meshtoon_frag:ib,points_vert:rb,points_frag:sb,shadow_vert:ob,shadow_frag:ab,sprite_vert:lb,sprite_frag:cb},Kl=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new _l(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mi(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:Ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Oo});s.uniforms.tEquirect.value=e;let o=new ge(r,s),a=e.minFilter;return e.minFilter===zo&&(e.minFilter=Bn),new Qa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},qu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new ge(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ss||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yu(n,t,e){return new Kl(n,{minFilter:zo,generateMipmaps:t,type:Sr,colorSpace:cl,depthBuffer:e})}function o0(n,t,e){return new pn({name:n,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:zn,blending:Oo,depthTest:!1,depthWrite:!1})}function zg(n){return o0(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gg(n){return o0(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fb=256,Vg=256,ub=512,xp=class{constructor(t){this._cubeMapGenerator=new qu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(jl(6/s),16),fb),a=Math.min(2*o,Vg),l=2/a,f=2/o,c=Math.max(Math.sqrt(Math.max(s*s-f*f/3-l*l/6,0)),.25*f);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Yu(o,!1,!1),i.texture.minFilter=Bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=hb());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Ss||t.mapping===Ks?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(jl(r),Vg),ub);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function hb(){return o0("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Jr={basic:{uniforms:$n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:$n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:$n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:$n([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:$n([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:$n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:$n([Dt.points,Dt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:$n([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:$n([Dt.common,Dt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:$n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:$n([Dt.sprite,Dt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:$n([Dt.common,Dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:$n([Dt.lights,Dt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Jr.physical={uniforms:$n([Jr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Wu={r:0,b:0,g:0},db=new ne,l2=new le;l2.set(-1,0,0,0,1,0,0,0,1);function pb(n,t,e,i,r,s){let o=new Ht(0),a=r===!0?0:1,l,f,c=null,u=0,h=null,d=new WeakMap,p=null;function m(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Ss||_===Ks||_===zl||_===Gl)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(T):S=t.get(S)}return S}function x(T){let S=T.background,_=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));let b=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new xp(n)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(T){let S=!1,_=m(T);_===null?v(o,a):_&&_.isColor&&(v(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,S){let _=m(S);_&&_.isCubeTexture?(f===void 0&&(f=new ge(new mi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ho(Jr.backgroundCube.uniforms),vertexShader:Jr.backgroundCube.vertexShader,fragmentShader:Jr.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=_,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(db.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(l2),f.material.toneMapped=Te.getTransfer(_.colorSpace)!==Fe,(c!==_||u!==_.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,c=_,u=_.version,h=n.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ge(new Ce(2,2),new pn({name:"BackgroundMaterial",uniforms:Ho(Jr.background.uniforms),vertexShader:Jr.background.vertexShader,fragmentShader:Jr.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function v(T,S){T.getRGB(Wu,up(n)),e.buffers.color.setClear(Wu.r,Wu.g,Wu.b,S,s)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,v(o,a)},render:g,addToRenderList:y,dispose:M}}function mb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(A,R,C,L,U){let B=!1,O=u(A,L,C,R);s!==O&&(s=O,f(s.object)),B=d(A,L,C,U),B&&p(A,L,C,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(A,R,C,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function f(A){return n.bindVertexArray(A)}function c(A){return n.deleteVertexArray(A)}function u(A,R,C,L){let U=L.wireframe===!0,B=i[R.id];B===void 0&&(B={},i[R.id]=B);let O=A.isInstancedMesh===!0?A.id:0,W=B[O];W===void 0&&(W={},B[O]=W);let G=W[C.id];G===void 0&&(G={},W[C.id]=G);let J=G[U];return J===void 0&&(J=h(l()),G[U]=J),J}function h(A){let R=[],C=[],L=[];for(let U=0;U<e;U++)R[U]=0,C[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:A,attributes:{},index:null}}function d(A,R,C,L){let U=s.attributes,B=R.attributes,O=0,W=C.getAttributes();for(let G in W)if(W[G].location>=0){let Z=U[G],nt=B[G];if(nt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(nt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(nt=A.instanceColor)),Z===void 0||Z.attribute!==nt||nt&&Z.data!==nt.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function p(A,R,C,L){let U={},B=R.attributes,O=0,W=C.getAttributes();for(let G in W)if(W[G].location>=0){let Z=B[G];Z===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let nt={};nt.attribute=Z,Z&&Z.data&&(nt.data=Z.data),U[G]=nt,O++}s.attributes=U,s.attributesNum=O,s.index=L}function m(){let A=s.newAttributes;for(let R=0,C=A.length;R<C;R++)A[R]=0}function x(A){g(A,0)}function g(A,R){let C=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;C[A]=1,L[A]===0&&(n.enableVertexAttribArray(A),L[A]=1),U[A]!==R&&(n.vertexAttribDivisor(A,R),U[A]=R)}function y(){let A=s.newAttributes,R=s.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==A[C]&&(n.disableVertexAttribArray(C),R[C]=0)}function v(A,R,C,L,U,B,O){O===!0?n.vertexAttribIPointer(A,R,C,U,B):n.vertexAttribPointer(A,R,C,L,U,B)}function M(A,R,C,L){m();let U=L.attributes,B=C.getAttributes(),O=R.defaultAttributeValues;for(let W in B){let G=B[W];if(G.location>=0){let J=U[W];if(J===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let Z=J.normalized,nt=J.itemSize,wt=t.get(J);if(wt===void 0)continue;let q=wt.buffer,ft=wt.type,ut=wt.bytesPerElement,xt=ft===n.INT||ft===n.UNSIGNED_INT||J.gpuType===ou;if(J.isInterleavedBufferAttribute){let ht=J.data,zt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ue=J.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let qt=0;qt<G.locationSize;qt++)g(G.location+qt,ht.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let qt=0;qt<G.locationSize;qt++)x(G.location+qt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let qt=0;qt<G.locationSize;qt++)v(G.location+qt,nt/G.locationSize,ft,Z,zt*ut,(Ue+nt/G.locationSize*qt)*ut,xt)}else{if(J.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht,J.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ht=0;ht<G.locationSize;ht++)x(G.location+ht);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ht=0;ht<G.locationSize;ht++)v(G.location+ht,nt/G.locationSize,ft,Z,nt*ut,nt/G.locationSize*ht*ut,xt)}}else if(O!==void 0){let Z=O[W];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(G.location,Z);break;case 3:n.vertexAttrib3fv(G.location,Z);break;case 4:n.vertexAttrib4fv(G.location,Z);break;default:n.vertexAttrib1fv(G.location,Z)}}}}y()}function T(){E();for(let A in i){let R=i[A];for(let C in R){let L=R[C];for(let U in L){let B=L[U];for(let O in B)c(B[O].object),delete B[O];delete L[U]}}delete i[A]}}function S(A){if(i[A.id]===void 0)return;let R=i[A.id];for(let C in R){let L=R[C];for(let U in L){let B=L[U];for(let O in B)c(B[O].object),delete B[O];delete L[U]}}delete i[A.id]}function _(A){for(let R in i){let C=i[R];for(let L in C){let U=C[L];if(U[A.id]===void 0)continue;let B=U[A.id];for(let O in B)c(B[O].object),delete B[O];delete U[A.id]}}}function b(A){for(let R in i){let C=i[R],L=A.isInstancedMesh===!0?A.id:0,U=C[L];if(U!==void 0){for(let B in U){let O=U[B];for(let W in O)c(O[W].object),delete O[W];delete U[B]}delete C[L],Object.keys(C).length===0&&delete i[R]}}}function E(){w(),o=!0,s!==r&&(s=r,f(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:x,disableUnusedAttributes:y}}function gb(n,t,e){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,c){c!==0&&(n.drawArraysInstanced(i,l,f,c),e.update(f,i,c))}function a(l,f,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,c);let h=0;for(let d=0;d<c;d++)h+=f[d];e.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function xb(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==vi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==_i&&_!==Jn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",c=l(f);c!==f&&($t("WebGLRenderer:",f,"not supported, using",c,"instead."),f=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:T,samples:S}}function yb(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Li,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||r;return r=h,i=u.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=c(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||s&&!x)s?c(null):f();else{let y=s?0:i,v=y*4,M=g.clippingState||null;l.value=M,M=c(p,h,v,d);for(let T=0;T!==v;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function f(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,h,d,p){let m=u!==null?u.length:0,x=null;if(m!==0){if(x=l.value,p!==!0||x===null){let g=d+m*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let v=0,M=d;v!==m;++v,M+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}var Hg=256,_b=3,vb=20,c2=256,f2=16,Mb=3,bb=new N,Sb=new Ht,to=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=bb}=s,l=this._renderer;this._setSize(o);let f=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(Sb));let x=new Qa(i,r,c);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hg,jl(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===Ks?this._setSize(t.image.length===0?Hg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yu(t,!1,!1),i=Math.log2(t)-_b;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wb(),this._integrationMaterial=Tb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/f2);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Mb)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(c2*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ab());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function wb(){return o0("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c2}u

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
	`)}function Tb(){return o0("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f2}},`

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
	`)}function Ab(){return o0("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vb}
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
	`)}function Eb(n){let t=new WeakMap,e=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===zl||d===Gl)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let m=new Kl(p.height);return m.fromEquirectangularTexture(n,h),t.set(h,m),h.addEventListener("dispose",f),a(m.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===zl||d===Gl,m=d===Ss||d===Ks;if(p||m){let x=e.get(h),g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new to(n)),x=p?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let y=h.image;return p&&y&&y.height>0||m&&y&&l(y)?(i===null&&(i=new to(n)),x=p?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",c),x.texture):null}}}return h}function a(h,d){return d===zl?h.mapping=Ss:d===Gl&&(h.mapping=Ks),h}function l(h){let d=0,p=6;for(let m=0;m<p;m++)h[m]!==void 0&&d++;return d===p}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function Rb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Hr("WebGLRenderer: "+i+" extension not supported."),r}}}function Cb(n,t,e,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let m=s.get(p);m&&(t.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function f(p,m){return r[m.id]!==void 0||(m.addEventListener("dispose",a),r[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(p){let m=p.attributes;for(let x in m)t.update(m[x],n.ARRAY_BUFFER)}function u(p){let m=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let y=m!==null?m.count:x.count-1,v=x.count>=65535?za:Ws,M=new v(Math.ceil(y/3)*6,1),T=M.array;if(m!==null){let _=m.array;g=m.version;for(let b=0,E=0;b<y;b+=3){let w=_[b+0],A=_[b+1],R=_[b+2];T[E++]=w,T[E++]=A,T[E++]=A,T[E++]=R,T[E++]=R,T[E++]=w}}else{g=x.version;for(let _=0,b=0;_<y;_+=3){let E=_+0,w=_+1,A=_+2;T[b++]=E,T[b++]=w,T[b++]=w,T[b++]=A,T[b++]=A,T[b++]=E}}M.version=g;let S=s.get(p);S&&t.remove(S),s.set(p,M)}function h(p){let m=s.get(p);if(m){let x=p.index;x!==null&&m.version<x.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in r){let m=r[p].deref();m!==void 0&&l(m)}}return{get:f,update:c,getWireframeAttribute:h,dispose:d}}function Ib(n,t,e){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){n.drawElements(i,h,s,u*o),e.update(h,i,1)}function f(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,u*o,d),e.update(h,i,d))}function c(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x];e.update(m,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=f,this.renderMultiDraw=c}function Pb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Lb(n,t,e){let i=new WeakMap,r=new Ae;function s(o,a,l){let f=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=i.get(a);if(h===void 0||h.count!==u){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let M=a.attributes.position.count*v,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*u),_=new dl(S,M,T,u);_.type=Jn,_.needsUpdate=!0;let b=v*4;for(let w=0;w<u;w++){let A=x[w],R=g[w],C=y[w],L=M*T*4*w;for(let U=0;U<A.count;U++){let B=U*b;d===!0&&(r.fromBufferAttribute(A,U),S[L+B+0]=r.x,S[L+B+1]=r.y,S[L+B+2]=r.z,S[L+B+3]=0),p===!0&&(r.fromBufferAttribute(R,U),S[L+B+4]=r.x,S[L+B+5]=r.y,S[L+B+6]=r.z,S[L+B+7]=0),m===!0&&(r.fromBufferAttribute(C,U),S[L+B+8]=r.x,S[L+B+9]=r.y,S[L+B+10]=r.z,S[L+B+11]=C.itemSize===4?r.w:1)}}h={count:u,texture:_,size:new st(M,T)},i.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<f.length;m++)d+=f[m];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",f)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Db(n,t,e,i,r){let s=new WeakMap;function o(f){let c=r.render.frame,u=f.geometry,h=t.get(f,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),s.get(f)!==c&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),s.set(f,c))),f.isSkinnedMesh){let d=f.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function l(f){let c=f.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var Nb={[Gd]:"LINEAR_TONE_MAPPING",[Vd]:"REINHARD_TONE_MAPPING",[Hd]:"CINEON_TONE_MAPPING",[ko]:"ACES_FILMIC_TONE_MAPPING",[Xd]:"AGX_TONE_MAPPING",[qd]:"NEUTRAL_TONE_MAPPING",[Wd]:"CUSTOM_TONE_MAPPING"};function Ub(n,t,e,i,r,s){let o=new Un(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,f=null,c=new He;c.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ge(c,u),d=new Mr(-1,1,1,-1,0,1),p=null,m=null,x=!1,g,y=null,v=[],M=!1,T=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<v.length;b++){let E=v[b];E.setSize&&E.setSize(S,_)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let _=o.width,b=o.height;v.length>0&&a===null&&(a=new Un(_,b,{type:Sr,depthBuffer:!1,stencilBuffer:!1}),l=new Un(_,b,{type:Sr,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&v.some(w=>w.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&f===null&&(f=new tr(_,b),s===!0&&(f.format=Yr,f.type=Go)),o.dispose(),o.depthTexture=E?f:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let w=0;w<v.length;w++){let A=v[w];A.setSize&&A.setSize(_,b),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(f)}},this.begin=function(S,_){if(x||S.toneMapping===qr&&v.length===0)return!1;if(y=_,_!==null){let b=_.width,E=_.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=qr,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,x=!0;let _=performance.now(),b=(_-T)/1e3;T=_;let E=o,w=a;for(let A=0;A<v.length;A++){let R=v[A];R.enabled!==!1&&(R.render(S,w,E,b),R.needsSwap!==!1&&(E=w,w=w===a?l:a))}if(p!==S.outputColorSpace||m!==S.toneMapping){p=S.outputColorSpace,m=S.toneMapping,u.defines={},Te.getTransfer(p)===Fe&&(u.defines.SRGB_TRANSFER="");let A=Nb[m];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(y),S.render(h,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),c.dispose(),u.dispose()}}var u2=new dn,h2=new tr(1,1),d2=new vl(1),p2=new dl,m2=new Nf,g2=new _l,Wg=[],Xg=[],qg=new Float32Array(16),Yg=new Float32Array(9),Zg=new Float32Array(4);function a0(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Wg[r];if(s===void 0&&(s=new Float32Array(r),Wg[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zu(n,t){let e=Xg[t];e===void 0&&(e=new Int32Array(t),Xg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2fv(this.addr,t),Ln(e,t)}}function Bb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;n.uniform3fv(this.addr,t),Ln(e,t)}}function kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4fv(this.addr,t),Ln(e,t)}}function zb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,i))return;Zg.set(i),n.uniformMatrix2fv(this.addr,!1,Zg),Ln(e,i)}}function Gb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,i))return;Yg.set(i),n.uniformMatrix3fv(this.addr,!1,Yg),Ln(e,i)}}function Vb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,i))return;qg.set(i),n.uniformMatrix4fv(this.addr,!1,qg),Ln(e,i)}}function Hb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2iv(this.addr,t),Ln(e,t)}}function Xb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;n.uniform3iv(this.addr,t),Ln(e,t)}}function qb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4iv(this.addr,t),Ln(e,t)}}function Yb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2uiv(this.addr,t),Ln(e,t)}}function jb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;n.uniform3uiv(this.addr,t),Ln(e,t)}}function Jb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4uiv(this.addr,t),Ln(e,t)}}function ju(n){return n.version===0&&(n.compareFunction=rp,n.needsUpdate=!0),n}function $b(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ju(h2):s=u2,e.setTexture2D(t||s,r)}function Kb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||m2,r)}function Qb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ju(d2):s=g2,e.setTextureCube(t||s,r)}function tS(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||p2,r)}function eS(n){switch(n){case 5126:return Fb;case 35664:return Ob;case 35665:return Bb;case 35666:return kb;case 35674:return zb;case 35675:return Gb;case 35676:return Vb;case 5124:case 35670:return Hb;case 35667:case 35671:return Wb;case 35668:case 35672:return Xb;case 35669:case 35673:return qb;case 5125:return Yb;case 36294:return Zb;case 36295:return jb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return tS}}function nS(n,t){n.uniform1fv(this.addr,t)}function iS(n,t){let e=a0(t,this.size,2);n.uniform2fv(this.addr,e)}function rS(n,t){let e=a0(t,this.size,3);n.uniform3fv(this.addr,e)}function sS(n,t){let e=a0(t,this.size,4);n.uniform4fv(this.addr,e)}function oS(n,t){let e=a0(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function aS(n,t){let e=a0(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lS(n,t){let e=a0(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cS(n,t){n.uniform1iv(this.addr,t)}function fS(n,t){n.uniform2iv(this.addr,t)}function uS(n,t){n.uniform3iv(this.addr,t)}function hS(n,t){n.uniform4iv(this.addr,t)}function dS(n,t){n.uniform1uiv(this.addr,t)}function pS(n,t){n.uniform2uiv(this.addr,t)}function mS(n,t){n.uniform3uiv(this.addr,t)}function gS(n,t){n.uniform4uiv(this.addr,t)}function xS(n,t,e){let i=this.cache,r=t.length,s=Zu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=ju(h2):o=u2;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function yS(n,t,e){let i=this.cache,r=t.length,s=Zu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||m2,s[o])}function _S(n,t,e){let i=this.cache,r=t.length,s=Zu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ju(d2):o=g2;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function vS(n,t,e){let i=this.cache,r=t.length,s=Zu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||p2,s[o])}function MS(n){switch(n){case 5126:return nS;case 35664:return iS;case 35665:return rS;case 35666:return sS;case 35674:return oS;case 35675:return aS;case 35676:return lS;case 5124:case 35670:return cS;case 35667:case 35671:return fS;case 35668:case 35672:return uS;case 35669:case 35673:return hS;case 5125:return dS;case 36294:return pS;case 36295:return mS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return xS;case 35679:case 36299:case 36307:return yS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return vS}}var yp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eS(e.type)}},_p=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=MS(e.type)}},vp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},mp=/(\w+)(\])?(\[|\.)?/g;function jg(n,t){n.seq.push(t),n.map[t.id]=t}function bS(n,t,e){let i=n.name,r=i.length;for(mp.lastIndex=0;;){let s=mp.exec(i),o=mp.lastIndex,a=s[1],l=s[2]==="]",f=s[3];if(l&&(a=a|0),f===void 0||f==="["&&o+2===r){jg(e,f===void 0?new yp(a,n,t):new _p(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new vp(a),jg(e,u)),e=u}}}var r0=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);bS(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Jg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var SS=37297,wS=0;function TS(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var $g=new le;function AS(n){Te._getMatrix($g,Te.workingColorSpace,n);let t=`mat3( ${$g.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case fl:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+TS(n.getShaderSource(t),a)}else return s}function ES(n,t){let e=AS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RS={[Gd]:"Linear",[Vd]:"Reinhard",[Hd]:"Cineon",[ko]:"ACESFilmic",[Xd]:"AgX",[qd]:"Neutral",[Wd]:"Custom"};function CS(n,t){let e=RS[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xu=new N;function IS(){Te.getLuminanceCoefficients(Xu);let n=Xu.x.toFixed(4),t=Xu.y.toFixed(4),e=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($l).join(`
`)}function LS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function DS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $l(n){return n!==""}function Qg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function t2(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var NS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mp(n){return n.replace(NS,US)}function US(n,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mp(e)}var FS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e2(n){return n.replace(FS,OS)}function OS(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function n2(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var BS={[bs]:"SHADOWMAP_TYPE_PCF",[t0]:"SHADOWMAP_TYPE_VSM"};function kS(n){return BS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zS={[Ks]:"ENVMAP_MODE_REFRACTION"};function GS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VS={[ru]:"ENVMAP_BLENDING_MULTIPLY",[mg]:"ENVMAP_BLENDING_MIX",[gg]:"ENVMAP_BLENDING_ADD"};function HS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":VS[n.combine]||"ENVMAP_BLENDING_NONE"}function WS(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kS(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=GS(e),u=HS(e),h=PS(e),d=LS(s),p=r.createProgram(),m,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($l).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($l).join(`
`),x.length>0&&(x+=`
`)):(m=[n2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($l).join(`
`),x=[n2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qr?"#define TONE_MAPPING":"",e.toneMapping!==qr?me.tonemapping_pars_fragment:"",e.toneMapping!==qr?CS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,ES("linearToOutputTexel",e.outputColorSpace),IS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($l).join(`
`)),o=Mp(o),o=Qg(o,e),o=t2(o,e),a=Mp(a),a=Qg(a,e),a=t2(a,e),o=e2(o),a=e2(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===op?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===op?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+m+o,v=g+x+a,M=Jg(r,r.VERTEX_SHADER,y),T=Jg(r,r.FRAGMENT_SHADER,v);r.attachShader(p,M),r.attachShader(p,T),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(w){if(n.debug.checkShaderErrors){let A=r.getProgramInfoLog(p)||"",R=r.getShaderInfoLog(M)||"",C=r.getShaderInfoLog(T)||"",L=A.trim(),U=R.trim(),B=C.trim(),O=!0,W=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,T);else{let G=Kg(r,M,"vertex"),J=Kg(r,T,"fragment");ee("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+G+`
`+J)}else L!==""?$t("WebGLProgram: Program Info Log:",L):(U===""||B==="")&&(W=!1);W&&(w.diagnostics={runnable:O,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:x}})}r.deleteShader(M),r.deleteShader(T),_=new r0(r,p),b=DS(r,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,SS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var XS=0,bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sp(t),e.set(t,i)),i}},Sp=class{constructor(t){this.id=XS++,this.code=t,this.usedTimes=0}};function qS(n){return n===Qs||n===ql||n===Yl}function YS(n,t,e,i,r,s){let o=new pl,a=new bp,l=new Set,f=[],c=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,E,w,A,R){let C=w.fog,L=A.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||U,B),W=h[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=J!==void 0?J.length:0,nt=0;L.morphAttributes.position!==void 0&&(nt=1),L.morphAttributes.normal!==void 0&&(nt=2),L.morphAttributes.color!==void 0&&(nt=3);let wt,q,ft,ut;if(W){let Lt=Jr[W];wt=Lt.vertexShader,q=Lt.fragmentShader}else{wt=_.vertexShader,q=_.fragmentShader;let Lt=a.getVertexShaderStage(_),de=a.getFragmentShaderStage(_);a.update(_,Lt,de),ft=Lt.id,ut=de.id}let xt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),zt=A.isInstancedMesh===!0,Ue=A.isBatchedMesh===!0,qt=!!_.map,ce=!!_.matcap,Me=!!O,tt=Me&&O.isPMREMTexture===!0,Mt=!!_.aoMap,yt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,Rt=!!_.normalMap,fe=!!_.displacementMap,Yt=!!_.emissiveMap,xe=!!_.metalnessMap,Se=!!_.roughnessMap,Pe=_.anisotropy>0,z=_.clearcoat>0,_n=_.diffuseRoughness>0,ye=_.dispersion>0,Ge=_.retroreflectivity>0,_t=_.iridescence>0,on=_.sheen>0,te=_.transmission>0,ae=Pe&&!!_.anisotropyMap,D=z&&!!_.clearcoatMap,I=z&&!!_.clearcoatNormalMap,V=z&&!!_.clearcoatRoughnessMap,at=_n&&!!_.diffuseRoughnessMap,rt=_t&&!!_.iridescenceMap,vt=_t&&!!_.iridescenceThicknessMap,Tt=on&&!!_.sheenColorMap,Q=on&&!!_.sheenRoughnessMap,et=!!_.specularMap,bt=!!_.specularColorMap,Ft=!!_.specularIntensityMap,F=te&&!!_.transmissionMap,$=te&&!!_.thicknessMap,lt=!!_.gradientMap,pt=!!_.alphaMap,Ct=_.alphaTest>0,Pt=!!_.alphaHash,re=!!_.extensions,ct=qr;_.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let ue=tt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Vt={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:q,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Ue,batchingColor:Ue&&A._colorsTexture!==null,instancing:zt,instancingColor:zt&&A.instanceColor!==null,instancingMorph:zt&&A.morphTexture!==null,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:ce,envMap:Me,envMapMode:Me&&O.mapping,envMapPMREM:tt,envMapMaxLod:tt?ue.length-1:null,envMapSize:tt?ue[0].width:null,aoMap:Mt,lightMap:yt,bumpMap:Ut,normalMap:Rt,displacementMap:fe,emissiveMap:Yt,normalMapObjectSpace:Rt&&_.normalMapType===vg,normalMapTangentSpace:Rt&&_.normalMapType===Zl,packedNormalMap:Rt&&_.normalMapType===Zl&&qS(_.normalMap.format),metalnessMap:xe,roughnessMap:Se,anisotropy:Pe,anisotropyMap:ae,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:I,clearcoatRoughnessMap:V,diffuseRoughness:_n,diffuseRoughnessMap:at,dispersion:ye,retroreflection:Ge,iridescence:_t,iridescenceMap:rt,iridescenceThicknessMap:vt,sheen:on,sheenColorMap:Tt,sheenRoughnessMap:Q,specularMap:et,specularColorMap:bt,specularIntensityMap:Ft,transmission:te,transmissionMap:F,thicknessMap:$,gradientMap:lt,opaque:_.transparent===!1&&_.blending===e0&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:Ct,alphaHash:Pt,combine:_.combine,mapUv:qt&&d(_.map.channel),aoMapUv:Mt&&d(_.aoMap.channel),lightMapUv:yt&&d(_.lightMap.channel),bumpMapUv:Ut&&d(_.bumpMap.channel),normalMapUv:Rt&&d(_.normalMap.channel),displacementMapUv:fe&&d(_.displacementMap.channel),emissiveMapUv:Yt&&d(_.emissiveMap.channel),metalnessMapUv:xe&&d(_.metalnessMap.channel),roughnessMapUv:Se&&d(_.roughnessMap.channel),anisotropyMapUv:ae&&d(_.anisotropyMap.channel),clearcoatMapUv:D&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(_.sheenRoughnessMap.channel),specularMapUv:et&&d(_.specularMap.channel),specularColorMapUv:bt&&d(_.specularColorMap.channel),specularIntensityMapUv:Ft&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:pt&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Rt||Pe),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(qt||pt),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Te.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Te.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yi,flipSided:_.side===zn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function m(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)b.push(E),b.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(x(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=h[_.type],E;if(b){let w=Jr[b];E=Og.clone(w.uniforms)}else E=_.uniforms;return E}function v(_,b){let E=c.get(b);return E!==void 0?++E.usedTimes:(E=new WS(n,b,_,r),f.push(E),c.set(b,E)),E}function M(_){if(--_.usedTimes===0){let b=f.indexOf(_);f[b]=f[f.length-1],f.pop(),c.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:f,dispose:S}}function ZS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function jS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function i2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function r2(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,m,x,g){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=o(h),y.groupOrder=m,y.renderOrder=h.renderOrder,y.z=x,y.group=g),t++,y}function l(h,d,p,m,x,g,y){y.reversedDepth===!0&&(x=-x);let v=a(h,d,p,m,x,g);p.transmission>0?i.push(v):p.transparent===!0?r.push(v):e.push(v)}function f(h,d,p,m,x,g){let y=a(h,d,p,m,x,g);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):e.unshift(y)}function c(h,d){e.length>1&&e.sort(h||jS),i.length>1&&i.sort(d||i2),r.length>1&&r.sort(d||i2)}function u(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:f,finish:u,sort:c}}function JS(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new r2,n.set(i,[o])):r>=s.length?(o=new r2,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $S(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ht};break;case"SpotLight":e={position:new N,direction:new N,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function KS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var QS=0;function tw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ew(n){let t=new $S,e=KS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new N,s=new ne,o=new ne;function a(f){let c=0,u=0,h=0,d=0,p=0,m=0,x=0,g=0,y=0,v=0,M=0,T=0,S=0,_=0,b=0,E=0;f.sort(tw);for(let A=0,R=f.length;A<R;A++){let C=f[A],L=C.color,U=C.intensity,B=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qs?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=L.r*U,u+=L.g*U,h+=L.b*U;else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,J=e.get(C);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=O;let Z=G.getViewportCount();for(let nt=0;nt<Z;nt++)i.sunShadowMatrix[m+nt]=G.getMatrix(nt),i.sunShadowCascade[m+nt]=G._cascadeData[nt];m+=Z,p++}i.sun[d]=W,d++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,J=e.get(C);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,i.directionalShadow[x]=J,i.directionalShadowMap[x]=O,i.directionalShadowMatrix[x]=C.shadow.matrix,T++}i.directional[x]=W,x++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(L).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[y]=W;let G=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,G.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[y]=G.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=O,_++}y++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(L).multiplyScalar(U),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=W,v++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let G=C.shadow,J=e.get(C);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,J.shadowCameraNear=G.camera.near,J.shadowCameraFar=G.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=W,g++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(U),W.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[M]=W,M++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=h;let w=i.hash;(w.sunLength!==d||w.directionalLength!==x||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==v||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=x,i.spot.length=y,i.rectArea.length=v,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,w.sunLength=d,w.directionalLength=x,w.pointLength=g,w.spotLength=y,w.rectAreaLength=v,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=b,i.version=QS++)}function l(f,c){let u=0,h=0,d=0,p=0,m=0,x=0,g=c.matrixWorldInverse;for(let y=0,v=f.length;y<v;y++){let M=f[y];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(M.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=i.rectArea[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function s2(n){let t=new ew(n),e=[],i=[],r=[];function s(u){c.camera=u,e.length=0,i.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function f(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:f,pushLight:o,pushShadow:a}}function nw(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new s2(n),t.set(r,[a])):s>=o.length?(a=new s2(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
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
}`,sw=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ow=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],o2=new ne,Jl=new N,gp=new N;function aw(n,t,e){let i=new qs,r=new st,s=new st,o=new Ae,a=new Xf,l=new qf,f={},c=e.maxTextureSize,u={[$s]:zn,[zn]:$s,[yi]:yi},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:iw,fragmentShader:rw}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ge(p,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(S,_,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Jm&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let E=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Oo),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=S.length;L<U;L++){let B=S[L],O=B.shadow;if(O===void 0){$t("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let W=O.getFrameExtents();r.multiply(W),s.copy(O.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,O.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,O.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===t0){if(B.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Un(r.x,r.y,{format:Qs,type:Sr,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new tr(r.x,r.y,Jn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Wr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn}else B.isPointLight?(O.map=new Kl(r.x),O.map.depthTexture=new vl(r.x,br)):(O.map=new Un(r.x,r.y),O.map.depthTexture=new tr(r.x,r.y,br)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Wr,this.type===bs?(O.map.depthTexture.compareFunction=G?ip:np,O.map.depthTexture.minFilter=Bn,O.map.depthTexture.magFilter=Bn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,b);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let nt=0;nt<J;nt++){let wt=O.getCamera(nt);if(B.isPointLight){let q=O.camera,ft=O.matrix,ut=B.distance||q.far;ut!==q.far&&(q.far=ut,q.updateProjectionMatrix()),Jl.setFromMatrixPosition(B.matrixWorld),q.position.copy(Jl),gp.copy(q.position),gp.add(sw[nt]),q.up.copy(ow[nt]),q.lookAt(gp),q.updateMatrixWorld(),ft.makeTranslation(-Jl.x,-Jl.y,-Jl.z),o2.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(o2,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(O.map),n.clear());let q=O.getViewport(nt);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),R.viewport(o)}i=O.getFrustum(nt),M(_,b,wt,B,Z,this.type)}O.isPointLightShadow!==!0&&this.type===t0&&y(O,b),O.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(E,w,A)};function y(S,_){let b=t.update(m);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Un(r.x,r.y,{format:Qs,type:Sr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,m,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,b,d,m,null)}function v(S,_,b,E){let w=null,A=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=w.uuid,C=_.uuid,L=f[R];L===void 0&&(L={},f[R]=L);let U=L[C];U===void 0&&(U=w.clone(),L[C]=U,_.addEventListener("dispose",T)),w=U}if(w.visible=_.visible,w.wireframe=_.wireframe,E===t0?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:u[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=b}return w}function M(S,_,b,E,w,A){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===t0)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=t.update(S),U=S.material;if(Array.isArray(U)){let B=L.groups;for(let O=0,W=B.length;O<W;O++){let G=B[O],J=U[G.materialIndex];if(J&&J.visible){let Z=v(S,J,E,A);S.onBeforeShadow(n,S,_,b,L,Z,G),n.renderBufferDirect(b,null,L,Z,S,G),S.onAfterShadow(n,S,_,b,L,Z,G)}}}else if(U.visible){let B=v(S,U,E,A);S.onBeforeShadow(n,S,_,b,L,B,null),n.renderBufferDirect(b,null,L,B,S,null),S.onAfterShadow(n,S,_,b,L,B,null)}}let C=S.children;for(let L=0,U=C.length;L<U;L++)M(C[L],_,b,E,w,A)}function T(S){S.target.removeEventListener("dispose",T);for(let b in f){let E=f[b],w=S.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function lw(n,t){function e(){let F=!1,$=new Ae,lt=null,pt=new Ae(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!F&&(n.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,Pt,re,ct,ue){ue===!0&&(Ct*=ct,Pt*=ct,re*=ct),$.set(Ct,Pt,re,ct),pt.equals($)===!1&&(n.clearColor(Ct,Pt,re,ct),pt.copy($))},reset:function(){F=!1,lt=null,pt.set(-1,0,0,0)}}}function i(){let F=!1,$=!1,lt=null,pt=null,Ct=null;return{setReversed:function(Pt){if($!==Pt){let re=t.get("EXT_clip_control");Pt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),$=Pt;let ct=Ct;Ct=null,this.setClear(ct)}},getReversed:function(){return $},setTest:function(Pt){Pt?ht(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Pt){lt!==Pt&&!F&&(n.depthMask(Pt),lt=Pt)},setFunc:function(Pt){if($&&(Pt=Ig[Pt]),pt!==Pt){switch(Pt){case Sf:n.depthFunc(n.NEVER);break;case wf:n.depthFunc(n.ALWAYS);break;case Tf:n.depthFunc(n.LESS);break;case Da:n.depthFunc(n.LEQUAL);break;case Af:n.depthFunc(n.EQUAL);break;case Ef:n.depthFunc(n.GEQUAL);break;case Rf:n.depthFunc(n.GREATER);break;case Cf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){Ct!==Pt&&(Ct=Pt,$&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){F=!1,lt=null,pt=null,Ct=null,$=!1}}}function r(){let F=!1,$=null,lt=null,pt=null,Ct=null,Pt=null,re=null,ct=null,ue=null;return{setTest:function(Vt){F||(Vt?ht(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Vt){$!==Vt&&!F&&(n.stencilMask(Vt),$=Vt)},setFunc:function(Vt,Lt,de){(lt!==Vt||pt!==Lt||Ct!==de)&&(n.stencilFunc(Vt,Lt,de),lt=Vt,pt=Lt,Ct=de)},setOp:function(Vt,Lt,de){(Pt!==Vt||re!==Lt||ct!==de)&&(n.stencilOp(Vt,Lt,de),Pt=Vt,re=Lt,ct=de)},setLocked:function(Vt){F=Vt},setClear:function(Vt){ue!==Vt&&(n.clearStencil(Vt),ue=Vt)},reset:function(){F=!1,$=null,lt=null,pt=null,Ct=null,Pt=null,re=null,ct=null,ue=null}}}let s=new e,o=new i,a=new r,l={},f=new WeakMap,c={},u={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,y=null,v=null,M=null,T=null,S=null,_=null,b=new Ht(0,0,0),E=0,w=!1,A=null,R=null,C=null,L=null,U=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=W>=2);let J=null,Z={},nt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),q=new Ae().fromArray(nt),ft=new Ae().fromArray(wt);function ut(F,$,lt,pt){let Ct=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(F,Pt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<lt;re++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D($+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Pt}let xt={};xt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(Da),Rt(!1),fe(Fd),ht(n.CULL_FACE),yt(Oo);function ht(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function zt(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function Ue(F,$){return F===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===$&&h[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),h[n.DRAW_FRAMEBUFFER]=$,h[n.READ_FRAMEBUFFER]=$,!0):h[F]===$?!1:(n.bindFramebuffer(F,$),h[F]=$,!0)}function qt(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),h[F]||null}function ce(F,$){let lt=p,pt=!1;if(F){lt=d.get($),lt===void 0&&(lt=[],d.set($,lt));let Ct=F.textures;if(lt.length!==Ct.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,re=Ct.length;Pt<re;Pt++)lt[Pt]=n.COLOR_ATTACHMENT0+Pt;lt.length=Ct.length,pt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,pt=!0);pt&&n.drawBuffers(lt)}function Me(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let tt={[Bo]:n.FUNC_ADD,[Km]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};tt[tg]=n.MIN,tt[eg]=n.MAX;let Mt={[ng]:n.ZERO,[ig]:n.ONE,[rg]:n.SRC_COLOR,[kd]:n.SRC_ALPHA,[fg]:n.SRC_ALPHA_SATURATE,[lg]:n.DST_COLOR,[og]:n.DST_ALPHA,[sg]:n.ONE_MINUS_SRC_COLOR,[zd]:n.ONE_MINUS_SRC_ALPHA,[cg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[ug]:n.CONSTANT_COLOR,[hg]:n.ONE_MINUS_CONSTANT_COLOR,[dg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(F,$,lt,pt,Ct,Pt,re,ct,ue,Vt){if(F===Oo){x===!0&&(zt(n.BLEND),x=!1);return}if(x===!1&&(ht(n.BLEND),x=!0),F!==$m){if(F!==g||Vt!==w){if((y!==Bo||T!==Bo)&&(n.blendEquation(n.FUNC_ADD),y=Bo,T=Bo),Vt)switch(F){case e0:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case n0:n.blendFunc(n.ONE,n.ONE);break;case Od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",F);break}else switch(F){case e0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case n0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Od:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bd:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",F);break}v=null,M=null,S=null,_=null,b.set(0,0,0),E=0,g=F,w=Vt}return}Ct=Ct||$,Pt=Pt||lt,re=re||pt,($!==y||Ct!==T)&&(n.blendEquationSeparate(tt[$],tt[Ct]),y=$,T=Ct),(lt!==v||pt!==M||Pt!==S||re!==_)&&(n.blendFuncSeparate(Mt[lt],Mt[pt],Mt[Pt],Mt[re]),v=lt,M=pt,S=Pt,_=re),(ct.equals(b)===!1||ue!==E)&&(n.blendColor(ct.r,ct.g,ct.b,ue),b.copy(ct),E=ue),g=F,w=!1}function Ut(F,$){F.side===yi?zt(n.CULL_FACE):ht(n.CULL_FACE);let lt=F.side===zn;$&&(lt=!lt),Rt(lt),F.blending===e0&&F.transparent===!1?yt(Oo):yt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let pt=F.stencilWrite;a.setTest(pt),pt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(F){A!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),A=F)}function fe(F){F!==Zm?(ht(n.CULL_FACE),F!==R&&(F===Fd?n.cullFace(n.BACK):F===jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),R=F}function Yt(F){F!==C&&(O&&n.lineWidth(F),C=F)}function xe(F,$,lt){F?(ht(n.POLYGON_OFFSET_FILL),(L!==$||U!==lt)&&(L=$,U=lt,o.getReversed()&&($=-$,lt=-lt),n.polygonOffset($,lt))):zt(n.POLYGON_OFFSET_FILL)}function Se(F){F?ht(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function Pe(F){F===void 0&&(F=n.TEXTURE0+B-1),J!==F&&(n.activeTexture(F),J=F)}function z(F,$,lt){lt===void 0&&(J===null?lt=n.TEXTURE0+B-1:lt=J);let pt=Z[lt];pt===void 0&&(pt={type:void 0,texture:void 0},Z[lt]=pt),(pt.type!==F||pt.texture!==$)&&(J!==lt&&(n.activeTexture(lt),J=lt),n.bindTexture(F,$||xt[F]),pt.type=F,pt.texture=$)}function _n(){let F=Z[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function _t(){try{n.texSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function on(){try{n.texSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function D(){try{n.texStorage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function I(){try{n.texStorage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function V(){try{n.texImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function at(){try{n.texImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function rt(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function vt(F,$){u[F]!==$&&(n.pixelStorei(F,$),u[F]=$)}function Tt(F){q.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function Q(F){ft.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function et(F,$){let lt=f.get($);lt===void 0&&(lt=new WeakMap,f.set($,lt));let pt=lt.get(F);pt===void 0&&(pt=n.getUniformBlockIndex($,F.name),n.uniformBlockBinding($,pt,pt),lt.set(F,pt))}function bt(F,$,lt){let Ct=f.get($).get(F);l[Ct]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ct,lt),l[Ct]=lt)}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},J=null,Z={},h={},l={},d=new WeakMap,p=[],m=null,x=!1,g=null,y=null,v=null,M=null,T=null,S=null,_=null,b=new Ht(0,0,0),E=0,w=!1,A=null,R=null,C=null,L=null,U=null,q.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ht,disable:zt,bindFramebuffer:Ue,getBoundFramebuffer:qt,drawBuffers:ce,useProgram:Me,setBlending:yt,setMaterial:Ut,setFlipSided:Rt,setCullFace:fe,setLineWidth:Yt,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Pe,bindTexture:z,unbindTexture:_n,compressedTexImage2D:ye,compressedTexImage3D:Ge,texImage2D:V,texImage3D:at,pixelStorei:vt,getParameter:rt,updateUBOMapping:et,uniformBlockBinding:bt,texStorage2D:D,texStorage3D:I,texSubImage2D:_t,texSubImage3D:on,compressedTexSubImage2D:te,compressedTexSubImage3D:ae,scissor:Tt,viewport:Q,reset:Ft}}function cw(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new st,c=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,m=new FinalizationRegistry(D=>p.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,I){return x?new OffscreenCanvas(D,I):ul("canvas")}function y(D,I,V){let at=1,rt=ae(D);if((rt.width>V||rt.height>V)&&(at=V/Math.max(rt.width,rt.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let vt=Math.floor(at*rt.width),Tt=Math.floor(at*rt.height);h===void 0&&(h=g(vt,Tt));let Q=I?g(vt,Tt):h;return Q.width=vt,Q.height=Tt,Q.getContext("2d").drawImage(D,0,0,vt,Tt),$t("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+vt+"x"+Tt+")."),Q}else return"data"in D&&$t("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function v(D){return D.type===Jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,I,V,at,rt,vt=!1){if(D!==null){if(n[D]!==void 0)return n[D];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Tt;at&&(Tt=t.get("EXT_texture_norm16"),Tt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=I;if(I===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8),V===n.UNSIGNED_SHORT&&Tt&&(Q=Tt.R16_EXT),V===n.SHORT&&Tt&&(Q=Tt.R16_SNORM_EXT)),I===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),I===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8),V===n.UNSIGNED_SHORT&&Tt&&(Q=Tt.RG16_EXT),V===n.SHORT&&Tt&&(Q=Tt.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),I===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),I===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),I===n.RGB&&(V===n.UNSIGNED_SHORT&&Tt&&(Q=Tt.RGB16_EXT),V===n.SHORT&&Tt&&(Q=Tt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),I===n.RGBA){let et=vt?fl:Te.getTransfer(rt);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=et===Fe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&Tt&&(Q=Tt.RGBA16_EXT),V===n.SHORT&&Tt&&(Q=Tt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(D,I){let V;return D?I===null||I===br||I===Go?V=n.DEPTH24_STENCIL8:I===Jn?V=n.DEPTH32F_STENCIL8:I===i0&&(V=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===br||I===Go?V=n.DEPTH_COMPONENT24:I===Jn?V=n.DEPTH_COMPONENT32F:I===i0&&(V=n.DEPTH_COMPONENT16),V}function b(D,I){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==rn&&D.minFilter!==Bn?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function E(D){let I=new WeakRef(D);i.get(D).__ref=I,p.add(I),m.register(D,I,I)}function w(D){let I=i.get(D).__ref;I!==void 0&&(p.delete(I),m.unregister(I))}function A(D){C(D.target)}function R(D){L(D.target)}function C(D){D.removeEventListener("dispose",A),w(D),B(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",R),w(D),W(D)}function U(){for(let D of p){let I=D.deref();I!==void 0&&(I.isRenderTarget===!0?L(I):C(I))}p.clear(),u.clear()}function B(D){let I=i.get(D);if(I.__webglInit===void 0)return;let V=D.source,at=d.get(V);if(at){let rt=at[I.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&O(D),Object.keys(at).length===0&&d.delete(V)}i.remove(D)}function O(D){let I=i.get(D);n.deleteTexture(I.__webglTexture);let V=D.source,at=d.get(V);delete at[I.__cacheKey],o.memory.textures--}function W(D){let I=i.get(D);I.__depthDisposeCallback&&I.__depthDisposeCallback();let V=D.depthTexture;if(V&&V.renderTarget===D&&C(V),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(I.__webglFramebuffer[rt]))for(let vt=0;vt<I.__webglFramebuffer[rt].length;vt++)n.deleteFramebuffer(I.__webglFramebuffer[rt][vt]);else n.deleteFramebuffer(I.__webglFramebuffer[rt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[rt])}else{if(Array.isArray(I.__webglFramebuffer))for(let rt=0;rt<I.__webglFramebuffer.length;rt++)n.deleteFramebuffer(I.__webglFramebuffer[rt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let rt=0;rt<I.__webglColorRenderbuffer.length;rt++)I.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[rt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let at=D.textures;for(let rt=0,vt=at.length;rt<vt;rt++){let Tt=i.get(at[rt]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),o.memory.textures--),i.remove(at[rt])}i.remove(D)}let G=0;function J(){G=0}function Z(){return G}function nt(D){G=D}function wt(){let D=G;return D>=r.maxTextures&&$t("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,D}function q(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.mipmapsAutoUpdate),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function ft(D,I){let V=i.get(D);if(D.isVideoTexture&&on(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let at=D.image;if(at===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(V,D,I);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+I)}function ut(D,I){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){yt(V,D,I);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+I)}function xt(D,I){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){yt(V,D,I);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+I)}function ht(D,I){let V=i.get(D);if(D.version>0&&V.__version!==D.version){Ut(V,D,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+I)}let zt={[Hs]:n.REPEAT,[Vr]:n.CLAMP_TO_EDGE,[If]:n.MIRRORED_REPEAT},Ue={[rn]:n.NEAREST,[su]:n.NEAREST_MIPMAP_NEAREST,[Zd]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[yg]:n.LINEAR_MIPMAP_NEAREST,[zo]:n.LINEAR_MIPMAP_LINEAR},qt={[bg]:n.NEVER,[rp]:n.ALWAYS,[Sg]:n.LESS,[np]:n.LEQUAL,[wg]:n.EQUAL,[ip]:n.GEQUAL,[Tg]:n.GREATER,[Ag]:n.NOTEQUAL};function ce(D,I){let V=I.magFilter,at=I.minFilter;if(I.type===Jn&&I.format!==Wr&&I.format!==Yr&&t.has("OES_texture_float_linear")===!1&&((V!==rn||at!==rn&&at!==su)&&Hr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=rn,at=at!==rn&&at!==Bn&&I.mipmaps.length>0?su:rn),n.texParameteri(D,n.TEXTURE_WRAP_S,zt[I.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,zt[I.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,zt[I.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ue[V]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ue[at]),I.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,qt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===rn||I.minFilter!==Zd&&I.minFilter!==zo||I.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Me(D,I){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",A),E(I));let at=I.source,rt=d.get(at);rt===void 0&&(rt={},d.set(at,rt));let vt=q(I);if(vt!==D.__cacheKey){rt[vt]===void 0&&(rt[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[vt].usedTimes++;let Tt=rt[D.__cacheKey];Tt!==void 0&&(rt[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&O(I)),D.__cacheKey=vt,D.__webglTexture=rt[vt].texture}return V}function tt(D,I,V){return Math.floor(Math.floor(D/V)/I)}function Mt(D,I,V,at){let vt=D.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,V,at,I.data);else{vt.sort((Ft,F)=>Ft.start-F.start);let Tt=0;for(let Ft=1;Ft<vt.length;Ft++){let F=vt[Tt],$=vt[Ft],lt=F.start+F.count,pt=tt($.start,I.width,4),Ct=tt(F.start,I.width,4);$.start<=lt+1&&pt===Ct&&tt($.start+$.count-1,I.width,4)===pt?F.count=Math.max(F.count,$.start+$.count-F.start):(++Tt,vt[Tt]=$)}vt.length=Tt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Ft=0,F=vt.length;Ft<F;Ft++){let $=vt[Ft],lt=Math.floor($.start/4),pt=Math.ceil($.count/4),Ct=lt%I.width,Pt=Math.floor(lt/I.width),re=pt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,Ct,Pt,re,ct,V,at,I.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function yt(D,I,V){let at=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(at=n.TEXTURE_3D);let rt=Me(D,I),vt=I.source;e.bindTexture(at,D.__webglTexture,n.TEXTURE0+V);let Tt=i.get(vt);if(vt.version!==Tt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ct=Te.getPrimaries(Te.workingColorSpace),ue=I.colorSpace===Bi?null:Te.getPrimaries(I.colorSpace),Vt=I.colorSpace===Bi||ct===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let et=y(I.image,!1,r.maxTextureSize);et=te(I,et);let bt=s.convert(I.format,I.colorSpace),Ft=s.convert(I.type),F=S(I.internalFormat,bt,Ft,I.normalized,I.colorSpace,I.isVideoTexture);ce(at,I);let $,lt=I.mipmaps,pt=I.isVideoTexture!==!0,Ct=Tt.__version===void 0||rt===!0,Pt=vt.dataReady,re=b(I,et);if(I.isDepthTexture)F=_(I.format===Yr,I.type),Ct&&(pt?e.texStorage2D(n.TEXTURE_2D,1,F,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,F,et.width,et.height,0,bt,Ft,null));else if(I.isDataTexture)if(lt.length>0){pt&&Ct&&e.texStorage2D(n.TEXTURE_2D,re,F,lt[0].width,lt[0].height);for(let ct=0,ue=lt.length;ct<ue;ct++)$=lt[ct],pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,bt,Ft,$.data):e.texImage2D(n.TEXTURE_2D,ct,F,$.width,$.height,0,bt,Ft,$.data);I.generateMipmaps=!1}else pt?(Ct&&e.texStorage2D(n.TEXTURE_2D,re,F,et.width,et.height),Pt&&Mt(I,et,bt,Ft)):e.texImage2D(n.TEXTURE_2D,0,F,et.width,et.height,0,bt,Ft,et.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){pt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,F,lt[0].width,lt[0].height,et.depth);for(let ct=0,ue=lt.length;ct<ue;ct++)if($=lt[ct],I.format!==vi)if(bt!==null)if(pt){if(Pt)if(I.layerUpdates.size>0){let Vt=pp($.width,$.height,I.format,I.type);for(let Lt of I.layerUpdates){let de=$.data.subarray(Lt*Vt/$.data.BYTES_PER_ELEMENT,(Lt+1)*Vt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Lt,$.width,$.height,1,bt,de)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,et.depth,bt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,F,$.width,$.height,et.depth,0,$.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,et.depth,bt,Ft,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,F,$.width,$.height,et.depth,0,bt,Ft,$.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{pt&&Ct&&e.texStorage2D(n.TEXTURE_2D,re,F,lt[0].width,lt[0].height);for(let ct=0,ue=lt.length;ct<ue;ct++)$=lt[ct],I.format!==vi?bt!==null?pt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,bt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,F,$.width,$.height,0,$.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,$.width,$.height,bt,Ft,$.data):e.texImage2D(n.TEXTURE_2D,ct,F,$.width,$.height,0,bt,Ft,$.data)}else if(I.isDataArrayTexture)if(pt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,F,et.width,et.height,et.depth),Pt)if(I.layerUpdates.size>0){let ct=pp(et.width,et.height,I.format,I.type);for(let ue of I.layerUpdates){let Vt=et.data.subarray(ue*ct/et.data.BYTES_PER_ELEMENT,(ue+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,et.width,et.height,1,bt,Ft,Vt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,bt,Ft,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,et.width,et.height,et.depth,0,bt,Ft,et.data);else if(I.isData3DTexture)pt?(Ct&&e.texStorage3D(n.TEXTURE_3D,re,F,et.width,et.height,et.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,bt,Ft,et.data)):e.texImage3D(n.TEXTURE_3D,0,F,et.width,et.height,et.depth,0,bt,Ft,et.data);else if(I.isFramebufferTexture){if(Ct)if(pt)e.texStorage2D(n.TEXTURE_2D,re,F,et.width,et.height);else{let ct=et.width,ue=et.height;for(let Vt=0;Vt<re;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,F,ct,ue,0,bt,Ft,null),ct>>=1,ue>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),u.add(I),ct.onpaint=de=>{let vn=de.changedElements;for(let dr of u)vn.includes(dr.image)&&(dr.needsUpdate=!0)},ct.requestPaint();return}let ue;try{ue=ct.getElementImageDefaultSize(et)}catch(de){if(de.name!=="InvalidStateError")throw de;ct.requestPaint();return}let Vt=Math.ceil(ue.width),Lt=Math.ceil(ue.height);if(Vt===0||Lt===0)return;(Ct||D.__width!==Vt||D.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Vt,D.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Vt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(pt&&Ct){let ct=ae(lt[0]);e.texStorage2D(n.TEXTURE_2D,re,F,ct.width,ct.height)}for(let ct=0,ue=lt.length;ct<ue;ct++)$=lt[ct],pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt,Ft,$):e.texImage2D(n.TEXTURE_2D,ct,F,bt,Ft,$);I.generateMipmaps=!1}else if(pt){if(Ct){let ct=ae(et);e.texStorage2D(n.TEXTURE_2D,re,F,ct.width,ct.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ft,et)}else e.texImage2D(n.TEXTURE_2D,0,F,bt,Ft,et);v(I)&&I.mipmapsAutoUpdate===!0&&M(at),Tt.__version=vt.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Ut(D,I,V){if(I.image.length!==6)return;let at=Me(D,I),rt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+V);let vt=i.get(rt);if(rt.version!==vt.__version||at===!0){e.activeTexture(n.TEXTURE0+V);let Tt=Te.getPrimaries(Te.workingColorSpace),Q=I.colorSpace===Bi?null:Te.getPrimaries(I.colorSpace),et=I.colorSpace===Bi||Tt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let bt=I.isCompressedTexture||I.image[0].isCompressedTexture,Ft=I.image[0]&&I.image[0].isDataTexture,F=[];for(let Lt=0;Lt<6;Lt++)!bt&&!Ft?F[Lt]=y(I.image[Lt],!0,r.maxCubemapSize):F[Lt]=Ft?I.image[Lt].image:I.image[Lt],F[Lt]=te(I,F[Lt]);let $=F[0],lt=s.convert(I.format,I.colorSpace),pt=s.convert(I.type),Ct=S(I.internalFormat,lt,pt,I.normalized,I.colorSpace),Pt=I.isVideoTexture!==!0,re=vt.__version===void 0||at===!0,ct=rt.dataReady,ue=b(I,$);ce(n.TEXTURE_CUBE_MAP,I);let Vt;if(I.isDepthTexture){if(Ct=_(I.format===Yr,I.type),re)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,$.width,$.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ct,$.width,$.height,0,lt,pt,null)}else if(bt){Pt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Ct,$.width,$.height);for(let Lt=0;Lt<6;Lt++){Vt=F[Lt].mipmaps;for(let de=0;de<Vt.length;de++){let vn=Vt[de];I.format!==vi?lt!==null?Pt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,0,0,vn.width,vn.height,lt,vn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,Ct,vn.width,vn.height,0,vn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,0,0,vn.width,vn.height,lt,pt,vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,Ct,vn.width,vn.height,0,lt,pt,vn.data)}}}else{if(Vt=I.mipmaps,Pt&&re){Vt.length>0&&ue++;let Lt=ae(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Ct,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ft){Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,F[Lt].width,F[Lt].height,lt,pt,F[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ct,F[Lt].width,F[Lt].height,0,lt,pt,F[Lt].data);for(let de=0;de<Vt.length;de++){let dr=Vt[de].image[Lt].image;Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,0,0,dr.width,dr.height,lt,pt,dr.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,Ct,dr.width,dr.height,0,lt,pt,dr.data)}}else{Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,lt,pt,F[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ct,lt,pt,F[Lt]);for(let de=0;de<Vt.length;de++){let vn=Vt[de];Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,0,0,lt,pt,vn.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,Ct,lt,pt,vn.image[Lt])}}}v(I)&&I.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),vt.__version=rt.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Rt(D,I,V,at,rt,vt){let Tt=s.convert(V.format,V.colorSpace),Q=s.convert(V.type),et=S(V.internalFormat,Tt,Q,V.normalized,V.colorSpace),bt=i.get(I),Ft=i.get(V);if(Ft.__renderTarget=I,!bt.__hasExternalTextures){let F=Math.max(1,I.width>>vt),$=Math.max(1,I.height>>vt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,vt,et,F,$,I.depth,0,Tt,Q,null):e.texImage2D(rt,vt,et,F,$,0,Tt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),_t(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,rt,Ft.__webglTexture,0,Ge(I)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,rt,Ft.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(D,I,V){if(n.bindRenderbuffer(n.RENDERBUFFER,D),I.depthBuffer){let at=I.depthTexture,rt=at&&at.isDepthTexture?at.type:null,vt=_(I.stencilBuffer,rt),Tt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(I),vt,I.width,I.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(I),vt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,vt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,D)}else{let at=I.textures;for(let rt=0;rt<at.length;rt++){let vt=at[rt],Tt=s.convert(vt.format,vt.colorSpace),Q=s.convert(vt.type),et=S(vt.internalFormat,Tt,Q,vt.normalized,vt.colorSpace);_t(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(I),et,I.width,I.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(I),et,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,et,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(D,I,V){let at=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(I.depthTexture);rt.__renderTarget=I;let vt=at?I.depthTexture.image[0]:I.depthTexture.image;(!rt.__webglTexture||vt.width!==I.width||vt.height!==I.height)&&(vt.width=I.width,vt.height=I.height,I.depthTexture.needsUpdate=!0),at?ht(I.depthTexture,0):ft(I.depthTexture,0);let Tt=rt.__webglTexture,Q=Ge(I),et=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,bt=I.depthTexture.format===Yr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Wr)_t(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,et,Tt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,bt,et,Tt,0);else if(I.depthTexture.format===Yr)_t(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,et,Tt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,bt,et,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(D){let I=i.get(D),V=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),at){let rt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,at.removeEventListener("dispose",rt)};at.addEventListener("dispose",rt),I.__depthDisposeCallback=rt}I.__boundDepthTexture=at}if(D.depthTexture&&!I.__autoAllocateDepthBuffer)if(V)for(let at=0;at<6;at++)Yt(I.__webglFramebuffer[at],D,at);else D.texture.mipmaps.length>0?Yt(I.__webglFramebuffer[0],D,0):Yt(I.__webglFramebuffer,D,0);else if(V){I.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[at]),I.__webglDepthbuffer[at]===void 0)I.__webglDepthbuffer[at]=n.createRenderbuffer(),fe(I.__webglDepthbuffer[at],D,!1);else{let rt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=I.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,vt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),fe(I.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(D,I,V){let at=i.get(D);I!==void 0&&Rt(at.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&xe(D)}function Pe(D){let I=D.texture,V=i.get(D),at=i.get(I);D.addEventListener("dispose",R),E(D);let rt=D.textures,vt=D.isWebGLCubeRenderTarget===!0,Tt=rt.length>1;if(Tt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=I.version,o.memory.textures++),vt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(I.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let et=0;et<I.mipmaps.length;et++)V.__webglFramebuffer[Q][et]=n.createFramebuffer()}else V.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(I.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<I.mipmaps.length;Q++)V.__webglFramebuffer[Q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let Q=0,et=rt.length;Q<et;Q++){let bt=i.get(rt[Q]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&_t(D)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<rt.length;Q++){let et=rt[Q];V.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let bt=s.convert(et.format,et.colorSpace),Ft=s.convert(et.type),F=S(et.internalFormat,bt,Ft,et.normalized,et.colorSpace,D.isXRRenderTarget===!0),$=Ge(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,F,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),ce(n.TEXTURE_CUBE_MAP,I);for(let Q=0;Q<6;Q++)if(I.mipmaps.length>0)for(let et=0;et<I.mipmaps.length;et++)Rt(V.__webglFramebuffer[Q][et],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,et);else Rt(V.__webglFramebuffer[Q],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);v(I)?M(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let Q=0,et=rt.length;Q<et;Q++){let bt=rt[Q],Ft=i.get(bt),F=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,Ft.__webglTexture),ce(F,bt),Rt(V.__webglFramebuffer,D,bt,n.COLOR_ATTACHMENT0+Q,F,0),v(bt)&&M(F)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,at.__webglTexture),ce(Q,I),I.mipmaps.length>0)for(let et=0;et<I.mipmaps.length;et++)Rt(V.__webglFramebuffer[et],D,I,n.COLOR_ATTACHMENT0,Q,et);else Rt(V.__webglFramebuffer,D,I,n.COLOR_ATTACHMENT0,Q,0);v(I)?M(Q):I.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&xe(D)}function z(D){let I=D.textures;for(let V=0,at=I.length;V<at;V++){let rt=I[V];if(v(rt)&&rt.mipmapsAutoUpdate===!0){let vt=T(D),Tt=i.get(rt).__webglTexture;e.bindTexture(vt,Tt),M(vt),e.unbindTexture()}}}let _n=[];function ye(D){if(D.samples>0){if(_t(D)===!1){let I=D.textures,V=D.width,at=D.height,rt=n.COLOR_BUFFER_BIT,vt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(D),Q=I.length>1;if(Q)for(let bt=0;bt<I.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<I.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Ft=i.get(I[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,V,at,0,0,V,at,rt,n.NEAREST),l===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&_n.push(vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let bt=0;bt<I.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Ft=i.get(I[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Ge(D){return Math.min(r.maxSamples,D.samples)}function _t(D){let I=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function on(D){let I=o.render.frame;c.get(D)!==I&&(c.set(D,I),D.update())}function te(D,I){let V=D.colorSpace,at=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==cl&&V!==Bi&&(Te.getTransfer(V)===Fe?(at!==vi||rt!==_i)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",V)),I}function ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=wt,this.resetTextureUnits=J,this.getTextureUnits=Z,this.setTextureUnits=nt,this.setTexture2D=ft,this.setTexture2DArray=ut,this.setTexture3D=xt,this.setTextureCube=ht,this.rebindTextures=Se,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=_t,this.dispose=U}function fw(n,t){function e(i,r=Bi){let s,o=Te.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===au)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jd)return n.BYTE;if(i===$d)return n.SHORT;if(i===i0)return n.UNSIGNED_SHORT;if(i===ou)return n.INT;if(i===br)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Sr)return n.HALF_FLOAT;if(i===tp)return n.ALPHA;if(i===ep)return n.RGB;if(i===vi)return n.RGBA;if(i===Wr)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===cu)return n.RED;if(i===fu)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===uu)return n.RG_INTEGER;if(i===hu)return n.RGBA_INTEGER;if(i===Vl||i===Hl||i===Wl||i===Xl)if(o===Fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===du||i===pu||i===mu||i===gu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===du)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xu||i===yu||i===_u||i===vu||i===Mu||i===ql||i===bu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xu||i===yu)return o===Fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_u)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vu)return s.COMPRESSED_R11_EAC;if(i===Mu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ql)return s.COMPRESSED_RG11_EAC;if(i===bu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Su||i===wu||i===Tu||i===Au||i===Eu||i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===Uu||i===Fu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Su)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Au)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ru)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Iu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Du)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fu)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ou||i===Bu||i===ku)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ou)return o===Fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ku)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zu||i===Gu||i===Yl||i===Vu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===zu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Gu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hw=`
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

}`,wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ml(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pn({vertexShader:uw,fragmentShader:hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Ce(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tp=class extends Xr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,f=null,c=null,u=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",x=new wp,g={},y=e.getContextAttributes(),v=null,M=null,T=[],S=[],_=new st,b=null,E=null,w=new hi;w.viewport=new Ae;let A=new hi;A.viewport=new Ae;let R=[w,A],C=new iu,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ft=T[q];return ft===void 0&&(ft=new Ba,T[q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(q){let ft=T[q];return ft===void 0&&(ft=new Ba,T[q]=ft),ft.getGripSpace()},this.getHand=function(q){let ft=T[q];return ft===void 0&&(ft=new Ba,T[q]=ft),ft.getHandSpace()};function B(q){let ft=S.indexOf(q.inputSource);if(ft===-1)return;let ut=T[ft];ut!==void 0&&(ut.update(q.inputSource,q.frame,f||o),ut.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",W);for(let q=0;q<T.length;q++){let ft=S[q];ft!==null&&(S[q]=null,T[q].disconnect(ft))}L=null,U=null,x.reset();for(let q in g)delete g[q];if(t.setRenderTarget(v),d=null,h=null,u=null,r=null,M=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),E!==null){let q=E.camera;q.fov=E.fov,q.zoom=E.zoom,q.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(q){f=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",O),r.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,xt=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=y.stencil?Yr:Wr,xt=y.stencil?Go:br);let zt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(zt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Un(h.textureWidth,h.textureHeight,{format:vi,type:_i,depthTexture:new tr(h.textureWidth,h.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,ut),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Un(d.framebufferWidth,d.framebufferHeight,{format:vi,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),f=null,o=await r.requestReferenceSpace(a),wt.setContext(r),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(q){for(let ft=0;ft<q.removed.length;ft++){let ut=q.removed[ft],xt=S.indexOf(ut);xt>=0&&(S[xt]=null,T[xt].disconnect(ut))}for(let ft=0;ft<q.added.length;ft++){let ut=q.added[ft],xt=S.indexOf(ut);if(xt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=S.length){S.push(ut),xt=zt;break}else if(S[zt]===null){S[zt]=ut,xt=zt;break}if(xt===-1)break}let ht=T[xt];ht&&ht.connect(ut)}}function G(q,ft){ft===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ft.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ft=q.near,ut=q.far;x.texture!==null&&(x.depthNear>0&&(ft=x.depthNear),x.depthFar>0&&(ut=x.depthFar)),C.near=A.near=w.near=ft,C.far=A.far=w.far=ut,(L!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,U=C.far),C.layers.mask=q.layers.mask|6,w.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let xt=q.parent,ht=C.cameras;G(C,xt);for(let zt=0;zt<ht.length;zt++)G(ht[zt],xt);C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&q.isPerspectiveCamera&&(E={camera:q,fov:q.fov,zoom:q.zoom}),J(q,C,xt)};function J(q,ft,ut){ut===null?q.matrix.copy(ft.matrixWorld):(q.matrix.copy(ut.matrixWorld),q.matrix.invert(),q.matrix.multiply(ft.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ft.projectionMatrix),q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(q){return g[q]};let Z=null;function nt(q,ft){if(c=ft.getViewerPose(f||o),p=ft,c!==null){let ut=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let xt=!1;ut.length!==C.cameras.length&&(C.cameras.length=0,xt=!0);for(let qt=0;qt<ut.length;qt++){let ce=ut[qt],Me=null;if(d!==null)Me=d.getViewport(ce);else{let Mt=u.getViewSubImage(h,ce);Me=Mt.viewport,qt===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let tt=R[qt];tt===void 0&&(tt=new hi,tt.layers.enable(qt),tt.viewport=new Ae,R[qt]=tt),tt.matrix.fromArray(ce.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ce.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Me.x,Me.y,Me.width,Me.height),qt===0&&(C.matrix.copy(tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xt===!0&&C.cameras.push(tt)}let ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let qt=u.getDepthInformation(ut[0]);qt&&qt.isValid&&qt.texture&&x.init(qt,r.renderState)}if(ht&&ht.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let qt=0;qt<ut.length;qt++){let ce=ut[qt].camera;if(ce){let Me=g[ce];Me||(Me=new Ml,g[ce]=Me);let tt=u.getCameraImage(ce);Me.sourceTexture=tt}}}}for(let ut=0;ut<T.length;ut++){let xt=S[ut],ht=T[ut];xt!==null&&ht!==void 0&&ht.update(xt,ft,f||o)}Z&&Z(q,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),p=null}let wt=new a2;wt.setAnimationLoop(nt),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}},dw=new ne,x2=new le;x2.set(-1,0,0,0,1,0,0,0,1);function pw(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,up(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),u(x,g)):g.isMeshPhongMaterial?(s(x,g),c(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),h(x,g),g.isMeshPhysicalMaterial&&d(x,g,M)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),m(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,y,v):g.isSpriteMaterial?f(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===zn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===zn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,M=y.envMapRotation;v&&(x.envMap.value=v,x.envMapRotation.value.setFromMatrix4(dw.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(x2),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,v){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=v*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function f(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let y=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function mw(n,t,e,i){let r={},s={};function o(y,v){let M=v.program;i.uniformBlockBinding(y,M,r[y.id])}function a(y,v){let M=r[y.id];M===void 0&&(p(y),M=l(y),r[y.id]=M,y.addEventListener("dispose",x));let T=v.program;i.updateUBOMapping(y,T);let S=t.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function l(y){let v=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function f(y){let v=r[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,_=M.length;S<_;S++){let b=M[S];if(Array.isArray(b))for(let E=0,w=b.length;E<w;E++)c(b[E],S,E,T);else c(b,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(y,v,M,T){if(h(y,v,M,T)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let E=0;E<_.length;E++){let w=_[E],A=m(w,!0);u(w,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function h(y,v,M,T){let S=y.value,_=v+"_"+M;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let b=T[_],E=!1;for(let w=0;w<S.length;w++)d(S[w],b,w)===!0&&(E=!0);return E}return d(S,T,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let T=v[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,T=16;for(let _=0,b=v.length;_<b;_++){let E=Array.isArray(v[_])?v[_]:[v[_]];for(let w=0,A=E.length;w<A;w++){let R=E[w],C=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(v[_])||Array.isArray(R.value),U=M;for(let O=0,W=C.length;O<W;O++){let G=C[O],J=m(G,L),Z=M%T,nt=Z%J.boundary,wt=Z+nt;M+=nt,wt!==0&&T-wt<J.storage&&(M+=T-wt),O===0&&(U=M),M+=J.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((M-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function m(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(y){let v=y.target;v.removeEventListener("dispose",x),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:g}}var gw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jr=null;function xw(){return jr===null&&(jr=new Xs(gw,16,16,Qs,Sr),jr.name="DFG_LUT",jr.minFilter=Bn,jr.magFilter=Bn,jr.wrapS=Vr,jr.wrapT=Vr,jr.generateMipmaps=!1,jr.needsUpdate=!0),jr}var s0=class{constructor(t={}){let{canvas:e=Eg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=d,x=new Set([hu,uu,fu]),g=new Set([_i,br,i0,Go,au,lu]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,_=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,R=null,C=null,L=null,U=null;this._outputColorSpace=ln;let B=0,O=0,W=null,G=-1,J=null,Z=new Ae,nt=new Ae,wt=null,q=new Ht(0),ft=0,ut=e.width,xt=e.height,ht=1,zt=null,Ue=null,qt=new Ae(0,0,ut,xt),ce=new Ae(0,0,ut,xt),Me=!1,tt=new qs,Mt=new Uf,yt=!1,Ut=!1,Rt=new ne,fe=new N,Yt=new Ae,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Pe(){return W===null?ht:1}let z=i;function _n(P,k){return e.getContext(P,k)}let ye,Ge,_t,on,te,ae,D,I,V,at,rt,vt,Tt,Q,et,bt,Ft,F,$,lt,pt,Ct,Pt;try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){let k="webgl2";if(z=_n(k,P),z===null)throw _n(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(P){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ee("WebGLRenderer: "+P.message),P}function re(){ye=new Rb(z),ye.init(),pt=new fw(z,ye),Ge=new xb(z,ye,t,pt),_t=new lw(z,ye),Ge.reversedDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),C=z.createFramebuffer(),L=z.createFramebuffer(),U=z.createFramebuffer(),on=new Pb(z),te=new ZS,ae=new cw(z,ye,_t,te,Ge,pt,on),D=new Eb(w),I=new Iv(z),Ct=new mb(z,I),V=new Cb(z,I,on,Ct),at=new Db(z,V,I,Ct,on),F=new Lb(z,Ge,ae),et=new yb(te),rt=new YS(w,D,ye,Ge,Ct,et),vt=new pw(w,te),Tt=new JS,Q=new nw(ye),Ft=new pb(w,D,_t,at,p,l),bt=new aw(w,at,Ge),Pt=new mw(z,on,Ge,_t),$=new gb(z,ye,on),lt=new Ib(z,ye,on),on.programs=rt.programs,w.capabilities=Ge,w.extensions=ye,w.properties=te,w.renderLists=Tt,w.shadowMap=bt,w.state=_t,w.info=on}m!==_i&&(E=new Ub(m,e.width,e.height,a,r,s));let ct=new Tp(w,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=ye.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ye.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(P){P===void 0||P===ht||(ht=P,this.setSize(ut,xt,!1))},this.getSize=function(P){return P.set(ut,xt)},this.setSize=function(P,k,j=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=P,xt=k,e.width=Math.floor(P*ht),e.height=Math.floor(k*ht),j===!0&&(e.style.width=P+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,k)},this.getDrawingBufferSize=function(P){return P.set(ut*ht,xt*ht).floor()},this.setDrawingBufferSize=function(P,k,j){ut=P,xt=k,ht=j,e.width=Math.floor(P*j),e.height=Math.floor(k*j),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,k)},this.setEffects=function(P){if(m===_i){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let k=0;k<P.length;k++)if(P[k].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Z)},this.getViewport=function(P){return P.copy(qt)},this.setViewport=function(P,k,j,H){P.isVector4?qt.set(P.x,P.y,P.z,P.w):qt.set(P,k,j,H),_t.viewport(Z.copy(qt).multiplyScalar(Pe()).round())},this.getScissor=function(P){return P.copy(ce)},this.setScissor=function(P,k,j,H){P.isVector4?ce.set(P.x,P.y,P.z,P.w):ce.set(P,k,j,H),_t.scissor(nt.copy(ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(P){_t.setScissorTest(Me=P)},this.setOpaqueSort=function(P){zt=P},this.setTransparentSort=function(P){Ue=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,k=!0,j=!0){let H=0;if(P){let X=!1;if(W!==null){let At=W.texture.format;X=x.has(At)}if(X){let At=W.texture.type,Ot=g.has(At),Et=Ft.getClearColor(),Nt=Ft.getClearAlpha(),Kt=Et.r,se=Et.g,we=Et.b;Ot?(y[0]=Kt,y[1]=se,y[2]=we,y[3]=Nt,z.clearBufferuiv(z.COLOR,0,y)):(v[0]=Kt,v[1]=se,v[2]=we,v[3]=Nt,z.clearBufferiv(z.COLOR,0,v))}else H|=z.COLOR_BUFFER_BIT}k&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),E!==null&&E.dispose(),Ft.dispose(),Tt.dispose(),Q.dispose(),ae.dispose(),te.dispose(),D.dispose(),at.dispose(),V.dispose(),Ct.dispose(),Pt.dispose(),rt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",X1),ct.removeEventListener("sessionend",q1),wo.stop()};function ue(P){P.preventDefault(),hl("WebGLRenderer: Context Lost."),A=!0}function Vt(){hl("WebGLRenderer: Context Restored."),A=!1;let P=on.autoReset,k=bt.enabled,j=bt.autoUpdate,H=bt.needsUpdate,X=bt.type;re(),on.autoReset=P,bt.enabled=k,bt.autoUpdate=j,bt.needsUpdate=H,bt.type=X}function Lt(P){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function de(P){let k=P.target;k.removeEventListener("dispose",de),vn(k)}function vn(P){dr(P),te.remove(P)}function dr(P){let k=te.get(P).programs;k!==void 0&&(k.forEach(function(j){rt.releaseProgram(j)}),(P.isShaderMaterial||P.isNodeMaterial)&&rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,k,j,H,X,At){k===null&&(k=xe);let Ot=X.isMesh&&X.matrixWorld.determinantAffine()<0,Et=Ky(P,k,j,H,X);_t.setMaterial(H,Ot);let Nt=j.index,Kt=1;if(H.wireframe===!0){if(Nt=V.getWireframeAttribute(j),Nt===void 0)return;Kt=2}let se=j.drawRange,we=j.attributes.position,Gt=se.start*Kt,_e=(se.start+se.count)*Kt;At!==null&&(Gt=Math.max(Gt,At.start*Kt),_e=Math.min(_e,(At.start+At.count)*Kt)),Nt!==null?(Gt=Math.max(Gt,0),_e=Math.min(_e,Nt.count)):we!=null&&(Gt=Math.max(Gt,0),_e=Math.min(_e,we.count));let an=_e-Gt;if(an<0||an===1/0)return;Ct.setup(X,H,Et,j,Nt);let We,Ve=$;if(Nt!==null&&(We=I.get(Nt),Ve=lt,Ve.setIndex(We)),X.isMesh)H.wireframe===!0?(_t.setLineWidth(H.wireframeLinewidth*Pe()),Ve.setMode(z.LINES)):Ve.setMode(z.TRIANGLES);else if(X.isLine){let Wn=H.linewidth;Wn===void 0&&(Wn=1),_t.setLineWidth(Wn*Pe()),X.isLineSegments?Ve.setMode(z.LINES):X.isLineLoop?Ve.setMode(z.LINE_LOOP):Ve.setMode(z.LINE_STRIP)}else X.isPoints?Ve.setMode(z.POINTS):X.isSprite&&Ve.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Wn=X._multiDrawStarts,Bt=X._multiDrawCounts,ri=X._multiDrawCount,De=Nt?I.get(Nt).bytesPerElement:1,To=te.get(H).currentProgram.getUniforms();for(let Xn=0;Xn<ri;Xn++)To.setValue(z,"_gl_DrawID",Xn),Ve.render(Wn[Xn]/De,Bt[Xn])}else if(X.isInstancedMesh)Ve.renderInstances(Gt,an,X.count);else if(j.isInstancedBufferGeometry){let Wn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Bt=Math.min(j.instanceCount,Wn);Ve.renderInstances(Gt,an,Bt)}else Ve.render(Gt,an)};function W1(P,k,j,H){R!==null&&P.isNodeMaterial&&R.setObject(H,P),yt===!0&&et.setState(P,j,!1),P.transparent===!0&&P.side===yi&&P.forceSinglePass===!1?(P.side=zn,P.needsUpdate=!0,W0(P,k,H),P.side=$s,P.needsUpdate=!0,W0(P,k,H),P.side=yi):W0(P,k,H)}this.compile=function(P,k,j=null){j===null&&(j=P),R!==null&&R.renderStart(P,k,j),S=Q.get(j),S.init(k),b.push(S),j.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),P!==j&&P.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,yt=et.init(this.clippingPlanes,Ut),yt===!0&&et.setGlobalState(this.clippingPlanes,k),R!==null&&bt.render(S.state.shadowsArray,j,k);let H=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let At=X.material;if(At)if(Array.isArray(At))for(let Ot=0;Ot<At.length;Ot++){let Et=At[Ot];W1(Et,j,k,X),H.add(Et)}else W1(At,j,k,X),H.add(At)}),S=b.pop(),R!==null&&R.renderEnd(),H},this.compileAsync=function(P,k,j=null){let H=this.compile(P,k,j);return new Promise(X=>{function At(){if(H.forEach(function(Ot){let Nt=te.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&H.delete(Ot)}),H.size===0){X(P);return}setTimeout(At,10)}ye.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Yh=null;function Jy(P){Yh&&Yh(P)}function X1(){wo.stop()}function q1(){wo.start()}let wo=new a2;wo.setAnimationLoop(Jy),typeof self<"u"&&wo.setContext(self),this.setAnimationLoop=function(P){Yh=P,ct.setAnimationLoop(P),P===null?wo.stop():wo.start()},ct.addEventListener("sessionstart",X1),ct.addEventListener("sessionend",q1),this.render=function(P,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(P,k);let j=ct.enabled===!0&&ct.isPresenting===!0,H=E!==null&&(W===null||j)&&E.begin(w,W);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,k,W),S=Q.get(P,b.length),S.init(k),S.state.textureUnits=ae.getTextureUnits(),b.push(S),Rt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Mt.setFromArrayCamera(k):tt.setFromProjectionMatrix(Rt,Ki,k.reversedDepth),Ut=this.localClippingEnabled,yt=et.init(this.clippingPlanes,Ut),T=Tt.get(P,_.length),T.init(),_.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ot=w.xr.getDepthSensingMesh();Ot!==null&&Zh(Ot,k,-1/0,w.sortObjects)}Zh(P,k,0,w.sortObjects),T.finish(),R!==null&&R.updateLights(S.state.lightsArray),w.sortObjects===!0&&T.sort(zt,Ue),Se=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Se&&Ft.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),yt===!0&&et.beginShadows();let X=S.state.shadowsArray;if(bt.render(X,P,k),yt===!0&&et.endShadows(),(H&&E.hasRenderPass())===!1){let Ot=T.opaque,Et=T.transmissive;if(S.setupLights(),k.isArrayCamera){let Nt=k.cameras;if(Et.length>0)for(let Kt=0,se=Nt.length;Kt<se;Kt++){let we=Nt[Kt];Z1(Ot,Et,P,we)}Se&&Ft.render(P);for(let Kt=0,se=Nt.length;Kt<se;Kt++){let we=Nt[Kt];Y1(T,P,we,we.viewport)}}else Et.length>0&&Z1(Ot,Et,P,k),Se&&Ft.render(P),Y1(T,P,k)}W!==null&&O===0&&(ae.updateMultisampleRenderTarget(W),ae.updateRenderTargetMipmap(W)),H&&E.end(w),P.isScene===!0&&P.onAfterRender(w,P,k),Ct.resetDefaultState(),G=-1,J=null,b.pop(),b.length>0?(S=b[b.length-1],ae.setTextureUnits(S.state.textureUnits),yt===!0&&et.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,R!==null&&R.renderEnd()};function Zh(P,k,j,H){if(P.visible===!1)return;if(P.layers.test(k.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(k);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let Ot=k.isArrayCamera?Mt:tt;if(!P.frustumCulled||P.intersectsFrustum(Ot)){H&&Yt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Rt);let Et=at.update(P),Nt=P.material;Nt.visible&&T.push(P,Et,Nt,j,Yt.z,null,k)}}else if(P.isMesh||P.isLine||P.isPoints){let Ot=k.isArrayCamera?Mt:tt;if(!P.frustumCulled||P.intersectsFrustum(Ot)){let Et=at.update(P),Nt=P.material;if(H&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Yt.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Yt.copy(Et.boundingSphere.center)),Yt.applyMatrix4(P.matrixWorld).applyMatrix4(Rt)),Array.isArray(Nt)){let Kt=Et.groups;for(let se=0,we=Kt.length;se<we;se++){let Gt=Kt[se],_e=Nt[Gt.materialIndex];_e&&_e.visible&&T.push(P,Et,_e,j,Yt.z,Gt,k)}}else Nt.visible&&T.push(P,Et,Nt,j,Yt.z,null,k)}}}let At=P.children;for(let Ot=0,Et=At.length;Ot<Et;Ot++)Zh(At[Ot],k,j,H)}function Y1(P,k,j,H){let{opaque:X,transmissive:At,transparent:Ot}=P;S.setupLightsView(j),yt===!0&&et.setGlobalState(w.clippingPlanes,j),H&&_t.viewport(Z.copy(H)),X.length>0&&Bc(X,k,j),At.length>0&&Bc(At,k,j),Ot.length>0&&Bc(Ot,k,j),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Z1(P,k,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Gt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Un(1,1,{generateMipmaps:!0,type:Gt?Sr:_i,minFilter:zo,samples:Math.max(4,Ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let At=S.state.transmissionRenderTarget[H.id],Ot=H.viewport||Z;At.setSize(Ot.z*w.transmissionResolutionScale,Ot.w*w.transmissionResolutionScale);let Et=w.getRenderTarget(),Nt=w.getActiveCubeFace(),Kt=w.getActiveMipmapLevel();w.setRenderTarget(At),w.getClearColor(q),ft=w.getClearAlpha(),ft<1&&w.setClearColor(16777215,.5),w.clear(),Se&&Ft.render(j);let se=w.toneMapping;w.toneMapping=qr;let we=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),yt===!0&&et.setGlobalState(w.clippingPlanes,H),Bc(P,j,H),ae.updateMultisampleRenderTarget(At),ae.updateRenderTargetMipmap(At),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let _e=0,an=k.length;_e<an;_e++){let We=k[_e],{object:Ve,geometry:Wn,material:Bt,group:ri}=We;if(Bt.side===yi&&Ve.layers.test(H.layers)){let De=Bt.side;Bt.side=zn,Bt.needsUpdate=!0,j1(Ve,j,H,Wn,Bt,ri),Bt.side=De,Bt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ae.updateMultisampleRenderTarget(At),ae.updateRenderTargetMipmap(At))}w.setRenderTarget(Et,Nt,Kt),w.setClearColor(q,ft),we!==void 0&&(H.viewport=we),w.toneMapping=se}function Bc(P,k,j){let H=k.isScene===!0?k.overrideMaterial:null;for(let X=0,At=P.length;X<At;X++){let Ot=P[X],{object:Et,geometry:Nt,group:Kt}=Ot,se=Ot.material;se.allowOverride===!0&&H!==null&&(se=H),Et.layers.test(j.layers)&&j1(Et,k,j,Nt,se,Kt)}}function j1(P,k,j,H,X,At){R!==null&&X.isNodeMaterial&&R.setObject(P,X),P.onBeforeRender(w,k,j,H,X,At),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(w,k,j,H,P,At),X.transparent===!0&&X.side===yi&&X.forceSinglePass===!1?(X.side=zn,X.needsUpdate=!0,w.renderBufferDirect(j,k,H,X,P,At),X.side=$s,X.needsUpdate=!0,w.renderBufferDirect(j,k,H,X,P,At),X.side=yi):w.renderBufferDirect(j,k,H,X,P,At),P.onAfterRender(w,k,j,H,X,At)}function J1(P){let k=0;for(let j of P)j.texture!==null&&k++;return k}function W0(P,k,j){k.isScene!==!0&&(k=xe);let H=te.get(P),X=S.state.lights,At=S.state.shadowsArray,Ot=X.state.version,Et=rt.getParameters(P,X.state,At,k,j,S.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(Et),Kt=H.programs;H.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let se=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;H.envMap=D.get(P.envMap||H.environment,se),H.envMapRotation=H.environment!==null&&P.envMap===null?k.environmentRotation:P.envMapRotation,Kt===void 0&&(P.addEventListener("dispose",de),Kt=new Map,H.programs=Kt,H.programVariants=new Map);let we=Kt.get(Nt);if(we!==void 0){if(H.currentProgram===we&&H.lightsStateVersion===Ot)return K1(P,Et),we}else Et.uniforms=rt.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,j,Et),P.onBeforeCompile(Et,w),we=rt.acquireProgram(Et,Nt),Kt.set(Nt,we),H.uniforms=Et.uniforms;let Gt=H.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=et.uniform),K1(P,Et),H.needsLights=t_(P),H.lightsStateVersion=Ot,H.needsLights&&(Gt.ambientLightColor.value=X.state.ambient,Gt.sunLights.value=X.state.sun,Gt.sunLightShadows.value=X.state.sunShadow,Gt.directionalLights.value=X.state.directional,Gt.directionalLightShadows.value=X.state.directionalShadow,Gt.spotLights.value=X.state.spot,Gt.spotLightShadows.value=X.state.spotShadow,Gt.rectAreaLights.value=X.state.rectArea,Gt.ltc_1.value=X.state.rectAreaLTC1,Gt.ltc_2.value=X.state.rectAreaLTC2,Gt.pointLights.value=X.state.point,Gt.pointLightShadows.value=X.state.pointShadow,Gt.hemisphereLights.value=X.state.hemi,Gt.sunShadowMatrix.value=X.state.sunShadowMatrix,Gt.sunShadowCascade.value=X.state.sunShadowCascade,Gt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Gt.spotLightMatrix.value=X.state.spotLightMatrix,Gt.spotLightMap.value=X.state.spotLightMap,Gt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=J1(S.state.lightProbeGridArray),H.currentProgram=we,H.uniformsList=null,we}function $y(P,k,j,H,X){let At=te.get(P),Ot=At.currentProgram.id+","+H+","+X,Et=At.programVariants.get(Ot);return Et===void 0?(Et=W0(P,k,j),At.programVariants.set(Ot,Et)):(At.currentProgram=Et,At.uniformsList=null,At.outputColorSpace=H,At.toneMapping=X),Et}function $1(P){if(P.uniformsList===null){let k=P.currentProgram.getUniforms();P.uniformsList=r0.seqWithValue(k.seq,P.uniforms)}return P.uniformsList}function K1(P,k){let j=te.get(P);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Ky(P,k,j,H,X){k.isScene!==!0&&(k=xe),ae.resetTextureUnits();let At=k.fog,Ot=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,Et=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Te.workingColorSpace,Nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Kt=D.get(H.envMap||Ot,Nt),se=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,we=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Gt=!!j.morphAttributes.position,_e=!!j.morphAttributes.normal,an=!!j.morphAttributes.color,We=qr;H.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(We=w.toneMapping);let Ve=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Wn=Ve!==void 0?Ve.length:0,Bt=te.get(H),ri=S.state.lights;if(yt===!0&&(Ut===!0||P!==J)){let Ze=P===J&&H.id===G;et.setState(H,P,Ze)}let De=!1,To=!1;H.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==ri.state.version||X.isBatchedMesh&&Bt.batching===!1||!X.isBatchedMesh&&Bt.batching===!0||X.isBatchedMesh&&Bt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Bt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Bt.instancing===!1||!X.isInstancedMesh&&Bt.instancing===!0||X.isSkinnedMesh&&Bt.skinning===!1||!X.isSkinnedMesh&&Bt.skinning===!0||X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null||Bt.envMap!==Kt||H.fog===!0&&Bt.fog!==At||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==et.numPlanes||Bt.numIntersection!==et.numIntersection)||Bt.vertexAlphas!==se||Bt.vertexTangents!==we||Bt.morphTargets!==Gt||Bt.morphNormals!==_e||Bt.morphColors!==an||Bt.morphTargetsCount!==Wn||Bt.numLightProbeGrids!==J1(S.state.lightProbeGridArray)?De=!0:(Bt.outputColorSpace!==Et||Bt.toneMapping!==We)&&(To=!0):(De=!0,Bt.__version=H.version);let Xn=Bt.currentProgram;(De===!0||To===!0)&&(Xn=To===!0?$y(H,k,X,Et,We):W0(H,k,X),R&&H.isNodeMaterial&&R.onUpdateProgram(H,Xn,Bt));let kc=!1,Bs=!1,Ao=!1,Re=Xn.getUniforms(),Nn=Bt.uniforms;if(_t.useProgram(Xn.program)&&(kc=!0,Bs=!0,Ao=!0),H.id!==G&&(G=H.id,Bs=!0),kc||J!==P){_t.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Re.setValue(z,"projectionMatrix",P.projectionMatrix),Re.setValue(z,"viewMatrix",P.matrixWorldInverse);let Cn=Re.map.cameraPosition;Cn!==void 0&&Cn.setValue(z,fe.setFromMatrixPosition(P.matrixWorld)),Ge.logarithmicDepthBuffer&&Re.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Re.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,Bs=!0,Ao=!0)}if(Bt.needsLights&&(ri.state.sunShadowMap.length>0&&Re.setValue(z,"sunShadowMap",ri.state.sunShadowMap,ae),ri.state.directionalShadowMap.length>0&&Re.setValue(z,"directionalShadowMap",ri.state.directionalShadowMap,ae),ri.state.spotShadowMap.length>0&&Re.setValue(z,"spotShadowMap",ri.state.spotShadowMap,ae),ri.state.pointShadowMap.length>0&&Re.setValue(z,"pointShadowMap",ri.state.pointShadowMap,ae)),X.isSkinnedMesh){Re.setOptional(z,X,"bindMatrix"),Re.setOptional(z,X,"bindMatrixInverse");let Ze=X.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Re.setValue(z,"boneTexture",Ze.boneTexture,ae))}X.isBatchedMesh&&(Re.setOptional(z,X,"batchingTexture"),Re.setValue(z,"batchingTexture",X._matricesTexture,ae),Re.setOptional(z,X,"batchingIdTexture"),Re.setValue(z,"batchingIdTexture",X._indirectTexture,ae),Re.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(z,"batchingColorTexture",X._colorsTexture,ae));let pr=j.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&F.update(X,j,Xn),(Bs||Bt.receiveShadow!==X.receiveShadow)&&(Bt.receiveShadow=X.receiveShadow,Re.setValue(z,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(Nn.envMapIntensity.value=k.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=xw()),Bs){if(Re.setValue(z,"toneMappingExposure",w.toneMappingExposure),Bt.needsLights&&Qy(Nn,Ao),At&&H.fog===!0&&vt.refreshFogUniforms(Nn,At),vt.refreshMaterialUniforms(Nn,H,ht,xt,S.state.transmissionRenderTarget[P.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ze=M,Cn=0;for(let kr of S.state.lightProbeGridArray)kr.texture!==null&&(Ze.textures[Cn]=kr.texture,Ze.min[Cn]=kr.boundingBox.min,Ze.max[Cn]=kr.boundingBox.max,Ze.resolution[Cn]=kr.resolution,Ze.intensity[Cn]=kr.intensity,Cn++);for(let kr in Ze)Ze[kr].length=Cn;Nn.probesSH.value=Ze.textures,Nn.probesMin.value=Ze.min,Nn.probesMax.value=Ze.max,Nn.probesResolution.value=Ze.resolution,Nn.probesIntensity.value=Ze.intensity}r0.upload(z,$1(Bt),Nn,ae)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(r0.upload(z,$1(Bt),Nn,ae),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Re.setValue(z,"center",X.center),Re.setValue(z,"modelViewMatrix",X.modelViewMatrix),Re.setValue(z,"normalMatrix",X.normalMatrix),Re.setValue(z,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Ze=H.uniformsGroups;for(let Cn=0,kr=Ze.length;Cn<kr;Cn++){let tm=Ze[Cn];Pt.update(tm,Xn),Pt.bind(tm,Xn)}}return Xn}function Qy(P,k){P.ambientLightColor.needsUpdate=k,P.sunLights.needsUpdate=k,P.sunLightShadows.needsUpdate=k,P.directionalLights.needsUpdate=k,P.directionalLightShadows.needsUpdate=k,P.pointLights.needsUpdate=k,P.pointLightShadows.needsUpdate=k,P.spotLights.needsUpdate=k,P.spotLightShadows.needsUpdate=k,P.rectAreaLights.needsUpdate=k,P.hemisphereLights.needsUpdate=k}function t_(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(P,k,j){let H=te.get(P);H.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),te.get(P.texture).__webglTexture=k,te.get(P.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,k){let j=te.get(P);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(P,k=0,j=0){W=P,B=k,O=j;let H=null,X=!1,At=!1;if(P){let Et=te.get(P);if(Et.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,Et.__webglFramebuffer),Z.copy(P.viewport),nt.copy(P.scissor),wt=P.scissorTest,_t.viewport(Z),_t.scissor(nt),_t.setScissorTest(wt),G=-1;return}else if(Et.__webglFramebuffer===void 0)ae.setupRenderTarget(P);else if(Et.__hasExternalTextures)ae.rebindTextures(P,te.get(P.texture).__webglTexture,te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let se=P.depthTexture;if(Et.__boundDepthTexture!==se){if(se!==null&&te.has(se)&&(P.width!==se.image.width||P.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(P)}}let Nt=P.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let Kt=te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?H=Kt[k][j]:H=Kt[k],X=!0):P.samples>0&&ae.useMultisampledRTT(P)===!1?H=te.get(P).__webglMultisampledFramebuffer:Array.isArray(Kt)?H=Kt[j]:H=Kt,Z.copy(P.viewport),nt.copy(P.scissor),wt=P.scissorTest}else Z.copy(qt).multiplyScalar(ht).round(),nt.copy(ce).multiplyScalar(ht).round(),wt=Me;if(j!==0&&(H=C),_t.bindFramebuffer(z.FRAMEBUFFER,H)&&_t.drawBuffers(P,H),_t.viewport(Z),_t.scissor(nt),_t.setScissorTest(wt),X){let Et=te.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,j)}else if(At){let Et=k;for(let Nt=0;Nt<P.textures.length;Nt++){let Kt=te.get(P.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,Kt.__webglTexture,j,Et)}}else if(P!==null&&j!==0){let Et=te.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Et.__webglTexture,j)}G=-1};function Q1(P){let k=te.get(P);return(k.__readFormat!==P.format||k.__readType!==P.type)&&(k.__readFormat=P.format,k.__readType=P.type,k.__formatReadable=Ge.textureFormatReadable(P.format),k.__typeReadable=Ge.textureTypeReadable(P.type)),k}this.readRenderTargetPixels=function(P,k,j,H,X,At,Ot,Et=0){if(!(P&&P.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Kt=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);try{let se=P.textures[Et],we=se.format,Gt=se.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et);let _e=Q1(se);if(_e.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=P.width-H&&j>=0&&j<=P.height-X&&z.readPixels(k,j,H,X,pt.convert(we),pt.convert(Gt),At)}finally{_t.bindFramebuffer(z.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(P,k,j,H,X,At,Ot,Et=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(k>=0&&k<=P.width-H&&j>=0&&j<=P.height-X){let Kt=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let se=P.textures[Et],we=se.format,Gt=se.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et);let _e=Q1(se);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,an),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(k,j,H,X,pt.convert(we),pt.convert(Gt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(z.READ_FRAMEBUFFER,Kt);let We=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Cg(z,We,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,an),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(an),z.deleteSync(We),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,k=null,j=0){let H=Math.pow(2,-j),X=Math.floor(P.image.width*H),At=Math.floor(P.image.height*H),Ot=k!==null?k.x:0,Et=k!==null?k.y:0;ae.setTexture2D(P,0),_t.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ot,Et,X,At),_t.unbindTexture()},this.copyTextureToTexture=function(P,k,j=null,H=null,X=0,At=0){let Ot,Et,Nt,Kt,se,we,Gt,_e,an,We=P.isCompressedTexture?P.mipmaps[At]:P.image;if(j!==null)Ot=j.max.x-j.min.x,Et=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Kt=j.min.x,se=j.min.y,we=j.isBox3?j.min.z:0;else{let Re=Math.pow(2,-X);Ot=Math.floor(P.width*Re),Et=Math.floor(P.height*Re),P.isDataArrayTexture?Nt=We.depth:P.isData3DTexture?Nt=Math.floor(We.depth*Re):Nt=1,Kt=0,se=0,we=0}H!==null?(Gt=H.x,_e=H.y,an=H.z):(Gt=0,_e=0,an=0);let Ve=pt.convert(k.format),Wn=pt.convert(k.type),Bt;k.isData3DTexture?(ae.setTexture3D(k,0),Bt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ae.setTexture2DArray(k,0),Bt=z.TEXTURE_2D_ARRAY):(ae.setTexture2D(k,0),Bt=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let ri=_t.getParameter(z.UNPACK_ROW_LENGTH),De=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),To=_t.getParameter(z.UNPACK_SKIP_PIXELS),Xn=_t.getParameter(z.UNPACK_SKIP_ROWS),kc=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,We.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,We.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Kt),_t.pixelStorei(z.UNPACK_SKIP_ROWS,se),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,we);let Bs=P.isDataArrayTexture||P.isData3DTexture,Ao=k.isDataArrayTexture||k.isData3DTexture;if(P.isDepthTexture){let Re=te.get(P),Nn=te.get(k),pr=te.get(Re.__renderTarget),Ze=te.get(Nn.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,pr.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Cn=0;Cn<Nt;Cn++)Bs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,te.get(P).__webglTexture,X,we+Cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,te.get(k).__webglTexture,At,an+Cn)),z.blitFramebuffer(Kt,se,Kt+Ot,se+Et,Gt,_e,Gt+Ot,_e+Et,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||te.has(P)){let Re=te.get(P),Nn=te.get(k);_t.bindFramebuffer(z.READ_FRAMEBUFFER,L),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let pr=0;pr<Nt;pr++)Bs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.__webglTexture,X,we+pr):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Re.__webglTexture,X),Ao?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nn.__webglTexture,At,an+pr):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nn.__webglTexture,At),X!==0?z.blitFramebuffer(Kt,se,Kt+Ot,se+Et,Gt,_e,Gt+Ot,_e+Et,z.COLOR_BUFFER_BIT,z.NEAREST):Ao?z.copyTexSubImage3D(Bt,At,Gt,_e,an+pr,Kt,se,Ot,Et):z.copyTexSubImage2D(Bt,At,Gt,_e,Kt,se,Ot,Et);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ao?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Bt,At,Gt,_e,an,Ot,Et,Nt,Ve,Wn,We.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,At,Gt,_e,an,We.width,We.height,Nt,Ve,We.data):z.texSubImage3D(Bt,At,Gt,_e,an,Ot,Et,Nt,Ve,Wn,We):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Gt,_e,Ot,Et,Ve,Wn,We.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Gt,_e,We.width,We.height,Ve,We.data):z.texSubImage2D(z.TEXTURE_2D,At,Gt,_e,Ot,Et,Ve,Wn,We);_t.pixelStorei(z.UNPACK_ROW_LENGTH,ri),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,To),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Xn),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,kc),At===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Bt),_t.unbindTexture()},this.initRenderTarget=function(P){te.get(P).__webglFramebuffer===void 0&&ae.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ae.setTextureCube(P,0):P.isData3DTexture?ae.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ae.setTexture2DArray(P,0):ae.setTexture2D(P,0),_t.unbindTexture()},this.resetState=function(){B=0,O=0,W=null,_t.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var $e=n=>(t,e,i,r=10333109,s=2,o=.014)=>{let a=new Ja(t.map(p=>new st(...p))),l=i-2*o,f=new Dl(a,{depth:l,bevelEnabled:!0,bevelSegments:1,bevelSize:o,bevelThickness:o});f.computeBoundingBox();let{min:c,max:u}=f.boundingBox,h=f.attributes.uv,d=f.attributes.position;for(let p=0;p<d.count;p++){let m=(d.getX(p)-c.x)/(u.x-c.x),x=(d.getY(p)-c.y)/(u.y-c.y),g=(d.getZ(p)-c.z)/(u.z-c.z),y=Math.abs(f.attributes.normal.getZ(p))>.8;h.setXY(p,y?m:(m+x)*.5,y?x:g)}n.put(f,0,0,e-l/2,1,1,1,r,void 0,s)};var it=(n,t)=>({x:n,y:t}),Zt=(n,t,e)=>Math.max(t,Math.min(e,n)),eo=n=>it(n%64+.5,Math.floor(n/64)+.5),Le=n=>Math.floor(n.x)+64*Math.floor(n.y),St=(n,t)=>Math.hypot(t.x-n.x,t.y-n.y),oe=n=>()=>(n=n*16807%2147483647)/2147483647,Ne=[it(10.5,28.5),it(53.5,28.5)],Mi=[it(5.4,23.6),it(58.6,23.6)],no=[it(38,10),it(26,30)];var Wo=[[0,30,64,30],[4,10,60,10],[18,0,18,44],[46,0,46,44],[0,38,64,38]],ki=(n,t)=>n>=29&&n<35&&!(t>=8&&t<12||t>=27&&t<33),ws=[[7,14,6,3],[11,17,4,2],[20.5,17,3,6],[24,21,4,2],[25,4,5,2],[26,36,4,2],[5,35,3,2],[12,40,5,1.8],[4,5,4,2],[13,4,4,2],[9,20,4,2]].flatMap(([n,t,e,i],r)=>[0,1].map(s=>({x:s?64-n:n,y:t,w:e,h:i,i:r}))),Ql=(n,t,e=0)=>Math.abs(n.x-t.x)<t.w/2+e&&Math.abs(n.y-t.y)<t.h/2+e,_2=n=>Array.from({length:2816},(t,e)=>{let i=eo(e),{x:r,y:s}=i;return r>=29&&r<35?ki(r,s)?2:4:n.some(o=>Ql(i,o))||r<1.1||r>62.9||s<1.1||s>42.9?3:Wo.some(([o,a,l,f])=>r>=o-1.51&&r<=l+1.51&&s>=a-1.51&&s<=f+1.51)?1:0}),$r={tiles:_2(ws),ore:Mi,posts:no,blocks:ws},y2=ws.filter(n=>n.i!==10),yw={tiles:_2(y2),ore:Mi,posts:no,blocks:y2},zi=n=>n==="port-before-annex"?yw:$r;function v2(n,t){n.map||ws.some(e=>e.i===10&&n.all.some(i=>{let r=t[i.type];return i.hp>0&&!r.fly&&Ql(i,e,r.house?r.rad:0)}))&&(n.map="port-before-annex",n.rev++)}var Rp=n=>n.cargo?Zt(1-((n.dump||0)-.32)*4,0,1):Zt((n.work||0)/3.3,0,1);function _w({put:n}){let t=oe(391);for(let e=0;e<5;e++)for(let i=0;i<7;i++){let r=(i-3)/3,s=(e-2)/2,o=new jn(1,0),a=.117+t()*.048,l=.31+.21*(1-Math.min(1,r*r+s*s))+.13*t();n(o,-.391+r*.578+(t()-.5)*.042,l-.183,s*.428,a*1.18,.173+t()*.039,a,[6574910,10846021,5457209,8285260,5785142][Math.floor(t()*5)],[t()*.6,t()*2,t()*.8],0)}for(let e=0;e<16;e++){let i=new Ul(1,0),r=t()-.5,s=t()-.5;n(i,-.4+r,.54-.47*(r*r+s*s),s*.72,.065,.071,.075,16758326,[t(),t(),t()],-2)}}var ro=12026440,io=7882030,Yo=9400137,qo=4732972,Ju=11511452,vw=2306363,Xo=1513504,Gi=4933961,Ap=9012358,so=[-1,1],Mw=[-1.168,-.602,-.038,.546,1.133],$u=.282,Ep=-1.218;function Cp({put:n,box:t,rod:e}){let i=[[.14,-.125],[.241,-.134],[.294,-.112],[.313,-.082],[.313,.082],[.294,.112],[.256,.137],[.217,.139],[.185,.121],[.145,.114]],r=new vr(i.map(([o,a])=>new st(o,a)),26);r.rotateX(Math.PI/2),n(r,0,0,0,1,1,1,2433573,void 0,1);let s=(o,a,l,f,c=l,u=18)=>e([0,0,o],[0,0,a],l,f,c,1,u);s(-.122,.117,.169,Gi,.178),s(.113,.13,.172,Yo,.177),s(.13,.139,.146,qo,.142),s(.14,.156,.082,Yo,.069),s(.156,.172,.054,Gi,.05,8);for(let o=0;o<22;o++){let a=Math.PI*o/11,l=Math.cos(a),f=Math.sin(a);for(let c of so){let u=a+c*.039;t(.314*Math.cos(u),.314*Math.sin(u),.064*c,.04,.063,.132,o%4?2696746:3551540,1,[0,0,u]),t(.288*Math.cos(u),.288*Math.sin(u),.12*c,.055,.055,.036,3025194,1,[0,0,u])}o%2===0&&(t(.115*l,.115*f,.141,.033,.042,.014,Xo,1,[0,0,a]),t(.08*l,.08*f,.156,.018,.018,.016,Ap,-1,[0,0,a]))}}function bw(n){let{box:t,rod:e,led:i}=n,r=$e(n);r([[-.154,.084],[-.105,-.065],[1.542,-.057],[1.757,.468],[1.636,.495],[1.43,.049],[.06,.052],[-.116,.171]],0,1.393,io,0),t(.708,.05,0,1.48,.041,1.286,Gi,1);for(let s of so){let o=.676*s;r([[-.254,.49],[-.111,.049],[.034,-.056],[1.48,-.056],[1.757,.484],[1.617,.542],[-.22,.538]],o,.122,io,0,.018),r([[-.263,.482],[-.222,.575],[1.69,.58],[1.811,.501],[1.726,.47]],.7*s,.157,ro,0),r([[-.147,.094],[.06,-.069],[1.52,-.061],[1.589,.078]],.719*s,.112,ro,0),t(.73,.569,.7*s,1.99,.044,.145,Yo,1);for(let a=0;a<6;a++){let l=-.086+a*.315;r([[l-.099,.455],[l+.024,.063],[l+.101,.063],[l+.019,.46]],.748*s,.087,ro,0,.009),t(l+.038,.123,.799*s,.072,.043,.018,qo,1),t(l-.041,.423,.796*s,.047,.014,.013,Ju),(a===0||a===5)&&i(l,.515,.782*s,.106,.027,.015,16755515)}e([0,0,.66*s],[0,0,.825*s],.069,qo,.063,1,14),e([0,0,.824*s],[0,0,.84*s],.041,Yo,.035,0,12)}}function Sw({box:n,led:t}){n(0,-.223,0,.076,.447,1.29,io,0);for(let e=-3;e<=3;e++)n(-.049,-.209,.178*e,.054,.411,.043,ro,0);for(let e of so)t(-.051,-.112,e*.517,.019,.067,.122,16065041)}function M2(n,t,e){let{group:i,box:r,rod:s,tube:o,led:a}=n,l=$e(n);r(.063,.484,0,2.79,.271,.994,Gi,1);for(let c=0;c<5;c++){let u=Mw[c];s([u,$u,-.689],[u,$u,.689],.079,qo,.079,1,10);for(let h of so)e(i,"tire"+c+":"+h,t("truck:tire",Cp),u,$u,h*.671),i.children.at(-1).scale.set(.821,.824,1.04),h<0&&(i.children.at(-1).rotation.y=Math.PI)}e(i,"skip",t("truck:bed",bw),Ep,.771,0);let f=i.children.at(-1);e(f,"gate",t("truck:gate",Sw),-.16,.5,0),e(f,"ore",t("rocks",_w),-Ep,.243,0);for(let c of so)r(-.003,.657,c*.478,2.728,.105,.13,qo,1),r(.976,.737,c*.687,.994,.094,.353,ro,0),r(.971,.687,c*.679,.967,.026,.304,Gi,1),r(-1.407,.453,c*.662,.054,.553,.312,Xo,1,[0,0,-.087]),r(-1.425,.533,c*.667,.066,.079,.297,qo,1),a(-1.463,.549,c*.668,.024,.058,.221,15606802),s([-.008,.526,c*.437],[.341,.703,c*.437],.047,Ap,.024,1);l([[.473,.754],[.645,.717],[1.387,.731],[1.363,1.057],[1.155,1.169],[.555,1.089]],0,1.26,ro,0,.027),l([[.703,1.09],[.787,1.485],[1.246,1.436],[1.353,1.117]],0,1.08,vw,1),l([[.657,1.466],[.683,1.511],[1.312,1.489],[1.37,1.415]],0,1.303,ro,0),r(1.398,.92,0,.064,.549,.974,Xo,1),r(1.445,.904,0,.039,.493,.912,2564904,1);for(let c=0;c<12;c++)r(1.472,.674+c*.041,0,.028,.019,.884,Gi,1);for(let c=-2;c<=2;c++)r(1.486,.899,.193*c,.022,.519,.015,3551796,1);r(1.423,.548,0,.163,.172,1.496,Ap,1),r(1.503,.538,0,.043,.129,1.372,Xo,1);for(let c=-4;c<=4;c++)r(1.528,.534,c*.146,.021,.097,.076,Gi,0,[.49,0,0]);for(let c of so){let u=c*.651;r(1.413,.999,u,.157,.251,.372,io,0),r(1.5,1.008,u,.032,.187,.313,Gi,1);for(let h of so)r(1.522,1.009,u+.073*h,.036,.128,.126,Ju,1),a(1.55,1.012,u+.073*h,.023,.096,.097,16768407);r(1.442,.824,u,.058,.048,.254,Gi,1);for(let h=-1;h<2;h++)r(1.314,1.28,.262*(h+1)*c,.053,.381,.033,io,0,[0,0,.295]);s([1.367,1.146,c*.083],[1.337,1.313,c*.419],.012,Xo),r(.991,1.286,.552*c,.054,.349,.052,io,0),r(.962,1.079,.581*c,.692,.058,.074,ro,0),r(.918,.915,.646*c,.446,.253,.038,io,0),r(.997,.997,.686*c,.117,.034,.03,Xo);for(let h of[.573,.952,1.305])s([h,.779,.814*c],[h,1.156,.814*c],.015,Yo),r(h,.819,.817*c,.051,.059,.052,io,0);s([.561,1.166,.814*c],[1.314,1.166,.814*c],.016,Ju),s([1.054,1.121,.617*c],[1.157,1.344,.838*c],.014,Gi),r(1.157,1.36,.858*c,.053,.157,.106,Xo,1);for(let h of[.638,.814])s([h,.79,.852*c],[h,.14,.909*c],.017,Yo);for(let h=0;h<5;h++)r(.728,.138+h*.136,(.905-h*.011)*c,.211,.026,.071,Ju,0);o(.568,1.187,c*.599,.047,.67,Gi,.049,10,1),o(.568,1.321,c*.599,.06,.298,Yo,.061,10,1),s([.568,1.513,c*.599],[.459,1.611,c*.599],.048,qo,.044,1),r(.884,1.535,.444*c,.093,.036,.122,Gi,1),a(.884,1.583,.444*c,.065,.054,.078,16750865)}r(1.166,1.515,0,.104,.039,.838,Gi,1);for(let c=-2;c<=2;c++)a(1.218,1.533,c*.172,.045,.052,.104,16769969)}function Ip(n,t,e,i=0,r=0){let s=.58*Math.sin(Math.PI*Zt(i,0,1))**2,o=n.getObjectByName("skip"),a=o.getObjectByName("gate"),l=o.getObjectByName("ore");o.rotation.z=s,a.rotation.z=.25-s*1.57,l.visible=e>.005,l.scale.y=e,l.position.x=-Ep-.22*s,n.position.y=0;for(let f=0;f<5;f++)for(let c of so){let u=n.getObjectByName("tire"+f+":"+c);u.rotation.order="YXZ",u.rotation.y=(c<0?Math.PI:0)+(f>2?r*(f===4?1:.6):0),u.rotation.z=-c*t/$u}}function b2(n,t){let e=n.userData.wheelTravel??={x:t.x,y:t.y,distance:0};e.distance+=Math.hypot(e.x-t.x,e.y-t.y),e.x=t.x,e.y=t.y;let i=n.rotation.y+t.angle;Ip(n,e.distance,Rp(t),t.dump||0,t.walk?Zt(-Math.sin(i)*.5,-.36,.36):0)}var It=[{name:"北境联军",code:"NORTH",hue:"#ffc15c",resource:"合金",tag:"护住矿线，用炮火开路",deploy:"展开基地",seed:"移动指挥车",skill:"天穹齐射",tip:"发射井供电后可用，需视野。预警 3 秒，三轮弹幕逐次收束，散开可减伤。",requires:"silo",color:16756274},{name:"零号研究所",code:"HELIX",hue:"#77ebff",resource:"算力",tag:"维持电网，让火力失效",deploy:"接入智核",seed:"休眠智核",skill:"静电封锁",tip:"切断目标区域电力，令敌军失能 8 秒",requires:"tech",color:4316927},{name:"感染群落",code:"FEVER",hue:"#ff8269",resource:"血肉",tag:"吞噬战场，唤起下一波尸潮",deploy:"唤醒尸群",seed:"源患者",skill:"尸潮奔袭",tip:"消耗 60 狂躁，从最近的巢区召来尸潮，现有同伴狂奔",requires:"choir",color:16729382}],mt={},wr=[[],[],[]];function S2(n,t,e,i,r,s,o,a,l,f){let c={id:n+t,side:n,key:t,name:e,cost:i,time:r,hp:s,rad:o,needs:a?a.split(" "):[],tip:l,slot:wr[n].length,speed:0,power:0,...f};mt[c.id]=c,wr[n].push(c)}var cn=(n,t,e,i,r,s,o,a,l,f,c={})=>S2(n,t,e,i,r,s,o,l,f,{house:!0,power:a,...c}),mn=(n,t,e,i,r,s,o,a,l,f,c={})=>S2(n,t,e,i,r,s,o,l,f,{factory:l.split(" ")[0],speed:a,body:o<.52?"inf":"armor",count:1,...c}),Ts={};function sn(n,t,e,i,r,s,o={}){return Ts[n]={name:t,damage:e,reach:i,cd:r,kind:s,...o},{gun:n}}var ww=sn("mg","双联机枪",11,7,.23,"bullet",{soft:1.45,aa:!0}),w2=sn("rifle","突击步枪",14,5.6,.56,"bullet",{soft:1.32,aa:!0}),T2=sn("pulse","脉冲步枪",19,6,.65,"laser",{aa:!0}),Tw=sn("arc","电弧线圈",41,7,1.34,"arc",{chain:3,aa:!0}),A2=sn("claw","传染撕咬",16,.53,.69,"bite",{virus:!0}),E2=sn("spit","腐蚀唾液",32,7,1.32,"acid",{acid:!0,aa:!0,velocity:13});cn(0,"hq","战地指挥部",0,2,2650,2.02,0,"","展开装甲车体，升起指挥塔。解锁燃气电厂。",w2);cn(0,"grid","燃气电厂",150,4,680,1.23,85,"hq","接通 85 电力，解锁野战兵营。");cn(0,"camp","野战兵营",185,5,760,1.42,-8,"grid","训练先锋步枪兵。装甲车间完工后增训猎车兵。");mn(0,"inf","先锋步枪兵",65,3,112,.35,3.25,"camp","快速占点，小队齐射可拦截无人机。",w2);cn(0,"mine","精炼厂",235,6,850,1.56,-12,"camp grid","建在琥珀矿附近。完工后在这里生产矿车。");mn(0,"truck","重载矿车",155,5,410,.73,3.3,"mine","五轴轮式矿车，每趟卸下 100 合金，哨狼在 5 格内护送另加 35。出厂即可解锁车间，不必等首趟卸货。",{miner:!0});cn(0,"tower","机枪堡",185,8,630,1.03,-12,"camp grid","守桥和矿线。装甲车间建成后，可在最近的机枪堡前部署一道燃烧带。",ww);cn(0,"plant","装甲车间",365,9,1170,1.85,-20,"mine camp truck","解锁坦克、兵营猎车兵和机枪堡燃烧封锁。");mn(0,"at","猎车兵",140,6,100,.37,2.91,"camp plant","肩射导弹对空、反甲，避开近身尸群。",sn("rocket","猎隼导弹",77,8.5,2.6,"missile",{hard:1.86,velocity:15,aa:!0}));mn(0,"tank","砾岩坦克",315,11,620,.91,2.8,"plant","压制地面部队。对建筑仅 32% 伤害，攻坚请带自行炮。",sn("shell","滑膛炮",95,7.6,2.2,"shell",{structure:.32,splash:1.56,hard:1.24,velocity:23}));cn(0,"tech","火控中心",420,14,923,1.48,-25,"plant grid","解锁长弓自行炮。与截听阵列共同解锁天穹发射井。");mn(0,"arty","长弓自行炮",390,14,285,.88,2.25,"plant tech","攻城主力，需步兵掩护。近身 3 格内无法开炮。",sn("how","远程榴弹炮",146,13,4.3,"lob",{splash:2.7,min:3,structure:1.7,velocity:10}));cn(1,"hq","中央智核",0,2,2090,2,0,"","建立研究网络，接通后可修建聚变堆。",T2);cn(1,"grid","聚变堆",155,4,595,1.28,82,"hq","供能 82。在线时，所有部队脱战 5 秒开始回盾。");cn(1,"mine","光子阵列",250,7,720,1.36,-9,"grid","把富余电力转为算力。重复建设收益递减。");cn(1,"camp","打印站",190,5,730,1.46,-11,"mine","打印合成人，与机港联合制造切割机甲。");mn(1,"inf","脉冲卫士",80,3,100,.35,3.55,"camp","反步兵与对空。受伤时撤退等待回盾。",T2);cn(1,"tower","电弧塔",235,8,605,1,-18,"camp grid","余电达到 18 时，6 格内出现 5 个地面目标会自动放电，减速敌军并给附近友军补盾。8 格内双塔联动对步兵放电伤害从 44 升至 84。冷却 23 秒。",Tw);cn(1,"air","无人机港",340,11,920,1.76,-22,"mine camp","生产无人机，解锁打印站重型机甲。");mn(1,"drone","蜂鸟无人机",135,5,127,.51,6.3,"air","飞越河道偷袭矿车。避免正面接近防空。",{...sn("beam","双束激光",16,5.8,.62,"laser",{aa:!0}),fly:!0,body:"air"});cn(1,"tech","量子实验室",410,13,920,1.47,-26,"air camp","解锁霜线专员、引力投射车、静电封锁。");mn(1,"frost","霜线专员",145,6,98,.37,3.16,"camp tech","低温雾团减速，阻断快速冲锋。",sn("ice","冻雾发射器",25,7.1,1.25,"ice",{splash:2.2,chill:3,aa:!0}));mn(1,"mech","切割机甲",310,11,420,.84,3.15,"camp air","持续光束切开车体和建筑。",sn("cut","相位切割器",37,7.4,.64,"laser",{structure:1.45,hard:1.35}));mn(1,"orb","引力投射车",365,13,290,.85,2.6,"air tech","引力弹聚拢地面敌人，配合电弧塔。",sn("orb","坍缩弹",111,11.8,3.52,"orb",{splash:3,pull:!0,velocity:12}));cn(2,"hq","感染源",0,2,2480,2.06,0,"","唤醒身边的行尸。尸群可以感染人类并夺取聚集区。",E2);mn(2,"inf","游荡尸群",85,4,80,.32,3.2,"hq","每次唤醒 4 人。撕咬感染，染疫的人类步兵死亡时转化。",{...A2,count:4});cn(2,"pit","腐化坑",145,5,740,1.35,0,"hq","分解血肉，并吞噬周围 14 格内的遗骸。");mn(2,"runner","疾行者",102,5,99,.34,5.15,"pit","每次唤醒 2 人。自动扑击步兵和矿车，命中后减速。侧移可躲，冰冻或失能可打断。",{...sn("tear","撕裂扑击",24,.59,.65,"bite",{virus:!0}),count:2});cn(2,"choir","尖啸巢",240,9,840,1.52,0,"pit","积攒狂躁，达到 60 点时可指定尸潮奔袭方向。");mn(2,"howl","尖啸者",140,6,145,.4,3.6,"choir","6 格内移速和攻速提高 25%。单选后消耗 20 狂躁，解除范围内减速并奔袭 4 秒。冷却 24 秒，无法解除失能。",A2);mn(2,"spit","喷吐者",96,5,106,.4,3.46,"pit choir","向空中和地面喷吐酸液，使目标承伤提高 35%。",E2);mn(2,"bomb","膨爆者",127,6,139,.48,4.7,"choir","扑入敌阵自爆。用于打破紧密防守。",sn("boom","膨爆",230,.64,1,"fire",{splash:2.6,suicide:!0}));cn(2,"forge","血肉熔炉",385,12,1020,1.8,0,"pit choir","孵化大型变异体，配合控点可唤醒暴君。");mn(2,"brute","破门者",236,8,610,.74,3.14,"forge","盾臂正面抵消 55% 枪弹、坦克炮和榴弹伤害，耐燃烧。用重拳摧毁机枪堡，注意侧翼的猎车兵。",sn("maul","破门重拳",81,.93,1.4,"bite",{structure:2.1,splash:1.18}));mn(2,"gas","携疫者",225,8,241,.5,3.05,"choir forge","远程扩散疫病，染疫步兵死亡转化。",sn("virus","疫雾",46,8.4,2.25,"acid",{splash:2.45,virus:!0,velocity:12,aa:!0}));mn(2,"rex","暴君",490,17,1270,1.05,2.8,"forge post","需要占领聚集区。正面抵消 35% 枪炮伤害，耐燃烧。巨力震地使敌人减速。",sn("crusher","震地",121,1.23,1.5,"bite",{splash:2,chill:2}));mn(0,"torch","焚风喷火兵",115,5,145,.38,3.42,"camp mine","近距离范围燃烧，克制密集尸群，难以穿甲。",sn("flame","燃剂喷枪",23,3.9,.58,"fire",{splash:1.6,soft:1.55,hard:.24,structure:.32}));mn(0,"field","抢修工兵",125,6,105,.36,3.32,"camp mine","自动抢修 4 格内伤势最重的友方车辆，每秒修复 16 耐久。可驻守矿区。",sn("pistol","自卫短枪",7,4,.78,"bullet"));mn(0,"escort","哨狼步战车",255,9,385,.71,4.3,"plant","默认速射清杂。4 格内有猎车兵时切换反甲导弹。护送己方矿车卸货额外获得 35 合金。",sn("burst","速射机炮",16,6.6,.28,"bullet",{aa:!0,soft:1.48,hard:.42,structure:.26}));cn(0,"scan","截听阵列",280,10,565,1.16,-14,"mine grid","通电时视野扩大至 17 格。每 30 秒侦察敌方核心区 6 秒，掩护炮击。");cn(0,"beam","折光哨塔",345,12,710,1.02,-22,"tower scan","远距离穿甲。射速慢，配合机枪堡守住矿线。",sn("lance","聚焦光束",112,10,2.9,"laser",{hard:1.8,soft:.65,structure:.45}));cn(0,"silo","天穹发射井",980,36,1300,1.68,-52,"tech scan","耗电 52。解锁天穹齐射，120 秒冷却。守住电厂，等截听阵列提供视野。");cn(2,"thorn","裂甲孢巢",210,9,880,1.23,0,"pit choir","远射腐蚀装甲并增伤。对步兵弱，守住核心，逼迫敌军改用远程炮击。",sn("thorn","穿甲孢子",65,9.6,1.64,"acid",{acid:!0,hard:2.28,soft:.36,velocity:17}));mt["2brute"].guard=.55;mt["2rex"].guard=.35;var oo=(n,t)=>t==="post"?"占领一处聚集区":It[n].milestones?.[t]?.name??mt[n+t].name,R2=[["hq","grid","camp","inf","mine","truck","plant","tank","tech","arty","scan","grid2","silo"],["hq","grid","mine","camp","inf","air","drone","mech","grid2","tech","orb"],["hq","pit","runner","choir","spit","wave","forge","brute","post","rex"]];Object.assign(It[0],{atlas:"north",meter:C2,summary:n=>"矿车卸货 "+n.truckLoads+" 次",portrait:"inf",start:1350,limit:70,cooldown:120,rule:"artillery",plan:["grid","camp","mine","truck","plant","tower","grid","tech"],policy:["inf","tank","at","arty","tank","inf","at","tank"]});Object.assign(It[1],{atlas:"lab",meter:C2,summary:n=>"累计算力 "+Math.floor(n.income),portrait:"inf",start:1350,limit:70,cooldown:69,rule:"pulse",shield:!0,plan:["grid","mine","camp","air","grid","tower","tech"],policy:["inf","drone","mech","frost","orb","mech","drone"]});Object.assign(It[2],{atlas:"horde",meter:({team:n})=>({name:"狂躁",value:Math.floor(n.fury)}),summary:n=>"发动 "+n.waves+" 波尸潮　同化 "+n.converted+" 人　回收 "+n.reclaimed+" 具遗骸　扑击命中 "+(n.tackles||0)+" / "+(n.leaps||0),skillCost:"60",portrait:"runner",start:565,limit:110,cooldown:52,rule:"horde",swarm:!0,plan:["pit","choir","thorn","forge","pit"],policy:["inf","runner","spit","brute","spit","bomb","gas","rex","howl","inf"]});function C2({on:n,supply:t,load:e}){return{name:"电",value:t,max:e,alert:!n}}function I2(n){let t=It[n.team.side];return[{name:t.resource,value:Math.floor(n.team.money)},t.meter?.(n),{name:"军",value:n.pop,max:n.limit}].filter(Boolean)}var P2=new WeakMap;function Lp(n){let t=P2.get(n);if(t?.rev===n.rev)return t;let e=zi(n.map),i=new Uint8Array(2816);for(let s of n.all)if(mt[s.type].house&&s.hp>0){let o=mt[s.type].rad;for(let a=Math.max(0,Math.floor(s.x-o));a<=s.x+o&&a<64;a++)for(let l=Math.max(0,Math.floor(s.y-o));l<=s.y+o&&l<44;l++)(a+.5-s.x)**2+(l+.5-s.y)**2<o*o&&(i[a+l*64]=1)}let r={tiles:e.tiles,block:i,rev:n.rev};return P2.set(n,r),r}function ao(n,t,e){if(e<0||e>=2816)return!1;if(t.fly)return!0;if(n.block[e])return!1;let i=n.tiles[e];return t.boat?i===2||i===4:i!==3&&i!==5&&(i!==2||t.amph)}function Vi(n,t,e){return e.x>0&&e.x<64&&e.y>0&&e.y<44&&ao(Lp(n),t,Le(e))}function ec(n,t,e,i=10){if(Vi(n,t,e))return it(e.x,e.y);for(let r=.7;r<=i;r+=.65)for(let s=0;s<6.28;s+=.6/r){let o=it(e.x+r*Math.cos(s),e.y+r*Math.sin(s));if(Vi(n,t,o))return o}}var Dp=2816,Pp=new Int32Array(Dp),tc=new Float32Array(Dp),Ku=new Uint8Array(Dp),Aw=[1,-1,64,-64,65,-63,63,-65];function Ew(n,t,e){let i=n.length;for(;i>0&&n[i-1>>1][1]>e;)n[i]=n[i-1>>1],i=i-1>>1;n[i]=[t,e]}function Rw(n){let t=n[0][0],e=n.pop();if(n.length){let i=0;for(;i*2+1<n.length;){let r=i*2+1;if(r+1<n.length&&n[r+1][1]<n[r][1]&&r++,e[1]<=n[r][1])break;n[i]=n[r],i=r}n[i]=e}return t}function Cw(n,t,e,i=.35){let r=mt[t.type],s=Lp(n);if(r.fly)return[it(e.x,e.y)];let o=Le(t),a=Le(e),l=ao(s,r,a)&&i<=1,f=[[o,0]];Pp.fill(-1),tc.fill(1/0),Ku.fill(0),tc[o]=0;let c=o,u=1/0;for(;f.length;){let d=Rw(f);if(Ku[d])continue;Ku[d]=1;let p=eo(d),m=St(p,e);if(m<u&&(u=m,c=d),l&&d===a||!l&&m<Math.max(1,i)){c=d;break}for(let x=0;x<8;x++){let g=d+Aw[x];if(Ku[g]||!ao(s,r,g)||Math.abs(g%64-d%64)>1||x>=4&&(!ao(s,r,d+(g%64-d%64))||!ao(s,r,d+(g>d?64:-64))))continue;let y=tc[d]+(x>=4?1.414:1)*(s.tiles[g]===1?.88:1);y>=tc[g]||(tc[g]=y,Pp[g]=d,Ew(f,g,y+Math.hypot(g%64+.5-e.x,Math.floor(g/64)+.5-e.y)))}}let h=[];for(let d=c;d!==o&&d>=0;d=Pp[d])h.push(eo(d));return c===a&&l&&(h[0]=it(e.x,e.y)),h.reverse()}function Iw(n,t,e,i){let r=Lp(n),s=i.x-e.x,o=i.y-e.y,a=Math.sign(s),l=Math.sign(o),f=Math.floor(e.x),c=Math.floor(e.y),u=Math.floor(i.x),h=Math.floor(i.y),d=s?(f+(a>0?1:0)-e.x)/s:1/0,p=o?(c+(l>0?1:0)-e.y)/o:1/0;for(;f!==u||c!==h;){let m=f!==u&&(c===h||d<=p+1e-8),x=c!==h&&(f===u||p<=d+1e-8);if(m&&x&&(!ao(r,t,f+a+c*64)||!ao(r,t,f+(c+l)*64))||(m&&(f+=a,d+=1/Math.abs(s)),x&&(c+=l,p+=1/Math.abs(o)),!ao(r,t,f+c*64)))return!1}return!0}function nc(n,t,e,i,r){let s=mt[t.type];if(St(t,e)<=i)return!0;(!t.path||t.rev!==n.rev||St(t.goal,e)>2||!t.path.length&&n.clock>t.retry)&&(t.path=Cw(n,t,e,i),t.stalled=!t.path.length,t.goal=it(e.x,e.y),t.rev=n.rev,t.retry=n.clock+2);let o=zi(n.map).tiles[Le(t)],a=s.speed*r*(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(!s.fly&&(o===1||o===4)?1.18:1),l=s.side===0&&!s.miner&&e.cmd==="move";if(l&&t.path.length>1)for(let f=Math.min(5,t.path.length-1);f>0;f--){let c=t.path[f];if(St(t,c)>5.8||!Iw(n,s,t,c))continue;let u=t.x+(c.x-t.x)*Math.min(1,a/Math.max(.001,St(t,c))),h=t.y+(c.y-t.y)*Math.min(1,a/Math.max(.001,St(t,c)));if(!Vi(n,s,it(u,h)))continue;t.angle=Math.atan2(c.y-t.y,c.x-t.x),t.walk=!0,t.x=u,t.y=h;let d=St(t,c),p=0;for(let m=0;m<f;m++)St(t.path[m],c)>=d-.26&&(p=m+1);return p&&t.path.splice(0,p),St(t,e)<=i}for(;a>0&&t.path.length;){let f=t.path[0],c=St(t,f);if(c<.01){t.path.shift();continue}let u=Math.min(c,a);t.angle=Math.atan2(f.y-t.y,f.x-t.x),t.walk=!0;let h=t.x+(f.x-t.x)*u/c,d=t.y+(f.y-t.y)*u/c;if(l&&!Vi(n,s,it(h,d)))return t.path=null,!1;if(t.x=h,t.y=d,a-=u,u>=c&&t.path.shift(),St(t,e)<=i)return!0}return!t.path.length&&(St(t,e)<i+1.4||t.stalled)}var Qu=n=>n.miner?1.04:n.body==="armor"&&n.side!==2?n.rad*1.23:n.rad;function Pw(n){return n.id==="0at"?.493:n.id==="0inf"?.411:n.side===0&&n.body==="armor"?n.rad*1.32:Qu(n)}function L2(n,t,e,i=!1){let r=new Map,s=t.filter(p=>p.hp>0&&!p.build&&mt[p.type].speed&&!mt[p.type].miner);if(s.length<2)return r;let o=s.reduce((p,m)=>it(p.x+m.x/s.length,p.y+m.y/s.length),it(0,0)),a=Math.atan2(e.y-o.y,e.x-o.x),l=Math.cos(a),f=Math.sin(a),c=[],u=s.map(p=>({a:p,rad:i?Pw(mt[p.type]):Qu(mt[p.type]),lateral:p.y*l-p.x*f}));u.sort((p,m)=>m.rad-p.rad||p.lateral-m.lateral);let h=Math.min(9,Math.max(3,Math.sqrt(u.reduce((p,m)=>p+4*m.rad**2,0))*1.28)),d=0;for(let p of u){let m=p.rad*2+.17,x=c.at(-1);(!x||x.width+m>h||x.radius>p.rad*1.55)&&(x={width:0,units:[],radius:p.rad,front:d},c.push(x),d+=m),x.width+=m,x.units.push(p)}for(let p of c){let m=-p.width/2,x=d/2-p.front-p.radius-.085;p.units.sort((g,y)=>g.lateral-y.lateral);for(let{a:g,rad:y}of p.units){m+=y+.085;let v=it(Zt(e.x+x*l-m*f,1,63),Zt(e.y+x*f+m*l,1,43));r.set(g,ec(n,mt[g.type],v,5)||e),m+=y+.085}}return r}function D2(n,t,e){let i=mt[t.type],r=mt[e.type];if(!!i.fly!=!!r.fly||r.house||e.in||e.hp<=0)return;let s=t.x-e.x,o=t.y-e.y,a=t.team===e.team?(Qu(i)+Qu(r))*(i.side===2?.91:1.035):(i.rad+r.rad)*.89;if(Math.abs(s)>a||Math.abs(o)>a)return;let l=Math.hypot(s,o);if(l>=a)return;if(i.miner&&r.miner&&t.team===e.team&&!!t.cargo!=!!e.cargo){let m=l?o/l:1,x=l?-s/l:0;for(let[g,y]of[[t,1],[e,-1]]){let v=it(g.x+m*y*.073,g.y+x*y*.073);Vi(n,i,v)&&(g.x=v.x,g.y=v.y)}return}let f=l?Math.atan2(o,s):t.id,c=Math.min((a-l)*.42,i.miner||r.miner?.065:.49),u=Math.cos(f)*c,h=Math.sin(f)*c,p=t.team===e.team&&t.walk&&e.walk&&l>0&&i.body==="armor"&&r.body==="armor"?Math.min(.062,c*.65):0;if(p){let m=it(t.x+o/l*p,t.y-s/l*p);Vi(n,i,m)&&(t.x=m.x,t.y=m.y)}!t.deploy&&Vi(n,i,it(t.x+u,t.y+h))&&(t.x+=u,t.y+=h),!e.deploy&&Vi(n,r,it(e.x-u,e.y-h))&&(e.x-=u,e.y-=h)}var Dn=Object.freeze({wind:.42,flight:.28,radius:1.06,range:5.4,cooldown:7,damage:42});function Np(n,t){return Zt((n-t-Dn.wind)/Dn.flight,0,1)}function N2(n,t,e,i){let r=Math.ceil(St(e,i)/.17);for(let s=1;s<=r;s++)if(!Vi(n,t,it(e.x+(i.x-e.x)*s/r,e.y+(i.y-e.y)*s/r)))return!1;return!0}function U2(n,t,e){let i=mt[e.type],r=St(t,e);if(t.type!=="2runner"||t.cd>0||t.hold||t.chill>0||t.emp>n.clock||t.nextLeap>n.clock||i.fly||i.house||!i.miner&&i.body!=="inf"||e.hp<=0||e.team===t.team||r<2.55||r>Dn.range)return!1;let s=1-(i.rad+.25)/r,o=it(t.x+(e.x-t.x)*s,t.y+(e.y-t.y)*s);if(!N2(n,mt[t.type],t,o))return!1;t.leap={...o,radius:Dn.radius+i.rad*.5,from:it(t.x,t.y),t:n.clock,id:e.id},t.nextLeap=n.clock+Dn.cooldown,t.path=null;let a=n.teams[t.team];return a.leaps=(a.leaps||0)+1,!0}function F2(n,t,e,i){let r=t.leap;if(!r)return!1;if(t.chill>0||t.emp>n.clock||t.hold||t.cmds[0]?.cmd==="move")return delete t.leap,!1;let s=Np(n.clock,r.t);if(!s)return!0;let o=it(r.from.x+(r.x-r.from.x)*s,r.from.y+(r.y-r.from.y)*s);if(!N2(n,mt[t.type],t,o))return delete t.leap,!0;if(t.x=o.x,t.y=o.y,s<1-1e-6)return!0;delete t.leap,t.landed=n.clock,t.cd=.46;let a=n.all.find(f=>f.id===r.id),l=a&&a.hp>0&&a.team!==t.team&&St(t,a)<=Dn.radius+mt[a.type].rad*.5;if(i(n,"claws",t,.34,{tx:a&&l?a.x:t.x,ty:a&&l?a.y:t.y,contact:!!l,h:.12}),l){let f=n.teams[t.team];f.tackles=(f.tackles||0)+1,e(n,t.team,a,Dn.damage,{virus:!0,kind:"bite",chill:.85})}return!0}var nr={range:9.5,half:3.6,width:1.06,arm:.95,span:6.5,delay:46};function Zo(n,t=0,e=0){return{x:n.x-t*n.b+e*n.a,y:n.y+t*n.a+e*n.b}}function th(n,t){let e=St(n,t);return{x:t.x,y:t.y,a:e?(t.x-n.x)/e:1,b:e?(t.y-n.y)/e:0,from:n.id}}function O2(n,t,e=0,i=nr.width){let r=t.x-n.x,s=t.y-n.y,o=Math.max(0,Math.abs(s*n.a-r*n.b)-nr.half),a=Math.max(0,Math.abs(r*n.a+s*n.b)-i);return o*o+a*a<=e*e}function ic(n,t){return!n.on||!n.list.some(e=>e.type==="0plant"&&!e.build&&e.hp>0&&!(e.emp>t))?[]:n.list.filter(e=>e.type==="0tower"&&!e.build&&e.hp>0&&!(e.emp>t))}function Up(n,t,e,i=!1){let r=t.team;if(!t.on)return"供电不足，先补建电厂";if(!t.have.has("plant"))return"需要装甲车间";if(!t.list.some(a=>a.type==="0plant"&&!a.build&&a.hp>0&&!(a.emp>n.clock)))return"装甲车间失能";let s=ic(t,n.clock).sort((a,l)=>St(a,e)-St(l,e))[0];if(!s)return"需要可工作的机枪堡";if(r.lineReady>n.clock)return"补充燃烧弹中 · "+Math.ceil(r.lineReady-n.clock)+" 秒";if(St(s,e)>nr.range)return"请点机枪堡射程圈内的地面";if(ki(e.x,e.y))return"请瞄准桥面或陆地";let o={...th(s,e),i:s.team};return i?r.ambush=o:B2(n,r,o),""}function B2(n,t,e){delete t.ambush;let i=n.clock+nr.arm;(n.lines??=[]).push({...e,start:i,end:i+nr.span}),t.lineReady=n.clock+nr.delay,t.barrages=(t.barrages||0)+1}var Fp=2.45;function eh(n){return{...n,...Zo(n,0,2.15)}}function k2(n,t,e){let i=t.team,r=i.ambush;if(!r)return;if(!t.have.has("plant")||!t.list.some(a=>a.id===r.from&&a.hp>0))return delete i.ambush,"机枪堡或车间已失去，预设解除";if(r.paused=!ic(t,n.clock).some(a=>a.id===r.from),r.paused)return;let s=eh(r),o=0;for(let a of n.all){let l=mt[a.type];if(!(a.team===r.i||a.hp<=0||l.house||l.fly||!e(n,a))&&O2(s,a,0,Fp)&&++o===3)return B2(n,i,r),"敌群进入预设区，机枪堡开火"}}function z2(n,t,e){if(n.lines?.length){n.lines=n.lines.filter(i=>n.clock<i.end+1.6);for(let i of n.lines)if(!(n.clock<i.start))for(let r of n.all){let s=mt[r.type];if(r.team===i.i||s.fly||s.house||r.hp<=0)continue;let o=n.clock<i.end&&O2(i,r,s.rad*.66);if(o&&(r.burning=n.clock+1.5),o||r.burning>n.clock){let a=s.body==="armor"?4:s.side===2?54:28;e(n,i.i,r,t*a*(o?1:.65),{kind:"burn"})}}}}function G2(n,t,e){if(!e.length||t.team.lineReady>n.clock)return;let i=t.list.find(r=>mt[r.type].key==="hq");if(!(!i||i.hp<=0))for(let r of ic(t,n.clock)){let s=e.filter(f=>!mt[f.type].fly&&St(f,r)<8);if(s.length<5)continue;let o=s.sort((f,c)=>St(f,r)-St(c,r))[0],a=Zt(3/Math.max(1,St(o,i)),0,.65),l={x:o.x+(i.x-o.x)*a,y:o.y+(i.y-o.y)*a};if(!Up(n,t,l))return}}var gt=n=>mt[n.type],wn=n=>gt(n).key,Ee=n=>!!n&&n.hp>0&&!n.build&&!n.sleep,Si=(n,t)=>n.all.find(e=>e.id===t),$o=(n,t=0)=>n.all.filter(e=>e.team===t&&e.hp>0),Tr=(n,t=0)=>$o(n,t).filter(e=>Ee(e)&&gt(e).speed&&!gt(e).miner),c0=(n,t)=>t.reduce((e,i)=>!e||St(n,i)<St(n,e)?i:e,null),bi=(n,t=0)=>n.all.find(e=>e.team===t&&wn(e)==="hq");function Fn(n,t,e,i=.45,r={}){n.headless||n.fx.push({kind:t,x:e.x,y:e.y,t:n.clock,life:i,...r})}function Qn(n,t,e=!1){n.logs.unshift({text:t,warn:e,t:n.clock}),n.logs.length=Math.min(7,n.logs.length)}function sc(n,t,e,i,r=0){let s=n.teams[t],o=mt[s.side+e],a={id:++n.uid,team:t,type:o.id,x:i.x,y:i.y,hp:o.hp*(r?.25:1),max:o.hp,shield:!r&&It[s.side].shield?o.hp*.32:0,build:r,q:[],cmds:[],cd:0,angle:t?Math.PI-.35:.33,lastHit:-10};return n.all.push(a),o.house&&n.rev++,a}function Op(n=0,t=n===0?2:0,e=0){let i={version:3,clock:0,frame:0,uid:0,rev:0,difficulty:e,won:null,started:!1,all:[],lost:[],scars:[],logs:[],fx:[],shots:[],lines:[],events:[],groups:{},known:Array(2816).fill(0),posts:no.map((r,s)=>({...r,name:s?"南站":"北站",owner:-1,meter:0}))};i.teams=[n,t].map((r,s)=>({side:r,code:It[r].code,progress:It[r].initialProgress?.()??{},money:It[r].start,kills:0,deaths:0,converted:0,reclaimed:0,income:0,fury:0,waves:0,ability:0,unlocks:[],seen:[],first:{},truckLoads:0,raids:0,prod:0,attack:[139,94][e],firstWave:[132,87][e],auto:0}));for(let r=0;r<2;r++)sc(i,r,"hq",Ne[r]).sleep=!0;return Z2(i),i}function gn(n,t=0){let e=n.teams[t],i=$o(n,t),r=new Set,s=0,o=0,a=0;for(let c of i){let u=gt(c);!u.house&&!c.temp&&a++;for(let h of c.q)a+=mt[h.type].count;Ee(c)&&(r.add(u.key),u.power>0&&!ze(n,c)&&(s+=u.power),u.power<0&&(o-=u.power))}let l=n.posts.filter(c=>c.owner===t);l.length&&r.add("post");let f=It[e.side].milestones;if(f&&r.has("hq"))for(let[c,u]of Object.entries(f))u.met({team:e,sites:l,list:i,clock:n.clock})&&r.add(c);return{team:e,list:i,have:r,supply:s,load:o,pop:a,sites:l,limit:It[e.side].limit,on:s>=o}}function As(n,t,e){let i=n.teams[t];i.money+=e,i.income+=e}function V2(n){if(n.started)return!1;n.started=!0;for(let t of n.all)t.sleep=!1,t.build=gt(t).time,t.hp=t.max*.25;return!0}var ze=(n,t)=>t.emp>n.clock;function f0(n,t){return n.needs.filter(e=>!t.have.has(e)).map(e=>oo(n.side,e))}var oc=(n,t)=>n.key!=="hq"&&!f0(n,t).length;function Kr(n,t,e,i=gn(n,t)){let r=f0(e,i);if(e.side!==i.team.side||e.key==="hq")return"无法建造";if(r.length)return"需要"+r.join("、");if(i.team.money<e.cost)return It[e.side].resource+"不足 · 还差 "+Math.ceil(e.cost-i.team.money);if(e.house&&i.list.filter(s=>s.build).length>=2)return"两组施工人员正在忙碌";if(!e.house){if(i.pop+e.count>i.limit)return"达到单位上限";if(!i.list.some(s=>Ee(s)&&wn(s)===e.factory&&s.q.length<6))return"队列已满"}return""}var Bp=n=>wn(n)==="hq"?10.7:It[gt(n).side].swarm?8:6.5;function ir(n,t,e,i){let r=e.rad;return i.x<r+1||i.x>64-r-1||i.y<r+1||i.y>44-r-1?"请留在港区内":!n.all.some(s=>s.team===t&&Ee(s)&&gt(s).house&&St(s,i)<=Bp(s))&&!n.posts.some(s=>s.owner===t&&St(s,i)<6)?"请靠近基地或己方聚集区":i.x+r>29&&i.x-r<35||zi(n.map).blocks.some(s=>Ql(i,s,r))?"桥梁、水道或建筑遮挡":Mi.some(s=>St(s,i)<r+1.26)||no.some(s=>St(s,i)<r+1.5)?"请避开矿区与信号站":n.all.some(s=>s.hp>0&&!gt(s).fly&&St(s,i)<r+gt(s).rad+.24)?"占地冲突，换块空地":""}function nh(n,t,e,i){let r=Kr(n,t,e)||ir(n,t,e,i);return r||(n.teams[t].money-=e.cost,sc(n,t,e.key,i,e.time),"")}function jo(n,t,e,i){let r=gn(n,t),s=Kr(n,t,e,r);if(s)return s;let o=r.list.filter(a=>Ee(a)&&wn(a)===e.factory&&a.q.length<6).sort((a,l)=>(l.id===i)-(a.id===i)||a.q.length-l.q.length)[0];return o.q.push({type:e.id,left:e.time}),r.team.lastFactory=o.id,r.team.money-=e.cost,""}function kp(n,t,e){if(!t?.q[e])return;let[i]=t.q.splice(e,1);n.teams[t.team].money+=mt[i.type].cost}function H2(n,t){if(!(!t||!gt(t).house||wn(t)==="hq"||t.hp<=0)){for(n.teams[t.team].money+=Math.round(gt(t).cost*(t.build?.85:.5*t.hp/t.max));t.q.length;)kp(n,t,0);t.sold=!0,t.hp=0,n.rev++}}function Kn(n,t,e,i,r=null,s=!1){let o=r||e==="hold"||e==="stop"?null:L2(n,t,i,e==="move");for(let a of t){if(!Ee(a))continue;if(gt(a).house){a.rally=e==="stop"?null:it(i.x,i.y);continue}if(s||(a.cmds=[],a.path=null,a.target=null,a.hold=!1,(e==="move"||e==="stop"||e==="hold")&&delete a.leap),e==="hold"||e==="stop"){a.hold=e==="hold";continue}if(gt(a).miner){a.mine=c0(i,Mi);continue}let l=o?.get(a)||it(Zt(i.x,.5,64-.5),Zt(i.y,.5,44-.5));a.cmds.length<16&&a.cmds.push({...l,cmd:e,id:r?.id})}}var W2=Math.PI/2- -.33;function X2(n,t,e){return e.x<t.rad||e.x>64-t.rad||e.y<t.rad||e.y>44-t.rad||!Vi(n,t,e)||zi(n.map).blocks.some(i=>Ql(e,i,t.rad))||ki(e.x-t.rad,e.y)||ki(e.x+t.rad,e.y)?!1:!n.all.some(i=>i.hp>0&&!gt(i).fly&&St(i,e)<gt(i).rad+t.rad+.045)}function q2(n,t,e){return it(n.x+Math.cos(t)*e,n.y+Math.sin(t)*e)}function zp(n,t,e){let i=q2(t,W2,3.12);return X2(n,e,i)?i:null}function Lw(n,t,e){let i=zp(n,t,e);if(i)return i;for(let r of[3.12,4.14,5.16])for(let s=0;s<24;s++){let o=q2(t,W2+Math.ceil(s/2)*(s%2?1:-1)*Math.PI/12,r);if(X2(n,e,o))return o}}function Y2(n,t,e,i){let r=t.team?-1:1;for(let s=0;s<e.count;s++){let o=i||ec(n,e,it(t.x+r*(gt(t).rad+1),t.y+(s-(e.count-1)*.5)*.88));if(o||(o=ec(n,e,t,20)),!o)continue;let a=sc(n,t.team,e.key,o);i&&(a.angle=Math.atan2(o.y-t.y,o.x-t.x)),!e.miner&&t.rally&&Kn(n,[a],"attack",t.rally),Fn(n,"spawn",a,.7,{f:e.side})}}function Dw(n,t,e){let i=c0(t,n.all.filter(o=>o.team===t.team&&Ee(o)&&wn(o)==="mine"));if(!i&&t.cargo&&(t.dump=0),t.dump&&!t.cargo){t.dump+=e,t.dump>=1&&(t.dump=0);return}if(!i)return;let r=t.cargo?i:t.mine||c0(i,Mi),s=t.cargo?gt(i).rad+1:1.84;if(St(t,r)>s&&!(t.dump&&t.dock===i.id)){t.dump=0,nc(n,t,r,s-.46,e);return}if(t.cargo){if(t.dock=i.id,t.dump=(t.dump||0)+e,t.dump<.57)return;let o=n.all.some(a=>a.team===t.team&&a.type==="0escort"&&Ee(a)&&!ze(n,a)&&St(t,a)<=5);As(n,t.team,o?135:100),t.cargo=!1,t.path=null,n.teams[t.team].truckLoads++,Fn(n,"money",t,1.1,{text:o?"+135 护送":"+100"})}else(t.work=(t.work||0)+e)>3.3&&(t.work=0,t.cargo=!0,t.path=null)}function Z2(n){for(let r=0;r<n.known.length;r++)n.known[r]===2&&(n.known[r]=1);let t=gn(n),e=r=>r.type==="0scan"&&Ee(r)&&t.on&&!ze(n,r),i=t.list.some(e)&&n.clock%30<6&&bi(n,1);for(let r of[...t.list,...n.posts.filter(s=>s.owner===0),...i?[{x:i.x,y:i.y}]:[]]){let s=r.type?e(r)?17:wn(r)==="hq"?14:gt(r).house?8:Math.max(8,(Ts[gt(r).gun]?.reach||4)+2):r===n.posts[0]?14:9;for(let o=Math.max(0,Math.floor(r.y-s));o<Math.min(44,r.y+s);o++){let a=Math.sqrt(Math.max(0,s*s-(o+.5-r.y)**2));n.known.fill(2,64*o+Math.max(0,Math.floor(r.x-a)),64*o+Math.min(64,Math.ceil(r.x+a)))}}}var lo=(n,t)=>t.team===0||n.known[Le(t)]===2;function j2(n,t=0){let e=gn(n,t),i=e.team,r=i.side,s=!e.on&&mt[r+"grid"]?"grid":R2[r].find(c=>c==="grid2"?e.list.filter(u=>wn(u)==="grid"&&Ee(u)).length<2:c==="wave"?!i.waves:c==="post"?!e.sites.length:!e.have.has(c)&&(!i.seen.includes(c)||mt[r+c]?.house||c==="truck"));if(!s)return{title:"摧毁敌方核心",body:"全选部队，进攻小地图上的红色核心。"};if(s==="wave")return{title:"发动尸潮",body:"狂躁达到 60 后，向对岸指定奔袭目标。",skill:!0};if(s==="post")return{post:!0,title:"夺下一座聚集区",body:"让地面单位在金色圆环内驻留 6 秒。"};let o=mt[r+(s==="grid2"?"grid":s)],a=o.needs.find(c=>!e.have.has(c)&&It[r].milestones?.[c]);if(a){let c=It[r].milestones[a];return{title:c.name,body:c.tip||o.tip}}let l=e.list.find(c=>c.build&&c.type===o.id||c.q.some(u=>u.type===o.id));return{title:l?(o.house?"正在建造":"正在集结")+o.name:s==="hq"?It[r].deploy:(o.house?"建造":"召集")+o.name,body:o.tip,d:o,busy:!!l}}function ac(n,t,e){return c0(e,[bi(n,t),...n.posts.filter(i=>i.owner===t)].filter(Boolean))}function Gp(n,t,e){return t.list.find(i=>i!==e&&i.type===e.type&&!i.build&&!ze(n,i)&&i.hp>0&&St(i,e)<=8)}function J2(n,t,e,i=!1){return!Number.isFinite(e.x+e.y)||e.x<0||e.x>=64||e.y<0||e.y>=44?"请选择战场内的地面":Up(n,gn(n,t),e,i)}var u0=6;function ih(n,t){return Tr(n,t.team).filter(e=>St(t,e)<=u0&&!ze(n,e))}function Vp(n,t,e){if(!Ee(e)||e.team!==t||e.type!=="2howl"||!n.all.includes(e)||n.won!==null)return"请先选中尖啸者";if(ze(n,e))return"尖啸者已失能";if(e.nextCry>n.clock)return"恢复中 · "+Math.ceil(e.nextCry-n.clock)+" 秒";let i=n.teams[t];if(i.fury<20)return"狂躁不足 20";let r=ih(n,e).filter(s=>s.chill>0||!(s.rage>=4));if(!r.length)return"范围内已在奔袭";i.fury-=20,i.cries=(i.cries||0)+1,e.nextCry=n.clock+24,e.screamed=n.clock;for(let s of r)s.chill=0,s.rage=Math.max(s.rage||0,4);return Fn(n,"cry",e,.78,{r:u0,h:1.42,count:r.length}),""}function l0(n,t,e){let i=gn(n,t),r=i.team,s=r.side,o=It[s];if(s===0&&!i.have.has("silo"))return"需要天穹发射井（火控中心＋截听阵列）";if(!i.have.has(o.requires))return"需要"+oo(s,o.requires);if(!i.on)return"电网离线";if(mt[s+o.requires]&&!i.list.some(a=>wn(a)===o.requires&&Ee(a)&&!ze(n,a)))return oo(s,o.requires)+"已失能";if(r.ability>n.clock)return"恢复中 · "+Math.ceil(r.ability-n.clock)+" 秒";if(o.cast){let a=o.cast({s:n,i:t,p:e,team:r,stats:i,army:Tr(n,t),income:l=>As(n,t,l)});if(a)return a}else if(o.swarm){if(r.fury<60)return"狂躁不足 60";r.fury-=60,r.waves++;let a=ac(n,t,e),l=12+Math.min(r.waves*3,12);for(let f=0;f<l;f++)n.events.push({i:t,f:s,x:a.x,y:a.y,post:n.posts.indexOf(a),to:it(e.x,e.y),runner:f%4===0,due:n.clock+.15*f});for(let f of Tr(n,t))f.rage=16;t?(n.danger=it(a.x,a.y),Qn(n,"第 "+r.waves+" 波尸潮 · "+(a.name||"东岸")+"方向，"+l+" 名感染者",!0)):Qn(n,"第 "+r.waves+" 波尸潮 · "+l+" 名追猎者奔向猎场")}else{if(!t&&n.known[Le(e)]!==2)return"需要目标区域视野";if(s===0){for(let a=0;a<3;a++)n.events.push({i:t,f:s,x:e.x,y:e.y,due:n.clock+3+.72*a,salvo:a,r:5.6-a});n.danger=it(e.x,e.y),t||Qn(n,"天穹锁定 · 三轮收束打击，空格查看落点")}else n.events.push({i:t,f:s,x:e.x,y:e.y,due:n.clock+.7});t&&Qn(n,"敌军发动"+o.skill,!0)}return r.ability=n.clock+o.cooldown,""}function Nw(n,t){if(t.f===2){if(t.post>=0&&n.posts[t.post]?.owner!==t.i)return;let i=t.runner?"runner":"inf",r=mt["2"+i],s=ec(n,r,it(t.x+Math.cos(t.due*21)*2.4,t.y+Math.sin(t.due*21)*2.4));if(!s||n.all.length>=300)return;let o=sc(n,t.i,i,s);o.temp=n.clock+49,o.rage=16,Kn(n,[o],"attack",t.to),Fn(n,"spawn",s,.51,{f:2});return}let e=t.r??5;Fn(n,t.f?"emp":"blast",t,1.3,{r:e}),t.f===0&&Fn(n,"shockfront",t,1.65,{r:e});for(let i of[...n.all])i.team!==t.i&&St(i,t)<e+gt(i).rad&&(t.f===0?Jo(n,t.i,i,150*Math.max(.35,1-.65*St(i,t)/e)):(i.emp=n.clock+8,i.shield=0))}function Jo(n,t,e,i,r={},s){if(!e||e.hp<=0)return;let o=gt(e),a=n.teams[t];if(r.virus&&o.body==="inf"&&!It[o.side].swarm&&(e.disease=n.clock+7),r.acid&&(e.acid=n.clock+6),r.chill&&(e.chill=r.chill),o.body==="inf"&&(i*=r.soft||1),o.house&&(i*=r.structure||(r.kind==="bullet"||r.virus?.55:1)),o.body==="armor"&&(i*=r.hard||(["bullet","bite"].includes(r.kind)?.7:1)),s&&o.guard&&(r.kind==="bullet"||r.kind==="shell"||r.kind==="lob")&&Number.isFinite(s.sx)&&Math.cos(Math.atan2(s.sy-e.y,s.sx-e.x)-e.angle)>.34&&(i*=1-o.guard,e.blocked=n.clock),e.acid>n.clock&&(i*=1.35),t===1&&!n.difficulty&&(i*=.79),e.shield>0){let l=Math.min(e.shield,i);e.shield-=l,i-=l}if(e.lastHit=n.clock,e.hp-=i,!e.team&&o.house&&n.clock>(n.warn||0)&&(n.danger=it(e.x,e.y),n.warn=n.clock+10,Qn(n,o.name+" 正遭到攻击 · 空格定位",!0)),!(e.hp>0)&&(a.kills++,n.teams[e.team].deaths++,!e.temp&&!o.house&&n.lost.length<80&&n.lost.push({x:e.x,y:e.y,id:e.id,due:n.clock+36}),It[a.side].swarm&&!e.temp&&(As(n,t,o.house?75:21),a.fury=Math.min(a.fury+4,100),e.disease>n.clock&&n.all.length<300))){let l=sc(n,t,"inf",e);l.temp=n.clock+46,l.rage=7,a.converted++,Fn(n,"turn",l,1.2)}}function $2(n,t){let e=Ts[t.k],i=Si(n,t.to),r=e.kind==="missile"&&i?i:t;if(e.splash){Fn(n,e.kind==="acid"?"acidBurst":e.kind==="orb"?"orbBurst":e.kind==="ice"?"emp":"blast",r,.59,{r:e.splash});for(let s of n.all.slice()){if(s.team===t.i||s.hp<=0||gt(s).fly&&!e.aa)continue;let o=St(s,r);if(!(o>e.splash+gt(s).rad)){if(e.pull&&!gt(s).house&&o>.8){let a=it((s.x+r.x)*.5,(s.y+r.y)*.5);Vi(n,gt(s),a)&&Object.assign(s,a,{path:null})}Jo(n,t.i,s,e.damage*(t.to===s.id?1:.64),e,t)}}}else i&&i.team!==t.i&&Jo(n,t.i,i,e.damage,e,t);if(e.chain&&i){let s=[i];for(let o=0;o<e.chain;o++){let a=s.at(-1),l=c0(a,n.all.filter(f=>f.team!==t.i&&f.hp>0&&!s.includes(f)&&St(a,f)<3.8));if(!l)break;Fn(n,"arc",a,.28,{tx:l.x,ty:l.y}),Jo(n,t.i,l,e.damage*.7,e),s.push(l)}}}function Uw(n,t,e,i){let r=gt(t),s=i.velocity?St(t,e)/i.velocity:0;t.fired=n.clock,t.cd=i.cd/(t.rage>0?1.42:t.howl?1.25:1);let o={i:t.team,to:e.id,k:t.missiles?"rocket":r.gun,sx:t.x,sy:t.y,x:e.x,y:e.y,due:n.clock+s},a=r.id==="0tower"?1.709:{tank:1.93,arty:2.87,tower:1.14,at:.82,inf:.87,frost:.87}[r.key]||0,l=Math.min(a,St(t,e)*.76);Fn(n,i.kind,it(t.x+Math.cos(t.angle)*l,t.y+Math.sin(t.angle)*l),s||.19,{tx:e.x,ty:e.y,soldier:r.id==="0inf"||r.id==="0at"?t.id:void 0,emitter:r.id==="1mech"||r.id==="1drone"?t.id:void 0,air:r.fly,up:gt(e).fly,h:r.id==="0tower"?1.121:r.key==="arty"?2.71:r.house||r.key==="tank"?1.35:r.body==="inf"?1:.95}),s?n.shots.push(o):$2(n,o),i.suicide&&(t.hp=0)}var Hp=n=>n.on?1:.26,Wp=(n,t)=>n.on||t.power>=0?1:.55;function Fw(n,t,e,i,r){let s=i.team;if(t.repair&&t.hp<t.max&&s.money>r*9&&(t.hp=Math.min(t.max,t.hp+r*32),s.money-=r*9),t.hp>=t.max&&(t.repair=!1),ze(n,t))return;let o=e.key;if(It[e.side].shield&&o==="mine"&&i.on){let l=i.list.filter(f=>Ee(f)&&wn(f)==="mine").length;As(n,t.team,r*(10+Zt(i.supply-i.load,0,118)*.099)/Math.pow(l,.68))}if(o==="pit"){let l=i.list.filter(f=>Ee(f)&&wn(f)==="pit").length;As(n,t.team,r*9/l**.66)}let a=t.q[0];if(a&&(a.left-=r*Hp(i))<=0){let l=mt[a.type],f=t.type==="0plant"?Lw(n,t,l):null;if(t.type==="0plant"&&!f){!a.blocked&&!t.team&&Qn(n,"装甲车间出口受阻，移开周围部队",!0),a.blocked=!0,a.left=0;return}t.q.shift(),Y2(n,t,l,f),t.team||Qn(n,l.name+" 到位"+(l.count>1?" × "+l.count:""))}}function Ow(n,t,e,i){let r=gt(t),s=i.team;if(t.walk=!1,t.cd-=e,t.rage>0&&(t.rage-=e),t.chill>0&&(t.chill-=e),t.build){let c=Math.min(t.build,e*Wp(i,r));t.build-=c,t.hp=Math.min(t.max,t.hp+c*t.max*.75/r.time),t.build<1e-6&&(t.build=0,Fn(n,"spawn",t,1,{f:r.side}),t.team||Qn(n,r.name+" 已就绪"),r.key==="hq"&&It[s.side].swarm&&Y2(n,t,mt[s.side+"inf"]));return}if(r.house&&Fw(n,t,r,i,e),t.leap&&F2(n,t,Jo,Fn)||ze(n,t)||r.house&&!i.on&&r.power<0)return;if(It[r.side].shield&&i.on&&n.clock-t.lastHit>5&&(t.shield=Math.min(t.max*.32,t.shield+e*t.max*.045)),r.miner){Dw(n,t,e);return}if(t.type==="1tower"&&i.supply-i.load>=18&&!(t.discharge>n.clock)){let c=n.all.filter(u=>u.team!==t.team&&u.hp>0&&!gt(u).house&&!gt(u).fly&&St(u,t)<=6);if(c.length>=5){let u=Gp(n,i,t);u&&Fn(n,"arc",t,.62,{tx:u.x,ty:u.y,h:2.7}),t.discharge=n.clock+23,s.discharges=(s.discharges||0)+1;for(let h of i.list)St(t,h)<=7&&(h.shield=Math.min(h.max*.32,h.shield+c.length*14));Fn(n,"emp",t,.76,{r:6});for(let h of c)Fn(n,"arc",t,.35,{tx:h.x,ty:h.y,h:2.7}),h.chill=3.25,Jo(n,t.team,h,u&&gt(h).body==="inf"?84:44)}}let o=t.cmds[0],a=o?.id&&Si(n,o.id),l=()=>{t.cmds.shift(),t.path=null};if(o?.id&&(!a||a.hp<=0)){l();return}if(o?.cmd==="move"){nc(n,t,o,.4,e)&&l();return}if(r.id==="0field"){let c=i.list.filter(u=>Ee(u)&&gt(u).body==="armor"&&u.hp<u.max&&St(u,t)<4).sort((u,h)=>u.hp/u.max-h.hp/h.max)[0];c&&(c.hp=Math.min(c.max,c.hp+16*e),n.frame%7===0&&Fn(n,"heal",t,.23,{tx:c.x,ty:c.y}))}r.id==="0escort"&&(t.missiles=i.list.some(c=>c.type==="0at"&&Ee(c)&&!ze(n,c)&&St(t,c)<4));let f=Ts[t.missiles?"rocket":r.gun];if(f){let c=h=>h&&h.hp>0&&h.team!==t.team&&(!gt(h).fly||f.aa),u=a||Si(n,t.target);if(a&&!c(a)){l();return}if(!a&&(!c(u)||n.frame%6===t.id%6||St(t,u)>f.reach+5)){let h=1/0;u=null;for(let d of n.all){if(!c(d))continue;let p=St(t,d)-gt(d).rad-r.rad;if(p<(f.min||0)&&f.min||p>f.reach+(t.hold||r.house?0:It[r.side].swarm?5:2.4))continue;let x=(r.id==="2runner"&&!(t.nextLeap>n.clock)&&p>f.reach&&(gt(d).miner||gt(d).body==="inf")?-2.1:0)+(["2thorn","0beam"].includes(r.id)&&gt(d).body==="armor"?-6:0)+p+(p>f.reach?4:0)+(gt(d).house&&!gt(d).gun?3:0);x<h&&(u=d,h=x)}t.target=u?.id}if(u){let h=St(t,u)-gt(u).rad-r.rad;if(t.angle=Math.atan2(u.y-t.y,u.x-t.x),h<=f.reach&&(!f.min||h>=f.min)){t.cd<=0&&Uw(n,t,u,f);return}if(h>f.reach&&r.speed&&!t.hold){if(r.id==="2runner"&&U2(n,t,u))return;nc(n,t,u,gt(u).rad+r.rad+f.reach*.88,e);return}if(a){l();return}}}o&&nc(n,t,o,.43,e)&&l()}function Bw(n,t){for(let e of n.posts){let i=new Set;for(let s of n.all)!Ee(s)||gt(s).house||gt(s).miner||gt(s).fly||St(e,s)>2.8||i.add(s.team);let[r]=i;i.size===1&&e.owner!==r?(e.candidate!==r&&(e.meter=0,e.candidate=r),e.meter+=t/6,e.meter>=1&&(e.owner=r,e.meter=0,Qn(n,(r?"敌方":"我方")+"夺取"+e.name,!!r))):(!i.size||i.size===1)&&(e.meter=Math.max(0,e.meter-t/4)),e.owner>=0&&As(n,e.owner,t*(e===n.posts[1]?7:5))}}function rc(n,t,e,i=Ne[t]){let r=e.key==="mine"&&e.side===0;for(let s=0;s<135;s++){let o=4+s%5*1.38,a=2.39996*s+(r?3.3:e.key==="tower"?.17:1.34),l=it(i.x+(t?-1:1)*Math.cos(a)*o,i.y+Math.sin(a)*o);if(!ir(n,t,e,l))return l}}function kw(n,t,e){let i=t.list.filter(f=>f.type===e.id&&f.hp>0),r=Ne[1],s=i.length>1&&i.filter(f=>f.y<26).length<(n.posts[0].owner===0?2:1),o=s?it(r.x-4,r.y-7):it(r.x-8,r.y+1.5),a=1/0,l;for(let f=r.x-9;f<=r.x+3;f+=.5)for(let c=r.y-6;c<=r.y+6;c+=.5){let u=it(f,c),h=St(u,o),d=St(u,r),p=i.filter(x=>St(x,u)<=8),m=h*.9+d*.7-(s?1.5:5)*p.length+p.reduce((x,g)=>x+Math.max(0,4.6-St(g,u))*2,0);s&&!p.length||m>=a||ir(n,1,e,u)||(a=m,l=u)}return l}function zw(n,t){let e=t.team,i=e.side,r=g=>mt[i+g],s=g=>t.list.filter(y=>wn(y)===g).length;if(It[i].think)return It[i].think({s:n,st:t,train:g=>jo(n,1,r(g)),build:g=>{let y=r(g),v=rc(n,1,y);return v&&nh(n,1,y,v)},power:g=>l0(n,1,g),army:Tr(n,1),order:Kn});let{policy:o}=It[i],l=It[n.teams[0].side].swarm&&(i===0||i===1),f=l&&i===1&&n.difficulty&&t.have.has("camp"),c=f&&(s("tower")<2||s("grid")<2),u=l?i===0?["grid","camp","mine","truck","tower","plant",...n.difficulty?["truck"]:[],"tank","grid","tower","tech"]:["grid","mine","camp","tower","grid",...n.difficulty?["mine","tower"]:[],"air",...n.difficulty?["tower","grid"]:["tower"],...f&&n.posts[0].owner===0?["tower"]:[],"tech"]:It[i].plan,h=g=>t.list.flatMap(y=>y.q).filter(y=>y.type===i+g).length;if(l){let g=Tr(n).filter(y=>St(y,Ne[1])<14||t.list.some(v=>St(v,y)<8));if(g.length>=4){e.underAttack=n.clock+4;for(let y of t.list)gt(y).house&&y.hp<y.max&&(c&&(y.hp>y.max*.4||wn(y)!=="hq")?y.repair=!1:e.money>90&&(y.repair=!0));if(i===1&&t.have.has("tech")){let y=g.slice().sort((v,M)=>St(v,Ne[1])-St(M,Ne[1]))[0];l0(n,1,y)}}}let p=f&&s("grid")<2&&t.list.some(g=>g.type==="1tower"||g.type==="1air")?"grid":u.find((g,y)=>s(g)+t.list.flatMap(v=>v.q).filter(v=>v.type===i+g).length<u.slice(0,y+1).filter(v=>v===g).length);if(p&&!Kr(n,1,r(p),t)){let g=r(p);if(g.house){let y;if(l&&p==="tower"){let v=[it(45.3,31),i===1&&n.difficulty?it(48.7,27.3):it(51,23.5),f?it(51.5,31.4):it(48.4,29.4),it(47,32.4)];y=f&&s("tower")?kw(n,t,g):v.find(M=>!ir(n,1,g,M))}f&&p==="grid"&&s("tower")>=2&&(y=[it(57,31),it(56,26),it(58,28)].find(v=>!ir(n,1,g,v))),f&&p==="tech"&&(y=[it(58,30),it(56,33),it(59,28),it(54,34)].find(v=>!ir(n,1,g,v))),f&&p==="air"&&(y=[it(57,32),it(59,26),it(59,34)].find(v=>!ir(n,1,g,v))),p==="thorn"&&(y=[it(48,29),it(49,27),it(50,30)].find(v=>!ir(n,1,g,v))),y??=rc(n,1,g),y&&nh(n,1,g,y)}else jo(n,1,g)}if(l&&i===0&&t.have.has("plant")&&s("tank")<(n.difficulty?3:1)&&!h("tank")&&e.money>=315&&jo(n,1,r("tank")),l&&i===1&&!c&&t.have.has("air")&&s("drone")<(f&&n.clock>155&&s("tower")>=2?3:2)&&!h("drone")&&jo(n,1,r("drone")),(!c||e.money>490)&&(e.money>490||!p||t.pop<(l?2:4))&&t.pop<(n.difficulty?61:37))for(let g=0;g<o.length;g++){let y=r(o[e.prod++%o.length]);if(!jo(n,1,y))break}let m=Tr(n,1);if(f&&n.posts[0].owner===0&&!(e.retake>n.clock)&&!(e.underAttack>n.clock)&&t.on){let g=m.filter(y=>!gt(y).fly&&!y.cmds.length&&St(y,Ne[1])<15).sort((y,v)=>gt(v).speed-gt(y).speed).slice(0,2);if(g.length){Kn(n,g,"attack",n.posts[0]);for(let y of g)y.patrolUntil=n.clock+15;e.retake=n.clock+32,e.patrols=(e.patrols||0)+1}}let x=f?bi(n,0):null;if(f&&x&&n.clock>=180&&!(e.nextWing>n.clock)&&t.on&&t.list.filter(g=>g.type==="1tower"&&Ee(g)&&!ze(n,g)).length>=2){let g=m.filter(y=>gt(y).fly&&St(y,Ne[1])<15&&!y.cmds.some(v=>v.id&&v.id===x?.id));if(g.length>=(e.sorties>=2?3:2)&&bi(n,1)?.hp>bi(n,1)?.max*.5){let y=bi(n,0);y&&(Kn(n,g,"move",it(6,39)),Kn(n,g,"move",it(2.5,29),null,!0),Kn(n,g,"focus",y,y,!0),e.sorties=(e.sorties||0)+1,e.nextWing=n.clock+38,Qn(n,"研究所无人机越河突袭 · 保护感染源",!0))}}if(n.clock>=e.attack&&m.length&&!(e.underAttack>n.clock)){let g=m.filter(M=>!(f&&gt(M).fly&&M.cmds.some(T=>T.id&&T.id===x?.id))&&!(M.patrolUntil>n.clock)&&(!M.cmds.length||St(M,Ne[1])<13)),y=!n.difficulty&&!e.raids?g.slice(0,Math.ceil(g.length*.42)):g,v=f&&n.posts[0].owner===0||e.raids%3===1;if(v&&Kn(n,y,"attack",it(43,10)),Kn(n,y,"attack",v?it(23,10):it(26,30),null,v),Kn(n,y,"attack",Ne[0],null,!0),It[i].shield){let M=y.filter(S=>gt(S).fly),T=$o(n).find(S=>wn(S)==="grid");T&&Kn(n,M,"focus",T,T)}if(i===2&&e.raids%2===1){let M=$o(n).find(S=>gt(S).miner),T=y.filter(S=>S.type==="2runner"||S.type==="2inf").slice(0,5);M&&T.length&&(Kn(n,T,"move",it(24,30)),Kn(n,T,"focus",M,M,!0),n.danger=it(M.x,M.y),Qn(n,"尸群绕袭矿车 · 调哨狼护矿，空格定位",!0))}e.raids++,e.attack=n.clock+(n.difficulty?38:57)}if(!It[i].swarm&&(n.clock>e.attack-28||e.raids)){let g=c0(Ne[1],Tr(n));g&&m.some(y=>St(y,g)<9)&&l0(n,1,g)}}function Qo(n){let t=n.teams[1];return t.waveHeld?1/0:Math.ceil(t.firstWave-n.clock-1e-7)}function Gw(n,t){let e=t.team,i=It[e.side];if(!i.swarm||i.think||!t.have.has("hq"))return;if(!(t.have.has(i.requires)&&t.list.some(s=>wn(s)===i.requires&&Ee(s)&&!ze(n,s)))){!e.waveHeld&&Qo(n)<=25&&Qn(n,"尸潮集结中断 · 趁机巩固防线",!0),e.waveHeld=!0;return}e.waveHeld&&(e.waveHeld=!1,e.firstWave=Math.max(e.firstWave,n.clock+18)),!(n.clock+1e-7<e.firstWave)&&(l0(n,1,Ne[0])?(e.waveHeld=!0,Qn(n,"尸潮尚未成形 · 暂时解除警报",!0)):e.firstWave=n.clock+(n.difficulty?65:86))}function K2(n,t=.05){if(n.won!==null||!n.started)return;n.clock+=t,n.frame++,n.fx=n.fx.filter(s=>n.clock-s.t<s.life),n.shots=n.shots.filter(s=>n.clock<s.due?!0:($2(n,s),!1)),n.events=n.events.filter(s=>n.clock<s.due?!0:(Nw(n,s),!1)),z2(n,t,Jo);let e=n.teams.map((s,o)=>gn(n,o));Gw(n,e[1]);let i=k2(n,e[0],lo);i&&Qn(n,i),n.frame%16===0&&e[1].team.side===0&&It[e[0].team.side].swarm&&G2(n,e[1],Tr(n));for(let[s,o]of e.entries()){let a=o.team;if(!o.have.has("hq"))continue;It[a.side].update?.({s:n,i:s,team:a,stats:o,dt:t,income:f=>As(n,s,f)});let l=It[a.side].baseIncome??(s?n.difficulty?3:1.8:3.5);l&&As(n,s,t*l);for(let f of o.have)a.seen.includes(f)||(a.seen.push(f),a.first[f]=Math.round(n.clock*20)/20);if(!s&&a.track&&o.have.has(a.track)&&(Qn(n,"目标达成 · "+mt[a.side+a.track].name),delete a.track),It[a.side].swarm&&(a.fury=Math.min(100,a.fury+t*(.46+(o.have.has("choir")?.24:0)+.25*o.sites.length)),n.frame%6===0)){let f=o.list.filter(u=>wn(u)==="pit"&&Ee(u)),c=o.list.filter(u=>wn(u)==="howl"&&Ee(u)&&!ze(n,u));for(let u of o.list)gt(u).house||(u.howl=!ze(n,u)&&c.some(h=>St(u,h)<=u0));if(s&&n.difficulty&&a.fury>=20&&Qo(n)>12){for(let u of c)if(ih(n,u).filter(h=>h.chill>0).length>=3&&!Vp(n,s,u))break}for(let u of n.lost)!u.used&&f.some(h=>St(u,h)<14)&&(u.used=!0,As(n,s,32),a.reclaimed++,Fn(n,"money",u,1,{text:"+32"}))}if(s)n.clock>a.auto&&(zw(n,o),a.auto=n.clock+(n.difficulty?2.5:3.9));else{let f=wr[a.side].filter(c=>oc(c,o)&&!a.unlocks.includes(c.key));f.length&&(a.unlocks.push(...f.map(c=>c.key)),Qn(n,"解锁 · "+f.map(c=>c.name).join(" / ")))}}n.lost=n.lost.filter(s=>s.due>n.clock&&!s.used);let r=n.all.slice();for(let s=0;s<r.length;s++){let o=r[s];if(o.temp<n.clock&&(o.hp=0),!(o.hp<=0)&&(Ow(n,o,t,e[o.team]),!gt(o).house))for(let a=0;a<s;a++)D2(n,o,r[a])}for(let s of n.all)if(s.hp<=0){let o=gt(s);o.house&&n.rev++,s.sold||(Fn(n,o.body==="inf"?"down":"blast",s,.8,{r:o.rad*1.59}),(o.house||o.body==="armor")&&(n.scars.push({x:s.x,y:s.y,t:n.clock,r:o.rad}),n.scars.length>48&&n.scars.shift()))}n.all=n.all.filter(s=>s.hp>0),bi(n)?bi(n,1)||(n.won=!0):n.won=!1,Bw(n,t),!n.headless&&n.frame%5===0&&Z2(n)}function Q2(n){if(n?.version!==3||n.teams?.length!==2||!Array.isArray(n.all)||!Array.isArray(n.known)||n.known.length!==2816)throw Error("无法识别战局");let t=structuredClone(n);for(let[e,i]of t.teams.entries()){let r=i.code?It.findIndex(s=>s.code===i.code):i.side;if(!It[r])throw Error("此版本缺少存档所用阵营");if(r!==i.side)for(let s of t.all.filter(o=>o.team===e))for(let o of[s,...s.q])o.type=r+o.type.slice(String(i.side).length);for(let s of t.events)s.i===e&&(s.f=r);i.side=r,i.code=It[r].code,i.first??={},i.track&&!mt[r+i.track]&&delete i.track,i.progress??=It[r].initialProgress?.()??{}}for(let e of t.all)if(!mt[e.type]||e.q.some(i=>!mt[i.type]))throw Error("存档兵种不可用");return v2(t,mt),t}function ex(n,t,e){let i="#ffcf76",r="#ff8060",s="#77efdc",o=(m,x,g,y,v)=>{n.fillStyle=v,n.fillRect(m,x,g,y)},a=(m,x,g=1,y=[])=>{n.setLineDash(y),n.beginPath();for(let[v,M]of m)n.lineTo(v,M);n.strokeStyle=x,n.lineWidth=g,n.stroke(),n.setLineDash([])},l=(m,x,g,y,v=18)=>{n.font="bold "+v+"px system-ui",n.fillStyle=y,n.textAlign="center",n.fillText(g,m,x)},f=(m,x,g,y)=>{n.save(),n.translate(m,x),n.rotate(Math.PI/4),o(-g,-g,2*g,2*g,y),n.restore()};o(0,0,640,440,"#172732");for(let m=0;m<44;m++)for(let x=0;x<64;x++)t.known[m*64+x]&&o(x*10,m*10,10,10,"#203740");for(let[m,x,g,y]of Wo){let v=[[m*10,x*10],[g*10,y*10]];a(v,"#42606b",28),a(v,"#273a46",26),a(v,"#6b8185",1,[7,8])}o(290,0,60,440,"#0a1d29");for(let m=0;m<440;m+=10)if(ki(32,m/10))for(let x=0;x<3;x++)a([[296+x*17,m+6],[300+x*17,m+4],[305+x*17,m+6]],"#20465d",1);for(let m of[289,351])o(m-1,0,2,440,"#496474");for(let[m,x]of[[100,40],[300,60]]){o(279,m-x/2,82,x,"#566169");for(let g of[-1,1])a([[279,m+g*(x/2-1)],[361,m+g*(x/2-1)]],i,3,[8,5]);a([[279,m],[361,m]],"#aeb2ab",1,[5,4])}for(let m of zi(t.map).blocks){let x=10*(m.x-m.w/2),g=10*(m.y-m.h/2);o(x,g,m.w*10,m.h*10,"#49616b"),o(x+1,g+1,m.w*10-2,m.h*10-2,"#11232e");for(let y=4;y<10*m.w-2;y+=5)o(x+y,g+3,1,10*m.h-6,"#26404a")}for(let m=0;m<=640;m+=40)o(m,0,1,440,"#7bbbd924");for(let m=0;m<=440;m+=40)o(0,m,640,1,"#7bbbd924");for(let m=0;m<16;m++)o(m*40,0,2,7,"#8db1b9");for(let m=1;m<11;m++)o(0,m*40,7,2,"#8db1b9");for(let m of Mi)f(10*m.x,10*m.y,6,i);for(let m of t.all){if(!lo(t,m))continue;let x=gt(m);if(x.key==="hq")continue;let g=x.house?8:4,y=m.team?r:s;o(m.x*10-g,m.y*10-g,2*g,2*g,y),x.house&&o(m.x*10-g+2,m.y*10-g+2,2*g-4,2*g-4,"#203640")}let c=10*e.origin.x,u=10*e.origin.y,h=e.origin===t.posts[0],d=h?100:300,p=c<290?[[c,u],[172,d]]:[[c,u],[412,d],[190,d]];a(p,"#ff7d55",3,[10,6]);for(let m of c<290?[205]:[395,315,210])a([[m+8,d-8],[m,d],[m+8,d+8]],"#ff9d79",5);for(let m of[Ne[0],Ne[1],...t.posts]){let x=m.x*10,g=m.y*10,y=m===Ne[0]||m.owner===0?s:m===Ne[1]||m.owner===1?r:i,v=e.origin.x===m.x&&e.origin.y===m.y,M=m.name||(m===Ne[0]?"我方基地":"感染源");n.beginPath(),n.arc(x,g,22,0,Math.PI*2),n.strokeStyle=y,n.lineWidth=2,n.stroke(),f(x,g,10,y),f(x,g,5,"#10232b");let T=v?80:60;a([[x,g-22],[x,g-T]],y,1.6);let S=v?126:100;o(x-S/2,g-T-15,S,30,"#09141cf7"),l(x,g-T+7,M,y,19),v&&l(x,g-T-24,"▲ 出发点",r,16)}l(320,h?151:365,h?"北桥":"南桥","#e3eff3"),l(469,419,"虚线为可能的进攻方向","#ffb399",16)}function ta(n,t,e){let i,r=0,s=(o,a,l,f=0)=>{r++,(!i||a<i.left)&&(i={unit:o.id,left:a,remaining:l,wait:f})};for(let o of t.list){o.type===e.id&&o.build&&s(o,o.build/Wp(t,e),o.build);let a=Math.max(0,(o.emp||0)-n.clock);for(let l of o.q){let f=a+l.left/Hp(t);l.type===e.id&&s(o,f,l.left,a),a=f}}if(i)return{...i,count:r,seconds:Math.max(1,Math.ceil(i.left-1e-6))}}function qp(n,t){let e=[],i=new Set,r=t.side;function s(o){if(i.has(o))return;i.add(o);let a=mt[r+o],l=n.have.has(o);if(!l&&a)for(let f of a.needs)s(f);e.push({key:o,item:a,done:l,name:oo(r,o)})}for(let o of t.needs)s(o);return e}function Yp(n,t){if(!t||t.side!==n.teams[0].side||t.key==="hq"||!n.started||n.won!==null)return!1;let e=n.teams[0];return gn(n).have.has(t.key)?!1:(e.track=t.key,!0)}function nx(n,t){let e=n.posts.filter(r=>r.owner!==0).sort((r,s)=>St(r,Ne[0])-St(s,Ne[0]))[0];if(!e)return;let i=t.list.filter(r=>Ee(r)&&gt(r).speed&&!gt(r).fly&&!gt(r).miner).length;return{title:"占领"+e.name,body:i?"派地面兵进金圈，守满 6 秒。敌人在圈内时暂停计时。":"先生产地面部队，矿车和飞行器不能占站。",post:e,action:"定位"+e.name}}function Xp(n,t,e){let i=It[e.side],r=ta(n,t,e);if(r){let l=Si(n,r.unit),f=ze(n,l)&&!l.build?"失能中":r.wait>.05?"排队中":e.house?"施工中":"生产中";return{d:e,busy:!0,job:r,title:e.name+" · "+r.seconds+" 秒",body:f+"。"+(r.wait>.05?"已计入前方队列与暂停时间。":e.tip),action:"定位"}}if(e.key==="hq")return{d:e,title:i.deploy,body:i.tag+"。点击下方插画开始。"};let s=Kr(n,0,e,t),o=e.house?"建造":i.swarm?"唤醒":e.miner?"制造":e.body==="inf"?"训练":"生产",a=e.tip;return s?a=s+"。"+(s.includes("不足")?t.have.has("truck")?"等矿车卸货，或取消未完成的训练。":"可等待收入，或取消未完成的训练。":s.includes("队列")?"选生产设施，点队列里的 × 取消订单。":"等空位或调整队列。"):e.power<0&&mt[e.side+"grid"]&&t.supply-t.load+e.power<0?a="完工将缺电 "+(t.load-t.supply-e.power)+"。建议先补建"+mt[e.side+"grid"].name+"。":e.id==="0truck"?a="自动运矿。保住矿车、精炼厂和兵营，就能造装甲车间。":e.id==="0inf"?a=t.have.has("mine")?"选中步枪兵，点南站金圈占领。坦克掩护时能更久守住桥口。":"步枪兵能抢占南站。也可以先建精炼厂，攒钱出车。":e.id==="0plant"&&(a="兵营、精炼厂和矿车已齐。完工后可造坦克和猎车兵。"),{d:e,title:o+e.name,body:a,reason:s,action:s?"查看条件":e.house?"选址":o}}function Zp(n,t=gn(n)){let e=t.team,i=e.side,r=mt[i+e.track],s=r&&!t.have.has(r.key)?r:null,o=j2(n);if(!n.started||!t.have.has("hq"))return Xp(n,t,mt[i+"hq"]);if(!t.on&&mt[i+"grid"]){let a=Xp(n,t,mt[i+"grid"]),l=t.list.filter(c=>gt(c).power>0&&c.emp>n.clock),f=t.load-t.supply;if(l.reduce((c,u)=>c+gt(u).power,0)>=f&&!a.busy){let c=0,u=l.sort((h,d)=>h.emp-d.emp).find(h=>(c+=gt(h).power)>=f);return{title:"电源失能 · "+Math.ceil(u.emp-n.clock)+" 秒",body:"电源恢复后自动联网。防御停机，队列减速。",action:"定位",job:{unit:u.id},emergency:!0,pin:s}}return{...a,emergency:!0,pin:s,title:"缺电 "+f+" · "+a.title,body:a.reason||"防御停机，队列减速。优先接通电源。"}}if(s||o.d){let a=s||o.d,l=qp(t,a),f=l.filter(h=>!h.done),c=f.find(h=>!h.item||oc(h.item,t)&&!ta(n,t,h.item))||f[0];return c?.key==="post"?{...nx(n,t),pin:s}:c&&!c.item?{title:c.name,body:It[i].milestones[c.key]?.tip||a.tip,pin:s}:{...Xp(n,t,c?.item||a),pin:s,needs:l}}if(o.skill){let a=Number(It[i].skillCost)||0,l=Math.max(0,Math.ceil(a-e.fury));return{...o,action:l?"定位南站":"指定目标",body:l?"还差 "+l+" 狂躁。"+(n.posts[1].owner===0?"南站正加速积攒。守住它，援军可从这里出发。":"抢占南站能加快积攒，也能让尸潮从前线出发。"):"指定猎场。尸潮从最近的己方据点或感染源出发。",post:l?n.posts[1]:null}}return o.post?nx(n,t):{...o,action:"定位敌方",post:Ne[1]}}function lc(n,t=gn(n)){if(!It[n.teams[1].side].swarm)return;let e=mt[t.team.side+"tower"],i=ac(n,1,Ne[0]),r=t.team.side===0&&t.have.has("tower")&&t.have.has("plant"),s=i?.name?i:n.posts.find(f=>f.owner===1)||n.posts[1],o=Qo(n),a,l;if(!t.on)a="先恢复供电。当前炮塔停火，队列减速。",l="恢复供电";else if(!e||!t.have.has("tower"))a="防御塔建在基地靠桥的一侧，步兵撤到塔后，让尸群在路口集中。",l=e?"准备"+e.name:"查看防线";else if(t.team.side===1){let f=t.supply-t.load;a=f<18?"余电还差 "+(18-f)+"。补聚变堆，给电弧塔留出 18 余电。":"5 个敌人靠近触发放电。两座塔相距 8 格以内能增强放电。",l=f<18?"补建聚变堆":"查看电弧塔"}else r?(a=t.team.ambush?"已设伏。三个可见地面敌人进入虚线区时开火。可重新选址。":t.team.lineReady>n.clock?"燃烧弹正在补充，先用坦克守桥。可利用这段时间派兵夺站。":"把火带预设在机枪堡前。三个可见地面敌人进入虚线区后自动开火，此时才开始冷却。",l=t.team.lineReady>n.clock?"冷却 "+Math.ceil(t.team.lineReady-n.clock)+" 秒":t.team.ambush?"重新设伏":"预设火带"):(a="步枪兵在机枪堡后排开，车间完工后可向桥头施放燃烧封锁。",l="准备装甲车间");return{text:a,action:l,origin:i,station:s,line:r,wait:o,tower:e}}function jp(n,t){let e=new Set(t),i=new Map;for(let r of n.all)!e.has(r.id)||r.team!==0||!(r.hp>0)||r.in||!mt[r.type]?.speed||(i.has(r.type)||i.set(r.type,[]),i.get(r.type).push(r));return new Map([...i].sort(([r],[s])=>mt[r].slot-mt[s].slot))}var ix=[];function rx(){let n=oe(41367),t=96;for(let e=0;e<4;e++){let s=function(a,l){let f=Math.floor(a),c=Math.floor(l),u=a-f,h=l-c;return u=u*u*(3-2*u),h=h*h*(3-2*h),(1-h)*((1-u)*r(f,c)+u*r(f+1,c))+h*((1-u)*r(f,c+1)+u*r(f+1,c+1))},i=new Float32Array(4096).map(()=>n()),r=(a,l)=>i[(a&63)+((l&63)<<6)],o=Array.from({length:3},()=>{let a=document.createElement("canvas");a.width=a.height=t;let l=a.getContext("2d");return{c:a,ctx:l,img:l.createImageData(t,t)}});for(let a=0;a<t;a++)for(let l=0;l<t;l++){let f=Math.hypot(l/t-.5,a/t-.5)*2,c=0;for(let m=0;m<5;m++){let x=3.4*2**m/t;c+=s(l*x,a*x)*.54**m}let u=Zt(1.16-f*1.47+(c-1)*.81,0,1)*Zt((1-f)*6,0,1),h=24+Math.max(0,74*(c-.51)-a*.31),d=(u*.66+c*.44)*u**.37,p=(l+a*t)*4;o[0].img.data.set([h,h*.948,h*.91,326*u],p),o[1].img.data.set([92+h,84+h,76+h,235*u],p),o[2].img.data.set([112+d*245,6+d**2*291,5+d**4*159,330*u],p)}for(let{c:a,ctx:l,img:f}of o)l.putImageData(f,0,0),ix.push(a)}}function rr(n,t,e,i,r,s,o,a){s<=0||o<=0||(n.save(),n.globalAlpha=Math.min(1,o),n.translate(i,r),n.rotate(a),n.drawImage(ix[3*(t&3)+e],-s,-s,2*s,2*s),n.restore())}var sx=new WeakMap,Jp=n=>n?new N(.768-.045,.768*.066*.922,0):new N(.926-.084,0,0);function ox(n,t){let e=sx.get(n);if(!e&&t?.rig){let i=t.rig.bones.weapon||t.rig.bones.spine,r=n.kind==="missile"?[.768,1.157,.274]:[.925,.91,.137],[s,o,a]=r;e=i.localToWorld(t.rig.bones.weapon?Jp(n.kind==="missile"):new N(s-.01,(o-.687)*.922,a*.855)),sx.set(n,e)}return e}function ax(n,t,e,i,r,s,o,a){let l=t.kind,f=l==="bullet",c=l==="missile",u=l==="lob",h=Zt(s/t.life,0,1),d=Math.hypot(i.x-e.x,i.y-e.y),p=u?3.4*r:c?Math.min(d*.112,.53*r):0,m=S=>it(e.x+(i.x-e.x)*S,e.y+(i.y-e.y)*S-Math.sin(S*Math.PI)*p),x=m(.025),g=Math.atan2(x.y-e.y,x.x-e.x),y=1-Zt(s/(f?.078:c?.097:.135),0,1),v=r*(f?.121:c?.17:.347),M=t.t*137+t.x*35|0;if(y>0){n.save(),n.translate(e.x,e.y),n.rotate(g),n.globalCompositeOperation="lighter";let S=v*(.82+y);n.scale(1,.49),a(it(S*.6,0),S*1.48,"#ed620f",y*.61),n.globalAlpha=y*.89,n.fillStyle="#fff6d9",n.beginPath(),n.moveTo(0,-v*.18);for(let _=0;_<9;_++){let b=(_-4)/4;n.lineTo(S*(.63+.29*Math.sin(M+_*1.8))*(1.83-1.22*Math.abs(b)),v*.87*b)}n.lineTo(0,v*.18),n.fill(),n.restore()}let T=m(h);if(c){let S=Math.min(31,Math.ceil(d/Math.max(3,r*.13)));for(let b=0;b<S*h;b++){let E=b/S,w=h-E,A=m(E),R=b*1.63+M;rr(n,b,1,A.x+w*r*.081*Math.sin(R),A.y-w*r*(.091+.057*Math.cos(R)),r*(.089+.199*w),.59*(1-w),R+w)}let _=m(Math.max(0,h-.047));o(_,T,"#493a2c",Math.max(2,r*.047)),a(_,r*.144,"#ff7128",.94)}else{let S=m(Math.max(0,h-(f?.112:.17)));o(S,T,"#ff812348",f?3:5),o(S,T,f?"#ffe2a6":"#fff4cd",f?1.04:1.78),f||a(T,r*.118,"#ffa63d",.9)}if(!f&&!c)for(let S=0;S<6;S++){let _=g+.67*Math.sin(S+M),b=r*(.164+.67*h)*(.85+.46*Math.cos(S*3.87));rr(n,S,1,e.x+Math.cos(_)*b,e.y+Math.sin(_)*b-r*.21*h,r*(.17+.47*h),.53*(1-h),S+h)}}var lx=new Zn({color:16765833,transparent:!0,blending:n0,depthWrite:!1}),Vw=new Sl(.041,.246,9,1).rotateZ(-Math.PI*.5).translate(.123,0,0),Hw=new Sn({color:12164193,metalness:.71,roughness:.35}),Ww=new gi(.007,.008,.045,12),rh;function cx(n,t){if(!rh){let h=document.createElement("canvas");h.width=h.height=128;let d=h.getContext("2d"),p=d.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"#fffff5"),p.addColorStop(.1,"#ffe89b"),p.addColorStop(.42,"#ff7a234c"),p.addColorStop(1,"#ef331100"),d.fillStyle=p,d.fillRect(0,0,128,128);let m=new pi(h);m.colorSpace=ln,rh=new Va({map:m,depthWrite:!1,blending:n0,transparent:!0})}let e=n.rig.bones.weapon,i=new ge(Vw,lx),r=new Fo(16752730,0,1.7,1.5),s=new Ha(rh),o=new bn,a=new ge(Ww,Hw);o.position.copy(Jp(t)),s.position.x=.046,o.add(i,s,r),e.add(o);let l;t?(l=new Ha(rh),l.position.set(-.621,-.038,0),e.add(l)):n.add(a);let f=new N,c=new N,u=!1;return h=>{let d=h<0?0:Math.max(0,1-h/(t?.163:.106));r.intensity=(t?1.62:.89)*d*d,i.visible=s.visible=d>0,l&&(l.visible=d>0,l.scale.setScalar(1.01*d)),s.scale.setScalar((t?1.01:.623)*d),i.scale.set(d*(t?1.32:.88),d*(t?2.51:1.1),d),lx.opacity=d,!t&&(a.visible=h>=0&&h<.622,(h<0||h>.7)&&(u=!1),a.visible&&(u||(n.worldToLocal(e.localToWorld(f.set(.227,.016,.041))),c.set(-.326,.922,1.068),u=!0),a.position.copy(f).addScaledVector(c,h),a.position.y-=4.905*h*h,a.visible=a.position.y>.016,a.rotation.set(12*h,4*h,19*h+.74)))}}var Er=[-1,1],Ke=4210489,$p=7429703,Xw=2434599,p0=8814963,Ar=.256,h0=1.078,d0=.312,cc=h0*2,Kp=Math.PI*Ar,sh=2*(cc+Kp),oh=46,dx=sh/oh,fx=new ne;function qw(n){let t=(n%sh+sh)%sh;return t<cc?[-h0+t,d0+Ar,0]:(t-=cc,t<Kp?[h0+Ar*Math.sin(t/Ar),d0+Ar*Math.cos(t/Ar),-t/Ar]:(t-=Kp,t<cc?[h0-t,d0-Ar,-Math.PI]:(t=(t-cc)/Ar,[-h0-Ar*Math.sin(t),d0-Ar*Math.cos(t),-Math.PI-t])))}function Yw({box:n,rod:t}){n(0,0,0,dx*.92,.054,.392,4802110,1);for(let e of Er)n(0,.032,e*.094,.087,.023,.143,3551790,1),n(-.048,.036,e*.097,.017,.034,.188,p0,1,[0,.078*e,0]),n(.027,.003,.205*e,.063,.058,.034,Ke,1),t([.026,.003,.22*e],[.026,.003,.229*e],.017,p0,.017,1,6)}function Zw({rod:n,box:t}){let e=(i,r,s,o,a=0,l=20)=>n([0,0,i],[0,0,r],s,o,s,a,l);e(-.155,.155,.174,Xw,1);for(let i of Er){e(.154*i,.175*i,.143,6511943),e(.175*i,.181*i,.103,4012336,1),e(.181*i,.192*i,.065,$p,0,12);for(let r=0;r<6;r++){let s=r*Math.PI/3;t(Math.cos(s)*.119,Math.sin(s)*.119,.178*i,.021,.019,.013,Ke,1,[0,0,s])}}}function ux(n,t,e,i,r){let s=t(e,i).children[0],o=new kn(s.geometry,s.material,r);return o.name=e,o.castShadow=o.receiveShadow=!0,o.instanceMatrix.setUsage(Vo),n.add(o),o}function m0(n,t,e=t){let i=n.getObjectByName("track:link"),r=n.getObjectByName("track:wheel");if(!(!i||!r)){for(let s=0;s<2;s++){let o=(2*s-1)*.704,a=s?e:t;for(let l=0;l<oh;l++){let[f,c,u]=qw(a+l*dx);i.setMatrixAt(s*oh+l,fx.makeRotationZ(u).setPosition(f,c,o))}for(let l=0;l<5;l++)r.setMatrixAt(s*5+l,fx.makeRotationZ(-a/.174).setPosition((l-2)*.357,.263,o))}for(let s of[i,r])s.instanceMatrix.needsUpdate=!0,s.boundingSphere||=new Ni(new N(0,.32,0),1.8)}}var hx=new WeakMap;function px(n,t){let e=hx.get(n);if(!e){hx.set(n,{x:t.x,y:t.y,angle:n.rotation.y,l:0,r:0});return}let i=t.x-e.x,r=t.y-e.y,s=n.rotation.y,o=Math.atan2(Math.sin(s-e.angle),Math.cos(s-e.angle)),a=Math.hypot(i,r)>.95?0:i*Math.cos(s)-r*Math.sin(s);e.x=t.x,e.y=t.y,e.angle=s,!(Math.abs(a)+Math.abs(o)<1e-4)&&(e.l+=a-.704*o,e.r+=a+.704*o,m0(n,e.l,e.r))}function g0(n){for(let t of n.children)t.isInstancedMesh&&t.name.startsWith("track:")&&t.dispose()}function mx(n,t,e){let{group:i,box:r,rod:s,tube:o,ball:a}=n,l=$e(n),f=e?8811876:5789517;ux(i,t,"track:link",Yw,2*oh),ux(i,t,"track:wheel",Zw,10),m0(i,0),l([[-1.28,.716],[-1.136,.307],[.97,.295],[1.328,.576],[1.328,.644],[.597,.862],[-1.262,.814]],0,1.132,f,0,.02),r(-.18,.82,0,1.39,.078,1.31,f,0),o(-.043,.885,0,.592,.093,3618867,.589,32,1);for(let u of Er){let h=.704*u;for(let d of Er){let p=h0*d,m=x=>[p,d0,h+x*u];s(m(-.158),m(.162),.221,Ke,.221,1,24),s(m(.161),m(.176),.193,$p,.193,0,24),s(m(.175),m(.181),.14,3157290,.14,1,18),s(m(.179),m(.195),.083,f,.073,0,12);for(let x=0;x<10;x++){let g=x*.62832;r(p+.169*Math.cos(g),d0+.169*Math.sin(g),h+.178*u,.027,.019,.016,p0,1,[0,0,g])}}r(-.027,.633,h,2.604,.051,.455,Ke,1);for(let d=0;d<6;d++){let p=-1.057+d*.407,m=d===0?.416:d===5?.437:.358+.012*Math.cos(d*4+u);l([[p-.194,.659],[p+.189,.664],[p+.201,m+.029],[p-.161,m]],u*.959,.038,d===1?6641476:f,0,.008),r(p,.674,h,.393,.049,.484,d===4?5855555:f,0);for(let x of Er)r(p+x*.133,.63,.985*u,.051,.066,.019,Ke,1),s([p+x*.133,.613,.992*u],[p+x*.133,.613,1.006*u],.011,p0,.011,1,6);if(d<2){r(p,.759,h,.388,.116,.362,f,0),r(p,.822,h,.391,.023,.37,Ke,1),r(p,.835,h,.385,.01,.351,f,0);for(let x of Er)r(p+x*.121,.766,h+.184*u,.046,.069,.024,Ke,1)}}r(-1.043,.843,.24*u,.428,.047,.425,2435366,1);for(let d=0;d<11;d++)r(-1.234+d*.038,.871,.24*u,.019,.031,.414,Ke,1,[0,0,.39]);r(-1.278,.639,.367*u,.061,.158,.267,Ke,1);for(let d=0;d<4;d++)r(-1.314,.595+.03*d,.367*u,.028,.015,.243,2369574,1,[0,0,-.26]);r(-1.267,.702,h,.052,.085,.13,Ke,1),r(-1.3,.709,h,.023,.049,.093,10303779,1),r(1.196,.666,h,.277,.057,.464,f,0,[0,0,-.159]),r(1.336,.585,h,.056,.144,.438,3618613,1,[0,0,.228]),r(1.295,.737,u*.507,.136,.157,.174,Ke,1,[0,0,-.116]),s([1.353,.737,u*.507],[1.372,.737,u*.507],.069,1514267,.069,1,16),s([1.371,.737,u*.507],[1.377,.737,u*.507],.051,14866360,.049,-1,16);for(let d of Er)s([1.386,.683,u*.507+.033*d],[1.386,.797,u*.507+.033*d],.007,Ke);s([1.387,.803,u*.426],[1.387,.803,u*.588],.011,Ke),r(1.26,.523,u*.379,.114,.132,.086,Ke,1);for(let d=0;d<14;d++){let p=m=>[1.326+.051*Math.cos(m*.4488),.475+.071*Math.sin(m*.4488),u*.38];s(p(d),p(d+1),.016,$p,.017,1)}for(let d=0;d<4;d++)r(.713+.159*d,.861-.047*d,u*.256,.145,.072,.484,d===0?Ke:f,0,[0,0,-.28])}let c=u=>[1.368+.009*Math.sin(u*2)-.053*Math.max(0,Math.sin(u)),.645+.089*Math.sin(u)+.005*u-.06,.279*Math.cos(u)+.006*u-.081];for(let u=0;u<76;u++)s(c(u*.342),c((u+1)*.342),.011,u%7?4277058:p0,.011,1,6);for(let u of Er){r(1.392,.647,u*.182,.022,.269,.039,Ke,1);for(let h=0;h<5;h++){let d=.698+.122*h;s([d,.91-.038*h,u*.401],[d+.005,.924-.038*h,u*.401],.016,Ke,.014,1,6)}}}function gx(n){let{box:t,rod:e,tube:i,ring:r}=n,s=$e(n),o=5855566;i(0,0,0,.51,.124,Ke,.508,32,1),s([[-.657,.089],[-.637,.359],[-.422,.396],[.255,.392],[.563,.236],[.432,.054],[-.57,.052]],0,.893,o,0,.014);for(let l of Er){for(let f=0;f<3;f++){let c=-.456+.226*f;s([[c-.104,.102],[c-.114,.363],[c+.078,.356],[c+.112,.151],[c+.066,.088]],l*.497,.186,f===0?4738373:o,0,.011);for(let u of Er)e([c+u*.061,.258,.588*l],[c+u*.061,.258,.61*l],.014,Ke,.014,1,6)}s([[.138,.1],[.168,.374],[.389,.367],[.637,.19],[.588,.081]],l*.273,.29,l>0?5658439:o,0,.012),s([[.134,.091],[.185,.347],[.306,.328],[.499,.195],[.469,.083]],l*.482,.124,o,0,.009),t(.315,.211,.552*l,.208,.032,.013,Ke,1,[0,0,-.135]);for(let f=0;f<4;f++){let c=-.433+f*.089,u=[c+.04,.49,l*.629];e([c,.299,l*.49],u,.034,3553330,.039,1,12),e(u,[c+.043,.503,l*.638],.039,2171938,.037,1,12)}}i(-.118,.414,.19,.165,.042,Ke,.16,24,1),i(-.118,.449,.19,.141,.033,o,.141,24,0),t(-.102,.478,.19,.099,.022,.023,Ke,1);for(let l=0;l<8;l++){let f=l*.7854;t(-.118+.15*Math.cos(f),.452,.19+.15*Math.sin(f),.041,.042,.068,2569272,1,[0,-f,0])}t(.147,.446,-.183,.209,.121,.166,5658953,0),t(.252,.457,-.183,.018,.079,.144,2237988,1),t(.265,.457,-.183,.014,.051,.117,4810860,-1),t(.167,.509,-.183,.254,.017,.187,Ke,1);for(let l of Er){let f=l*.414;e([-.493,.314,f],[-.534,.562,f],.022,Ke,.016,1),e([-.534,.562,f],[-.563,.881+l*.072,f],.008,2303784,.004,1)}let a=(l,f,c,u,h=1,d=c)=>e([l,.205+.106*(l-.27),0],[f,.205+.106*(f-.27),0],c,u,d,h,24);a(.335,.631,.149,3750962,0,.124),a(.603,.835,.105,5723972,7,.087),a(.686,1.666,.071,3751227,1,.056),a(.866,1.135,.084,o,0,.078);for(let l of[.637,.748,.839,.87,1.126,1.359,1.518])a(l,l+.023,l<.81?.103:l<1.18?.088:.069,Ke);a(1.526,1.677,.073,3487541),a(1.677,1.685,.067,p0),a(1.685,1.69,.052,921103,-1)}function xx(n){let t=new dn(n);t.needsUpdate=!0,t.anisotropy=4;let e=new Sn({vertexColors:!0,roughness:.68,metalness:.28});return e.onBeforeCompile=i=>{i.uniforms.finishAtlas={value:t};let r=`varying vec3 loc; varying vec3 face; varying vec2 coatInfo;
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
 roughnessFactor=clamp(.654-.12*bare-.22*worn+.18*textile+.26*mud+.34*noise,.34,.965);`)},e}function x0(n,t,e){let i=Zt((n-t)/(e-t),0,1);return i*i*(3-2*i)}var ah=new WeakMap;function fc(n){let t=ah.get(n);t&&(t.vehicle.removeFromParent(),g0(t.vehicle),ah.delete(n))}function lh(n,t,e,i=!0,r=0){let s=n.getObjectByName("bridge:car");if(!s)return;let o=n.getObjectByName("bridge:line"),a=n.getObjectByName("bridge:block"),l=n.getObjectByName("bridge:load"),f=t&&(t.type==="0tank"||t.type==="0arty"),c=f?Zt(1-t.left/mt[t.type].time,0,1):0,u=ah.get(n);u&&(!f||u.type!==t.type)&&(fc(n),u=null);let h=r===0;if(s.visible=o.visible=a.visible=h,l.visible=!1,!f){s.position.x=o.position.x=a.position.x=.72,o.scale.y=3.13-1.855,a.position.y=1.855;return}if(!u){let _=e(mt[t.type]).clone();_.name="bay:vehicle";let b=_.getObjectByName("turret");u={type:t.type,vehicle:_,turret:b,seat:b.position.y},n.add(_),ah.set(n,u)}let{vehicle:d,turret:p,seat:m}=u,x=i?x0(c,.825,1):0,g=.2+2.92*x;d.position.set(0,.232*(1-x0(x,.05,.58)),g),d.rotation.y=-Math.PI/2,u.previous!==g&&(m0(d,g-.2),u.previous=g);let y=h?.266*(1-x0(c,.304,.587)):0;p.position.y=m+y,p.visible=c>=.22;let v=.72*(1-x0(c,.01,.212))+.78*x0(c,.69,.812),M=c>=.22&&c<.608&&h,S=.232+m+(t.type==="0tank"?1.004:1.074)+y+.21*x0(c,.607,.722);s.position.x=o.position.x=a.position.x=v,o.scale.y=3.13-S,a.position.y=S,l.position.copy(a.position),l.visible=M}var Qr=10333109,uc=12766929,Vn=6518405,fn=3359566,Gn=2108214,y0=1055267,hc=406337,co=9544364,Rr=2682342;var ts=[-1,1],Cr=Math.PI,jw=[0,0,Cr/2];function _0(n){return{plate:$e(n),pivot:(i,r,s,o,a)=>{for(let[l,f,c]of[[0,1,fn],[.026,.82,Vn],[.048,.7,Gn],[.065,.38,co],[.074,.2,hc]])n.rod([i,r,s+l*a],[i,r,s+(l+.028)*a],o*f,c,o*f,1,14);for(let l=0;l<6;l++){let f=l*Cr/3;n.box(i+Math.cos(f)*o*.59,r+Math.sin(f)*o*.59,s+.08*a,.023,.023,.022,co)}}}}function Jw(n){let{rod:t,led:e,box:i,tube:r}=n,{plate:s}=_0(n);s([[-.48,.28],[-.3,.1],[.22,.14],[.46,.4],[.53,.85],[.12,1.078],[-.49,.93]],0,.788,fn,1,.038),s([[-.41,.78],[-.21,1.042],[.161,1.104],[.61,.937],[.53,.739],[.18,.653]],0,.686,Qr,2,.035),s([[-.19,1.05],[.16,1.114],[.63,.94],[.61,.895],[.106,1.03]],0,.344,uc),s([[.29,.818],[.65,.89],[.618,.672],[.438,.543],[.24,.6]],0,.61,y0,1),s([[.343,.68],[.51,.5],[.456,.237],[.286,.166],[.008,.234]],0,.548,Vn),i(.65,.8,0,.047,.094,.49,hc,1,[0,0,-.19]),e(.677,.815,0,.026,.032,.401,Rr),i(.464,.381,0,.11,.204,.34,Gn,1,[0,0,-.26]);for(let o=0;o<5;o++)i(.534,.387,(o-2)*.062,.033,.161,.022,fn,0,[0,0,-.26]);for(let o of ts){let a=o*.422;s([[-.49,.851],[-.264,.982],[.114,.96],[.462,.806],[.407,.494],[.255,.291],[-.127,.375],[-.418,.511]],a,.18,Qr),s([[-.115,.447],[.397,.528],[.29,.213],[.097,.103],[-.248,.239]],a,.103,fn,1),i(.474,.548,o*.369,.116,.13,.133,fn,1,[0,0,-.26]),e(.538,.555,o*.37,.036,.049,.097,Rr),s([[-.685,.343],[-.632,.97],[-.485,1.034],[-.382,.866],[-.444,.301]],o*.263,.293,Vn);for(let l=0;l<7;l++)i(-.691+l*.006,.48+l*.069,o*.261,.058,.036,.243,y0,1,[0,0,.16]);t([-.471,.97,o*.34],[-.51,1.267,o*.34],.022,Gn,.012),t([-.015,.695,a],[-.015,.695,.91*o],.222,Gn,.213,1,16),s([[-.467,.98],[.046,1.013],[.322,.882],[.423,.452],[.228,.441],[-.024,.529],[-.398,.471]],o*.758,.465,fn,1,.029),s([[-.495,.884],[-.398,1.029],[.091,1.065],[.352,.924],[.454,.58],[.14,.492],[-.181,.522],[-.412,.653]],o*.784,.492,uc,2,.026),s([[-.389,.67],[-.235,.885],[.213,.861],[.292,.645],[.024,.549]],o*1.045,.041,Qr,2,.009);for(let l=0;l<4;l++)i(-.307+l*.072,1.069+l*.004,.803*o,.04,.032,.302,Gn,1,[0,0,.07]);for(let l of ts)i(.008+l*.074,.718,1.076*o,.182,.044,.019,624260,-1,[0,0,.613*l]);for(let[l,f]of[[-.377,.74],[.312,.707],[.196,.922],[-.272,.951]])i(l,f,1.047*o,.032,.031,.029,Gn,1);i(.386,.826,.79*o,.033,.119,.245,Gn,1,[0,0,.295]);for(let l=-1;l<2;l++)i(.414,.83,(.77+l*.062)*o,.033,.072,.029,Vn,1,[0,0,.295]);t([-.097,.638,.807*o],[.047,-.008,.967*o],.148,Gn,.16,1,12),t([-.263,.552,.927*o],[-.061,.074,1.029*o],.056,fn,.045,1,10),t([.092,.548,.918*o],[.168,.175,1.033*o],.067,co,.047,0,10),s([[-.159,.411],[.055,.351],[.202,.108],[.088,-.058],[-.13,-.023],[-.214,.162]],o*.966,.255,Vn,1)}r(0,.134,0,.326,.27,Gn,.362,16,1),r(0,.105,0,.354,.071,co,.354,16,1)}function $w(n){let{rod:t,led:e,box:i,tube:r}=n,{plate:s}=_0(n),o=(a,l,f,c,u,h=1)=>t([a,0,0],[l,0,0],f,c,u,h,16);o(-.19,.67,.168,Gn,.163),o(.33,.68,.145,fn,.147),o(.637,.82,.176,Vn,.128),o(.815,.868,.131,y0,.125),o(.862,.892,.076,Rr,.076,-2);for(let a of ts){s([[-.223,.117],[-.152,.221],[.211,.22],[.446,.109],[.392,-.056],[.09,-.18],[-.18,-.11]],.175*a,.081,Qr,2,.018),s([[.335,.151],[.506,.177],[.671,.08],[.606,-.011],[.369,.011]],a*.148,.119,Vn);for(let l=0;l<3;l++)i(-.072+l*.072,.06,.227*a,.039,.145,.017,fn,1,[0,0,-.34]);e(.459,.091,.215*a,.127,.021,.014,Rr),t([.32,-.142,.112*a],[.717,-.11,.094*a],.036,co,.032,1)}s([[-.162,.141],[-.102,.254],[.38,.263],[.557,.149],[.465,.131]],0,.313,uc);for(let a=0;a<3;a++)o(.453+.071*a,.483+.071*a,.176,y0,.176);r(.888,0,0,.059,.022,11534334,.059,16,-2,jw)}function Kw(n,t){let{rod:e}=n,{plate:i,pivot:r}=_0(n);e([0,0,0],[0,-.621,0],.177,Gn,.125,1,14),i([[-.179,-.009],[.034,.107],[.21,.019],[.216,-.369],[.058,-.525],[-.122,-.487]],0,.345,Vn,1),i([[-.141,.012],[.101,.077],[.242,-.041],[.212,-.276],[.038,-.377],[-.137,-.28]],.12*t,.215,Qr),r(0,0,.212*t,.181,t),e([-.166,-.131,.111*t],[-.178,-.52,.111*t],.064,co,.034,0,10)}function Qw(n,t){let{rod:e,box:i,led:r}=n,{plate:s,pivot:o}=_0(n);e([0,0,0],[0,-.683,0],.121,Gn,.105,1,14),s([[-.214,-.158],[-.007,-.052],[.174,-.283],[.17,-.563],[-.068,-.631],[-.164,-.448]],0,.317,fn,1),s([[.007,-.108],[.149,-.143],[.229,-.253],[.177,-.49],[.074,-.63],[-.074,-.516],[-.104,-.313]],.113*t,.17,Qr),s([[-.192,-.211],[-.117,-.146],[-.079,-.341],[-.058,-.53],[-.208,-.561]],.11*t,.161,Vn,1),s([[.096,.186],[.238,.049],[.204,-.164],[.102,-.212],[.07,.042]],0,.383,uc),o(0,0,.18*t,.174,t);for(let a=0;a<3;a++)i(.104,-.292-a*.057,.208*t,.11,.025,.017,Gn,1);r(.083,-.491,.21*t,.097,.026,.021,Rr),e([-.157,-.161,0],[-.146,-.631,0],.047,co,.037,0)}function t5(n,t){let{box:e}=n,{plate:i,pivot:r}=_0(n);i([[-.247,-.177],[-.207,-.026],[-.081,.104],[.116,.09],[.269,-.081],[.273,-.183]],0,.383,fn,1),i([[-.197,.029],[.049,.112],[.154,.074],[.27,-.081],[.153,-.138],[-.189,-.078]],0,.438,Qr),r(0,.003,.214*t,.099,t);for(let s of ts)i([[.109,-.211],[.166,-.071],[.291,-.066],[.409,-.164],[.394,-.211]],s*.128,.16,Vn,1,.009),e(.301,-.187,s*.126,.203,.042,.112,Gn,1);e(-.149,-.19,0,.213,.04,.371,y0,1)}function yx({group:n,box:t,rod:e},i,r){r(n,"thorax",i("helix:thorax",Jw),0,1.317,0),e([0,1.31,-.571],[0,1.31,.571],.153,fn,.153,1,16),t(0,1.308,0,.4,.213,.585,Vn,1);for(let a of ts){r(n,"upper"+a,i("helix:upper"+a,c=>Kw(c,a)),0,1.31,a*.431);let l=n.children.at(-1);r(l,"lower",i("helix:shin"+a,c=>Qw(c,a)),0,-.625,0);let f=l.children.at(-1);r(f,"sole",i("helix:shoe"+a,c=>t5(c,a)),0,-.68,0),r(n,"cutter"+a,i("helix:gun",$w),.041,1.309,.958*a)}dc(n,{id:0},0,0,0)}function _x(n,t,e){let i=n.userData.motion??={blend:0,phase:(t.id||0)*.62};return i.blend+=(+!!t.walk-i.blend)*(1-Math.exp(-e*15)),i.phase+=e*(t.chill>0?.42:1)*11.36,i}function dc(n,t,e,i,r){let{phase:s,blend:o}=_x(n,t,i),a=1-Zt((r-(t.fired??-2))/.27,0,1),l=1-Zt((r-(t.fired??-2)-.7)/.33,0,1),f=o*Math.sin(s)*.064,c=o*(.043*Math.cos(s*2)-.025)-.049*a;n.position.y=c;let u=n.getObjectByName("thorax");u.rotation.y=f*1.32,u.rotation.z=.044*a-.058*o+.009*Math.sin(e*2.2);for(let h of ts){let d=n.getObjectByName("upper"+h),p=d.getObjectByName("lower"),m=p.getObjectByName("sole"),x=(s/(Cr*2)+(h===1?.5:0))%1,g=Zt((x-.55)/.45,0,1),y=h*.128*(1-o)+o*(x<.55?.47-.94*x/.55:-.47*Math.cos(g*Cr)),v=d.position.y+c-.222-.24*o*Math.sin(g*Cr)**2,M=-p.position.y,T=-m.position.y,S=Math.acos(Zt((y*y+v*v-M*M-T*T)/(2*M*T),-1,1));d.rotation.z=Math.atan2(y,v)+Math.atan2(T*Math.sin(S),M+T*Math.cos(S)),p.rotation.z=-S,m.rotation.z=S-d.rotation.z-.21*o*Math.sin(g*Cr*2);let _=n.getObjectByName("cutter"+h);_.rotation.z=-.82*(1-l)+.046*h*o*Math.sin(s)+.06*a,_.rotation.y=h*(l?.142:-.046),_.position.x=.041-.081*a+h*f}}function e5(n){let{tube:t,box:e}=n;t(0,0,0,.091,.114,fn,.069,18,1);for(let i=0;i<9;i++){let r=2*Cr*i/9,s=Math.cos(r),o=Math.sin(r);e(.234*s,0,.234*o,.309,.018,.083,fn,1,[.24,-r,.023]),e(.365*s,.005,.365*o,.017,.026,.072,Vn,1,[0,-r,0])}}function n5(n){let{rod:t,ball:e,box:i}=n;e(0,0,0,.388,.335,.369,fn,1);for(let r of ts)i(.02,0,r*.151,.236,.21,.068,Vn,1,[0,0,-.22]);t([.087,0,0],[.225,0,0],.156,y0,.115,1,20),t([.206,0,0],[.228,0,0],.119,co,.11,0,20),t([.228,0,0],[.256,0,0],.102,hc,.089,-1,20),e(.25,0,0,.06,.107,.107,Rr,-2)}function vx(n,t,e){let{plate:i}=_0(n),{group:r,box:s,led:o,rod:a,tube:l,put:f}=n;i([[-.621,.034],[-.319,.207],[.248,.199],[.476,.031],[.289,-.12],[-.293,-.098]],0,.402,fn,1),i([[-.532,.112],[-.232,.257],[.154,.242],[.531,.077],[.492,.012],[.292,.021],[.08,.107]],0,.383,uc,2,.018),i([[.304,.006],[.494,.024],[.477,-.085],[.261,-.144]],0,.312,hc,1),o(.51,-.02,0,.023,.037,.248,Rr),e(r,"lens",t("helix:eye",n5),.202,-.22,0);for(let c of ts){i([[-.548,.027],[-.328,.187],[.113,.217],[.379,.054],[.301,-.092],[-.142,-.072]],c*.217,.065,Qr);for(let d=0;d<5;d++)s(-.33+d*.055,.084,c*.262,.028,.111,.022,fn,1,[0,0,-.42]);s(.227,.062,c*.254,.126,.057,.023,hc,1,[0,0,-.412]),o(.232,.064,c*.269,.076,.016,.01,Rr);let u=.794*c;a([0,.043,.148*c],[0,.091,u],.098,fn,.083,1,10),a([-.269,.07,.18*c],[-.079,.078,.516*c],.045,Vn,.034,1),s(-.027,.149,.337*c,.306,.071,.323,Qr,2,[-.13*c,0,0]);let h=(d,p,m,x,g,y=2*Cr,v=0)=>{let M=[[d-.019,p-m/2],[d+.014,p-m/2],[d+.023,p-m*.23],[d+.023,p+m*.27],[d+.013,p+m/2],[d-.019,p+m/2],[d-.023,p+m*.22],[d-.023,p-m*.29],[d-.019,p-m/2]],T=new vr(M.map(S=>new st(...S)),Math.ceil(y*6),v,y);f(T,-.047,.111,u,1,1,1,x,void 0,g)};h(.436,.038,.159,fn,1),h(.463,.046,.112,Qr,2);for(let d=0;d<6;d++){let p=d*Cr/3;h(.465,-.036,.045,Rr,-2,.939,p),h(.454,.117,.026,Vn,1,.94,p),s(-.047+.462*Math.sin(p),.024,u+.462*Math.cos(p),.041,.154,.054,Gn,1,[0,p,0])}for(let d of[0,2*Cr/3,4*Cr/3])a([-.047,-.028,u],[-.047+Math.sin(d)*.444,.098,u+Math.cos(d)*.444],.019,Gn,.024,1);l(-.047,.016,u,.096,.187,fn,.114,16,1),l(-.047,-.064,u,.065,.063,Vn,.087,16,1),l(-.047,-.096,u,.041,.022,Rr,.043,12,-2),e(r,"fan"+c,t("helix:fan",e5),-.047,.164,u),a([-.094,-.015,c*.215],[-.017,-.192,c*.362],.06,fn,.039,1),i([[-.242,-.227],[-.185,-.118],[.169,-.152],[.261,-.259],[.013,-.31]],c*.413,.169,Vn,1,.009);for(let d of ts){let p=-.231+d*.063;a([.044,p,.416*c],[.344,p,.416*c],.052,fn,.044,1,12),a([.292,p,.416*c],[.354,p,.416*c],.061,Gn,.055,1,12),o(.362,p,.416*c,.022,.046,.046,Rr)}}}function ch(n,t,e,i,r){let{phase:s,blend:o}=_x(n,t,i);n.rotation.z=-.166*o+.025*Math.sin(s*.28),n.rotation.order="YXZ",n.rotation.x=.055*Math.cos(s*.21);let a=n.getObjectByName("lens");a.rotation.z=r-(t.fired??-10)<.79?-.35:-.139,a.rotation.y=r-(t.fired??-10)<.79?0:.45*Math.sin(s*.154);for(let l of ts)n.getObjectByName("fan"+l).rotation.y=e*32*l}var M0=class extends Di{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new mi;t.deleteAttribute("uv");let e=new Sn({side:zn}),i=new Sn,r=new Fo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ge(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new kn(t,i,6),a=new Je;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ge(t,v0(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let f=new ge(t,v0(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let c=new ge(t,v0(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new ge(t,v0(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new ge(t,v0(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new ge(t,v0(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function v0(n){return new Ol({color:0,emissive:16777215,emissiveIntensity:n})}var ns=[-1,1],li=3158583,es=5067086,Es=8419694,Ir=1513499,i5=7759180,pc=5461309;function Mx({put:n},t,e,i,r,s,o=0){let a=new N(Math.cos(o),Math.sin(o),0),l=[[-s,r*.79,394759],[-.018,r*.812,1645085],[-.004,r*.824,3684146],[0,r*.862,7829362],[0,r*.964,10457207],[-.005,r,5985611],[-s,r*.99,3420979]].reverse(),f=new vr(l.map(([h,d])=>new st(d,h)),36),c=[];for(let h=0;h<=36;h++)for(let d=0;d<l.length;d++){let p=new Ht(l[d][2]).multiplyScalar(.88+.22*Math.sin(h*38+d*3));c.push(p.r,p.g,p.b)}f.setAttribute("color",new Xt(c,3)),f.rotateZ(o-Math.PI/2),n(f,t,e,i,1,1,1,16777215);let u=new bl(r*.85,36);u.rotateY(Math.PI/2),u.rotateZ(o),n(u,t-s*a.x,e-s*a.y,i,1,1,1,263175)}function bx(n){let{box:t,rod:e,pad:i,put:r}=n,s=.137,o=(l,f,c,u,h=0,d=13)=>e([l,.91+h,s],[f,.91+h,s],c,u,c,d,18);i(.282,.908,s,.305,.102,.083,li,13),i(.081,.899,s,.143,.096,.073,4868417,7),t(.056,.891,s,.035,.112,.086,Ir,7),o(.093,.202,.032,li),t(.225,.811,s,.059,.147,.056,Ir,13,[0,0,-.23]);for(let l=0;l<=5;l++)t(.222+.003*l,.798+.012*l,s,.061,.005,.06,es,13,[0,0,-.23]);t(.284,.81,s,.097,.01,.034,es,13),t(.329,.84,s,.01,.062,.034,es,13),e([.254,.876,s],[.272,.833,s],.007,Es);let a=(l,f=0,c=0)=>[.376+.045*l*l+f,.872-.181*l,s+c];for(let l=0;l<6;l++){let f=(l+.5)/6,c=Math.atan(f*.494);t(...a(f),.081,.037,.062,es,13,[0,0,c]);for(let u of ns)for(let h of[-1,0,1])e(a(l/6,h*.021,.031*u),a((l+1)/6,h*.021,.031*u),.0034,li)}t(...a(1),.094,.022,.074,Ir,7,[0,0,.454]),o(.4,.885,.0215,li),o(.405,.674,.049,8745568,0,13);for(let l of ns){for(let f=0;f<7;f++)for(let c of[-1,1])t(.439+f*.033,.905+c*.016,s+l*.046,.021,.012,.009,Ir,13);t(.355,.915,s+l*.044,.119,.029,.012,Ir,13),t(.35,.914,s+l*.051,.079,.019,.01,Es,13);for(let f of[.197,.25,.292,.429,.671])e([f,.889,s+l*.038],[f,.889,s+l*.047],.006,Es)}t(.443,.96,s,.482,.013,.054,es,13);for(let l=0;l<21;l++)t(.224+.022*l,.969,s,.014,.013,.057,li,13);i(.284,.993,s,.108,.045,.065,li,13),o(.202,.362,.041,li,.119),o(.201,.229,.045,Ir,.119),o(.328,.37,.046,Ir,.119),o(.369,.372,.036,3232104,.119,-1),o(.372,.373,.027,5535364,.119,-1);for(let l of ns)e([.28,1.032,s+l*.027],[.28,1.032,s+l*.053],.019,es,.018,13,14);t(.66,.984,s,.024,.067,.015,li,13);for(let l of[.703,.805,.819,.853])o(l,l+.013,.027,es);o(.842,.888,.031,Ir),Mx(n,.926,.91,s,.034,.038);for(let l=0;l<4;l++)for(let f of ns)t(.852+.012*l,.91,s+.031*f,.006,.021,.004,li);for(let l=0;l<2;l++){let f=new ai([[.093,.902],[.137,.727],[.216,.618],[.448,.645],[.616,.875]].map(([c,u])=>new N(c,u,s+.076+l*.009)));r(new Fi(f,24,.006,6,!1),0,0,0,1,1,1,l?i5:pc,void 0,7)}}function Sx(n){let{box:t,rod:e}=n,i=.274,r=s=>1.106+.066*s;Mx(n,.768,r(.768),i,.114,.127,.0659);for(let s of ns){if(s>0)for(let o=0;o<8;o++){let a=Math.PI*o/4;e([.663,r(.663)+.103*Math.cos(a),i+.103*Math.sin(a)],[.731,r(.731)+.107*Math.cos(a),i+.107*Math.sin(a)],.0045,o%2?Es:li)}t(.275,1.242,.226+s*.049,.148,.072,.018,li,13);for(let o of[.229,.335])e([o,1.246,.226+s*.045],[o,1.246,.226+s*.062],.009,Es)}for(let s=0;s<6;s++)t(.183,.954+.014*s,.269,.078,.007,.062,Ir,7,[0,0,.12]);t(.364,1.238,.227,.009,.038,.038,9646660),t(.37,1.247,.22,.003,.009,.014,15112056);for(let[s,o]of[[.037,.144],[.244,.066]]){t(s,1.083,i+.092,o,.048,.004,12760987,7);for(let a=0;a<3;a++)t(s,1.07+.012*a,i+.095,o*(.61+.09*a),.005,.002,li)}}function wx({put:n,box:t,rod:e,ball:i},r){let s=(a,l,f,c)=>{let u=new xi(1,24,16),h=u.attributes.position;for(let d=0;d<h.count;d++){let p=h.getX(d),m=h.getY(d),x=h.getZ(d),g=v=>Math.sign(v)*Math.pow(Math.abs(v),.49),y=1+.028*Math.sin(29*m+c+p*6+x)*Math.sin(4*x+c);h.setXYZ(d,g(p)*y,g(m),g(x)*y)}u.computeVertexNormals(),n(u,...a,...l,f,void 0,7)};if(!r){s([-.214,.839,0],[.125,.189,.171],5855558,6),s([-.312,.862,.016],[.072,.109,.126],8089949,7),s([-.211,1.005,0],[.115,.054,.176],7498063,1);for(let a of ns){for(let l=0;l<2;l++){let f=a*(.07+.021*l);e([-.374,.779,f],[-.366,.962,f],.012,pc,.011,7,9),e([-.366,.962,f],[-.279,1.047,f],.012,pc,.011,7,9)}t(-.385,.88,.08*a,.017,.049,.057,Ir,13),t(-.396,.885,.08*a,.009,.027,.037,Es,13)}}for(let a of ns){s([.217,.778,.113*a],[.057,.09,.063],r?8483932:5592385,a+3),s([.233,.84,.113*a],[.048,.035,.064],r?7958878:7235919,a+2),t(.275,.797,.113*a,.019,.066,.024,pc,7),t(.285,.792,.113*a,.012,.022,.035,li,13);for(let l=0;l<4;l++)t(.194+l*.013,.969-.016*l,.158*a,.013,.006,.066,pc,7,[0,0,.67])}let o=new ai([[-.266,1.049,-.131],[-.072,1.132,-.145],[.08,1.081,-.174],[.196,.988,-.151],[.22,.91,-.134]].map(a=>new N(...a)));n(new Fi(o,32,.007,7,!1),0,0,0,1,1,1,Ir)}function Qp(n,t,e,i,r,s=26,o=7){let a=new ai(t.map(c=>new N(...c))),l=new Ce(1,1,16,s),f=l.attributes.position;for(let c=0;c<=s;c++){let u=c/s,h=a.getPoint(u),d=a.getTangent(u),p=Math.hypot(d.x,d.y)||1,m=x=>Math.sign(x)*Math.pow(Math.abs(x),.506);for(let x=0;x<=16;x++){let g=x*Math.PI/8,y=i*m(Math.cos(g));f.setXYZ(c*17+x,h.x-d.y*y/p,h.y+d.x*y/p,h.z+e*m(Math.sin(g)))}}l.computeVertexNormals(),n.put(l,0,0,0,1,1,1,r,void 0,o)}function Tx(n,t){let{box:e,rod:i,put:r}=n,s=t?7300949:5328446,o=t?9732710:7758926;if(!t){let a=new Ms(.119,.028,12,56),l=a.attributes.position;for(let f=0;f<l.count;f++){let c=l.getX(f),u=l.getY(f),h=l.getZ(f);l.setXYZ(f,c*1.08+.049,1.062+h-.056*c-.026*Math.sin(17*u),u)}a.computeVertexNormals(),r(a,0,0,0,1,1,1,3555385,void 0,7)}Qp(n,[[.115,.719,0],[.18,.746,0],[.193,.843,0],[.201,.913,0],[.185,.981,0],[.158,1.013,0]],.174,.044,s);for(let a of ns){let l=[[-.239,1.002,.146*a],[-.119,1.059,.17*a],[.007,1.084,.174*a],[.103,1.071,.165*a],[.173,1.032,.152*a],[.211,.976,.134*a],[.232,.904,.119*a],[.222,.805,.116*a]];Qp(n,l,.051,.021,s),Qp(n,l.map(([f,c,u],h)=>[f+(h>3?.018:0),c+(h<5?.018:0),u]),.028,.009,o);for(let f of ns){let c=new ai(l.map(([u,h,d],p)=>new N(u+(p>3?.012:0),h+(p<5?.012:0),d+f*.043)));r(new Fi(c,30,.0038,5,!1),0,0,0,1,1,1,o,void 0,7)}e(.211,1.006,.141*a,.022,.059,.078,li,13,[0,0,.573]),e(.224,1.012,.141*a,.017,.034,.055,o,7,[0,0,.573]);for(let f of[-1,1])e(.23,1.014,.141*a+.032*f,.014,.057,.009,Es,13,[0,0,.573]);for(let f of[.866,.916,.966]){e(.24,f,.061*a,.012,.029,.115,s,7);for(let c=1;c<=2;c++)e(.248,f,c*.046*a,.005,.031,.006,o,7)}if(a<0){e(.251,.942,.126*a,.041,.083,.062,li,13,[0,0,.236]);for(let f=0;f<5;f++)e(.274,.913+.012*f,.126*a,.007,.005,.041,Es,13,[0,0,.236])}}}function Ax({rod:n,box:t,put:e},i,r){let s=r?6248267:4736056,o=new ai(Array.from({length:72},(a,l)=>{let f=l*Math.PI/36,c=Math.cos(f);return new N(i-.02+.17*c+.014*Math.max(0,-c),1.263-.072*Math.max(0,-c),.152*Math.sin(f))}),!0);e(new Fi(o,78,.0095,8,!0),0,0,0,1,1,1,2434340,void 0,7);for(let a of ns){let l=[[-.176,1.224,.059],[-.171,1.304,.063],[-.121,1.368,.062],[-.047,1.398,.044],[.055,1.377,.054],[.113,1.334,.059],[.136,1.267,.061]],f=new ai(l.map(([c,u,h])=>new N(i+c,u,a*h)));if(e(new Fi(f,28,.004,6,!1),0,0,0,1,1,1,s,void 0,7),r){n([i-.059,1.303,a*.149],[i+.051,1.298,a*.146],.022,s,.018,7,10);for(let c=0;c<3;c++)n([i-.059+.039*c,1.302,a*.153],[i-.059+.039*c,1.302,a*.176],.01,Es);for(let c=0;c<3;c++)t(i+.119+c*.009,1.309+c*.016,a*.045,.024,.016,.038,es,13);n([i+.118,1.267,a*.014],[i+.148,1.354,a*.026],.018,es)}}if(r){for(let a=0;a<6;a++){let l=a*2*Math.PI/6;n([i+.18,1.312+.044*Math.cos(l),.044*Math.sin(l)],[i+.218,1.297+.044*Math.cos(l),.044*Math.sin(l)],.003,es)}n([i+.227,1.298,0],[i+.23,1.298,0],.026,2700871,.026,-3,18)}}var fh=[-1,1],Tn=3421233,r5=5457975,s5=6120008,Ex=1513754;function Rx(n,t,e){let{box:i,rod:r}=n,s=t==="tank";for(let l of fh){let f=s?-.869:-.948;if(s)for(let c=0;c<2;c++)i(-.743,.222,l*(.126+.222*c),.186,.249,.205,c===1?5459774:4275511,7),i(-.743,.326,l*(.128+.222*c),.19,.039,.203,Tn,1),i(-.743,.236,l*(.128+.222*c),.196,.231,.037,2632999,7);for(let c=0;c<3;c++){let u=.084+c*.133;r([f,u,.51*l],[-.396,u,.51*l],.014,Tn),r([f,u,0],[f,u,.51*l],.015,Tn)}for(let c=0;c<6;c++)r([f,.067,.097*l*c],[f,.403,.097*l*c],.012,Tn);for(let c=0;c<5;c++)r([f+c*.091,.063,.512*l],[f+c*.091,.404,.512*l],.012,Tn)}let o=s?-.686:-.687,a=s?.41:.591;for(let l=0;l<23;l++){let f=l*.039-.438;r([o,a,f],[o,a,f+.042],.105+.016*Math.sin(l*4),l%8===3?2566949:l%4===0?r5:6775631,.125,7,12)}if(s){r([-.243,.478,-.156],[-.243,.686,-.156],.032,Tn),i(-.116,.671,-.156,.321,.092,.077,Tn,1),r([.021,.688,-.156],[.521,.688,-.156],.018,Ex,.014,1),i(-.196,.638,-.267,.166,.145,.113,s5,1);for(let l=0;l<7;l++)i(.055+l*.027,.688,-.156,.014,.052,.046,Tn,1)}}function Cx(n){let{rod:t,tube:e,box:i}=n,r=$e(n),s=9007705,o=7959395;e(-.11,0,0,.503,.149,Tn,.497,32,1),r([[-.792,.069],[-.786,.438],[-.715,.493],[.119,.488],[.347,.213],[.212,.058]],0,1.015,s,0,.016);for(let a of fh){let l=a*.523;r([[-.741,.11],[-.741,.426],[-.645,.462],[.083,.454],[.244,.219],[.171,.11]],l,.052,9534048,0,.007);for(let f=0;f<3;f++){let c=-.589+f*.241;i(c,.284,l+.032*a,.215,.243,.021,Tn,1),i(c,.287,l+.046*a,.201,.226,.023,f===2?9008212:s,0);for(let u of fh)i(c+.068*u,.393,a*.584,.047,.024,.018,o,1),t([c+.074*u,.217,a*.581],[c+.074*u,.217,a*.592],.01,Tn,.01,1,6);i(c,.248,a*.593,.068,.008,.021,Tn,1)}for(let f of[-.72,-.45,-.19,.081])t([f,.435,a*.539],[f,.498,a*.583],.01,Tn),t([f,.495,a*.583],[f+.256,.495,a*.583],.01,Tn);e(-.54,.538,a*.377,.033,.088,Tn,.021,10,1),t([-.54,.576,a*.377],[-.615,a<0?1.111:.992,a*.401],.0085,Ex,.003,1,7);for(let f=0;f<3;f++){let c=-.464+.158*f;i(c,.571,a*.334,.147,.144,.196,f===1?5788740:5326642,7,[0,.04,.09*f]),i(c,.57,a*.338,.024,.159,.211,3485477,7)}r([[.017,.458],[.221,.478],[.398,.331],[.386,.157],[.188,.105]],a*.188,.139,s,0,.013),t([.216,.283,a*.25],[.216,.283,a*.288],.104,Tn,.097,1,18),t([.216,.283,a*.289],[.216,.283,a*.297],.065,o,.065,1,18)}e(-.247,.507,.018,.172,.036,Tn,.168,24,1),e(-.247,.535,.018,.146,.026,s,.146,24,0),i(-.11,.584,.042,.084,.097,.158,Tn,1),i(-.065,.589,.042,.012,.045,.103,3293764,1),i(-.782,.287,0,.046,.393,.722,Tn,1);for(let a of fh)i(-.815,.27,a*.156,.043,.308,.292,s,0),i(-.842,.25,a*.211,.024,.069,.014,Tn,1)}function fo(n,t,e,i){let r=new ai(t.map(l=>new N(...l))),s=new Fi(r,10,1,6,!1),o=s.attributes.position,a=[];for(let l=0;l<=10;l++){let f=l/10,c=r.getPointAt(f);for(let u=0;u<7;u++){let h=u+l*7,d=new N().fromBufferAttribute(o,h).sub(c),p=e*(.06+.94*Math.sin((f*.72+.28)*Math.PI)**.83),m=.8+.22*Math.cos(u*Math.PI/3+l*.68)+.24*f;d.multiplyScalar(p).add(c),o.setXYZ(h,d.x,d.y,d.z),a.push(m,m,m)}}s.setAttribute("color",new Xt(a,3)),s.computeVertexNormals(),n(s,0,0,0,1,1,1,i)}function Ix({put:n,ball:t,rod:e,box:i},r){t(r+.103,1.128,0,.166,.149,.199,1382169,7);for(let f of[-1,1]){e([r+.141,1.147,f*.066],[r-.035,1.167,f*.122],.016,2367266,.012),e([r+.123,1.102,f*.063],[r-.051,1.142,f*.115],.011,2367266,.011),e([r+.17,1.179,0],[r+.133,1.158,f*.08],.009,5327428,.006),e([r+.133,1.158,f*.08],[r+.159,1.102,f*.055],.007,5327428,.005);for(let c=0;c<3;c++){let u=f*(.011+c*.018);i(r+.184-.005*c,1.124,u,.009,.062-.008*c,.011,4472124,-1,[f*.14,f*.36,.06])}t(r+.117,1.212,.047*f,.012,.012,.02,16739102,-2)}let l=oe(539);t(r-.139,1.34,0,.145,.123,.15,2365719,7),e([r-.16,1.345,0],[r-.203,1.356,0],.073,7611422,.066,6,14);for(let f=0;f<32;f++){let c=6.283*f/32,u=Math.sin(c),h=Math.cos(c),d=.23+l()*.25;fo(n,[[r-.17,1.35,h*.026],[r-.24,1.383+.045*u,h*.056],[r-.17-d*.59,1.37+.089*u,h*.078],[r-.17-d*.83,1.282+.098*u,h*.095-.035],[r-.18-d,1.27+u*.079+l()*.082,h*.105-.06+l()*.046]],.007+l()*.014,[3154465,1512730,3286052,2366234][f%4])}for(let f of[-1,1])for(let c=0;c<8;c++){let u=(.018+c*.011)*f;fo(n,[[r-.06,1.342,u],[r+.045,1.365-c*.006,u],[r+.104,1.319-c*.007,u*1.52],[r+.127,1.243-.011*c,u*1.6]],.008,2498076)}}function Px({rod:n,box:t},e){for(let i of[-1,1]){let s=[[-.405,-.024,.112],[-.354,-.007,.118],[-.323,.016,.114],[-.264,.065,.109],[-.214,.068,.116],[-.164,.047,.114],[-.067,.027,.115],[.003,.01,.107]];for(let o=1;o<s.length;o++){let a=([l,f,c])=>[f+i*.024,l,(c+.005)*e];n(a(s[o-1]),a(s[o]),.01,14734780,.01,6,5)}}t(.021,-.551,e*.04,.276,.024,.165,5326660,7);for(let i=0;i<3;i++)t(.03+.026*i,-.501,e*.117,.014,.037,.011,11481633,6,[0,0,.34])}function Lx({rod:n},t,e,i){let r=(s,o,a)=>[e[0]+(i[0]-e[0])*s+o,e[1]+(i[1]-e[1])*s-o*1.4,e[2]+t*a];n(r(.75,0,0),r(.87,0,0),.062,4791584,.055,6,12);for(let s of[-.018,0,.018])n(r(.01,s,.081),r(.29,s,.085),.009,14337965,.01,6,6),n(r(.29,s,.085),r(.77,s,.057),.01,14337965,.007,6,6)}var uh=2105893,is=4278335,hh=8680029;var t1=2566442,Dx=5460564,b0=3685176,e1=1644826,S0=[-1,1];function Nx(n){let{position:t,uv:e,color:i}=n.attributes;for(let r=0;r<t.count;r++){let s=(e.getX(r)*2-1)*Math.PI,o=Math.abs(s),a=o<=1.23?o*.68/1.23:.68+.3*(o-1.23)/(Math.PI-1.23),l=t.getY(r),f=(1.075-.46*er.smoothstep(o,1.33,2.57))*(1-.21*er.smoothstep(l,1.232,1.27));i.setXYZ(r,f,f,f),e.setXY(r,.5-.5*Math.sign(s)*a,(l-1.06)/.3)}}function Ux(n,t){let{put:e,rod:i,box:r,ball:s}=n,o=t.head,a=t.k==="at";for(let l of S0){let f=l*.135;i([o-.088,1.282,f],[o+.045,1.28,f],.019,is,.016,7,10);for(let c=0;c<4;c++)r(o-.092+c*.039,1.282,.158*l,.028,.026,.016,t1,1);s(o-.019,1.2,.131*l,a?.099:.135,a?.124:.169,a?.059:.082,e1,7),s(o-.019,1.2,(a?.15:.162)*l,a?.078:.103,a?.087:.124,.042,b0,1),i([o-.054,1.246,.162*l],[o-.041,1.303,.157*l],.012,Dx),i([o+.011,1.154,.12*l],[o+.077,1.081,.057*l],.018,is,.012,7)}for(let l of S0){for(let f=0;f<5;f++){let c=l*(1.09+f*.324),u=(h,d)=>[o-.02+.175*Math.cos(h),1.31+.016*Math.cos(h)+d,.158*Math.sin(h)];for(let h of[-.013,.013])i(u(c,h),u(c+.323*l,h),.0045,hh,.0045,7);i(u(c,-.014),u(c,.014),.004,is)}if(a)for(let f=0;f<7;f++){let c=.106+f*.003,u=.009*Math.sin(f*12.15);fo(e,[[o+.062+u,1.282,l*c],[o+.068+u,1.213,l*(c-.008)],[o+.051+u,1.144,l*(c-.006)],[o+.034+u,1.066+.033*Math.sin(f*17),l*(c-.041)]],.0045,f%2?2432282:4207406)}}if(a){r(o+.139,1.335,0,.075,.107,.085,t1,1);for(let l=0;l<4;l++)i([o+.13+.022*l,1.335-.009*l,0],[o+.153+.022*l,1.326-.009*l,0],l%2?.044:.048,b0,.044,1,16);i([o+.218,1.301,0],[o+.226,1.298,0],.038,1057335,.033,-1,14),s(o-.133,1.173,0,.141,.19,.217,3155236,7);for(let l=-7;l<=7;l++)fo(e,[[o-.144,1.221,l*.012],[o-.204,1.152,l*.014],[o-.208,1.05,l*.011],[o-.267,.943+.05*Math.cos(l),l*.018]],.021,3680805)}else o5(n,o),i([o+.018,1.176,.162],[o+.151,1.102,.097],.008,e1),i([o+.151,1.102,.097],[o+.169,1.112,.054],.008,b0),s(o+.169,1.112,.052,.037,.031,.055,uh,7)}function Fx({rod:n,box:t,pad:e,put:i,ball:r},s){let o=s.k==="at";if(o)for(let a=0;a<4;a++){let l=new Ms(.132+a*.013,.023,11,53),f=l.attributes.position;for(let c=0;c<f.count;c++){let u=f.getX(c),h=f.getY(c),d=f.getZ(c);f.setXYZ(c,u+.003*Math.sin(h*32+a),h,.015*Math.sin(21*h+.52*a)+d+.004*Math.sin(u*31+h*9))}l.computeVertexNormals(),l.rotateX(1.57+.072*Math.sin(a*1.29)),l.rotateZ(-.073+a*.049),i(l,.069,1.092-.021*a,0,1.02,1,1.08,a%2?7959144:6775385,void 0,7)}for(let a of S0)t(-.151,.858,.15*a,.136,.168,.083,is,7),t(-.177,.926,.154*a,.121,.064,.083,hh,7),e(-.065,.681,.191*a,.144,.112,.062,is,7),t(-.065,.705,.224*a,.13,.028,.018,hh,7);if(o){e(-.207,.845,0,.16,.338,.307,5130556,7);for(let a of S0){let l=c=>[-.256-(c-.627)*.18,c,.085*a+.047*(c-.8)],f=(c,u,h,d,p=1)=>n(l(c),l(u),h,d,h,p,14);f(.577,1.135,.072,5857611,0);for(let c of[.57,1.092])f(c,c+.054,.085,2697511);for(let c of[.691,.954])f(c,c+.038,.078,7826773,7);f(1.036,1.059,.074,12959393),f(1.145,1.15,.052,5527618)}return}n([-.221,.98,-.119],[-.272,1.382,-.118],.006,uh,.004),e(-.28,.903,-.155,.104,.219,.095,b0,1),n([-.267,.99,-.125],[-.259,1.046,-.124],.015,e1);for(let a=0;a<4;a++)t(-.335,.859+a*.028,-.151,.008,.012,.063,t1,1);n([-.303,.767,-.133],[-.303,.767,.133],.057,6643532,.057,7,14);for(let a of S0)n([-.303,.767,.07*a],[-.303,.767,.101*a],.061,is,.061,7,12)}function Ox({box:n,rod:t}){let i=o=>1.106+o*.066,r=(o,a,l,f,c=20,u=1,h=l)=>t([o,i(o),.274],[a,i(a),.274],l,f,h,u,c);r(-.448,.641,.087,7830102,28,11,.098);for(let o of[-.455,-.332,-.06,.332,.499,.591])r(o,o+.041,.106,is,24),r(o+.005,o+.021,.109,3815217,24);for(let o of[-.297,.37])r(o,o+.026,.099,12236186,24),r(o+.036,o+.044,.099,12236186,24);r(-.483,-.446,.104,uh),n(.247,1.219,.235,.226,.074,.079,b0,1),n(.279,1.238,.227,.157,.065,.071,uh,1),n(.36,1.237,.227,.011,.042,.049,9973577,-1),n(.184,1,.269,.072,.16,.055,is,1,[0,0,.145]),n(.431,1.003,.264,.072,.127,.05,b0,1);for(let o=0;o<7;o++)n(.063+o*.031,1.149,.363,.021,.027,.01,s(o),1);function s(o){return o===0?11513237:Dx}}function o5({put:n,rod:t,box:e},i){let r=(l,f,c=0)=>{let u=l*2-1,h=Math.abs(u),p=1.279+.026*Math.exp(-u*u*39)+.018*h**5;return[i+.158-.103*h*h+.013*Math.sin(f*Math.PI)+c,p+f*(1.377-.024*h**4-p),.156*u]},s=new Ce(1,1,34,7),o=s.attributes.position,a=[];for(let l=0;l<o.count;l++){let f=s.attributes.uv.getX(l),c=s.attributes.uv.getY(l),u=.32+.72*c+.34*Math.sin(f*17)**8,[h,d,p]=r(f,c);o.setXYZ(l,h,d,-p),a.push(u,u,u*1.07)}s.setAttribute("color",new Xt(a,3)),s.computeVertexNormals(),n(s,0,0,0,1,1,1,5068640,void 0,-3);for(let[l,f,c,u]of[[-.011,.018,2631202,7],[.004,.008,5593176,13]]){let h=[];for(let p=0;p<=42;p++)h.push(r(p/42,0,l));for(let p=1;p<6;p++)h.push(r(1,p/6,l));for(let p=42;p>=0;p--)h.push(r(p/42,1,l));for(let p=5;p>0;p--)h.push(r(0,p/6,l));let d=new ai(h.map(p=>new N(...p)),!0);n(new Fi(d,128,f,8,!0),0,0,0,1,1,1,c,void 0,u)}for(let l of S0)t([i+.061,1.325,.15*l],[i-.065,1.311,.153*l],.024,is,.026,7,10),e(i+.032,1.323,l*.16,.049,.057,.025,is,7),e(i-.021,1.323,l*.168,.078,.046,.014,hh,7)}function Bx(n,t,e,i,r){let{rod:s,put:o,box:a}=n,[l,f,c]=i,u=t.k==="at",h=4734770,d=7561547,p=3157802,m=(S,_,b)=>[l+S,f+_,c+e*b],x=(S,_,b)=>o(new xi(1,9,6),...S,_,_,_,b,void 0,7),g=r.map((S,_)=>S*.24+i[_]*.76),y=r.map((S,_)=>S*.12+i[_]*.88);s(g,y,.063,p,.057,7,12),s(y,m(.011,.002,.009),.055,h,.046,7,11),a(l-.007,f,c+e*.033,.094,.088,.043,h,7);for(let S=0;S<4;S++){let _=.013-S*9e-4,b=.037-S*.023,E=m(.008,b,.046),w=m(.052-S*.004,b,.039),A=m(.065-S*.004,b-.003,.004),R=m(.05,b-.006,-.024);if(s(E,w,_*1.12,d,_,7,8),x(w,_*1.05,p),e===1&&S===0&&!u){s(w,m(.111,.044,.025),_,p,_*.82,7);continue}s(w,A,_,h,_*.96,7,8),x(A,_,p),s(A,R,_,d,_*.79,7,8)}let v=m(-.032,.023,-.013),M=m(-.011,.054,-.033),T=m(.028,.041,-.038);s(v,M,.023,h,.018,7),x(M,.018,d),s(M,T,.017,d,.014,7);for(let S=0;S<3;S++)a(l-.009,f+.02-S*.019,c+e*.057,.042,.009,.006,p,13)}function kx(n,t,e,i,r,s){let o=t.attributes.position,a=new Ce(1,1,24,30),l=[],f=new N(1,0,0).applyQuaternion(e),c=new N(0,0,1).applyQuaternion(e),u=8+Math.atan2(r*c.z,r*f.z)*8/Math.PI,h=p=>new N().fromBufferAttribute(o,p),d=p=>new N().fromBufferAttribute(t.attributes.normal,p);for(let p=0;p<a.attributes.position.count;p++){let m=(a.attributes.uv.getX(p)-.5)*r,x=a.attributes.uv.getY(p)-.5,g=u+m*r*3.12,y=4.55-x*3.3,v=Math.floor(g),M=g-v,T=y-Math.floor(y),S=Math.floor(y)*17+(v+16)%16,_=M+T<=1?[[S,1-M-T],[S+1,M],[S+17,T]]:[[S+18,M+T-1],[S+1,1-T],[S+17,1-M]],b=new N;for(let[R,C]of _)b.addScaledVector(h(R).addScaledVector(d(R),.0027),C);a.attributes.position.setXYZ(p,b.x,b.y,b.z);let E=Math.max(Math.abs(m),Math.abs(x))>.43,w=s?Math.abs(m-x)<.14&&Math.abs(x)<.316:Math.abs(m)<.337&&[.24,-.05].some(R=>Math.abs(x+.58*Math.abs(m)-R)<.079),A=new Ht(E?2105887:w?14013629:s?7554101:3621941);l.push(A.r,A.g,A.b)}a.setAttribute("color",new Xt(l,3)),a.computeVertexNormals(),n(a,...i,1,1,1,16777215,void 0,7)}var a5=11577001,dh=6755874,mc=2301481,w0=8681857,zx=7559004;function Gx({rod:n,box:t},e){let[i,r,s]=e,o=(l,f=0,c=0)=>[i+.04+l*.22+f,r+l,s+c],a=(l,f,c,u,h=c,d=1)=>n(o(l),o(f),c,u,h,d,12);a(-.137,.137,.041,mc),a(-.147,-.121,.057,w0),a(.089,.107,.052,w0),a(.111,.144,.061,mc),a(.144,.306,.045,15143201,.045,-2),a(.29,.338,.052,mc,.051),a(.342,.361,.034,w0,.012),a(.36,.488,.005,13749200,.001,-1);for(let l of[-1,1])n(o(.142,0,.041*l),o(.296,0,.041*l),.009,w0,.009,1),n(o(.146,.044*l),o(.291,.044*l),.007,dh);for(let l=0;l<6;l++){let f=.155+.021*l;n(o(f,.042,0),o(f,.039,l%2?.02:.014),.004,4330263)}for(let l=0;l<4;l++){let f=.044-l*.027;n(o(f,-.062,.042),o(f,.039,.037),.018,zx,.016),n(o(f,.039,.037),o(f,.049,-.032),.016,5388603,.012)}n(o(-.048,-.074,-.028),o(.034,.018,-.046),.025,zx,.019)}function Vx({put:n,rod:t},e){let i=oe(860);for(let r=0;r<58;r++){let s=.66+r*4.96/57,o=Math.cos(s),a=Math.sin(s),l=i(),f=.235+.247*l,c=r%3?.11:.34,u=[9995396,11840170,5457484,13681854,9732996][r%5];fo(n,[[e+.052*o,1.358,.068*a],[e+.146*o-.036,1.382+.04*l,.139*a],[e-.068+.208*o,1.224+.081*l,.211*a],[e-.137+.199*o,1.219-f*.47,.187*a+.04*Math.sin(r)],[e-.218+.178*o-c*l,1.222-f,.248*a+.075*Math.cos(r)]],.006+.015*i(),u)}for(let r of[-1,1]){for(let s=0;s<6;s++)fo(n,[[e-.04,1.376,.036*r],[e+.092,1.359-.006*s,.08*r],[e+.096+.03*i(),1.266,.135*r],[e+.163-s*.019,1.254-i()*.254,.146*r]],.008+.002*i(),11706784);t([e+.122,1.247,r*.038],[e+.109,1.266,r*.087],.009,14768910,.004,-2)}}function Hx({put:n,rod:t,box:e,ball:i}){let r=[a5,8615809,11512237,8877950];for(let s=0;s<20;s++){let o=(u,h,d)=>{let p=.179+h*.079;return[Math.cos(u)*p-.174*h+.023,.773-h*(.341+d),Math.sin(u)*(p+.026+.035*Math.cos(9*u)*h)]},a=.62+s*.252,l=new Ce(1,1,2,5),f=l.attributes.position;for(let u=0;u<f.count;u++){let h=Math.floor(u/3)/5,d=a+.129*(u%3);f.setXYZ(u,...o(d,h,.046*Math.sin(19*d)+.017*Math.cos(24*d)))}l.computeVertexNormals(),n(l,0,0,0,1,1,1,r[s%4],void 0,6);let c=l.clone();c.index.array.reverse(),c.computeVertexNormals(),n(c,0,0,0,1,1,1,6771802,void 0,6)}for(let s of[-1,1]){let o=[[.002,1.072,s*.124],[.16,1.064,s*.155],[.231,1.012,s*.149],[.282,.94,s*.133],[.24,.821,s*.104],[.219,.775,s*.043],[.212,.768,0]];for(let a=1;a<o.length;a++)t(o[a-1],o[a],.013,a<5?mc:w0,.012,1);t([.217,.79,s*.124],[.238,.946,s*.072],.032,13022649,.057,6),t([.236,.96,s*.086],[.168,1.074,s*.177],.058,13615554,.036,6);for(let a=0;a<4;a++){let l=a*.026;t([.263-l*.523,.949-l,s*(.043+l)],[.245-l,.792-a*.036,s*(.032+l)],.017,dh,.002,6)}}t([.226,.803,-.083],[.28,.788,-.086],.046,mc,.041),i(.28,.786,-.086,.028,.066,.06,w0,1)}function Wx({box:n,rod:t},e){let i=[0,0,.58];n(.064,-.084,e*.159,.131,.139,.018,13417914,6,i),n(.064,-.084,e*.171,.036,.117,.013,dh,6,i),n(.064,-.084,e*.171,.12,.037,.013,dh,6,i),t([.28,-.218,e*.13],[.402,-.182,e*.103],.019,6823985,.008,6)}var uo=4341302,n1=9851186,i1=6774348;function Xx(n){let{box:t,put:e,rod:i}=n,r=oe(972);for(let s=0;s<238;s++){let o=2.4*s,a=1.478*Math.sqrt(r()),l=.92*Math.max(0,1-a*.797),f=.064+(.13+.22*l)*r(),c=Math.cos(o)*a,u=Math.sin(o)*a*.849,h=new jn(1,0),d=h.attributes.position;for(let p=0;p<d.count;p++){let m=.947+.23*Math.sin(d.getX(p)*7+d.getZ(p)*17+s);d.setXYZ(p,d.getX(p)*m,d.getY(p)*m,d.getZ(p)*m)}h.computeVertexNormals(),e(h,c,.052+l*r(),u,f,f*.83,f*.775,[i1,uo,11040326,6576208,9988151,8807751][s%6],[r()*3,r()*5,r()*3],10),s%7===1&&l>.05&&e(new Nl(1),c,l+.036,u,f*.751,f*1.077,f*.573,s%5?14193975:15446864,[r(),r(),r()],11)}for(let s=0;s<4;s++){let o=(s-1.5)*.619;t(o,.353,-.931,.608,.666,.121,s%2?n1:i1,11,[-.117,0,0]),t(o-.29,.402,-.855,.054,.784,.062,uo,13,[-.117,0,0])}for(let s of[-1,1]){t(s*1.216,.219,-.44,.073,.396,1.057,uo,13),i([1.206*s,.67,-.927],[1.206*s,0,.087],.036,n1);for(let o=0;o<4;o++)t(s*1.196,.372,-.795+o*.21,.093,.086,.08,o%2?13934156:3485478,11)}}function qx(n,t){let{rod:e}=n,i=oe(368+t),r=[0,0,0];for(let s=0;s<6;s++){let o=[r[0]+i()*.163-.056,r[1]+.33+i()*.187,r[2]+i()*.104-.061];if(e(r,o,.121-s*.017,s%2?uo:3945774,.104-s*.017,13,8),s>0)for(let a=0;a<(s<4?3:2);a++){let l=s*2.1+a*2.72+i(),f=.614*i()+.297,c=[r[0]+Math.cos(l)*f,r[1]+.172+i()*.538,r[2]+Math.sin(l)*f];if(e(r,c,.054-s*.006,uo,.013,13,6),!(i()<.31))for(let u of[-1,1]){let h=[c[0]+.233*Math.cos(l+u),c[1]+.17+i()*.32,c[2]+.226*Math.sin(l+u)];e(c,h,.021,uo,.005,13,5),e(h,[h[0]+u*.17,h[1]+i()*.16,h[2]+.134],.008,3616554,.003,13,4)}}r=o}}function Yx(n,t){let{box:e,put:i}=n,r=oe(876+t);for(let s=0;s<55;s++){let o=r()*6.28,a=r()*.817+.083,l=.031+r()*.16*(1.43-a),f=Math.cos(o)*a,c=Math.sin(o)*a*.617;s%4===0?e(f,.553*l,c,l*1.662,l*.761,l,n1,12,[r()*.52,o,.305]):i(new jn(1,0),f,l*.468,c,l,l*(.154+r()*.563),l*.567,[uo,7695191,i1,9406843][s%4],[r()*.516,o,r()*.127],10)}}function Zx(n){let{put:t,rod:e,box:i}=n;for(let r of[-1,1]){let s=new Ce(1,1,40,17),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)+.5,f=.5-o.getY(a),c=Math.abs(Math.sin(l*3*Math.PI)),u=.032*Math.sin(f*11+l*17)+.015*Math.sin(f*28-l*29);o.setXYZ(a,-.525+(l-.5)*1.357,1.713-f*(.518+.119*c+.031*Math.sin(7*l)),.76+.315*Math.min(1,f*4)+c*(.071+u)+u*.518)}s.computeVertexNormals(),t(s,r>0?-.177:-1.227,0,0,1,1,1,6379594,[0,r>0?0:Math.PI,0],7);for(let a=0;a<=3;a++){let l=(a/3-.5)*1.357-.525,f=c=>r>0?c-.177:-1.227-c;e([f(l),1.717,r*.746],[f(l),1.581,r*1.097],.023,5327154,.023,7),e([f(l),1.581,r*1.097],[f(l),1.074,r*1.109],.021,3749417,.022,7),i(f(l),1.129,r*1.118,.055,.083,.021,uo,13)}}}function jx({pad:n,box:t,rod:e,tube:i,led:r}){let h=[-1,1];n(1.487,1.102,0,.716,.823,1.49,6512452,0),t(1.78,1.41,0,.052,.438,1.427,3685438,1,[0,0,.286]),n(1.168,1.59,0,1.32,.105,1.618,6512452,0),t(1.772,1.61,0,.188,.087,1.625,11707781,0),t(1.845,.968,0,.074,.417,1.586,6512452,0),t(1.903,.921,0,.061,.354,.836,2171426,1),n(1.895,.591,0,.287,.21,1.942,3685438,1);for(let d=0;d<7;d++)t(1.943,.767+d*.048,0,.031,.021,.806,8487814,1);for(let d of h){t(1.866,1.371,.364*d,.061,.405,.646,3685438,13,[0,0,.308]),t(1.886,1.371,.364*d,.047,.356,.598,3491413,-1,[0,0,.308]),e([1.969,1.218,.107*d],[1.952,1.259,.497*d],.008,3685438),e([1.962,1.231,.087*d],[1.951,1.239,.414*d],.012,2171426),t(1.901,.673,.313*d,.059,.119,.208,8487814,13),t(1.871,1.475,.364*d,.026,.081,.586,5858934,-1,[0,0,.308]),e([1.934,1.19,.08*d],[1.874,1.296,.384*d],.011,2171426),e([1.89,1.301,.209*d],[1.854,1.34,.567*d],.011,2171426);for(let p=0;p<3;p++)t(1.921,.704+d*.004,.564*d+d*p*.116,.043,.106,.094,14126113,0,[.38,0,0]),t(1.55,1.095+d*.001,d*(.813+p*.079),.632,.036,.069,6512452,0),t(1.327,1.064,.756*d,.088,.094,.026,14126113,0,[0,0,-.49]);t(1.913,.972,d*.606,.1,.231,.317,3685438,1);for(let p=0;p<2;p++){let m=d*(.54+p*.135);e([1.94,.973,m],[1.979,.973,m],.069,11707781,.067,1,12),e([1.981,.973,m],[1.992,.973,m],.055,16772543,.051,-2,12),e([2.01,.584,m],[2.01,1.121,m],.021,3685438,.021,1)}e([2.008,1.12,.752*d],[1.964,1.13,.394*d],.027,8487814,.029,1),n(1.841,.564,d*.531,.357,.161,.081,11707781,1),t(1.061,1.332,d*.75,1.02,.328,.044,3491413),t(1.521,1.338,d*.774,.053,.398,.05,11707781,0,[0,0,.25]),t(1.131,1.361,d*.775,.05,.368,.032,6512452,0),t(.826,1.13,d*.783,.483,.591,.026,6512452,0),t(.822,1.303,d*.802,.359,.2,.028,3491413),t(.696,1.108,d*.816,.137,.03,.039,8487814),e([.603,1.51,.809*d],[.602,.908,.807*d],.017,11707781,.019,1);for(let p of[.672,1.601])t(p,1.645,.662*d,.089,.083,.085,14126113);for(let p=0;p<3;p++){let m=(.208+p*.177)*d;t(1.44,1.708,m,.193,.136,.156,3685438,1),r(1.549,1.714,m,.032,.089,.111,13022618)}t(-.738,1.411,d*.835,2.085,.542,.05,6512452,0);for(let p=0;p<4;p++){let m=-1.501+p*.49;n(m,1.315,.891*d,.458,.55,.158,3685438,1),t(m,1.335,.975*d,.411,.473,.032,6512452,0);for(let x=0;x<5;x++)t(m,1.246+x*.059,.996*d,.309,.023,.017,3685438,1);t(m,1.16,.991*d,.368,.069,.03,p===2||p===3?14126113:8487814,0);for(let x of h)e([m+x*.171,1.538,.988*d],[m+x*.171,1.538,1.004*d],.015,11707781,.014,1,7)}i(.401,1.54,d*.827,.094,1.053,8487814,.091,18,1),i(.401,1.938,d*.827,.105,.216,3685438,.102,18,1),i(.401,2.061,d*.827,.084,.022,2171426);for(let p=0;p<4;p++)i(.401,1.322+p*.129,d*.827,.105,.029,11707781,.105,14,0);n(-1.171,1.894,d*.67,.379,.419,.285,3685438,1);for(let p=0;p<3;p++){let m=-1.419+p*.28;i(m,2.08,.689*d,.061,.432,8487814,.056,12,1),i(m,2.448,.689*d,.024,.745+p*.272,3685438,.013),r(m,2.826+p*.136,.689*d,.047,.057,.044,16728088)}}i(.873,1.667,0,.321,.068,3685438,.298,16,1),i(.873,1.71,0,.273,.036,6512452,.265,16,0);for(let d of h)t(.881,1.737,d*.156,.256,.023,.066,11707781,0)}function Jx({box:n,tube:t,rod:e},i){n(0,0,.224*i,.171,.121,.473,4277320,13),n(0,0,.486*i,.118,.099,.317,12025897,0),t(0,-.164,.624*i,.098,.55,5330008,.104,16,0),t(0,-.468,.624*i,.064,.242,10790051,.061,12,1),n(0,-.603,.624*i,.331,.061,.31,4737098,1);for(let r of[-1,1])e([r*.05,0,.109*i],[r*.05,-.158,.525*i],.023,10849124)}function T0(n,t,e){let i=[],r=[],s=[],o=[];for(let f=0;f<n;f++)for(let c=0;c<=t;c++){let u=c/t,h=f/(n-1),d=Math.PI*(2*u-1),[p,m,x,g=1,y=g,v=g]=e(f,d,Math.cos(d),Math.sin(d));i.push(p,m,x),s.push(g,y,v),r.push(u,h);let M=f*(t+1)+c;c<t&&f<n-1&&o.push(M,M+t+1,M+1,M+1,M+t+1,M+t+2)}let a=new He;a.setIndex(o);for(let[f,c,u]of[["position",i,3],["uv",r,2],["color",s,3]])a.setAttribute(f,new Xt(c,u));a.computeVertexNormals();let l=a.attributes.normal;for(let f=0;f<n;f++){let c=f*(t+1),u=new N().fromBufferAttribute(l,c).add(new N().fromBufferAttribute(l,c+t)).normalize();for(let h of[c,c+t])l.setXYZ(h,u.x,u.y,u.z)}return a}var Qe=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),ph=(n,t)=>Math.sign(n)*Math.pow(Math.abs(n),t);function ea(n,t,e,i,r,s=1,o=!1){let a=T0(t.length,e,(l,f,c,u)=>{let[h,d,p,m,x,g=1]=t[l],y=Math.sin(f*7+h*18)+Math.sin(f*4-h*47)*.63+.53*Math.sin(f*13+h*32),v=1+.032*s*y,M=s*.009*Math.sin(f*3+h*21),T=o&&l<=1?Math.abs(Math.cos(7*f+.38))**9*(l?.036:.081):0;return[d+m*v*ph(c,.86),h+M+T,p+x*v*ph(u,.86),g*(.95+.071*y*s)]});n(a,0,0,0,1,1,1,i,void 0,r)}function Kx({put:n,rod:t,box:e},i){let{head:r,r:s,c:o,k:a,z:l,lab:f,giant:c,mask:u}=i,h=l&&!u&&!c,d=c?3:u?7:l?6:f?5:4,p=[[.546,.016,0,.14,.163,.43],[.582,.018,0,.173,.206,.95],[.623,.018,0,.17,.203,.87],[.656,.021,0,.165,.207,.67],[.677,.025,0,.182,.217,1],[.704,.026,0,.166,.2,.54],[.722,.029,0,.186,.206,.98],[.755,r*.23,0,.166,.194,.81],[.816,r*.31,0,.162,.19,.86],[.916,r*.44,0,.185,.218,1],[.95,r*.48,0,.19,.239,1],[.998,r*.54,0,.171,.264,.97],[1.037,r*.572,0,.146,.247,.85],[1.065,r*.61,0,.126,.195,.93],[1.08,r*.6,0,.095,.126,.63],[1.104,r*.6,0,.077,.074,.43]];for(let m of p)m[3]*=s,m[4]*=s;if(ea(n,p,32,o,d,1,h),!(!f&&!l)&&!c){for(let m of[-1,1])if(t([r*.6,1.095,m*.096],[r*.4+.125,1.036,m*.123],.033,o,.049,d,11),t([r*.4+.125,1.036,m*.123],[.245,.951,.046*m],.048,o,.009,d,9),a==="runner")for(let x=0;x<3;x++){let g=.012+.044*x;t([g,1.092,m*.112],[g-.017,1.045,m*.254],.011,13680285,.011,6)}if(l&&!u){for(let m=0;m<5;m++){let x=.753+m*.05,g=.216+m*.013;t([g,x,.004],[g+.009,x+.051,.004],.009,3484710,.008),e(g+.013,x,.016,.009,.011,.011,12037796)}if(a!=="runner"&&a!=="howl")for(let m of[-1,1])e(.228,.89,.112*m,.023,.115,.096,o,6,[0,.38*m,.09*m]),e(.243,.923,.115*m,.027,.034,.102,o,6,[0,.38*m,.09*m])}}}function Qx({put:n,box:t,rod:e},i,r){let{c:s,r:o,z:a,lab:l,mask:f,k:c}=i,u=a?c==="howl"?8155003:c==="runner"?9642018:f?s:4868935:!l&&c==="at"?5131070:s,h=a?f?7:6:l?5:4,d=[[-.475,-.028,.036,.053,.06,.47],[-.424,-.031,.04,.066,.071,.54],[-.38,-.019,.031,.082,.077,.83],[-.355,-.007,.026,.089,.088,1],[-.341,.005,.025,.082,.081,.6],[-.323,.016,.019,.092,.09,.86],[-.294,.043,.025,.083,.086,.82],[-.262,.065,.025,.093,.084,.63],[-.228,.069,.022,.094,.091,.86],[-.199,.056,.018,.101,.098,.69],[-.164,.047,.014,.105,.097,.94],[-.123,.031,.007,.112,.101,1],[-.07,.027,.005,.113,.105,1],[-.006,.01,0,.113,.106,.74],[.072,0,0,.091,.087,.58]];for(let m of d)m[2]*=r,m[3]*=o**.55,m[4]*=o**.58;ea(n,d,20,u,h,1.26);let p=[[-.579,.023,.042,.139,.081,.52],[-.55,.023,.043,.14,.083,.89],[-.536,.028,.044,.134,.079,.98],[-.522,.032,.044,.127,.074,1],[-.505,.029,.043,.124,.073,1],[-.477,-.008,.042,.097,.072,.91],[-.448,-.024,.041,.076,.069,.94],[-.407,-.028,.04,.082,.074,.85],[-.39,-.024,.041,.084,.077,1],[-.384,-.025,.041,.067,.072,.67]];for(let m of p)m[2]*=r,m[3]*=o**.5,m[4]*=o**.59;c==="runner"&&Px({box:t,rod:e},r),ea(n,p,18,c==="runner"?2498852:3683117,7,.24);for(let m=0;m<5;m++){let x=-.488+m*.018,g=.082-m*.006;e([g,x,.012*r],[g-.004,x+.006,.067*r],.005,7890515)}if(!a&&!l){let m=new xi(.5,18,12);for(let x of[0,1])n(m.clone(),.145+.013*x,-.244,r*.023,.076,.138-.037*x,.147-.042*x,x?5262915:3093041,void 0,x?7:13);for(let x of[-.302,-.193])n(new gi(.091,.091,.024,18),.055,x,.024*r,1,1,1,4934464,void 0,7);n(new xi(.5,14,10),.026,-.116,r*.101,.168,.161,.084,s,void 0,7),t(.026,-.091,.143*r,.132,.033,.019,6512202,7);for(let x=0;x<7;x++)t(-.082+.036*x,-.567,.042*r,.021,.029,.121,1644822,7)}else a||(t(.153,-.241,r*.024,.053,.132,.14,3553581,7,[.12*r,0,.04]),t(.175,-.238,r*.023,.032,.087,.09,s,0),t(.044,-.108,r*.111,.143,.132,.052,s,h),t(.043,-.067,r*.147,.146,.05,.026,s,h))}function $x({put:n},t,e,i,r,s,o,a){let l=new N(...t),f=new N(...e).sub(l),c=f.length(),u=T0(i.length,16,(d,p,m,x)=>{let g=i[d]*r*(1+.053*Math.sin(p*6+d*1.34));return[g*m,c*d/(i.length-1),g*x,.81+.18*Math.cos(p*3+d*.8)]}),h=new di().setFromUnitVectors(new N(0,1,0),f.normalize());u.applyQuaternion(h),a&&kx(n,u,h,t,a.j,a.at),n(u,...t,1,1,1,s,void 0,o)}function t3(n,t,e,i,r){let{c:s,z:o,giant:a,fat:l,mask:f,skin:c,r:u,lab:h,k:d}=t,{ball:p,rod:m,box:x}=n,g=a?3:o?f?7:6:h?5:4;$x(n,[-.022,.09,-.01*e],i,!o&&!h?[.035,.073,.095,.108,.105,.098,.097,.084,.09,.074,.083]:[.03,.079,.114,.119,.11,.099,.112,.091,.1,.074,.092],u,s,g,!o&&!h?{j:e,at:d==="at"}:null),p(...i,.16*u,.17*u,.167*u,s,g);let y=o&&!f&&!l&&d!=="runner"&&d!=="howl";if(d==="runner"&&Lx(n,e,i,r),$x(n,i,r,[.071,.083,.087,.081,.073,.062,.058,.052,.045],u,y?c:s,y?-1:g),d==="runner")for(let _ of[-.038,0,.038])m([.015+_,.051,e*.091],[.082+_,-.087,e*.135],.009,12036768,.012,6),m([.082+_,-.087,e*.135],[.157+_,-.232,e*.156],.012,12036768,.009,6);if(!o&&!h)return;let v=d==="runner"?4997188:o&&!f?c:3616293,[M,T,S]=r;if(p(M,T,S,.149*u,.119*u,.109*u,v,o?-1:7),d==="howl"&&(Wx(n,e),e===1))return Gx(n,r);if(!(!o||d==="brute")){if(d==="runner"){for(let _=0;_<4;_++){let b=(_-1.5)*.031,E=.102+.012*Math.cos(_*2),w=[M+.035,T+.006,S+e*b],A=[M+E,T+.025-_*.008,S+e*b*1.4],R=[M+E+.042,T-.012-_*.01,S+e*b*1.53];m(w,A,.018,v,.016),m(A,R,.016,5326414,.012),m(R,[R[0]-.007,R[1]-.046,R[2]],.011,2170139,.002)}m([M,T-.018,S-e*.026],[M+.046,T-.069,S-e*.074],.022,v,.014);return}for(let _=-1;_<3;_++){let b=M+.039*u,E=T+(.013-_*.004)*u,w=S+e*(_-.5)*.027*u,A=.104*u*(1-.089*Math.abs(_));m([b,E,w],[b+A*.64,E-.023,w+e*(_-.42)*.006],.016*u,v,.014*u),m([b+A*.64,E-.023,w+e*(_-.42)*.006],[b+A*.88,E-.066*u,w+e*(_-.42)*.009],.014*u,v,.008*u)}m([M,T-.019,S-e*.037],[M+.049,T-.064,S-e*.061],.019*u,v,.013*u)}}function mh(n,t){let{put:e,ball:i,rod:r,box:s}=n,{head:o,z:a,k:l,skin:f,variant:c,giant:u,mask:h}=t,d=9273712,p=a&&!u;(a||t.lab)&&r([o*.53,1.007,0],[o-.009,1.206,0],.093,f,.069,-1,14);let m=[[1.074,.063,.047,.023],[1.083,.037,.084,.051],[1.099,.021,.104,.073],[1.115,.009,.108,.082],[1.134,.003,.101,.089],[1.15,.001,.107,.092],[1.166,0,.107,.102],[1.176,-.001,.109,.11],[1.19,0,.111,.115],[1.201,-.002,.11,.112],[1.212,-.003,.108,.11],[1.224,-.004,.109,.111],[1.238,-.006,.119,.117],[1.253,-.009,.121,.119],[1.279,-.012,.119,.119],[1.308,-.014,.104,.106],[1.327,-.014,.082,.086],[1.342,-.012,.051,.051],[1.348,-.012,.001,.001]],x=!a&&!t.lab,g=l==="at";if(x){for(let[_,b]of[.039,.065,.085,.093,.096,.099].entries())m[_][3]=g?b*.961:b;for(let _=m.length-2;_>=0;_--)m[_][0]>1.26||m.splice(_+1,0,m[_].map((b,E)=>(b+m[_+1][E])/2))}let y=T0(m.length,x?56:36,(_,b,E,w)=>{let[A,R,C,L]=m[_],U=w*L,B=Math.abs(U),O=Math.max(0,E),W=Qe(B,.047,.03)*Qe(A,1.214,.02)*O,G=Qe(B,.071,.031)*Qe(A,1.179,.021)*O,J=Qe(U,0,.019)*Qe(A,1.188,.043)*O,Z=Qe(A,1.16,.021)*Qe(B,.073,.024)*O,nt=Qe(A,1.122,.022)*O*Qe(U,0,.052);if(x){let ft=Qe(U,0,.018)*Qe(A,1.197,.04),ut=Qe(U,0,.021)*Qe(A,1.17,.014),xt=Qe(B,.021,.011)*Qe(A,1.16,.009),ht=Qe(U,0,.037)*(Qe(A,1.128,.008)+.91*Qe(A,1.112,.007)),zt=1-er.smoothstep(A,1.079,1.161),Ue=Qe(A,1.236,.011)*Qe(B,.043,.034),qt=R+ph(E,.75)*C+.011*G-.012*W+O*((g?.016:.018)*ft+(g?.019:.023)*ut+.009*xt+.006*ht+.005*Ue+.012*Qe(U,0,.046)*Qe(A,1.143,.014)+.003*Qe(A,1.097,.014));return[o+qt-(g?.014:.008)*zt*O,A+.015*zt*(1-O),U*(g?.997:1.085)]}let wt=(.9-.77*W-.28*Z+.16*G-.58*nt)*(.97+.12*Math.sin(b*5+A*41)),q=a?Qe(U,-.063,.016)*O+.41*Math.max(0,Math.sin(b*18+A*87)*Math.cos(b*3-A*51)):.05;return[o+R+ph(E,.82)*C-.024*W+.013*G+.039*J-(p?.023:.007)*Z,A+.005*w,U,wt,wt*(1-.63*q),wt*(1-.48*q)]});if(!a&&!t.lab){Nx(y),e(y,0,0,0,1,1,1,16777215,void 0,l==="at"?9:8);return}e(y,0,0,0,1,1,1,f);for(let _ of[-1,1])i(o-.007,1.187,_*.113,.043,.069,.034,f),i(o-.004,1.185,_*.128,.028,.041,.012,5584687),r([o+.118,1.232,.012*_],[o+.082,1.247,.088*_],.014,a?4206893:4797738,.006),i(o+.09,1.214,.049*_,.043,.034,.061,2366748),i(o+.111,1.214,.043*_,.013,.013,.028,a?16101206:9280663,a?-2:-1),r([o+.111,1.191,.016*_],[o+.137,1.171,.019*_],.012,f,.009),r([o+.13,1.169,_*.024],[o+.093,1.131,_*.062],.006,a?7223596:8278079,.004);if(a&&!h&&l!=="runner"){i(o+.117,1.125,0,.04,.063,.11,3345682);for(let _=-3;_<=3;_++){let b=_*.013;s(o+.135-.002*Math.abs(_),1.146-.002*Math.abs(_),b,.008,.012,.011,12430986),s(o+.128-.001*Math.abs(_),1.107+.002*Math.abs(_),b,.008,.008,.01,11838089)}for(let _ of[-1,1])r([o+.126,1.131,.038*_],[o+.111,1.079,_*.045],.009,6825250,.003)}if(!a||h||u)return;let v=oe(518+c*321),M=l==="howl"?6706263:l==="runner"?2365975:c===3?4731179:3090727;if(c===1)return;let T=l==="howl"?.35:l==="runner"?.103:.108,S=T0(10,32,(_,b,E,w)=>{let A=(1-_/9)*(1.82-.61*E+.12*Math.sin(b*9)),R=Math.sin(A),C=.69+.21*Math.sin(b*17+_*.24);return[o-.026+.142*E*R,1.223+.151*Math.cos(A),.134*w*R,C]});if(e(S,0,0,0,1,1,1,M,void 0,7),l!=="howl")for(let _=0;_<39;_++){let b=_*2*Math.PI/39,E=Math.cos(b),w=Math.sin(b),A=T*(.57+v()*.63)*(E>.71?.34:1),R=[o-.026+E*.102,1.307+v()*.04,w*.087],C=[o-.03+E*(.142+v()*.018),1.265+.037*E+v()*.021,w*.135],L=[C[0]-.06+v()*.059,C[1]-A,C[2]+w*.026+v()*.056-.031];r(R,C,.012,M,.016,7,7),r(C,L,.016,M,.001,7,6)}}function e3({put:n},t){let e=[[1.01,.051,.107,.095],[1.04,.048,.094,.086],[1.062,.044,.082,.078],[1.085,.044,.075,.071],[1.102,.046,.073,.067],[1.117,.05,.075,.066],[1.138,.057,.075,.064],[1.163,.063,.071,.062],[1.184,.066,.052,.047]],i=T0(e.length,30,(r,s,o,a)=>{let[l,f,c,u]=e[r],h=r/(e.length-1);return[f+o*c,l+.009*o,a*u,.44+.2*Math.cos(h*Math.PI)+.064*Math.cos(s*4+h)]});n(i,0,0,0,1,1,1,t.skin)}function r1({put:n,box:t,pad:e,rod:i,ball:r,led:s},o){let{head:a,k:l,lab:f,c}=o,u=3356470,h=1974048,d=8488062;if(!f){let p=[[1.258,a-.021,0,.169,.148,.46],[1.27,a-.018,0,.177,.156,.9],[1.279,a-.023,0,.172,.158,.97],[1.31,a-.026,0,.163,.147,1],[1.349,a-.035,0,.142,.129,1.07],[1.375,a-.037,0,.113,.101,1.1],[1.391,a-.038,0,.071,.075,1],[1.401,a-.036,0,.001,.001,.88]],m=T0(p.length,40,(x,g,y,v)=>{let[M,T,,S,_,b]=p[x],E=Math.max(-y,0),w=Math.max(0,1-x/5);return[T+S*y+.014*w*E,M-.072*E*w,v*_,b]});for(let x of[4,35]){let g=new Ce(1,1,1,2);for(let y=0;y<=2;y++)for(let v=0;v<2;v++){let M=(4+y)*41+x+v,T=new N().fromBufferAttribute(m.attributes.position,M);T.addScaledVector(new N().fromBufferAttribute(m.attributes.normal,M),85e-5),g.attributes.position.setXYZ(y*2+v,T.x,T.y,T.z)}g.computeVertexNormals(),n(g,0,0,0,1,1,1,l==="at"?10503225:12040361,void 0,7)}n(m,0,0,0,1,1,1,l==="at"?7761766:4738628,void 0,4);return}for(let p of[-1,1]){for(let m=0;m<4;m++){let x=.239-Math.abs(m-1.5)*.007,g=.861+m*.048;t(x,g,p*.086,.032,.024,.146,c,f?2:4);for(let y=0;y<3;y++)t(x+.017,g,p*(.032+y*.047),.006,.026,.009,u,7)}e(.244,.794,.13*p,.115,.132,.111,c,f?2:4),t(.304,.798,.134*p,.013,.088,.065,h,1),t(.312,.81,.134*p,.011,.034,.039,d,1),i([-.122,1.076,.139*p],[.112,1.073,.18*p],.037,h,.032,7,12)}l==="inf"&&(t(.251,1.031,0,.022,.059,.099,u,1),s(.266,1.032,0,.008,.017,.068,f?5430783:16756022))}function n3(n,t){let{k:e}=t,{box:i,pad:r,rod:s,put:o}=n,a=e==="brute"?4736062:9126703;if(e==="brute"){let l=t.head,f=10261377,c=6576470;ea(o,[[1.235,l-.008,0,.195,.168,.47],[1.246,l-.008,0,.202,.171,1.35],[1.257,l-.009,0,.191,.165,.93],[1.34,l-.022,0,.17,.157],[1.352,l-.022,0,.166,.155,1.4],[1.36,l-.024,0,.159,.15,.71],[1.404,l-.028,0,.105,.11],[1.424,l-.027,0,.045,.051],[1.425,l-.027,0,.001,.001]],32,c,0,.105);for(let u=0;u<4;u++){let h=u*.097;ea(o,[[.664+h,.078,0,.312,.332,.28],[.692+h,.078,0,.325,.334,1.41],[.703+h,.078,0,.322,.341],[.772+h,.071,0,.31,.331,.95],[.793+h,.061,0,.281,.32,.31]],22,c,0,.24)}for(let u of[-1,1]){r(l-.031,1.2,u*.143,.191,.204,.062,c,0);for(let h=0;h<4;h++)s([l-.07+.061*h,1.265,u*.148],[l-.07+.061*h,1.265,u*.167],.012,f,.011,1,9);for(let h=0;h<3;h++){let d=(.397-.032*h)*u,p=1+h*.077;ea(o,[[p-.044,.074,d,.211,.186,.27],[p-.023,.074,d,.225,.195,1.55],[p-.011,.074,d,.221,.192],[p+.052,.057,d,.196,.169],[p+.087,.057,d,.124,.116],[p+.092,.057,d,.001,.001]],20,c,0,.17);for(let m=-1;m<=1;m++)s([.229,p+.012,d+.094*m],[.292-.025*Math.abs(m),p+.012,d+.094*m],.014,f,.014,1,8)}s([.091,1.101,u*.275],[.418,.744,.113*u],.036,3157803,.048,7)}for(let u=0;u<6;u++)i(.412,.855-u*.024,0,.091,.022,.081,9205858,1,[0,0,.3])}if(e==="bomb")for(let l=0;l<3;l++){let f=l*.089;ea(o,[[.708+f,.137,0,.27,.324],[.744+f,.137,0,.275,.339]],20,l===1?11768376:3681577,7,.136)}}var ci=[-1,1];function l5({box:n,rod:t}){for(let e of ci){n(0,.07,e*.134,.51,.11,.044,3750713,1);for(let i of ci)t([i*.176,.056,e*.111],[i*.176,.056,e*.177],.048,7433825,.048,1,12);n(e*.194,.133,0,.043,.127,.311,15328219,24),t([-.222,.174,e*.078],[.225,.174,e*.078],.065,2237731,.065,1,12)}for(let e=0;e<9;e++)t([-.139+e*.033,.174,.078],[-.12+e*.033,.174,.078],.069,7433825,.069,1,12);n(.064,.134,.216,.326,.159,.114,6315087,13)}function c5({rod:n}){for(let t of ci)for(let e of ci)n([t*.127,0,e*.076],[t*.061,-1,e*.014],.009,2237731,.009,1,6)}function f5({box:n,rod:t}){for(let i of ci)t([0,-.028,0],[0,-.028,i*.049],.081,3750713,.081,1,14),n(0,-.029,i*.05,.137,.135,.021,11765832,11),t([0,-.028,i*.059],[0,-.028,i*.072],.029,2237731,.025,1,8);let e=[[0,-.08],[0,-.151],[-.045,-.195],[-.032,-.242],[.011,-.252],[.044,-.22],[.045,-.197]];for(let i=1;i<e.length;i++)t([...e[i-1],0],[...e[i],0],.018,3750713,i===6?.006:.018,1,9)}function u5({rod:n}){for(let t of ci)for(let e of ci)n([0,-.242,0],[t*.223,-.544,e*.318],.011,7433825,.013,1,7)}function i3(n){let{box:t,rod:e,tube:i,led:r,group:s,forge:o,mount:a}=n;t(0,.065,0,3.55,.13,3.22,11512221,25);for(let l=-1;l<=1;l++)for(let f of ci)t(l*1.168,.153,f*.79,1.154,.054,1.562,15328219,25);t(0,.184,.083,.642,.023,2.421,2237731,13);for(let l=0;l<22;l++)t(0,.201,-1.087+l*.111,.571,.023,.032,3750713,1);for(let l of ci){t(l*.515,.2,.04,.204,.038,2.989,3750713,1),t(l*.516,.224,.04,.057,.021,2.99,9671048,1),t(l*.94,.19,.082,.039,.017,2.998,11765832,11);for(let f=0;f<8;f++)t(l*.825,.189,1.472-f*.182,.133,.013,.063,11765832,11,[0,.423*l,0])}t(0,1.327,-1.54,3.414,2.34,.109,9671310,22),t(0,2.591,-1.487,3.395,.592,.072,15328219,23);for(let l of ci){t(l*.798,1.475,-1.474,1.566,.927,.047,2700347,1);for(let f=0;f<8;f++){let c=l*(.117+f*.192);for(let u=0;u<4;u++)t(c,1.134+u*.226,-1.44,.173,.199,.018,(f+u*13)%4?10056793:4341049,1)}}t(0,2.854,-.926,3.53,.089,1.32,9144704,1);for(let l=0;l<5;l++)t((l-2)*.693,2.91,-.928,.684,.049,1.328,l===1?11903366:11122353,23),t((l-2)*.693-.342,2.941,-.928,.022,.037,1.32,3750713,1);t(-.417,2.993,-.957,1.988,.142,.781,3750713,1);for(let l=0;l<9;l++){let f=-1.299+.22*l;for(let c of ci)t(f,3.119,-.96+c*.19,.204,.02,.403,l%4===0?5462875:7571593,1,[c*.335,0,0]);t(f-.108,3.118,-.962,.017,.028,.798,7433825,1)}t(-.42,3.193,-.96,2.011,.045,.058,3750713,1);for(let l of[-1.193,-.649]){i(1.091,3.036,l,.198,.22,3750713,.169,18,13),i(1.091,3.178,l,.133,.147,7433825,.123,18,13),i(1.091,3.278,l,.214,.09,8550502,.133,20,1);for(let f=0;f<6;f++){let c=f*Math.PI/3;t(1.091+.132*Math.cos(c),3.17,l+.132*Math.sin(c),.022,.124,.023,3750713)}}for(let l of ci){let f=1.558*l;for(let c=0;c<3;c++){let u=-1.04+c*.993;t(1.662*l,.659,u,.126,.984,.984,c===1?13157818:15328219,22),t(l*1.664,1.585,u,.069,.849,.98,3029309,1);for(let h=0;h<5;h++)for(let d=0;d<3;d++)t(l*1.706,1.316+d*.268,u-.385+h*.193,.022,.245,.17,(h+d+c)%5?5664887:3553849,1);t(l*1.668,2.257,u,.12,.49,.997,15328219,23),t(l*1.727,1.135,u,.094,.056,1,8747378,1),t(l*1.729,2.021,u,.074,.053,1.01,3750713,1),t(l*1.706,1.348,u-.49,.095,2.36,.061,4802371,1)}t(f,1.348,1.288,.377,2.384,.454,15328219,22),t(f,.337,1.287,.429,.378,.488,11775653,25),t(f,2.453,1.287,.477,.229,.535,14075822,25),t(l*1.52,2.535,0,.163,.11,3.068,3750713,1),t(l*1.52,2.602,0,.088,.04,3.073,7433825,1);for(let c of[-1.189,-.436,.538,1.288]){t(1.376*l,1.331,c,.083,2.31,.116,15328219,24);for(let u of ci)t(1.376*l,1.333,c+u*.066,.167,2.348,.022,15328219,24);e([1.373*l,2.027,c],[1.194*l,2.469,c],.039,7433825,.039,1),t(1.389*l,2.46,c,.486,.058,.25,3750713,1)}t(l*1.289,1.007,1.322,.092,1.696,.154,3750713,1),t(l*1.288,.719,1.399,.113,1.048,.035,11765832,11);for(let c=0;c<6;c++)t(l*1.29,.31+c*.167,1.424,.132,.068,.021,2237731,1,[0,0,-.422*l]);t(1.197*l,.624,-.561,.355,.055,1.616,3750713,13);for(let c=0;c<6;c++)t(l*1.199,.591-.071*c,.302+.092*c,.295,.042,.102,7433825,1),c%2===0&&t(l*1.04,.732-.072*c,.302+.092*c,.019,.337,.019,11765832);for(let c=0;c<5;c++)t(1.038*l,.79,.223-c*.391,.021,.347,.021,11765832);for(let c of[.838,.962])t(1.038*l,c,-.556,.019,.018,1.572,11765832),e([l*1.038,c,.211],[l*1.038,c-.419,.792],.011,11765832);for(let c of[-1.26,-.558,.147])t(l*1.115,.388,c,.06,.426,.05,3750713,1);for(let c of[-.602,.775]){let u=1.086*l;e([l*1.391,2.382,c],[u,2.382,c],.021,3750713),e([u,2.382,c],[u,2.201,c],.012,3750713),i(u,2.177,c,.106,.093,3750713,.043,12,1),r(u,2.123,c,.139,.033,.137,16770235)}for(let c of[.991,1.432]){i(l*1.132,.352,c,.095,.308,l>0?8536621:4741718,.095,14,1);for(let u of[.229,.36,.492])i(l*1.132,u,c,.102,.02,3750713,.102,14,1)}t(1.526*l,2.699,.164,.179,.147,.832,3750713,1);for(let c=0;c<4;c++)t(l*1.529,2.683,-.119+.186*c,.214,.079,.101,7433825,1)}t(-1.545,1.63,1.53,.405,.219,.041,16777215,17);for(let l of ci)t(1.555+.113*l,1.39,1.59,.021,2.455,.031,7433825,1),e([-1.76,.491,l*.751],[-1.76,2.575,l*.751],.041,3750713);for(let l=0;l<17;l++)t(1.555,.257+l*.138,1.59,.237,.021,.026,7433825,1);for(let l of[-.073,.387]){for(let f of[2.584,2.951])t(0,f,l,3.281,.079,.127,15328219,24),t(0,f+.047,l,3.326,.023,.169,14734785,24);for(let f=0;f<12;f++){let c=-1.49+f*.27;t(c,2.769,l,.053,.451,.061,15328219,24,[0,0,f%2?-.644:.644]),t(c-.135,f%2?2.584:2.951,l+.068,.114,.123,.02,15328219,24);for(let u of ci)t(c-.135+u*.034,f%2?2.58:2.947,l+.082,.018,.024,.015,3750713)}}for(let l=0;l<8;l++)t(l*.432-1.512,2.564,.159,.051,.051,.478,3750713,1);for(let[l,f]of[["car",l5],["line",c5],["block",f5],["load",u5]]){let c="bridge:"+l;a(s,c,o(c,f),.68,l==="car"?3.017:l==="line"?3.13:1.855,.157)}return s.getObjectByName("bridge:load").visible=!1,s.getObjectByName("bridge:line").scale.y=3.13-1.855,!0}var Pr=[-1,1],Hi=6776673,Lr=6248522,xn=3224374,h5=2369318;var r3=10371379,s1=9472638;var gh=6579271,yh=13027516,o1=[[-.531,3.132,-.569],[.436,3.51,-.569]];function xh({rod:n},t,e,i){for(let r=1;r<t.length;r++)n(t[r-1],t[r],e,i,e,13,10)}function d5({tube:n,box:t}){for(let e=0;e<9;e++){let i=2*Math.PI*e/9;t(Math.cos(i)*.143,0,Math.sin(i)*.143,.223,.038,.073,Hi,13,[.32,-i,0,"YXZ"])}n(0,0,0,.063,.09,xn,.059,12,13)}function s3(n){let{box:t,tube:e,rod:i,ring:r,led:s,mount:o,forge:a,group:l}=n;t(0,.216,0,2.237,.224,2.113,s1,10),t(-.127,.747,.324,1.735,.875,1.061,10986392,11),t(-.127,.481,.344,1.779,.36,1.083,12366758,12),t(-.126,1.201,.323,1.789,.079,1.121,Lr,13);for(let f of Pr){let c=-.139+f*.421;t(c,1.298,.314,.751,.16,.848,8947841,11),e(c,1.409,.287,.333,.128,xn,.31,28,13),r(c,1.473,.287,.292,.021,Hi),e(c,1.469,.287,.277,.015,1185559,.277,24),o(l,"rotor",a("exhaust-blades",d5),c,1.501,.287);for(let u=0;u<3;u++)r(c,1.541,.287,.115+.074*u,.009,xn);for(let u=0;u<2;u++)t(c,1.548,.287,u?.568:.014,.013,u?.014:.568,xn);t(c,.953,.876,.731,.221,.041,2108464);for(let u=0;u<5;u++)t(c-.346+u*.172,.945,.902,.016,.275,.018,Lr),(u===0&&f<0||u===2)&&t(c-.262+u*.172,.956,.906,.136,.193,.012,9994339,13);t(c,.902,.905,.727,.018,.021,Hi)}for(let[f,c,u]of o1){e(f,.894,u,.371,1.338,s1,.31,24,10),e(f,1.422,u,.326,.154,xn,.326,26,13);let h=(c-1.48)/6;for(let d=0;d<6;d++){let p=.256-d*.014;e(f,1.48+h*(d+.5),u,p,h+.002,d===5?8468013:d===3?r3:d===1?11445652:yh,p-.014,32,10),r(f,1.48+h*d,u,p,.012,Lr)}r(f,c,u,.173,.026,xn),e(f,c-.02,u,.176,.064,1513239,.16,28,13);for(let d of[1.734,c-.513]){e(f,d,u,.324,.048,Lr,.324,28,13),r(f,d+.157,u,.314,.012,xn);for(let p=0;p<10;p++){let m=p*Math.PI*.2;t(f+.314*Math.cos(m),d+.078,u+.314*Math.sin(m),.018,.163,.018,Lr)}}for(let d of Pr)i([f+d*.073,.417,u+.323],[f+d*.073,c+.057,u+.251],.012,xn);for(let d=0;d<22;d++){let p=d/21;t(f,.442+p*(c-.407),u+.328-p*.071,.167,.016,.022,Hi)}xh(n,[[f,.923,u],[f,.96,.18],[f,1.299,.275]],.107,Hi)}for(let f=0;f<3;f++){let c=f*.367-.316;t(.904,.657,c,.302,.649,.331,5529696,11);for(let u=0;u<4;u++)t(1.067,.649,c+(u-1.5)*.069,.072,.498,.032,xn,13);e(.904,1.087,c,.048,.285,3618605,.041,10,13);for(let u=0;u<4;u++)e(.904,1.033+u*.049,c,.077,.026,9864033,.059,10,11);xh(n,[[.905,1.239,c],[.904,1.367,c],[.773,1.401,c],[.62,1.282,.332]],.017,xn)}for(let f=0;f<2;f++)xh(n,[[1.039,.387,.901],[1.039,.688+f*.091,.901],[.968,.759+f*.091,.901],[.401,.759+f*.091,.901],[.401,.751,.757]],.033,f?11565640:Lr);return t(-.652,.583,.906,.427,.535,.041,xn,11),s(-.649,.85,.936,.223,.037,.043,16767900),t(.006,.53,.907,.615,.21,.014,yh,15),!0}function p5(n,t,e,i,r){let{box:s,rod:o,led:a}=n,l=(r-i)/6;for(let f of Pr)for(let c of Pr){o([t+f*.166,i,e+.166*c],[t+f*.082,r,e+.082*c],.018,Hi,.015,13);for(let u=0;u<6;u++){let h=.166-.014*u,d=i+u*l;o([t+f*h,d,e+c*h],[t+(c>0?1:-1)*f*(h-.014),d+l,e+(c>0?-1:1)*c*(h-.014)],.012,Lr,.012,13,5)}}for(let f=0;f<3;f++)s(t,r-.13-f*.17,e,.512,.037,.037,f===1?r3:Hi,13);o([t,r-.4,e],[t,r+.443,e],.026,xn,.012),a(t,r+.461,e,.061,.068,.062,16737861)}function o3(n){let{box:t,tube:e,rod:i,ring:r,mount:s,group:o,dish:a,led:l}=n,f=$e(n);t(0,.226,0,3.51,.269,3.096,s1,10);for(let c of Pr){for(let u=0;u<5;u++){let h=u*.651-1.28;i([h,.476,c*1.118],[h,.476,c*1.391],.316,h5,.315,13,18),i([h,.476,c*1.39],[h,.476,c*1.405],.148,Lr,.136,13,12)}for(let u of Pr){let h=1.477*u;i([h,.913,1.069*c],[h,.301,1.65*c],.082,Lr,.068,13,10),e(h,.22,1.648*c,.169,.178,xn,.152,12,13),t(h,.143,1.648*c,.426,.073,.427,Hi,11),t(h,.876,1.294*c,.248,.239,.251,xn,11)}for(let u=0;u<6;u++)t(-1.362+u*.531,.874,c*1.322,.515,.49,.123,u%2?gh:5592900,11,[.139*c,0,0])}t(0,.973,0,3.183,.957,2.587,gh,11),t(.118,1.472,0,3.121,.112,2.413,xn,13);for(let c=0;c<11;c++)t(1.622,1.097,-.916+c*.171,.098,.598,.061,Hi,13);t(1.619,.548,0,.126,.147,2.527,xn,13);for(let c of Pr)l(1.702,.765,c*.907,.08,.076,.292,16772553);f([[-1.224,1.47],[1.116,1.47],[1.27,2.193],[-1.344,2.193]],-.261,1.591,5726293,11);for(let c of Pr){t(-.037,1.966,-.259+c*.806,2.476,.361,.041,2306618,13);for(let u=0;u<9;u++)t(-1.211+u*.29,1.967,-.259+c*.842,.037,.419,.048,xn,13),(u===2||u===5)&&t(-1.062+u*.29,1.93,-.259+c*.833,.24,.218,.026,11183766,11);t(-.041,2.189,-.26+c*.937,2.749,.054,.223,Lr,11,[c*.209,0,0]),t(-.064+1.254*c,1.957,-.263,.042,.335,1.542,2569527,13,[0,0,-.19*c]);for(let u=0;u<5;u++)t(-.064+1.267*c,1.957,-.98+u*.359,.065,.41,.038,xn,13,[0,0,-.19*c])}t(-.044,2.244,-.266,2.723,.119,1.926,gh,11),p5(n,-1.108,-.859,2.262,3.557),s(o,"radar",a(),.129,2.309,-.23,1.124);for(let c of Pr){let u=c*.994;t(u,2.389,.218,.457,.211,.642,Hi,11);for(let h=0;h<8;h++)t(u,2.502,-.039+.072*h,.372,.023,.039,xn,13)}t(.362,1.136,1.346,1.076,.944,.169,xn,11);for(let c=0;c<11;c++)t(.359,.762+c*.067,1.439,.844,.04,.026,Lr,13);t(.366,1.618,1.321,1.279,.078,.628,gh,11,[-.197,0,0]),l(.359,1.517,1.492,.436,.042,.048,16767639),t(-.716,1.029,1.409,.842,.369,.028,yh,14);for(let c=0;c<5;c++)t(.361,.641-c*.109,1.516+c*.125,.924,.109,.141,Hi,13);for(let c of Pr)i([.368+c*.493,.976,1.531],[.368+c*.493,.479,2.053],.022,xn);return!0}function a3(n){let{box:t,rod:e,tube:i}=n;for(let r of Pr){let s=r*1.304;i(s,.536,.327,.099,.837,Hi,.102,16,13);for(let o=0;o<3;o++){let a=.407+o*.293;xh(n,[[r*.671,a,1.141],[s*.98,a,1.141],[s,a+.085,1.05],[s,a+.081,-.518],[r*.827,a+.081,-.518]],.045,o===1?8930862:Hi)}t(r*.84,.646,1.239,.496,.217,.019,yh,16)}}var Dr=4540487,m5=1711387,l3=6710348,c3=7694677,a1=9012346,l1=3685171,c1=[-1,1];function f3(n,t){if(n!=="camp"&&n!=="tower")return!1;let{put:e,box:i,rod:r,led:s,tube:o,forge:a,mount:l,group:f}=t,c=oe(141);function u(g,y,v,M){let T=new xi(.5,10,7),S=T.attributes.position,_=b=>Math.sign(b)*Math.pow(Math.abs(b)*2,.56)*.5;for(let b=0;b<S.count;b++)S.setXYZ(b,_(S.getX(b)),_(S.getY(b))+.035*Math.sin(S.getX(b)*9),_(S.getZ(b)));T.computeVertexNormals(),e(T,g,y,v,.402,.169,.259,c()<.7?c3:l3,[c()*.085,M+c()*.09,c()*.079],7)}function h(g,y,v){for(let M=0;M<7;M++)e(new jn(1,0),g+c()*.21-.1,y+c()*.07,v+c()*.21-.1,.062,.032+c()*.041,.087,[8420935,6783038,5465142,9538386][Math.floor(c()*4)],[c()*.41,c()*5,c()],0)}if(n==="tower"){o(0,.526,0,1.003,.851,a1,.873,36,10),o(0,1.119,0,.82,.421,m5,.82,36,1),o(0,1.411,0,.967,.224,a1,.923,36,10),o(0,1.536,0,.804,.068,l1,.79,28,1);let g=a("coast:slit",({box:y,rod:v})=>{for(let M=2;M<=22;M++){let T=M*Math.PI/12;y(.823*Math.cos(T),0,.823*Math.sin(T),.101,.395,.222,M%4?l1:Dr,1,[0,-T,0])}for(let M of c1){y(.823,0,.139*M,.232,.248,.203,Dr,1);for(let[T,S,_]of[[.885,1.248,.084],[1.249,1.555,.051],[1.555,1.697,.07],[1.698,1.709,.047]])v([T,0,.139*M],[S,0,.139*M],_,T>1.69?921102:2698026,_,1,14)}});l(f,"turret",g,0,1.121,0);for(let y=0;y<4;y++){let v=[1.008,.977,.779,.748][y],M=y<2?16:12;for(let T=0;T<M;T++){let S=(T+y*.5)*Math.PI*2/M,_=v*Math.cos(S),b=v*Math.sin(S);(T!==2||y%2===0)&&u(_,[.254,.403,1.595,1.733][y],b,-S+1.571),y===2&&T%3!==0&&h(_,1.749,b)}}return r([-.436,1.503,-.24],[-.436,2.474,-.24],.024,Dr,.009),!0}let d=$e(t),p=(g,y)=>[g*Math.cos(y*Math.PI/32),.42+g*Math.sin(y*Math.PI/32)],m=g=>Array.from({length:33},(y,v)=>p(g,v)),x=g=>[...m(g),...m(g-.065).reverse()];d(x(1.142),-.143,2.316,5658949,0),d([[-1.08,.17],[1.08,.17],...m(1.08)],-1.235,.117,Dr,1),d([[-1.087,.17],[-.469,.17],[-.469,1.113],[.469,1.113],[.469,.17],[1.087,.17],...m(1.087)],.954,.104,l3,0);for(let g=0;g<20;g++)d(x(1.169),-1.238+.117*g,.037,g%5?7566179:Dr,1,.006);i(0,.18,-.037,2.36,.122,2.607,a1,10),i(0,.257,.248,.904,.039,1.986,Dr,1),i(0,.684,-.55,1.764,.902,.077,6570790,1),s(.286,.989,-.209,.083,.171,.084,16760436),i(0,.269,.208,.832,.018,1.144,7753775,1);for(let g of c1){i(g*1.105,.361,-.119,.126,.415,2.303,l1,1),i(g*.477,.667,1.04,.06,.934,.091,Dr,1),i(g*.687,.672,1.16,.446,.871,.052,3422254,1,[0,-.51*g,0]);for(let y=0;y<7;y++)i(g*.687,.324+y*.115,1.182,.417,.025,.027,Dr,1,[0,-.51*g,0]);for(let y=0;y<6;y++)for(let v=0;v<2;v++)u(g*1.146,.305+v*.148,y*.387-1.154+v*.131,1.571);for(let y=0;y<3;y++)for(let v=0;v<2;v++)u(g*(.801+.397*v+.056*(y%2)),.288+y*.147,1.336+.026*v,.131*g);for(let y=0;y<2;y++){i(g*.645,.487+y*.411,-.128,.316,.067,.607,c3,7);for(let v of c1)r([g*(.522+.251*y),.27,-.128+v*.297],[g*(.522+.251*y),1.21,-.128+v*.297],.024,Dr)}s(g*.409,.967,.521,.073,.127,.067,16760436)}i(0,1.152,1.073,1.122,.076,.261,Dr,1),s(0,1.104,1.096,.397,.034,.088,16761988),i(0,1.345,1.029,.275,.056,.021,14801340),i(0,1.345,1.029,.056,.263,.021,14801340),r([-.992,.213,-.846],[-.992,2.216,-.846],.026,Dr,.011);for(let g=0;g<75;g++){let y=c()*Math.PI,v=c()*2.264-1.202;Math.sin(y*4+v*3)<-.21||h(1.174*Math.cos(y),.436+1.174*Math.sin(y),v)}return!0}var An=2238765,un=7436413;var _h=12633018,g5=11282972,A0=2507605,Rs=15199469,rs=5695487,x5=6777175,sr=[-1,1],y5=Math.PI;function ss(n,t){for(let e=0;e<n;e++){let i=e*2*y5/n;t(Math.cos(i),Math.sin(i),i,e)}}function u3(n,t,e){let{box:i,pad:r,led:s,tube:o,ring:a,rod:l,group:f,forge:c,mount:u,dish:h}=e;if(n==="hq")return o3(e);if(n==="grid")return s3(e);if(f3(n,e))return!0;if(n==="mine"){a3(e),r(0,.29,0,2.82,.39,2.48,7630696,10);for(let p of sr){let m=p*.604;o(m,1.37,-.22,.584,2.14,p<0?9457461:11578275,.584,32,11),o(m,2.565,-.22,.591,.34,An,.235,32,1),o(m,2.768,-.22,.227,.124,8409656,.227,16,1);for(let x=0;x<6;x++)a(m,.476+x*.373,-.22,.588,.037,x===4?10045490:An);ss(12,(x,g,y,v)=>{let M=m+x*.586,T=-.22+g*.586;i(M,1.37,T,.045,2.05,.043,un,1),v<6&&i(M,1.76,T,.02,.228,.19,8409656,0,[0,-y,0])});for(let x of sr)i(m+.123*x,1.49,.412,.023,2.18,.042,_h);for(let x=0;x<15;x++)i(m,.482+.137*x,.418,.256,.029,.021,un);i(p*.856,.686,.879,.468,.762,.691,x5,1),s(p*.857,.896,1.241,.181,.096,.034,16757060),l([p*1.216,.29,.64],[p*1.214,2.802,.64],.065,un)}for(let p of[-.54,.068]){i(0,2.901,p,2.69,.059,.075,8409656),i(0,3.227,p,2.69,.036,.045,8409656);for(let m=-6;m<=6;m++)i(m*.216,3.051,p,.034,.34,.035,An)}i(0,2.87,-.24,2.73,.076,.621,un,1);for(let p=0;p<18;p++){let m=p/17;i(0,.31+1.13*m,1.519-.97*m,.948,.105,.113,An,1,[.88,0,0]),p%3===0&&i(0,.36+1.13*m,1.568-.97*m,1.02,.077,.076,8409656)}for(let p of sr)l([p*.52,.367,1.59],[p*.52,1.551,.53],.063,un);return!0}if(n==="tech"){r(0,.54,0,2.41,.84,2.09,A0,11),r(.341,.868,.22,1.24,.68,1.63,un,1);for(let d of sr){for(let p of sr)l([d*.804,.754,p*.716],[d*.474,2.43,p*.397],.116,un),l([d*.771,.843,p*.715],[-d*.43,2.34,p*.399],.04,An);i(.37+d*.616,.879,.614,.041,.421,.644,An,1),i(-.87,.942,.57*d,.496,.416,.771,4540745,1)}o(0,2.41,0,.919,.184,un,.94,12,0),a(0,2.499,0,.929,.041,_h),o(0,1.589,0,.481,1.71,A0,.322,16,1);for(let d=0;d<7;d++)s(-.687+d*.224,.817,1.057,.151,.139,.04,16757058);return u(f,"radar",h(),0,2.519,0,1.68),!0}return n==="plant"?i3(e):!1}function h3(n,t,e){let{box:i,pad:r,led:s,tube:o,ball:a,ring:l,rod:f,group:c,forge:u,mount:h}=e;if(n==="grid"||n==="tower"){let d=n==="tower",p=d?2.83:2.123,m=d?.281:.612;o(0,.384,0,t,.511,Rs,t*.855,12,2),o(0,p/2+.39,0,m,p,A0,m*.879,24,1);for(let x=0;x<5;x++){let g=.846+(p-.616)*x*.247;l(0,g,0,m*1.07,.096,un),l(0,g+.076,0,m*1.096,.036,rs,void 0,!0)}if(ss(d?3:6,(x,g,y,v)=>{let M=d?.673:2.05;i(t*.72*x,.498+M*.46,t*.72*g,.24,M,.31,Rs,2,[0,-y,-.086]),s(t*.88*x,.47+M*.46,t*.88*g,.04,M*.57,.058,rs),d&&f([.74*x,.733,.74*g],[.28*x,1.557,.28*g],.069,un)}),d){let x=u("coil",({ring:g,ball:y,rod:v})=>{y(0,0,0,.392,.411,.38,rs,-2);for(let M of sr)g(0,0,0,.53,.051,Rs,[1.031,M*.495,0]);ss(6,(M,T)=>v([M*.286,0,T*.286],[M*.614,.134,T*.614],.053,un,.026))});h(c,"radar",x,0,p+.572,0)}else o(0,p+.439,0,.81,.108,Rs,.737,24,2),l(0,p+.511,0,.536,.057,rs,void 0,!0),o(0,p+.528,0,.406,.077,A0,.406,24,1);return!0}if(n==="camp"||n==="air"){let d=n==="air";if(o(0,.39,0,t*.993,.461,un,t,8,1),o(0,.669,0,t*.97,.16,Rs,t*.91,8,2),o(0,.774,0,t*.804,.074,An,t*.804,24,0),l(0,.825,0,t*.645,.023,rs,void 0,!0),ss(8,(p,m,x,g)=>{i(p*t*.942,.63,m*t*.942,.2,.421,.439,Rs,2,[0,-x,0]),s(p*t*.965,.861,m*t*.965,.16,.021,.281,rs)}),d){for(let p of sr)i(.418*p,.828,0,.154,.032,1.153,_h),i(p*.855,1.016,-1.054,.65,.56,.76,Rs,2),i(p*.855,1.076,-1.054,.67,.177,.79,A0),s(p*.855,1.334,-1.054,.379,.033,.114,rs);i(0,.828,0,.839,.028,.147,_h)}else{for(let p of sr)f([p*.82,.82,0],[p*1.026,1.49,-.071],.178,Rs,.139,2,12),f([p*1.026,1.49,-.071],[p*.49,1.833,-.146],.139,un,.069,1,12),a(p,1.48,0,.316,.341,.32,An),f([p*.49,1.833,-.146],[p*.35,1.246,.041],.057,rs,.005,-2,8);l(0,2.154,0,.818,.142,Rs),l(0,2.079,0,.768,.079,rs,void 0,!0);for(let p of sr)f([.555*p,.699,-.816],[.555*p,2.213,-.627],.092,un);o(0,1.28,0,.189,.716,A0,.268,14,2),a(0,1.763,0,.329,.355,.32,rs,-2)}return!0}return!1}function d3(n,t,e){if(n==="hq")return!1;let{tube:i,ring:r,rod:s,box:o,ball:a}=e,l=oe(173+n.length),f=9053986,c=16732694,u=12626822,h=n==="pit",d=n==="choir";if(i(0,.14,0,1.14*t,.28,An,.88*t,15,1),ss(21,(p,m,x,g)=>{let y=t*(1.12+l()*.47),v=[p*y,.075,m*y],M=.042;for(let S=0;S<4;S++){let _=x+.43*Math.sin(g+S*.82),b=(S+1)**2*.038*(.55+l());y*=.73;let E=[Math.cos(_)*y,b,Math.sin(_)*y];s(v,E,M,g%6?f:An,M*1.58,3),g%4===0&&s([v[0],v[1]+M,v[2]],[E[0],E[1]+M*1.5,E[2]],M*.165,c,M*.2,-2),M*=1.58,v=E}let T=.32+l()*.32;a(.86*t*p,T*.8,.86*t*m,.48,T,.43,f,3),h&&(s([p*t*.84,T,m*t*.84],[p*t*.63,.69+l()*.42,m*t*.63],.107,u,.012),a(p*t*.52,.47+l()*.18,m*t*.52,.21,.17,.19,c,-2))}),h)i(0,.46,0,t*.73,.11,An,t*.69,24,3),r(0,.54,0,t*.47,.036,c,void 0,!0),ss(9,(p,m,x,g)=>{let y=l()*.5,v=.48+l()*.21;a(p*y,v,m*y,.338,.481,.31,f,3),a(p*y+.092,v+.108,m*y+.085,.13,.22,.14,c,-2)}),a(0,.75,0,t*.72,.27,t*.72,An,1),r(0,.94,0,t*.68,.13,f),ss(12,(p,m)=>{s([p*t*.64,.96,m*t*.64],[p*t*.38,.62,m*t*.38],.12,u,.012)});else if(n==="forge")a(0,.95,0,t*.58,1.15,t*.58,f,3),a(0,1.4,0,t*.34,.74,t*.34,c,-2),ss(7,(p,m)=>{a(p*t*.68,.62,m*t*.68,.38,.67,.38,f,3),a(p*t*.68,.95,m*t*.68,.19,.37,.19,c,-2),s([p*t*.95,.15,m*t*.95],[p*t*.48,1.32,m*t*.48],.12,u,.03)});else if(d){o(0,.51,0,1.33,.77,1.33,un,1);for(let p of sr)for(let m of sr)for(let x=0;x<5;x++){let g=.576-x*.075,y=.82+x*.441,v=g-.075,M=[p*g,y,m*g];s(M,[p*v,y+.441,m*v],.059,un,.045,1),s(M,[p*v,y+.441,-m*v],.024,An),s(M,[-p*v,y+.441,m*v],.028,An),s(M,[p*g,y,-m*g],.023,un)}i(0,1.87,0,.323,2.64,f,.12,12,3);for(let p=0;p<23;p++){let m=.68+p*.104,x=.59-p*.013,g=p*.446,y=[Math.cos(g)*x,m,Math.sin(g)*x];s(y,[Math.cos(g+.46)*x,m+.111,Math.sin(g+.46)*x],.098,f,.1,3),a(...y,.097,.161,.142,c,-2)}i(0,3.15,0,.451,.22,un,.431,14,1),ss(4,(p,m,x,g)=>{let y=3.14+g%2*.39,v=M=>[p*M,y+.15*M,m*M];s(v(0),v(.863),.089,un,.355,1,24),s(v(.853),v(.879),.31,An,.31,-1,24),s(v(.881),v(.915),.173,c,.117,-2,16)}),s([0,3.14,0],[0,4.05,0],.091,un,.029),a(0,4.048,0,.128,.128,.128,c,-2)}else{i(0,.93,0,1.051,1.476,un,.712,24,1),i(0,2.05,0,.712,.788,7357753,.899,24,0),i(0,2.453,0,.844,.047,An,.851),r(0,2.43,0,.893,.083,An),r(0,2.467,0,.694,.065,c,void 0,!0),ss(13,(p,m,x,g)=>{s([p*1.067,.36,m*1.067],[p*.718,1.72,m*.718],.073,An,.053,1),s([p*.718,1.72,m*.718],[p*.87,2.44,m*.87],.049,An,.062,1);let y=l()*1.18+.71,v=1.203-y*.209;a(p*v,y,m*v,.48,.76,.49,f,3),a(p*(v+.185),y,m*(v+.185),.184,.39,.18,c,-2),g%2&&s([p*.69,2.46,m*.69],[p*.87,2.68+l()*.711,m*.87],.146,f,.024,3)});for(let p of sr){i(p*.996,1.842,-.757,.183,2.66,un,.166,18,1);for(let m=0;m<6;m++)r(p*.996,1.19+m*.354,-.757,.191,.04,m===5?g5:An)}}return!0}function gc(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new He;l.morphTargetsRelative=a;let f=0;for(let c=0;c<n.length;++c){let u=n[c],h=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,p,c),f+=p}}if(e){let c=0,u=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=n[h].attributes.position.count}l.setIndex(u)}for(let c in s){let u=p3(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<u;++h){let d=[];for(let m=0;m<o[c].length;++m)d.push(o[c][m][h]);let p=p3(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function p3(n){let t,e,i,r=-1,s=0;for(let f=0;f<n.length;++f){let c=n[f];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Jn:c.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let o=new t(s),a=new In(o,e,i),l=0;for(let f=0;f<n.length;++f){let c=n[f];if(c.isInterleavedBufferAttribute){let u=l/e;for(let h=0,d=c.count;h<d;h++)for(let p=0;p<e;p++){let m=c.getComponent(h,p);a.setComponent(h+u,p,m)}}else o.set(c.array,l);l+=c.count*e}return r!==void 0&&(a.gpuType=r),a}var _5=new Float64Array(1),u7=new Int32Array(_5.buffer);var xc=new N;function or(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;xc.copy(t),xc[i]=0,xc.normalize();let f=.5*o/(o+a),c=1-xc.angleTo(n)/l;return Math.sign(xc[e])===1?c*f:a/(o+a)+f+f*(1-c)}var vh=class n extends mi{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,f=new N,c=new N(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new N,x=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),f.copy(l),f.x-=Math.sign(f.x)*x,f.y-=Math.sign(f.y)*x,f.z-=Math.sign(f.z)*x,f.normalize(),u[g+0]=c.x*Math.sign(l.x)+f.x*s,u[g+1]=c.y*Math.sign(l.y)+f.y*s,u[g+2]=c.z*Math.sign(l.z)+f.z*s,h[g+0]=f.x,h[g+1]=f.y,h[g+2]=f.z,Math.floor(g/p)){case 0:m.set(1,0,0),d[y+0]=or(m,f,"z","y",s,i),d[y+1]=1-or(m,f,"y","z",s,e);break;case 1:m.set(-1,0,0),d[y+0]=1-or(m,f,"z","y",s,i),d[y+1]=1-or(m,f,"y","z",s,e);break;case 2:m.set(0,1,0),d[y+0]=1-or(m,f,"x","z",s,t),d[y+1]=or(m,f,"z","x",s,i);break;case 3:m.set(0,-1,0),d[y+0]=1-or(m,f,"x","z",s,t),d[y+1]=1-or(m,f,"z","x",s,i);break;case 4:m.set(0,0,1),d[y+0]=1-or(m,f,"x","y",s,t),d[y+1]=1-or(m,f,"y","x",s,e);break;case 5:m.set(0,0,-1),d[y+0]=or(m,f,"x","y",s,t),d[y+1]=1-or(m,f,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var m3=n=>new Ht(n),Ie=2238250,kt=4475211,jt=8818320,Cs=1128008,Wi=13292502,ar=15196102,ra=11805464,_c=16739098,ho=4717311,ti=12877860,u1=1513756,Sh=[7566679,13753313,7810095],bh=[16758571,3537663,16726804],na,_3,v3,f1=new Map;function M3(n,t,e,i,r,s,o,a){let l=document.createElement("canvas"),f=window.smallFront?.5:1;l.width=4096*f,l.height=2048*f;let c=l.getContext("2d");c.scale(f,f);for(let x=0;x<4;x++)c.drawImage(o,x%2*512,Math.floor(x/2)*512,512,512,x*512,0,512,512);for(let x=0;x<3;x++)c.drawImage(a,x%2*512,Math.floor(x/2)*512,512,512,2048+x*512,0,512,512);let u=oe(182);for(let[x,[g,y]]of[["港 区 急 诊","#29565b"],["EVAC   02","#a4462a"],["南 岸 油 站","#8e4628"],["WARD   C","#24595b"]].entries()){c.save(),c.translate(3584,x*128),c.fillStyle=y,c.fillRect(0,0,512,128),c.fillStyle="#eee4c8",c.font="bold 81px system-ui",c.textAlign="center",c.fillText(g,256,93,445);for(let v of[9,117])c.fillRect(8,v,496,3);for(let v=0;v<1357;v++)c.fillStyle=v%2?"#241c16a8":"#cd996e83",c.fillRect(u()*512,u()*128,u()*5,u()**7*19);c.restore()}c.translate(0,512),c.fillStyle="white",c.fillRect(0,0,1536,1536),c.drawImage(n,0,0,1536,1536),c.drawImage(e,1536,0,1536,1536),c.drawImage(i,3072,0,1024,512),c.drawImage(r,3072,512,1024,768);let h=oe(119);for(let[x,g]of["HQ 07","GT–2","ORE","BAY 3","W–07","E–04","S–12","P 04"].entries()){c.save(),c.translate(3072+x%4*256,1280+Math.floor(x/4)*128),c.fillStyle=["#464e3f","#333e43","#504a41","#823927"][x%4],c.fillRect(0,0,256,128),c.fillStyle="#dad8bd",c.font="900 76px monospace",c.textAlign="center",c.fillText(g,128,92,224),c.fillRect(0,11,256,5),c.fillRect(0,111,256,5),c.fillStyle="#28272689";for(let y=0;y<704;y++)c.fillRect(h()*253,h()*126,h()*6,h()*2);c.restore()}c.fillStyle="#fff",c.fillRect(0,0,16,16);let d=new pi(l);d.colorSpace=ln,d.anisotropy=8,d.repeat.y=.75,na=new Sn({map:d,vertexColors:!0,metalness:.19,roughness:.73});let p=d.clone();p.colorSpace=Bi,p.needsUpdate=!0,na.bumpMap=p,na.bumpScale=.026,na.metalness=.32,na.roughness=.63;let m=new dn(t);m.wrapS=m.wrapT=Hs,m.anisotropy=4,m.needsUpdate=!0,na.onBeforeCompile=x=>{x.uniforms.gritMap={value:m},x.vertexShader=`varying vec3 rawP; varying vec3 rawN; varying float clothMat;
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
    roughnessFactor=clamp(.61+.33*muddy-.24*chip+.16*(wearNoise-.4),.31,.93);roughnessFactor=mix(roughnessFactor,.87,clothMat);
    `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-.92*clothMat;`).replace("#include <opaque_fragment>",`
 #ifdef USE_SKINNING
 float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.25);
 outgoingLight=outgoingLight*1.115 + vec3(.096,.109,.126)*edgeLight*(.62+.38*normal.y);
 #endif
 #include <opaque_fragment>
 `)},v3=xx(s),_3=new Zn({vertexColors:!0})}function ve(n,t){if(f1.has(n))return f1.get(n);let e=/^(gun)?0(tank|arty)$|^track:/.test(n),i=[[],[]];function r(d,p,m,x,g,y,v,M,T=[0,0,0],S=-1){d.index&&(d=d.toNonIndexed()),d.scale(g,y,v).applyMatrix4(new ne().makeRotationFromEuler(new Qi(...T))).translate(p,m,x);let _=m3(M),b=[],E=d.attributes.uv;if(e&&S!==-2){let w=S===7?2:S===0?0:1,A=new Float32Array(E.count*2);for(let R=0;R<E.count;R++)A[R*2]=w,A[R*2+1]=+!n.startsWith("gun");d.setAttribute("armour",new In(A,2)),S=-1}S===0&&/^(mobile|portCrane|0plant|0tank|gun0tank|gun0arty|0arty|0truck)$/.test(n)&&(S=11),S===1&&/^(arms0|helmet:|field:|0|gun0|truck:|port|ruin:|mobile|coast:)/.test(n)&&(S=13),S>=29?_.multiplyScalar(1.65):S>=22?_.multiplyScalar([1.58,1.55,1.69,1.64,1.05,1.06,1.15][S-22]):S>=14?_.multiplyScalar(2.05):S>=10?_.multiplyScalar([3.06,2.29,3.01,5.18][S-10]):S>=8?_.multiplyScalar(S===8?.78:.88):S>=0&&_.multiplyScalar(S>=4?[5.32,3.28,2.19,5.07][S-4]:S===0?2.2:S===1?1.95:S===3?1.7:1.15),S===3&&_.copy(m3(16767169)).multiplyScalar(1.65);for(let w=0;w<E.count;w++){let A=d.attributes.color;A?b.push(_.r*A.getX(w),_.g*A.getY(w),_.b*A.getZ(w)):b.push(_.r,_.g,_.b),S>=29?E.setXY(w,(7+.012+.976*E.getX(w))/8,1+(32-S+.026+.948*E.getY(w))/12):S>=22?E.setXY(w,(S-22+.012+.976*E.getX(w))/8,1+(.012+.976*E.getY(w))/3):S>=14?E.setXY(w,.75+((S-14)%4+.012+.976*E.getX(w))/16,((S<18?1:0)+.012+.976*E.getY(w))/12):S>=10?E.setXY(w,.75+(S%2+.012+.976*E.getX(w))/8,1/6+((S<12?1:0)+.012+.976*E.getY(w))/4):S>=8?E.setXY(w,.75+(S-8+E.getX(w))*.125,2/3+E.getY(w)/3):S>=0?E.setXY(w,((S>=4?.5:0)+.01+S%2*.25+E.getX(w)*.23)*.75,.02+(1-Math.floor(S%4/2))*.5+E.getY(w)*.46):E.setXY(w,S===-3?.003:.002,.996)}d.setAttribute("color",new Xt(b,3)),i[+(S===-2)].push(d)}let s=(d,p,m,x,g,y,v,M=-1,T)=>r(new mi,d,p,m,x,g,y,v,T,M),o=(d,p,m,x,g,y,v,M=0)=>r(new vh(x,g,y,2,Math.min(x,g,y)*.19),d,p,m,1,1,1,v,void 0,M),a=(d,p,m,x,g,y,v=x,M=24,T=-1,S)=>r(new gi(v,x,g,M),d,p,m,1,1,1,y,S,T),l=(d,p,m,x,g,y,v,M=-1)=>r(new xi(.5,16,12),d,p,m,x,g,y,v,void 0,M),f=(d,p,m,x,g,y,v=[Math.PI/2,0,0],M=!1)=>r(new Ms(x,g,8,36),d,p,m,1,1,1,y,v,M?-2:-1);function c(d,p,m,x,g=m,y=-1,v=7){let M=new N(...d),T=new N(...p),S=M.clone().lerp(T,.5),_=new gi(g,m,M.distanceTo(T),v);_.applyQuaternion(new di().setFromUnitVectors(new N(0,1,0),T.sub(M).normalize())),r(_,S.x,S.y,S.z,1,1,1,x,void 0,y)}let u=(d,p,m,x,g,y,v)=>s(d,p,m,x,g,y,v,-2),h=new bn;t({box:s,pad:o,ball:l,tube:a,rod:c,ring:f,led:u,put:r,group:h});for(let d=0;d<2;d++)if(i[d].length){let p=new ge(gc(i[d]),d?_3:e?v3:na);if(mt[n]?.house){let m=0;p.geometry.userData.segments=i[d].map(x=>m+=x.attributes.position.count)}p.castShadow=!d,p.receiveShadow=!d,h.add(p)}return f1.set(n,h),h}var ie=[-1,1];function Xe(n,t,e,i,r,s,o=1){let a=e.clone();a.name=t,a.position.set(i,r,s),a.scale.setScalar(o),n.add(a)}function yc(){return ve("dish",({put:n,box:t,tube:e,rod:i,ball:r,ring:s,led:o})=>{e(0,.131,0,.277,.219,kt,.18,16,1);for(let h of ie)i([0,.155,.122*h],[.047,.524,.25*h],.077,jt);let a=1.04,l=(h,d)=>[.06+h*Math.cos(a)+d*Math.sin(a),.676-h*Math.sin(a)+d*Math.cos(a),0],f=new vr(Array.from({length:17},(h,d)=>new st(d*.041,d*d*86e-5)),42),c=f.clone();c.scale(1,-1,1),c.rotateX(Math.PI),n(c,.06,.676,0,1,1,1,kt,[0,0,-a],1),n(f,.06,.679,0,1,1,1,Wi,[0,0,-a],0),s(...l(0,.217),.658,.032,jt,[h1/2,0,-a,"ZXY"]);let u=l(0,.691);ia(12,(h,d,p,m)=>{let x=l(h*.65,.217);x[2]=d*.65,i(x,[.06,.66,0],.011,jt),m%4||i(x,u,.014,kt)}),r(...u,.128,.123,.123,kt),o(...l(0,.768),.044,.044,.044,_c)})}function Mh(n){return ve("gun"+n.id,t=>{let{box:e,pad:i,rod:r,led:s,tube:o,ring:a}=t,l=n.key,f=n.side,c=l==="arty"?9007961:l==="tank"?5264705:Sh[f],u=["arty","heavy","ship","fort","orb"].includes(l);if(n.side===0&&["tank","arty"].includes(l)&&Rx(t,l,c),n.id==="0tank")return gx(t);if(n.id==="0arty")Cx(t);else{o(0,0,0,.48,.19,kt,.42,12,0),i(-.07,.18,0,1.05,.36,.85,c),e(-.18,.373,0,.55,.025,.66,Wi,1);for(let h of ie){e(.01,.221,.424*h,.55,.23,.082,jt,0),e(.14,.234,.468*h,.126,.19,.022,bh[f]);for(let d=0;d<4;d++)r([-.42+d*.07,.34,.36*h],[-.43+d*.07,.47,.48*h],.032,kt)}r([-.21,.44,-.24],[.34,.47,-.24],.034,Ie),e(-.09,.47,-.24,.22,.121,.115,kt,1),s(.396,.26,.27,.1,.07,.22,bh[f])}if(l==="arty"){let h=(p,m=0,x=0)=>[.196+p*.872-m*.49,.213+p*.49+m*.872,x],d=(p,m,x,g,y=0,v=0,M=x,T=0)=>r(h(p,y,v),h(m,y,v),x,g,M,T,20);d(.01,2.186,.111,4801334,0,0,.072,1),d(.05,.605,.184,6706752,0,0,.145);for(let p=0;p<6;p++)d(.625+p*.096,.679+p*.096,.121,5262144,0,0,.121,1);for(let p of ie)e(.223,.355,.208*p,.504,.402,.154,c,0,[0,0,.397]),d(.016,.889,.068,kt,-.119,p*.103),d(.738,1.432,.041,jt,-.115,p*.093);d(.717,1.596,.092,6641988,0,0,.083,1),d(1.657,1.885,.085,4013625,0,0,.079,1),d(1.586,1.656,.09,6839107),d(1.853,2.174,.113,5131329);for(let p=0;p<3;p++)d(1.886+.089*p,1.931+.089*p,.115,2697768,0,0,.115,1);d(2.182,2.19,.059,1118736,0,0,.078,1);return}else if(["aa","at","jam","fort"].includes(l))for(let h of ie){e(.06,.33,h*.43,.94,.37,.4,c,0,[0,0,.25]);for(let d of[.31,.48])for(let p of[-.1,.1])r([.48,d,h*.43+p],[.56,d+.02,h*.43+p],.078,u1)}else{let h=u?2.06:l==="tank"?1.65:1.09;for(let d of l==="tower"||l==="heavy"?ie:[0]){let p=d*.14;r([.27,.2,p],[h,.36,p],.081,kt,.049),r([.42,.22,p],[.84,.267,p],.112,jt,.081),r([h-.2,.34,p],[h,.36,p],.09,Ie,.085),f===1&&s(h-.06,.424,p,.15,.03,.06,ho)}}o(-.16,.396,.08,.18,.06,Ie),r([-.44,.3,-.3],[-.52,.91,-.3],.013,Ie)})}var h1=Math.PI,ia=(n,t)=>{for(let e=0;e<n;e++){let i=e*h1*2/n;t(Math.cos(i),Math.sin(i),i,e)}};function g3(n,t=!1,e=0){let i=n.side===2,r=t?"patient":n.key,s=n.side===1,o=["brute","rex"].includes(r),a=o||r==="bomb",l=["gas","spit"].includes(r),f={runner:10429479,inf:[4544361,8879210,10460555,5653049,5977656][e],gas:12880417,howl:12891579,brute:3686732,spit:5661491,bomb:8863001,rex:7352113,patient:4802378}[r]||Ie,c=r==="howl"?9728891:r==="runner"?8484219:i?9470062:n.id==="0inf"?8409661:12092780,u=i?f:s?Sh[1]:r==="at"?7827555:4607303,h=i?_c:bh[n.side],d=a?1.51:1,p=n.id+(t?"initial":"")+(e?"v"+e:"");return ve(p,({box:m,pad:x,tube:g,ball:y,rod:v,led:M,group:T,ring:S,put:_})=>{let b=i?.187+.015*e:.083,E=i?.233:.24,w={head:b,r:d,c:u,z:i,lab:s,giant:o,mask:l,fat:a,skin:c,k:r,variant:e};if(Kx({put:_,rod:v,box:m},w),r==="torch"||r==="field"){let A=r==="torch"?16408871:5827020;for(let R of ie){g(-.242,.91,R*.118,.093,.5,A,.081,10,11);for(let C of[.75,1.06])g(-.242,C,R*.118,.099,.04,kt);m(0,1.09,R*.204,.225,.109,.1,A)}r==="torch"?v([-.25,.74,.13],[.49,.9,.15],.027,Ie):(m(-.34,.95,0,.017,.24,.064,ar),m(-.34,.95,0,.018,.064,.24,ar))}if(i&&!t){let A=r==="runner"?.27:o?.51:.14;for(let R=0;R<4;R++){let C=.76+R*.114,L=-.155-(o?.1:0);v([L,C,.04],[L-A*(.62+R*.12),C+A*.67,.07],A*.27,10106663,.003,3),M(L-.054,C,.055,.066,.051,.065,r==="runner"?16729634:16748591)}}if(r==="runner"){let A=ve("mask"+p,R=>{mh(R,w),Ix(R,b)});Xe(T,"mask",A,0,0,0)}else!i&&!s?(Xe(T,"portrait",ve("portrait:"+r,R=>mh(R,w)),b*(1-.848),1.086*(1-.848)+.033,0,.848),Xe(T,"nape",ve("nape:"+r,R=>e3(R,w)),0,0,0)):mh({put:_,rod:v,box:m,ball:y},w);for(let A of ie){let R=ve("stride"+p+A,L=>Qx(L,w,A));Xe(T,"leg"+A,R,0,.576,d*.108*A);let C=ve("arms"+p+A,({ball:L,rod:U,box:B,led:O,put:W,pad:G})=>{let J=i?[.16,-.261,.068*A]:!s&&A<0?[r==="at"?.205:.241,-.208,.061]:[.084,-.235,.076*A],Z=i?[.467,A===1?-.184:-.094,.062*A]:r==="at"?[A===1?.184:.43,A===1?-.007:.019,A===1?.032:.472]:[A===1?.212:.515,A===1?-.162:-.126,A===1?-.099:.349];if(t3({put:W,box:B,ball:L,rod:U},w,A,J,Z),!i&&!s)Xe(T,"glove"+A,ve("field:hand"+r+A,nt=>Bx(nt,w,A,Z,J)),0,.979,E*A);else if(!i){for(let nt=0;nt<3;nt++)B(.058,-.09-.041*nt,A*.096,.139,.019,.085,kt,1);for(let nt=0;nt<4;nt++)B(Z[0]+nt*.024-.039,Z[1]-.017,Z[2]+A*.046,.021,.07,.028,kt)}if(r==="brute"){let[nt,wt,q]=Z,ft=7759713;for(let ut=0;ut<3;ut++){let xt=ut*.077;U([nt-.32+xt,wt-.097+xt*.42,q],[nt-.23+xt,wt-.065+xt*.42,q],.167-ut*.012,ft,.144-ut*.011,0,16),U([nt-.31+xt,wt-.093+xt*.42,q],[nt-.3+xt,wt-.088+xt*.42,q],.167-ut*.012,jt,.169-ut*.012,1,16)}G(nt,wt,q,.208,.18,.222,4337965,7);for(let ut=-1.5;ut<2;ut++){let xt=q+ut*.058,ht=nt+.118-Math.abs(ut)*.012;G(ht,wt+.017,xt,.089,.154,.058,4733490,7),G(ht-.024,wt+.083,xt,.115,.071,.056,ft,0),U([ht-.02,wt+.067,xt],[ht+.031,wt+.066,xt],.013,jt,.011,1,8)}if(A<0){let ut=q-.005;G(nt+.182,wt-.058,ut,.06,.624,.355,ft,0);for(let xt of[-1,1]){B(nt+.149,wt-.058,ut+xt*.218,.05,.584,.103,ft,0,[0,xt*.55,0]);for(let ht=0;ht<4;ht++)U([nt+.211,wt+.195-.138*ht,ut+xt*.134],[nt+.229,wt+.195-.138*ht,ut+xt*.134],.013,jt,.013,1)}B(nt+.217,wt+.086,ut,.015,.079,.302,4406329,1);for(let xt=-1;xt<2;xt++)B(nt+.228,wt+.086,ut+.063*xt,.011,.07,.032,11963217,0,[.38,0,0])}}if(r==="gas"&&A===1)for(let nt=0;nt<7;nt++)L(.531+.051*Math.sin(nt),-.167+.08*Math.cos(nt),.09+.067*Math.sin(2*nt),.091,.106,.095,13084461,0);if(!i&&s){G(0,.012,A*.088,.208,.165,.094,u,s?2:0);for(let nt of[-1,1])U([.093*nt,-.052,A*.083],[.084*nt,.07,A*.088],.013,jt,.017,1);O(.01,.04,A*.151,.143,.026,.017,h)}});Xe(T,"arm"+A,C,i?.09:0,.979,E*d*A)}if(i){if(r==="inf"||t){let A=oe(341+e*71);for(let R=0;R<9;R++){let C=A()*.18-.07,L=.807+A()*.24;y(C,L,-.19,.056,.095,.057,u,3),v([C,L,.207],[C+.029,L-A()*.149,.23],.024,7414056,.006)}for(let R=0;R<6;R++){let C=R*1.05;v([Math.sin(C)*.17,.73,Math.cos(C)*.173],[Math.sin(C)*.21,.61-.16*A(),Math.cos(C)*.187],.047,u,.009,6)}v([b-.14,1.221,.045],[b-.05,1.303,.045],.065,u,.043,3),y(-.083,1.042,-.11,.29,.24,.22,ra,3);for(let R=0;R<3;R++)y(-.176,1.093+R*.021,-.19+.07*R,.064,.073,.065,16729620,-2);if(e===2&&(m(.117,1.313,0,.183,.077,.247,Wi),m(.114,1.355,0,.051,.015,.124,ra)),e===4)for(let R of ie)v([.014,1.03,R*.133],[-.159,1.215,R*.2],.06,ar,.004)}for(let A of ie)v([b*.55,.99,A*.084],[.16,.712,A*.077],.025,5384490,.008);if(r==="howl"&&(Xe(T,"mane",ve("mane",A=>Vx(A,b)),0,0,0),Hx({put:_,rod:v,box:m,ball:y})),r==="runner")for(let A of ie)v([.059,1.05,A*.101],[-.088,.694,A*.114],.009,4989984);if(r==="patient"){S(.123,1.084,0,.178,.041,ti);for(let A=0;A<4;A++)m(-.082,.738+A*.075,0,.26,.042,.411,A===3?ti:kt)}if(l||r==="bomb"){y(b-.047,1.22,0,.37,.399,.357,u),y(b+.122,1.223,0,.156,.215,.276,Ie),y(b+.183,1.153,0,.122,.138,.143,kt,1);for(let A of ie){let R=r==="spit"?9808961:r==="gas"?14664263:16744750;v([b+.159,1.235,A*.064],[b+.211,1.235,A*.064],.054,kt,.052,1,14),M(b+.215,1.235,A*.064,.015,.034,.051,R),v([b+.162,1.137,.034*A],[b+.205,1.121,.123*A],.046,kt,.049,1,12),v([b+.205,1.121,.123*A],[b+.215,1.12,.146*A],.041,jt),v([-.198,.819,A*.134],[.126,.775,A*.252],.021,Ie),v([.126,.775,A*.252],[.311,1.112,A*.122],.021,kt),v([-.185,1.083,A*.137],[.131,1.101,A*.149],.04,kt,.038,1),v([.131,1.101,A*.149],[.277,.76,A*.166],.033,Ie);for(let C=0;C<3;C++)m(-.037,.851+C*.051,A*.223,.164,.022,.041,kt,1);r==="spit"&&(v([b+.171,1.127,A*.033],[b+.353,1.107,A*.036],.039,kt,.032,0,12),v([b+.352,1.107,A*.036],[b+.402,1.101,A*.036],.029,R,.023,-2)),g(-.167*d,.922,A*.108,.102,.535,u,.104,12,0);for(let C of[.721,.963,1.116])g(-.167*d,C,A*.108,.105,.041,kt)}}if(a){n3({put:_,rod:v,box:m,pad:x},w),r!=="brute"&&y(.152,.813,0,.637,.543,.654,u,r==="rex"?3:-1);for(let A of ie)if(y(.07,1.049,A*.347,.409,.356,.369,kt,r==="rex"?3:0),r==="rex")for(let R=-2;R<=2;R++)v([R*.075,1.15,A*.34],[R*.15-.11,1.49-Math.abs(R)*.081,A*.56],.077,ar,.004)}if(r==="spit"||r==="bomb"||r==="rex")for(let A=0;A<7;A++){let R=.056*(A%3)+.075;y(-.138*d,.913+.16*Math.sin(A),Math.cos(A)*.189,R*1.6,R*1.8,R*1.63,r==="spit"?10928946:_c,-2)}}else{let A=!s;if(s&&r1({put:_,box:m,pad:x,rod:v,ball:y,led:M},w),A)Fx({rod:v,box:m,pad:x,put:_,ball:y},w),wx({rod:v,box:m,put:_,ball:y},r==="at"),Tx({put:_,rod:v,box:m},r==="at"),Xe(T,"fieldHelmet",ve("helmet:"+r,R=>{r1(R,w),Ux(R,w),Ax(R,b,r==="at")}),b*(1-.848),1.086*(1-.848)+.033,0,.848);else{for(let R of ie){v([-.142,.943,.147*R],[.083,1.083,.154*R],.039,kt,.032,1),v([.083,1.083,.154*R],[.226,.87,.17*R],.035,kt,.032,0);for(let C=0;C<3;C++)m(.163,.722+C*.044,.128*R,.064,.019,.137,jt,1);m(-.089,1.332,.096*R,.118,.081,.121,Ie,1),v([b+.026,1.219,R*.132],[b+.109,1.12,R*.062],.016,Ie),A||v([b+.115,1.128,R*.059],[b+.17,1.11,R*.071],.038,kt,.034,1,12),m(-.267,.937,R*.084,.046,.102,.098,4544064,0);for(let C=0;C<3;C++)m(-.297,.904+C*.03,R*.084,.021,.011,.061,jt)}if(A||(m(b+.123,1.132,0,.068,.093,.14,Ie,1),m(b+.101,1.24,0,.074,.1,.239,Cs,2),m(b+.06,1.357,0,.116,.113,.132,kt,1)),s&&r!=="at"){for(let R=0;R<5;R++)m(.438+R*.033,.962,.137,.018,.024,.125,jt,1);v([.303,1.026,.137],[.493,1.026,.137],.053,kt,.046,1,12),v([.493,1.026,.137],[.51,1.026,.137],.044,ho,.039,-2,12),v([.832,.918,.137],[.965,.922,.137],.053,Ie,.048,1,10)}x(-.132,.897,0,.25,.396,.344,kt,1),m(.179,.91,0,.129,.35,.389,s?Wi:u,s?2:0);for(let R=-1;R<=1;R++)m(.248,.831,.122*R,.083,.15,.11,Ie,0);for(let R of ie)v([-.225,.96,R*.157],[-.274,1.427,R*.148],.006,kt),m(-.28,.904,R*.104,.062,.282,.086,u,0),m(-.041,.72,R*.207,.136,.135,.096,kt,1),y(b,1.24,R*.136,.148,.145,.069,Ie,0);r==="frost"?(y(b-.052,1.216,0,.324,.38,.376,ar,2),y(b+.098,1.211,0,.128,.204,.243,Cs),g(-.205,1.032,0,.142,.461,Wi,.142,12,2)):A||(y(b-.031,1.296,0,.33,.208,.35,u,s?2:0),m(b+.086,1.288,0,.232,.039,.311,Ie),m(b-.085,1.395,0,.15,.028,.064,h)),A||M(b+.14,1.235,0,.031,.031,.174,h)}r==="at"?Xe(T,"launcher",ve("field:launcher",R=>{Ox(R),Sx(R)}),0,0,0):s?(m(.354,.889,.137,.594,.141,.126,Ie,0),v([.512,.9,.137],[.912,.92,.137],r==="frost"?.09:.036,kt),m(.372,.994,.137,.224,.076,.084,Cs),m(.385,.752,.137,.08,.17,.084,kt),M(.658,.941,.16,.242,.026,.043,h)):Xe(T,"carbine",ve("field:carbine",bx),0,0,0)}})}function x3(n,t=!1){let e=t?"mobile":n.key,i=e==="arty"?9007961:e==="tank"?5264705:Sh[n.side],r=!t,s=t?1.84:1.24,o=t?.883:.69;return ve(t?"mobile":n.id,a=>{let{box:l,ball:f,tube:c,pad:u,rod:h,led:d,ring:p,group:m}=a,x=n.side===1;if(e==="escort"){u(0,.52,0,2.13,.55,1.12,5795686,11),u(-.09,.86,0,1.73,.29,.98,8557447,10);for(let g of ie){for(let y=-1;y<=1;y++){let v=y*.744;h([v,.32,g*.44],[v,.32,g*.719],.324,2105376,.324,11,16),h([v,.32,g*.72],[v,.32,g*.75],.178,jt,.166,0,12),l(v,.708,g*.62,.66,.164,.183,6714473,11),d(v,.73,g*.714,.14,.05,.021,6747569)}l(.73,.9,g*.23,.34,.16,.414,Cs,0,[0,0,-.38]),d(1.07,.58,g*.372,.029,.13,.186,ar),l(-.58,.858,g*.49,.11,.29,.05,ti)}Xe(m,"turret",Mh(n),-.17,1.08,0,.79);return}if(e==="truck")return M2(a,ve,Xe);if(e==="drone")return vx(a,ve,Xe);if(e==="mech")return yx(a,ve,Xe);if(n.id==="0tank"||n.id==="0arty"){mx(a,ve,e==="arty"),Xe(m,"turret",Mh(n),-.043,.926,0,e==="arty"?1.39:1.22);return}u(0,.579,0,s*1.94,.56,o*1.68,i,x?2:0);for(let g of ie){let y=g*o,v=r?7:5,M=.204;if(r){u(0,.347,y,2.48,.518,.315,Ie,1);for(let T=0;T<19;T++){let S=(T-9)*.118;l(S,.076,y,.112,.072,.448,kt,1),l(S,.65,y,.112,.058,.432,u1,1),l(S,.076,y+g*.222,.063,.029,.026,jt)}for(let T of ie)for(let S=-4;S<=4;S++){let _=S*.341;l(T*(1.044+.228*Math.cos(_)),.339+.236*Math.sin(_),y,.081,.094,.442,kt,1,[0,0,_*T])}l(.969,.83,g*.281,.62,.16,.59,i,0,[0,0,-.29]);for(let T=0;T<4;T++)l(.846+T*.081,.943-T*.024,g*.276,.042,.039,.45,kt,1,[0,0,-.29]);l(.015,.798,y,1.231,.057,.396,jt,0);for(let T=0;T<7;T++)l(-.501+T*.161,.842,y,.137,.049,.381,i,0);l(-.79,.84,y,.455,.215,.37,i,1);for(let T=0;T<3;T++)l(-.903+T*.123,.956,y,.032,.04,.358,kt)}for(let T=0;T<v;T++){let S=(T/(v-1)-.5)*(r?2:2.94);if(!r){Xe(m,"axle"+T+":"+g,ve("truck:tire",Cp),S,.331,y,1.059),g<0&&(m.children.at(-1).rotation.y=Math.PI);continue}if(h([S,M+.038,y-.184],[S,M+.038,y+.184],M,u1,M,1,20),h([S,M+.038,y-.19],[S,M+.038,y+.19],M*.68,r&&!x?6313026:jt,M*.68,0,16),h([S,M+.038,y-.209],[S,M+.038,y+.209],M*.31,Ie),r)for(let _ of[-1,1])h([S,.26,y+_*.205],[S,.26,y+_*.234],.055,jt,.051,1,12)}if(l(0,.729,y,s*2,.108,.455,i,0),r)for(let T=0;T<10;T++)l((T-4.5)*.231,.609,y+g*.209,.212,.267,.084,i,0,[.18*g,0,0]),l((T-4.5)*.231,.624,y+g*.258,.091,.042,.014,jt);for(let T=0;T<3;T++)l(s*.6-T*.142,.786,y,.059,.021,.29,ti,0,[0,.45,0]);d(s,.68,y*.792,.068,.066,.145,16771512)}if(l(-s*.61,.875,0,.717,.055,o*1.39,kt,1),r)if(e==="orb"){for(let g of ie)u(-.118,1.037,g*.63,1.846,.52,.416,Wi,2);for(let g=0;g<3;g++)p(.311*g-.265,1.326,0,.465,.069,g===1?14320383:jt,[0,h1/2,0],g===1);f(0,1.31,0,.431,.436,.433,13731071,-2)}else{if(e==="arty")for(let g of ie)l(-.559,1.171,g*.593,1.186,.756,.289,kt,0);Xe(m,"turret",Mh(n),-.043,.926,0,e==="arty"?1.39:1.22);for(let g of ie)for(let y=0;y<4;y++)l(-1.046+y*.132,.917,g*.328,.068,.044,.42,jt)}else{u(s*.631,1.09,0,s*.7,.811,o*1.62,i),l(s*.657,1.269,0,s*.73,.307,o*1.656,Cs),l(s*.646,1.493,0,s*.76,.108,o*1.77,i,0),l(s*.991,.82,0,.094,.294,o*1.15,Ie,1),l(s*1.013,1.27,0,.041,.35,.056,i);for(let g of ie){for(let y=0;y<4;y++)l(s*.82-y*.146,.526,g*o*.56,.084,.225,.073,ti,-1,[0,0,-.39]);h([s*.75,1.101,o*.8*g],[s*.869,1.321,o*1.112*g],.025,jt),l(s*.87,1.35,o*1.1*g,.086,.211,.109,Ie),d(s*.804,1.59,o*.59*g,.13,.092,.13,ti)}if(t){jx({box:l,pad:u,tube:c,rod:h,led:d}),Zx(a),l(-1.579,1.357,1.011,.372,.202,.021,14671830,14);for(let g of ie)for(let y of ie)Xe(m,"jack"+g+":"+y,ve("legmount"+g,v=>Jx(v,g)),y*.913,.676,.973*g);for(let g of ie){for(let y=0;y<8;y++)l(-1.52+y*.245,1.683,g*.605,.074,.06,.284,kt,1),l(-1.56+y*.244,1.172,g*.831,.07,.67,.08,jt);l(1.08,.828,g*.949,.72,.07,.193,jt,1);for(let y=0;y<3;y++)l(1.11+.113*y,1.566,g*.095,.066,.023,.19,kt);l(1.183,1.269,g*.745,.052,.375,.032,i),h([.455,.76,g*.72],[.455,1.88,g*.72],.074,kt);for(let y=0;y<4;y++)c(.455,1.81-y*.074,g*.72,.083,.028,jt);l(-1.58,1.737,.291*g,.28,.17,.391,jt,0);for(let y=0;y<3;y++)l(.818,1.323,.811*g+y*.001,.128,.077,.069,Ie)}l(-.923,1.69,0,1.28,.09,.972,kt,1),c(-.469,1.737,0,.42,.093,jt,.39,24,0),u(-.69,1.16,0,2.18,.991,1.492,i);for(let g of ie){l(-.684,1.316,g*.76,1.978,.277,.104,kt,1);for(let y=0;y<3;y++)l(-.53+y*.263,1.318,g*.814,.159,.278,.044,ti,-1,[0,0,-.59]);c(-1.24,1.91,g*.496,.021,1.722,jt),d(-1.24,2.772,g*.496,.057,.072,.057,ra)}Xe(m,"radar",yc(),-.469,1.79,0,.928)}}})}function y3(n,t=!1){let e=n.key,i=n.side,r=Sh[i],s=n.rad*.92,o=bh[i],a=oe(702+n.slot);return ve(n.id+(t?"pod":""),({box:l,pad:f,tube:c,ball:u,rod:h,ring:d,led:p,group:m,put:x})=>{let g={box:l,pad:f,tube:c,ball:u,rod:h,ring:d,led:p,group:m,put:x,forge:ve,mount:Xe,dish:yc};if(e==="thorn"){for(let _=0;_<12;_++){let b=_*Math.PI/6,E=Math.cos(b),w=Math.sin(b);h([E*s,.05,w*s],[E*.29,1.5,w*.29],.246,8141111,.103,3),h([E*.4,.77,w*.4],[E*.81,1.9+_%3*.21,w*.81],.175,13939844,.014,3),u(E*.51,1.2,w*.51,.38,.54,.38,7837490,3)}u(0,1.46,0,1.11,1.42,1.11,11848515,-2);return}if(i===2){if(d3(e,s,g))return;let _=3;c(0,.17,0,s,.34,kt,s*.9,12,1);{f(.01,_*.37,-.18,s*1.4,_*.69,s*1.14,6579809,1);for(let b=0;b<5;b++)l(0,_*.1+b*_*.12,0,s*1.45,.09,s*1.21,Ie);for(let b of ie)l(.53*b*s,_*.51,-.52*s,.2,_,.18,jt,1,[0,0,b*.18])}ia(23,(b,E,w,A)=>{let R=[b*s*(1.3+a()*.3),.02,E*s*(1.3+a()*.3)],C=a();for(let B=1;B<=6;B++){let O=1-B/7,W=[b*s*O*1.49+Math.sin(w+B)*.17,_*C*(1-O)**2+.17,E*s*O*1.46+Math.cos(B+w)*.15];h(R,W,.014*B*B,5118496,.021*B*B,3,9),B>2&&A%2&&h([R[0],R[1]+.016*(B-1)**2,R[2]],[W[0],W[1]+.02*B*B,W[2]],.022,_c,.016,-2),R=W}let L=_*(.54+C*.4),U=[b*s*.59,L,E*s*.59];u(...U,.69,.82,.65,r,3),A%3===0&&h(U,[b*s*.84,L+.3+C*.56,E*s*.84],.151,14465430,.001),A%2&&u(b*s*.7,L+.2,E*s*.7,.24,.25,.24,16738610,-2)});for(let b of ie){l(b*.926,2.23,-.8,.361,2.091,.37,jt,1);for(let E=0;E<5;E++)l(b*.949,1.34+E*.36,-.592,.261,.186,.084,E===2?15874575:Ie,E===2?-2:1)}Xe(m,"dish",yc(),-.9,3.23,-.813,.56);{let b=0,E=_+.14-Math.abs(b);u(b,E,0,.83,1.12,.92,ra,3),u(b,E,.318,.47,.69,.35,16732962,-2);for(let w of ie)for(let A=0;A<4;A++)h([b+.47*w,E-.42+A*.241,0],[b+.08*w,E-.56+A*.24,.59],.087,ar,.01)}return}if(n.id!=="0plant"&&c(0,.092,0,s*1.12,.184,Ie,s*1.09,8,i===0?10:1),["scan","beam","silo"].includes(e)){let _=e==="scan",b=e==="silo",E=_?6811596:b?16732202:8043263;c(0,.28,0,s,.51,kt,s*.85,12,10),c(0,.59,0,s*.8,.23,8094072,s*.88,12,11);for(let w=0;w<12;w++){let A=w*Math.PI/6,R=Math.cos(A),C=Math.sin(A);l(R*s*.85,.61,C*s*.85,.214,.32,.24,jt,11,[0,-A,0]),p(R*s*.85,.78,C*s*.85,.099,.04,.086,E)}if(b){for(let w of ie)for(let A of ie){let R=.612*w,C=.612*A;c(R,.93,C,.53,.56,8156e3,.52,12,11),c(R,1.22,C,.46,.05,Ie,.46,12,0),c(R,1.52,C,.277,.73,15655366,.27,12,11),c(R,2.13,C,.277,.534,12992814,.014,12,11),c(R,1.48,C,.286,.126,11810341,.286,12,11)}for(let w of ie){l(0,.97,1.32*w,2.22,.73,.22,jt,11);for(let A=-4;A<=4;A++)l(.22*A,.99,1.445*w,.13,.43,.04,ti,-1,[0,0,-.4])}}else{c(0,1.48,0,.46,1.81,jt,.226,8,11);for(let w of ie)for(let A of ie)h([w*.48,.59,A*.48],[w*.23,2.41,A*.23],.083,kt),h([w*.49,.67,A*.49],[w*.24,2.41,A*.24],.032,E,.025,-2);for(let w=0;w<6;w++)c(0,.82+w*.29,0,.46-.026*w,.1,kt,.45-.026*w,12,11);if(_)Xe(m,"radar",yc(),0,2.4,0,1.36);else{u(0,2.78,0,.61,.97,.61,E,-2);for(let w of ie)for(let A of ie)h([w*.21,2.28,A*.21],[w*.32,3.42,A*.32],.11,ar,.032,11)}}return}if(i===0&&u3(e,s,g)||i===1&&h3(e,s,g))return;if(i===1&&e==="hq"&&!t){c(0,.511,0,s*.961,.68,Wi,s*.829,12,2),c(0,1.12,0,s*.846,.573,Cs,s*.636,12,1),d(0,1.41,0,.961,.054,ho,void 0,!0),u(0,1.348,0,1.911,1.511,1.911,Cs,2),ia(10,(_,b,E,w)=>{let A=w%2?.998:1.808;l(_*s*.729,A/2+.411,b*s*.729,.318,A,.485,Wi,2,[0,-E,.214]),l(_*s*.823,A/2+.411,b*s*.823,.067,A*.86,.234,kt,1,[0,-E,.214]),h([_*.918,1.367,b*.918],[_*.231,2.077,b*.231],.041,jt,.021)});for(let _=0;_<3;_++)d(0,2.244+_*.162,0,.578+.23*_,.026,ho,void 0,!0);return}if(i===1){let _=e==="hq"||e==="tech",b=e==="air"||e==="camp",E=t?.75:b?.44:_?2.14:e==="tower"?2.52:1.68;if(c(0,.33,0,s,.35,jt,s*.96,16,2),d(0,.51,0,s*.87,.038,ho,void 0,!0),c(0,E/2+.2,0,s*.54,E,Cs,s*.32,12,2),ia(e==="mine"?7:4,(w,A,R,C)=>{let L=e==="mine",U=L?.75:b?1.03:.9;if(l(w*s*.71,U/2+.39,A*s*.71,.41,U,.61,ar,2,[0,-R,-.21]),L||b){l(w*s*.9,U+.55,A*s*.9,L?.94:.66,.116,L?.54:1,Wi,2,[0,-R,.39]);for(let B=-2;B<=2;B++)l(w*s*.9-A*B*.093,U+.62,A*s*.9+w*B*.093,.81,.031,.079,2380667,-1,[0,-R,.39])}else h([w*s*.88,.7,A*s*.88],[w*s*.54,E+.54,A*s*.54],.153,Wi,.081,2,9),h([w*s*.73,.66,A*s*.73],[w*s*.47,E+.51,A*s*.47],.04,ho,.038,-2)}),b){if(c(0,.72,0,s*.66,.16,kt,s*.69,24,1),d(0,.82,0,s*.56,.028,ho,void 0,!0),e==="camp")for(let w of ie)l(w*.56,1.24,0,.12,1.5,.47,jt,2)}else{let w=_?.66:.42;u(0,E+.34,0,w*1.65,w*1.65,w*1.65,e==="tech"?11961087:ho,-2);let A=ve("torus"+e,({ring:R,box:C})=>{for(let L of ie)R(0,0,0,w*1.25,.085,Wi,[L*.55,0,.4]);ia(8,(L,U,B)=>C(L*w*1.48,0,U*w*1.48,.16,.19,.32,ar,2,[0,-B,0]))});Xe(m,"radar",A,0,E+.34,0)}return}let y=e==="tower",v=e==="hq",M=e==="camp",T=e==="grid",S=y?.65:M?1.05:1.33;f(0,.26,0,s*1.82,.35,s*1.76,jt,1),f(0,S*.5+.36,0,s*1.65,S,s*1.4,r,0);for(let _ of ie){l(_*s*.783,.91,0,.26,1.16,s*1.48,kt,1);for(let b=0;b<4;b++)l(_*s*.807,.91,s*(b*.42-.63),.31,1.31,.143,jt,0),l(_*s*.81,.59,s*(b*.42-.63),.33,.14,.15,ti)}if(y){Xe(m,"turret",Mh(n),0,1.06,0,1.23),ia(14,(_,b,E,w)=>{for(let A=0;A<2;A++)l(_*s,.24+A*.21,b*s,.31,.2,.41,11969401,0,[0,-E,0])});return}if(M){for(let b=-4;b<=4;b++){let E=b*.245;l(Math.sin(E)*s*.98,1.31+Math.cos(E)*s*.98-s*.55,0,s*.255,.131,s*1.52,r,0,[0,0,-E]);for(let w of ie)l(Math.sin(E)*s*.98,1.31+Math.cos(E)*s*.98-s*.55,w*s*.74,s*.265,.174,.094,kt,-1,[0,0,-E])}for(let b=-2;b<=2;b++)for(let E=-4;E<=4;E++){let w=E*.245;l(Math.sin(w)*s*.98,1.31+Math.cos(w)*s*.98-s*.55,b*s*.324,s*.27,.167,.046,kt,-1,[0,0,-w])}if(M){l(0,1.31+.44*s+.121,0,.51,.04,.72,ar),l(0,1.31+.44*s+.151,0,.14,.03,.47,ra),l(0,1.31+.44*s+.152,0,.39,.03,.126,ra);for(let b of ie)for(let E=0;E<4;E++)f(b*s*.84,.423,s*(E*.39-.51),.332,.588,.44,8745808,1)}else{l(0,1.31+.46*s+.13,0,.846,.22,s*1.33,kt,1);for(let b=-5;b<=5;b++)l(0,1.31+.46*s+.258,b*.178,.72,.075,.089,jt)}}else{f(0,1.665,0,s*1.74,.195,s*1.54,jt,0);for(let _ of ie){for(let b=-2;b<=2;b++)h([_*s*.834,1.71,b*s*.355],[_*s*.834,2.04,b*s*.355],.023,ti);l(_*s*.834,2.035,0,.04,.046,s*1.46,ti)}}for(let _ of ie){for(let b=0;b<6;b++){let E=s*(b*.236-.587);l(_*s*.856,.912,E,.15,.628,.15,kt,0);for(let w=0;w<5;w++)l(_*s*.924,.69+w*.11,E,.034,.04,.121,jt)}l(_*s*.93,.344,0,.159,.164,1.45*s,Ie,1),h([_*s*.911,.46,-.74*s],[_*s*.911,.46,.747*s],.048,12029010)}if(T)for(let _ of ie){let b=_*s*.408,E=s*.655;c(b,1,E,s*.41,1.5,jt,s*.377,32,1),c(b,1.77,E,s*.377,.096,kt,s*.35,32);for(let w=0;w<5;w++)d(b,.447+w*.297,E,s*(.41-w*.007),.034,w===3?ti:jt);for(let w=0;w<8;w++)l(b,.52+w*.146,E+s*.405,.214,.03,.036,Wi);for(let w of ie)l(b+w*.114,1.003,E+s*.42,.029,1.2,.03,jt);h([b,1.838,E],[b,2.14,E],.061,jt),h([b,2.14,E],[b,2.14,-.12],.061,jt),p(b+.23,1.413,E+s*.327,.081,.162,.065,o)}else if(v){f(0,1.067,s*.698,1.16*s,1.267,.78,kt,1),l(0,.873,s*.704+.404,.84,1.122,.072,Ie);for(let _ of ie){l(_*.204,.863,s*.708+.456,.375,1.01,.054,jt,0),p(_*.203,1.095,s*.71+.498,.29,.112,.027,16762234),l(_*.539*s,1.11,s*.781,.211,1.57,.416,jt,0);for(let b=0;b<4;b++)l(_*.536*s,.682+b*.194,s*.78+.224,.16,.084,.028,kt);for(let b=0;b<4;b++)l(_*(.59+b*.12),1.001,s*.655+.4,.095,.76,.121,11049080,1)}for(let _=0;_<5;_++)l(0,.346-.076*_,s*.91+.263+_*.13,1.29,.076,.135,jt,1);l(0,1.663,s*.847+.232,1.48,.097,.742,r,0),p(0,1.589,s*.847+.521,1.12,.041,.036,16756568)}else{l(0,.889,s*.717,s*1.19,1.116,.149,Ie,1);for(let _ of ie){for(let b=0;b<4;b++){let E=s*.816+b*.166;l(_*s*.51,.311-b*.062,E,.253,.111,.213,kt,1),l(_*s*.51,.372-b*.062,E,.18,.015,.055,ti)}for(let b=0;b<5;b++)l(_*s*.647,.49+b*.172,s*.876,.1,.081,.035,b%2?Ie:ti,-1,[0,0,-.4])}p(0,1.527,s*.844,.74,.058,.049,16763761);for(let _=0;_<(M?7:4);_++)l(0,1.383-_*.119,s*.805,s*1.08,.09,.047,kt,1);for(let _ of ie)l(s*.598*_,.88,s*.831,.106,1.09,.119,jt),p(s*.6*_,1.51,s*.839,.16,.076,.119,o);for(let _=-4;_<=4;_++)l(_*s*.128,.435,s*.863,.083,.026,.261,_%2?ti:Ie,-1,[0,.35,0])}if(T){for(let _ of ie){let b=_*s*.41,E=-s*.37,w=_===1?3.3:2.71,A=.31;c(b,w/2,E,A,w,jt,A*.81,20,1);for(let R=0;R<4;R++)c(b,w-.164*R,E,A*.91,.09,R%2?ra:ar);c(b,w+.052,E,A*.76,.017,Ie),d(b,w+.038,E,A*.841,.032,kt);for(let R of ie)h([b+R*.146,1.79,E],[b+R*.146,1.787,E+.96],.116,R===1?kt:13007397)}for(let _ of ie){let b=_*s*.396;c(b,1.85,.431,.321,.16,Ie),d(b,1.95,.431,.33,.04,jt);let E=ve("fan",({box:w,tube:A})=>{ia(7,(R,C,L)=>w(R*.157,0,C*.157,.26,.043,.103,jt,-1,[.37,-L,0])),A(0,0,0,.074,.1,ti)});Xe(m,"rotor",E,b,1.967,.431)}}else if(v){f(0,2.043,-.13,s*1.22,.81,s*1.02,r),f(0,2.36,-.13,s*1.31,.411,s*1.083,Cs,2);for(let _=-4;_<=4;_++)p(_*s*.137,2.35,s*.54-.1,s*.104,.139,.039,10083054);f(0,2.631,-.13,s*1.392,.176,s*1.147,Wi,0),Xe(m,"radar",yc(),.11,2.753,-.1,1.08);for(let _ of ie){let b=s*.55*_,E=_===1?3.22:4.04;h([b,1.77,-.59],[b,E,-.59],.069,jt,.021),p(b,E,-.59,.091,.094,.094,_c),l(b,2.77,.35,.31,.136,.62,kt,1);for(let w=0;w<6;w++)l(b,2.847,.1+w*.093,.281,.051,.039,jt)}}})}function Nr(n,t=!1,e=0){let i=It[n.side].model;return i?i({d:n,initial:t,id:e,forge:ve}):t?n.side===0?x3(n,!0):n.side===2?g3(n,!0):y3(n,!0):n.house?y3(n):n.side===2||n.body==="inf"?g3(n,!1,n.id==="2inf"?e%5:0):x3(n)}function b3(n){if(n.index)return n;let{position:t}=n.attributes,e=t.count,i=Object.values(n.attributes),r=2**Math.ceil(Math.log2(2*e)),s=new Uint32Array(r),o=new Uint32Array(e),a=new Uint32Array(t.array.buffer,t.array.byteOffset,3*e);function l(c,u){for(let{array:h,itemSize:d}of i)for(let p=0;p<d;p++)if(h[c*d+p]!==h[u*d+p])return!1;return!0}let f=0;for(let c=0;c<e;c++){let u=(Math.imul(a[3*c],73856093)^Math.imul(a[3*c+1],19349663)^Math.imul(a[3*c+2],83492791))&r-1;for(;s[u]&&!l(c,s[u]-1);)u=u+1&r-1;if(!s[u]){if(s[u]=f+1,c!==f)for(let{array:h,itemSize:d}of i)for(let p=0;p<d;p++)h[f*d+p]=h[c*d+p];f++}o[c]=s[u]-1}for(let[c,{array:u,itemSize:h,normalized:d}]of Object.entries(n.attributes))n.setAttribute(c,new In(u.slice(0,f*h),h,d));return n.setIndex(new In(f<65535?new Uint16Array(o):o,1)),n}var E0,d1=new WeakMap;function S3(n){E0=new dn(n),E0.colorSpace=ln,E0.anisotropy=4,E0.needsUpdate=!0}function w3(n,t){if(!E0||n.isMeshBasicMaterial)return n;d1.has(n)||d1.set(n,[]);let e=d1.get(n);if(e[+t])return e[+t];let i=n.clone();return i.customProgramCacheKey=()=>"patrol:cloth:"+Number(t),i.onBeforeCompile=r=>{n.onBeforeCompile(r),r.uniforms.fabric={value:E0},r.vertexShader=`varying vec2 region;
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
    `)},e[+t]=i,i}var po=Math.PI;function sa(n){let t=Zt(n,0,1);return t*t*(3-2*t)}var vc=(n,t,e)=>n+(t-n)*e;function T3(n,t,e,i,r,s){let o=n["shin"+t],a=n["foot"+t],l=n["thigh"+t],f=Math.hypot(o.position.x,o.position.y),c=Math.hypot(a.position.x,a.position.y),u=e+l.position.y-r,h=Zt(Math.hypot(i,u),Math.abs(f-c)+.001,f+c-1e-4),d=Math.acos(Zt((h*h-f*f-c*c)/(2*f*c),-1,1)),p=Math.atan2(i,u)+Math.atan2(c*Math.sin(d),f+c*Math.cos(d));l.rotation.z=p-Math.atan2(o.position.x,-o.position.y),o.rotation.z=p-d-Math.atan2(a.position.x,-a.position.y)-l.rotation.z,a.rotation.z=s-o.rotation.z-l.rotation.z}function A3(n,t,e,i,r,s,o,a){let l=n.bones,f=n.cycle+t.id*.79,c=t.leap?e-t.leap.t:0,u=Np(e,t.leap?.t??e),h=1-sa((e-(t.landed??-10))/.24),d=t.leap?sa(c/Dn.wind)*(1-sa(u*4)):0,p=Math.sin(po*u),m=1-i;if(l.ponytail){let v=Zt(e-(n.tailTime??e),0,.066);n.tailTime=e;let M=.48*m+.23*r-.29*i+.18*Math.cos(f*2)*i-.63*p+.57*h;n.vTail??=0;for(let T=v;T>0;T-=.008){let S=Math.min(.008,T);n.vTail+=((M-l.ponytail.rotation.z)*243-19*n.vTail)*S,l.ponytail.rotation.z+=n.vTail*S}l.ponytail.rotation.y=.22*Math.sin(f-.72)*i+.14*r}let x=.36+.28*i+d*.28+p*.38+h*.28+o*.25,g=.5+.5*Math.sin(f*2),y=.664-.19*d-.123*h+.008*r+.058*g*i+.036*p;l.pelvis.position.set(.035+.075*o-.058*d,y,0),l.pelvis.rotation.set(.024*i*Math.cos(f),.112*i*Math.sin(f),0),l.spine.rotation.set(.032*r+.068*i*Math.sin(f),-.33*m-.32*i*Math.sin(f)+.32*o,-x+.23*s),l.head.rotation.set(.042*r,.23*m+.23*i*Math.sin(f),x*.72-.043*r);for(let v of[-1,1]){let M=(f/(2*po)+(v===1?.5:0))%1,T=.37,S=Zt((M-T)/(1-T),0,1),_=Math.sin(S*po),b=M<T?.268-.536*M/T:-.268+.536*sa(S)-.116*Math.sin(S*2*po),E=vc(-v*.161,b,i)+v*.086*(d+p),w=.146+.272*i*_*_+p*(v>0?.18:.28);T3(l,v,y,E,w,-i*.96*_+.13*b-p*.35);let A=Zt(-b*3.42,-1,1),R=vc(v*.78-.45,A*.98-.09,i),C=Zt(p+.67*o,0,1);l["shoulder"+v].rotation.set(v*(-.14-.3*d-.33*p),-.18*v+A*.08,vc(R-.66*d,.98+v*.12,C)-a*.94),l["forearm"+v].rotation.z=vc(.21+i*.13,-.35,C)-.18*d}return p*.71}function E3(n,t,e,i,r,s,o){if(n==="brute"||n==="rex"){let a=n==="brute",l=r*r;t.spine.rotation.y+=a?-.23+.49*l:0,t.spine.rotation.z+=.09-.18*l;for(let f of[-1,1]){let c=a&&f===-1;t["shoulder"+f].rotation.z=(c?.22:-.5+.99*l)+i*f*e*(c?.065:.19)-o*.87,t["forearm"+f].rotation.z=c?.03:.24-.5*l}}if(n==="howl"||n==="spit"){let a=n==="howl"?.5+.5*Math.sin(s*3.6):r;t.spine.rotation.z+=.22*a,t.head.rotation.z+=.43*a;for(let l of[-1,1])t["shoulder"+l].rotation.x-=l*(.46+.19*a),t["shoulder"+l].rotation.z-=.68-.36*a,n==="howl"&&l===1&&(t.shoulder1.rotation.x=-.22,t.shoulder1.rotation.z=-.28+.1*a+.6*r,t.forearm1.rotation.z=.14+.14*a-.49*r)}}function R3(n,t,e,i,r,s,o,a){let l=n.bones,f=l.weapon,c=f.position.z>.18,u=e-(t.fired??-10),h=Math.max(sa(t.prepare||0),1-sa((u-(c?.82:.58))/.42))*(1-a),d=r*(1-.72*h),p=(n.cycle+t.id*.79)/(2*po),m=Math.sin(p*2*po),x=Math.cos(p*2*po),g=c?.691:.705,y=d*.027*Math.cos(4*po*p),v=-s*(c?.031:.019);l.pelvis.position.set(v,g-.023*d-y-(c?.027:.019)*h-.057*a,0),l.pelvis.rotation.set(0,0,0);for(let T of[-1,1]){let S=(p+(T>0?.5:0))%1,_=S<.334?S/.334:(S-.334)/.666,b=S<.334?0:Math.sin(Math.PI*_),E=c?.226:.251,w=vc(-T*(c?.159:.115)-.025,E*(S<.334?1-2*_:2*sa(_)-1),d)-v;T3(l,T,l.pelvis.position.y,w,.15+d*b*.177,d*b*(-.62+.86*_)),l["foot"+T].rotation.y=-T*(.136*(1-d)+.066),l["shoulder"+T].rotation.set(T*(o*.026+a*.094),-.024*d*m*T,0),l["forearm"+T].rotation.set(0,0,0)}let M=(c?-.033:-.071)-d*.131+(c?.078:.083)*s-.043*h+.015*i+.129*o;l.spine.rotation.set((c?.075:-.026)+d*.038*x,(c?-.06:.092)*(1-h)-.076*d*m,M),l.head.rotation.set((c?.12:.095)*h,-l.spine.rotation.y+.098*i*(1-h),-M-(c?.127:.167)*h+.03*i),l.head.position.z=(c?.047:.038)*h,f.position.x=(c?.035:.074)-s*(c?.025:.037),f.position.y=((c?1.106:.91)-.687)*.922+(c?.018:.149)*h,f.rotation.set(0,-l.spine.rotation.y*.78+d*.052*m,-M+(c?-.123:-.316)*(1-h)+d*(c?.137:-.199)+.021*i*(1-h)+(c?-.058:-.012)*h+s*(c?.052:.071)-a*.72)}var p1=new WeakMap,Xi=(n,t,e)=>er.smoothstep(n,t,e),Is=(...n)=>new N(...n);function C3(n,t){n.updateMatrixWorld(!0);let e=[["pelvis",-1,Is(0,.6,0)],["spine",0,Is(.01,.687,0)],["head",1,Is(t?.147:.073,1.095,0)]];for(let c of[-1,1]){let u=n.getObjectByName("leg"+c).position,h=n.getObjectByName("arm"+c).position,d=e.length;e.push(["thigh"+c,0,u],["shin"+c,d,Is(.056,.32,u.z+c*.023)],["foot"+c,d+1,Is(-.018,.12,u.z+c*.04)],["shoulder"+c,1,h],["forearm"+c,d+3,Is(h.x+(t?.16:.084),h.y-(t?.261:.235),h.z+c*.07)])}let i=!!n.getObjectByName("fieldHelmet"),r=!!n.getObjectByName("launcher");i&&e.push(["weapon",1,r?Is(.045,1.106,.274):Is(.084,.91,.137)]);let s=!!n.getObjectByName("mask");s&&e.push(["ponytail",2,Is(.001,1.35,0)]);let o=c=>c<=.605?c*1.219:.737495+(c-.605)*.922;for(let c of e){let u=c[2].clone();u.y=o(u.y),u.z*=.855,s&&(u.z*=/thigh|shin|foot/.test(c[0])?.94:.9),c[2]=u}let a=[[],[]],l=[];n.traverse(c=>{if(!c.isMesh)return;let u=c.parent.name,h=u.startsWith("leg"),d=u.startsWith("arm"),p=u.endsWith("-1")?3:8,m=c.material.isMeshBasicMaterial?1:0,x=c.geometry.clone().applyMatrix4(c.matrixWorld),g=x.attributes.position,y=new Uint16Array(g.count*4),v=new Float32Array(g.count*4);for(let M=0;M<g.count;M++){let T=g.getX(M),S=g.getY(M),_=g.getZ(M),b=0,E=1,w=Xi(S,.62,.76);if(h){let O=S<.212;b=p+Number(O),E=b+1,w=1-Xi(S,O?.075:.26,O?.164:.385)}else i&&(u==="launcher"||u==="carbine"||u.startsWith("glove"))?(b=1,E=13,w=1):i&&d?(b=p+3,E=13,w=p===3?Xi(T,.025,r?.399:.473):Xi(T,.015,r?.161:.184)):d?(b=p+3,E=b+1,w=t?Xi(T,.202,.315):Xi(T,.039,.137)*(1-Xi(S,.84,.915))):u==="launcher"?(b=0,E=1,w=1):u==="fieldHelmet"||u==="portrait"||u==="mane"?(b=1,E=2,w=1):u==="nape"?(b=1,E=2,w=Xi(S,1.046,1.133)):u==="mask"?(b=1,E=2,w=Xi(S,1.018,1.112)):!i&&S>1.07&&Math.abs(_)<.2&&T>-.06&&T<.406&&(b=1,E=2,w=Xi(S,1.07,1.154));s&&u==="mask"&&T<0&&S>1.11&&(b=2,E=13,w=Xi(-T,.015,.22));let A=s?h?.94:d?.9:u==="mask"?1:.91:1;g.setXYZ(M,T,o(S),_*.855*A);let R=x.attributes.normal,C=R.getY(M)/(S<=.605?1.219:.922),L=R.getZ(M)/(.855*A),U=R.getX(M),B=Math.hypot(U,C,L)||1;R.setXYZ(M,U/B,C/B,L/B),y[M*4]=b,y[M*4+1]=E,v[M*4]=1-w,v[M*4+1]=w}x.setAttribute("skinIndex",new Ws(y,4)),x.setAttribute("skinWeight",new Xt(v,4)),a[m].push(x),l[m]=i?w3(c.material,r):c.material});let f={joints:e,layers:a.map((c,u)=>c.length?{geo:i?b3(gc(c)):gc(c),mat:l[u]}:null).filter(Boolean)};return p1.set(n,f),f}function m1(n,t){n.getObjectByName("arm1")&&!p1.has(n)&&C3(n,t)}function wh(n,t){let{joints:e,layers:i}=p1.get(n)||C3(n,t),r=new bn,s=[],o={};for(let[l,f,c]of e){let u=new Xa;u.name=l,u.position.copy(c),f!==-1&&u.position.sub(e[f][2]),(s[f]||r).add(u),s.push(u),o[l]=u}r.updateMatrixWorld(!0);let a=new xl(s);for(let l of i){let f=new gl(l.geo,l.mat);f.bind(a,new ne),f.castShadow=f.receiveShadow=!l.mat.isMeshBasicMaterial,f.frustumCulled=!1,r.add(f)}return r.rig={bones:o,skeleton:a,infected:t,cycle:0,blend:0},r}function Mc(n,t,e,i,r,s=0,o=1){let a=n.rig,l=a.bones,f=a.infected,c=t.type?.slice(1),h=(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(c==="runner"?20.6:c==="brute"||c==="rex"?8.15:f?12.7:l.weapon?13.55*o:11.9);a.blend+=((t.walk?1:0)-a.blend)*(1-Math.exp(-r*16));let d=a.blend*(1-s),p=Math.sin(e*3.15+t.id);a.cycle+=r*h;let m=a.cycle+t.id*.79,x=Math.sin(m),g=Math.cos(m),y=1-Xi(i-(t.fired??-10),0,f?.45:.19),v=1-Xi(i-t.lastHit,0,.24);l.pelvis.position.set(-y*(f?-.072:.048),.735+.006*p-d*(.016+.034*g*g),0),l.pelvis.rotation.set(.025*d*g,.11*d*x,0),l.spine.rotation.set((f?.13:.035)*Math.sin(m*.5)*d+.04*v,-x*d*.178+(f?.22:.03)*y,(f?-.135:-.021)-(f?.23:.12)*d+y*(f?-.26:.078)+.19*v+p*.018),l.head.rotation.set(f?.09*Math.cos(t.id):0,-.066*x*d+.09*p,.1*d+(f?.038:0)-.06*v);for(let M of[-1,1]){let T=M*x*d,S=Math.max(0,g*M)*d,_=.08+S*(f?.91:.78)+s*.43;l["thigh"+M].rotation.z=.048+T*(f?.68:.57)+.43*_+M*.041*(f?1:0),l["shin"+M].rotation.z=-_,l["foot"+M].rotation.z=.48*_-.52*T-.18*S,l["shoulder"+M].rotation.set(M*(.07*v+.38*s),(t.type==="0inf"||t.type==="0at"?-.015:-.12)*T,f?-.26-.43*T+.21*Math.sin(e*3+t.id+M)+y*.58-s*.86:-.035*T+.039*y-s*.81),l["forearm"+M].rotation.z=f?.09+.34*T-.22*y:.036*T}if(l.weapon&&R3(a,t,i,p,d,y,v,s),f&&E3(c,l,x,d,y,e,s),c==="howl"&&t.screamed!=null){let M=Math.sin(Math.PI*Zt((i-t.screamed)/.76,0,1))*(1-s);l.head.rotation.z+=.37*M,l.spine.rotation.z+=.29*M,l.shoulder1.rotation.z+=.61*M,l["shoulder-1"].rotation.z+=.75*M}n.position.y=c==="runner"?A3(a,t,i,d,p,v,y,s)*(1-s):0,n.rotation.z=s*1.48,n.position.x=-s*.29}function I3(n,t){return Zt((n-t)/.46,0,1)**1.45}function P3(n,t,e){let i=n.attributes.position,r=0;for(let s=0;s<i.count;s++){let o=i.getY(s);o>.27&&(r=Math.max(r,(.79*i.getX(s)+.91*i.getZ(s))/t+.79*o))}return e===2?Math.min(1.437,r*.583):Math.min(1.99,r*.812)}function L3(n,t,e,i,r){let s=n.userData.segments||[n.attributes.position.count],{position:o,normal:a,color:l,uv:f}=n.attributes,c=[],u=[],h=[],d=[],p=1/t,m=new N(.79*p,.79,.91*p).normalize(),x=0,g=oe(8182);function y(w){let A=o.getX(w),R=o.getY(w),C=o.getZ(w),L=e+.225*(x-.5)-(.79*A+.91*C)*p-.79*R,U=b?1:L;return[A,R,C,a.getX(w),a.getY(w),a.getZ(w),l.getX(w),l.getY(w),l.getZ(w),f.getX(w),f.getY(w),U]}function v(w,A){let R=w[11]/(w[11]-A[11]),C=w.map((U,B)=>U+(A[B]-U)*R),L=.017+.035*Math.sin(17*C[0]+21*C[2])+.026*Math.sin(33*C[1]+13*C[0]);return C[0]-=L*m.x,C[1]-=L*m.y,C[2]-=L*m.z,C[11]=0,C}function M(w,A=!1){let[R,C,L,U,B,O,W,G,J,Z,nt,wt]=w;if(c.push(R,C,L),A){u.push(...T);let q=(.009+.029*x)*(w[3]||.6);h.push(q*1.36,q,q*.819),d.push(.126+.074*Math.sin(1.62*R+L+x*7),.7+.12*Math.cos(C*3-L))}else{let ft=1-Zt(1-wt*1.54,0,1)*(.78+.17*Math.sin(16*R+9*C+14*L));h.push(W*ft,G*ft**1.22,J*ft**1.45),u.push(U,B,O),d.push(Z,nt)}}let T;function S(w,A,R){let C=new N().fromArray(w),L=new N().fromArray(A),U=new N().fromArray(R),B=L.sub(C).cross(U.sub(C)).normalize();B.dot(m)<0&&B.negate(),T=B.addScaledVector(m,.13).normalize().toArray(),M(w,!0),M(A,!0),M(R,!0)}let _=0,b=!1;for(let w of s){x=g(),b=!0;for(let R=_;R<w;R++)if(o.getY(R)>.264){b=!1;break}let A=[];for(let R=_;R<w;R+=3){let C=[y(R),y(R+1),y(R+2)];if(C.every(O=>O[11]>=0)){M(C[0]),M(C[1]),M(C[2]);continue}if(C.every(O=>O[11]<0))continue;let L=[],U,B;for(let O=0;O<3;O++){let W=C[O],G=C[(O+1)%3];W[11]>=0?(L.push(W),G[11]<0&&L.push(B=v(W,G))):G[11]>=0&&L.push(U=v(W,G))}U&&B&&A.push([U,B]);for(let O=1;O<L.length-1;O++)M(L[0]),M(L[O]),M(L[O+1])}if(A.length&&!i){let R=[0,0,0];for(let[B]of A)for(let O=0;O<3;O++)R[O]+=B[O]/A.length;R[1]>.42&&r.push(A[0][0]);let C=Math.min(.48,Math.max(...A.map(([B])=>Math.hypot(B[0]-R[0],B[1]-R[1],B[2]-R[2])))),L=(B,O,W,G)=>{let J=[0,0,0,G],Z=C*W;return J[0]=R[0]+O*(B[0]-R[0])-Z*m.x,J[1]=R[1]+O*(B[1]-R[1])-Z*m.y,J[2]=R[2]+O*(B[2]-R[2])-Z*m.z,J},U=L(R,0,.724,.081);for(let[B,O]of A){let W=L(B,.83,.13,.74),G=L(O,.83,.13,.71),J=L(B,1,0,1.32),Z=L(O,1,0,1.27);S(U,W,G),S(W,J,Z),S(Z,G,W)}}_=w}let E=new He;for(let[w,A,R]of[["position",c,3],["normal",u,3],["uv",d,2],["color",h,3]])E.setAttribute(w,new Xt(A,R));return E}function D3(n,t,e,{rod:i,box:r,ball:s}){let o=oe(82+n.slot),a=new N(.79/n.rad,.79,.91/n.rad).normalize();for(let l=0;l<e.length;l+=Math.max(1,Math.floor(e.length/38))){let[f,c,u]=e[l];if(f<-.1&&u<-.1)continue;let h=(d,p=0)=>[f+d*a.x+.91*p,c+d*a.y,u+d*a.z-.79*p];if(n.side===2)i(h(-.12),h(.14,.1),.057,8856858,.01,3),l%4===0&&s(...h(.124,.096),.065,.074,.063,16599308,-2);else{let d=o(),p=o(),m=o();r(...h(-.039),.072+d*.179,.059+.071*p,.053+.1*m,l%2?3354411:4471601,1,[p,m,-d]),d>.51&&(i(h(-.181),h(.119),.021,4862242,.018,1),i(h(.119),h(.157,p*.188),.017,5520433,.011,1)),l%5===0&&i(h(-.019,-.018),h(.072,.022),.016,n.side===1?7720959:16740387,.009,-2)}}}var g1=new WeakMap,bc=n=>n.build||n.sleep?0:n.hp<=.33*n.max?2:n.hp<=.68*n.max?1:0;function R0(n,t,e){if(!e)return n;g1.has(n)||g1.set(n,[]);let i=g1.get(n);if(i[e])return i[e];let r=n.clone(),s=t.rad,o=P3(r.children.find(f=>f.isMesh).geometry,s,e),a=[];r.traverse(f=>{f.name.startsWith("bridge:")&&(f.visible=!1),f.name==="radar"&&e===2&&(f.rotation.x=.86,f.position.y*=.61),f.name==="rotor"&&e===2&&(f.visible=!1),!(!f.isMesh||f.parent!==r)&&(f.geometry=L3(f.geometry,s,o,f.material.isMeshBasicMaterial,a),f.geometry.attributes.position.count||(f.visible=!1))});let l=ve("wound"+t.id+e,({rod:f,box:c,ball:u})=>{D3(t,e,a,{rod:f,box:c,ball:u});let h=oe(334+t.slot*77+e);for(let d=0;d<e*11;d++){let p=(.06+.89*h())*s,m=(.72+.29*h())*s,x=.32+h()*.74;t.side===2?(f([p,x,m],[p+.22,x*.65,m+.24],.084,10238253,.018,3),u(p,x,m,.12,.12,.12,16731926,-2)):(c(p,.18,m,.25+h()*.3,.15+.22*h(),.14+h()*.37,d%2?4731430:2369066,1,[h(),h(),h()]),f([p,.21,m],[p+.22*h(),x,m+.12],.024,3286561),d%3===0&&f([p,.23,m],[p-.11,.25,m+.17],.022,t.side===1?7722751:16742187,.009,-2))}});return r.add(l.clone()),i[e]=r,r}function N3(n){let e=new kn(new mi,new Sn({roughness:.88,metalness:.32}),768),i=new Je,r=new Ht;return e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,n.add(e),s=>{let o=0;for(let a=s.scars.length-1;a>=0&&o<768;a--){let l=s.scars[a],f=s.clock-l.t;if(s.known[Le(l)]!==2||f>24)continue;let c=l.r,u=oe(37+Math.round(l.x*40+l.y*130)),h=Math.min(1,(24-f)/4);for(let d=0;d<(c>1?32:12)&&o<768;d++){let p=u()*6.283,m=.44+u()*.76,x=Math.min(1,f/m),g=c*(.32+u()*.92)*x,y=(1-x)*c*(.74+x*3.8),v=c*(.04+u()*.092)*h;i.position.set(l.x+Math.cos(p)*g,v*.53+y,l.y+Math.sin(p)*g),i.scale.set(v*(.9+u()*2.6),v,v*(.42+u())),i.rotation.set(p+x*7,u()*3+x*6,p*.46+x*4),i.updateMatrix(),e.setMatrixAt(o,i.matrix),e.setColorAt(o++,r.setHex(d%3===0?7886663:d%4?3749432:7634045))}}e.count=o,e.visible=o>0,o&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}var U3=.727,tn=Math.sin(U3),wi=Math.cos(U3);function F3(n,t,e){let i=Math.max(t/64,e/(44*tn),Math.min(t/(t<600?13:21),e/13)*n.z),r=t/(2*i),s=e/(2*tn*i),o=.345*Zt((n.z-.48)*2.25,0,1),a=Math.cos(o),l=Math.sin(o),f=r*a+s*l,c=s*a+r*l;Object.assign(n,{w:t,h:e,dx:r,dy:s,u:i,a,b:l,extentX:f,extentY:c}),n.x=Zt(n.x,r*.88,64-r*.88),n.y=Zt(n.y,s*.88,44-s*.88)}function O3(n,t,e=0){let i=t.x-n.x,r=t.y-n.y;return it(n.w/2+(i*n.a-r*n.b)*n.u,n.h/2+((i*n.b+r*n.a)*tn-e*wi)*n.u)}function B3(n,t){let e=(t.x-n.w/2)/n.u,i=(t.y-n.h/2)/(tn*n.u);return it(n.x+e*n.a+i*n.b,n.y-e*n.b+i*n.a)}var v5=(wi*wi-tn*tn)/(2*tn*wi);function z3(){let n=oe(270468),t=256,e=new Uint8Array(t*t*4),i=o=>{let a=Float32Array.from({length:o*o},n);return(l,f)=>{l*=o/t,f*=o/t;let c=Math.floor(l),u=Math.floor(f),h=(c+1)%o,d=(u+1)%o,p=l-c,m=f-u;return p*=p*(3-2*p),m*=m*(3-2*m),((1-p)*a[u*o+c]+p*a[u*o+h])*(1-m)+((1-p)*a[d*o+c]+p*a[d*o+h])*m}},r=[4,9,18,36,72,144].map(i);for(let o=0;o<t*t;o++){let a=o%t,l=Math.floor(o/t),f=0,c=0;for(let u=0;u<6;u++){let h=r[u](a,l);f+=h*.52**u,u>1&&(c+=h*.54**(u-2))}e[o*4]=Math.round(f*124),e[o*4+1]=Math.round(c*127),e[o*4+2]=Math.floor(n()*256),e[o*4+3]=255}let s=new Xs(e,t,t,vi);return s.wrapS=s.wrapT=Hs,s.minFilter=jd,s.magFilter=Bn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var x1=[[20.19,17.12,1.31,.68],[13.47,40,.48,.51],[5.77,35,.72,.447]],k3={blast:1.18,shell:.85,lob:.87,bullet:.53,missile:.62},Th=6;function G3(n,t,e){e.fill(0);let i=0;function r(s){return Math.abs(s.x-t.x)<t.extentX+3&&Math.abs(s.y-t.y)<t.extentY+3&&n.known[Le(s)]===2}for(let s=n.fx.length-1;s>=0&&i<12;s--){let o=n.fx[s],a=n.clock-o.t,l=Math.min(o.life,o.kind==="blast"?.51:.155);!k3[o.kind]||a>=l||a<0||!r(o)||(e.set([o.x,o.y,o.air?2.5:o.h||.74,k3[o.kind]*(1-a/l)**2],i),i+=4)}for(let[s,o,a,l]of x1)r({x:s,y:o})&&(e.set([s,o,a,l*(.9+.13*Math.sin(n.clock*15+o))],i),i+=4);return i/4}var V3=`
 uniform sampler2D weather;
 uniform vec4 flames[${Th}];
 uniform vec4 site;
 uniform vec2 span;
 uniform float elapsed;
 const float pitchS=${tn},pitchC=${wi},rise=${v5};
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
   for(int i=0;i<${Th};i++){
     vec4 lamp=flames[i];
     if(lamp.w<=0.)break;
     vec3 delta=vec3(p,h)-lamp.xyz;
     float fall=max(0.,1.-dot(delta,delta)*.237);
     bounce+=vec3(1.,.483,.198)*fall*fall*lamp.w;
   }
   lit+=(lit*.84+vec3(.29,.192,.125))*min(bounce,vec3(1.28));
   // A restrained wash into distant smoke, fixed to the upper edge.
   return mix(lit,vec3(.30,.348,.376),.054*smoothstep(.67,1.,coord.y));
 }`;function H3(n){let t=new pn({transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:`varying vec2 v;varying vec3 ink;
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
 }`}),e=new kn(new Ce(1,1),t,384);e.instanceMatrix.setUsage(Vo),e.frustumCulled=!1,e.renderOrder=2,n.add(e);let i=new Je,r=new Ht;return i.rotation.x=-Math.PI/2,(s,o)=>{let a=0,l=new Set(o.ids),f=o.hoverRole&&new Set(o.roster||o.ids);for(let{unit:c}of s.values()){if(!c||c.hp<=0||a===384)continue;let u=gt(c);if(!l.has(c.id)&&!(f?.has(c.id)&&o.hoverRole===c.type)&&!c.sleep&&!(c.team&&(u.side!==2||u.house))&&!(c.rage>0&&u.body!=="inf"))continue;let h=2*(u.rad+.11)/.83;i.position.set(c.x,.057,c.y),i.scale.setScalar(h),i.updateMatrix(),e.setMatrixAt(a,i.matrix),e.setColorAt(a,r.setHex(f?.has(c.id)&&o.hoverRole===c.type?16766581:c.rage>0?16730391:c.team?16736852:7667660)),a++}e.count=a,e.visible=a>0,a&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}var y1=new WeakMap;function W3(n){if(!y1.has(n)){let t=new oi().setFromObject(n);y1.set(n,Math.max(.1,t.max.y))}return y1.get(n)}function M5(n,t,e){let i=Zt(1-t/(n.key==="hq"?n.time*.7125:n.time),0,1);return e*(.044+.956*i)}function X3(n,t){let e=n.clone(),i={tint:{value:new Ht},seconds:{value:0},front:{value:-1},bio:{value:Number(It[t.side].swarm||!1)}},r=new pn({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 world;varying vec3 n;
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
  }`});return e.traverse(s=>{s.isMesh&&(s.material=r,s.castShadow=s.receiveShadow=!1,s.renderOrder=4)}),{mesh:e,mat:r,uniforms:i}}function q3(n,t,e,i){let r=X3(n,e),s=new Li(new N(0,-1,0),0),o=new Map,a=new Map,l=W3(n);return i.add(r.mesh),t.traverse(f=>{if(!f.isMesh)return;let c=f.material;if(a.set(f,c),!o.has(c)){let u=c.clone();u.onBeforeCompile=c.onBeforeCompile,u.clippingPlanes=[s],u.clipShadows=!0,o.set(c,u)}f.material=o.get(c)}),r.uniforms.tint.value.setHex(It[e.side].color),{update(f,c){let u=M5(e,f,l);s.constant=u,r.uniforms.seconds.value=c,r.uniforms.front.value=u,r.mesh.rotation.copy(t.rotation),r.mesh.scale.copy(t.scale);for(let h of r.mesh.children)h.name==="radar"&&(h.rotation.y=c*.86)},dispose(){i.remove(r.mesh),r.mat.dispose();for(let[f,c]of a)f.material=c;for(let f of o.values())f.dispose()}}}var os;function Y3(n,t,e,i){let r=e.plan,s=e.cursor;if(os&&(!r||os.d!==r||!s)&&(n.remove(os.mesh),os.mat.dispose(),os=null),!r||!s)return;if(!os){let f=Nr(r);os={...X3(f,r),d:r,height:W3(f)},n.add(os.mesh)}let{mesh:o,uniforms:a}=os;o.rotation.y=-.33,o.position.set(s.x,.025,s.y),a.seconds.value=i;let l=ir(t,0,r,s);return a.tint.value.setHex(l?16721173:2490326),os.height}var wc=[-1,1],Rn=4342849,b5=2434853,mo=7630438,En=13089190,Sc=3758679;var _1=14142389;function oa({put:n,box:t},e,i,r,s,o,a){let l=oe(e);for(let f=0;f<a;f++){let c=i+(l()-.5)*s,u=r+(l()-.5)*o,h=.038+l()**2*.152,d=[l()*.77,l()*6,l()*.52];f%4===0?t(c,.043,u,h*1.74,.054,h*.85,f%3===0?9457465:5261632,1,d):n(new jn(1,0),c,h*.21,u,h*.91,h*.48,h*.7,f%2?mo:En,d,28)}}function Z3({box:n,rod:t},e,i,r,s,o,a,l=!1){let f=oe(4587+a*263);for(let c of wc)n(e,i+c*o*.5,r,s+.084,.064,.114,c===1?Rn:mo,28),n(e+s*.5*c,i,r,.045,o,.072,Rn,1);for(let c=-2;c<=2;c++)n(e+c*s/6,i,r,.019,o,.033,Rn,1);n(e,i+.09,r,s,.026,.048,Rn,1);for(let c=0;c<6;c++){let u=e+s*(c-2.5)/6;f()<.73&&n(u,i+o*.25+.046,r-.018,s/6-.01,o*.5-.114,.016,f()>.28?5136735:2700343,1),f()<(l?.81:.43)?n(u,i-o*.25+.04,r-.018,s/6-.01,o*.5+.053,.017,f()>.4?3357755:1515556,1):c%2&&t([u,i-o*.48,r],[u-.092,i-.032,r+.11],.012,Rn)}}function v1(n,t,e,i,r,s,o){let a=oe(o),l=$e(n),f=[[t,e],[t+r,e],[t+r,e+.15*s]];for(let c=1;c<=13;c++){let u=c/13,h=t+r*(1-u),d=e+s*(.09+.85*u+.16*(a()-.46));f.push([h,d]),c%3===1&&(n.rod([h,d-.09,i],[h+.013,d+.17,i],.011,Rn),n.rod([h+.013,d+.17,i],[h+.159,d+.23,i+.039],.011,Rn))}l(f,i,.109,En,28,.004)}function j3({box:n,rod:t},e,i,r){for(let s of wc){t([e+s*.22,i+.043,r-.116],[e-s*.22,i+.295,r-.116],.014,Rn),t([e+s*.22,i+.043,r+.116],[e-s*.22,i+.295,r+.116],.014,Rn);for(let o of wc)t([e+s*.22,i+.047,r+.108*o],[e+s*.22,i+.047,r+.136*o],.045,b5,.045,1,10)}n(e,i+.312,r,.731,.042,.306,Rn,1),n(e,i+.351,r,.69,.052,.276,9213050,7),n(e-.241,i+.391,r,.165,.042,.275,_1,7,[0,0,-.13])}function J3(n){let{box:t,rod:e,tube:i}=n;t(0,.067,-.086,3.894,.134,1.726,mo,28),t(-1.109,1.15,-.866,1.596,2.145,.119,En,27),t(-1.879,1.258,-.112,.132,2.43,1.58,En,26),t(-1.081,1.347,-.107,1.621,.123,1.609,En,28);for(let r=0;r<10;r++)t(1.164-r*.142,.192+r*.12,-.491,.16,.075,.5,10065037,28),r%3===0&&t(1.164-r*.142,.348+r*.12,-.23,.023,.384,.019,Rn,1);e([1.206,.497,-.23],[-.132,1.659,-.23],.016,Rn),v1(n,-.372,.108,-.871,2.231,2.19,83),v1(n,-1.892,2.215,-.886,1.773,.536,17),t(-1.762,1.303,.578,.244,2.399,.162,En,26),t(-.484,1.179,.578,.269,2.164,.173,En,26);for(let r=0;r<2;r++){let s=r*1.228;t(-1.129,.323+s,.583,1.091,.397,.154,En,26),Z3(n,-1.122,.888+s,.608,.991,.668,r+2),t(-1.117,1.29+s,.566,1.341,.127,.203,En,28)}t(-1.142,2.547,-.087,1.524,.138,1.67,En,28,[.013,0,-.036]),t(-1.149,2.67,-.862,1.538,.109,.109,mo,28),t(-1.875,2.743,-.149,.102,.233,1.478,En,28),t(-.34,1.747,-.073,.097,.724,1.388,12369076,27),t(1.803,.587,-.428,.136,.948,.914,En,26),t(1.525,.492,.521,.683,.723,.163,En,27,[0,0,-.097]);for(let r=0;r<11;r++){let s=.077+r*.154;e([s,1.209,-.815],[s,.784-.335*Math.sin(r*.219),-.047],.015,Rn)}t(.826,.509,-.095,1.291,.116,.674,9736845,28,[.31,.126,-.427]);for(let r of wc){let s=-1.823+r*.044;e([s,.13,.745],[s,2.428,.745],.031,Sc);for(let o=0;o<4;o++)i(s,.291+.46*o,.745,.037,.035,Rn,.037,10,1)}for(let r of wc){let s=-.327+r*.94;t(s,.745,.79,.049,1.242,.055,Sc,1),e([s,.993,.788],[s-.232,1.286,.788],.019,Rn)}t(-.322,1.325,.497,2.017,.073,.88,8356983,23,[.034,0,-.035]),t(-.322,1.424,.932,2.018,.283,.062,Rn,1,[0,0,-.035]),t(-.327,1.425,.972,1.787,.268,.021,15330273,29,[0,0,-.035]),t(-1.756,1.594,.809,.355,.701,.069,Sc,1);for(let r=0;r<3;r++)t(-1.756,1.682,.853,.054,.264,.021,_1,-1,[0,0,r*Math.PI/3]);j3(n,-.756,.131,.512);for(let r=0;r<3;r++){let s=.799+.142*r;i(s,.363,.392,.063,.46,r%2?Sc:Rn,.064,12,1),i(s,.628,.392,.061,.071,_1,.017,12,1)}t(.339,.204,.594,.411,.323,.323,Sc,1,[.08,.281,.075]),t(1.498,.178,.834,.748,.068,.118,Rn,1,[0,-.091,-.199]),oa(n,7773,1.136,.312,1.245,1.136,58),oa(n,391,-.961,.808,1.523,.294,19)}function $3(n){let{box:t,rod:e,tube:i}=n;t(0,.089,0,5.833,.178,2.791,mo,28),t(-1.42,1.66,-1.258,2.793,3.113,.143,En,27),t(-2.793,1.719,.013,.115,3.246,2.665,En,26);for(let r=0;r<3;r++){let s=.2+r*1.12,o=4.231-.884*r;t(-2.8+o/2,s,.021,o,.124,2.54,En,28);for(let l=0;l<3-r;l++){let f=-2.192+1.319*l;t(f,s+.183,1.254,1.321,.314,.14,12696496,26),Z3(n,f,s+.686,1.229,1.141,.624,r*6+l),t(f-.613,s+.563,1.273,.129,1.093,.17,En,26),t(f,s+1.046,1.238,1.323,.143,.209,mo,28),l||j3(n,f,s+.074,.487)}let a=-2.8+o;for(let l=0;l<6;l++){let f=.4*l-1.093;e([a-.148,s,f],[a+.168+l*.017,s-.052,f],.016,Rn)}t(a-.239,s+.291,-.781,.121,.507,.906,En,27)}v1(n,-.078,.179,-1.276,2.916,2.943,702),t(-2.291,3.566,.017,1.065,.165,2.672,En,28),t(-2.179,3.748,-.011,.718,.297,.743,Rn,13),i(-2.195,3.931,.061,.267,.092,mo,.352,16,1),t(-1.872,1.457,1.408,1.709,.411,.049,16777215,32,[0,0,.043]);for(let r=0;r<4;r++){let s=-.839+.457*r;t(1.591,.837,s,2.422,.147,.418,En,28,[.072,.062,-.517])}t(1.667,.263,1.16,2.092,.137,.438,mo,28,[.29,.02,.132]),oa(n,2611,1.461,.046,2.515,2.472,104)}var aa=[-1,1],qe=4671040,as=2566435,Tc=2372407,ls=10107174,go=12893616,M1=9794386,S5=15326405;function K3({rod:n},t,e,i){for(let r of aa){let s=o=>[t,i,e*r+r*o];n(s(-.114),s(.066),i,as,i,1,16),n(s(.065),s(.071),i*.73,qe,i*.73,1,14),n(s(.071),s(.086),i*.472,M1,i*.417,1,12);for(let o=0;o<6;o++){let a=o*Math.PI/3,l=[t+.052*Math.cos(a),i+.052*Math.sin(a)];n([...l,r*(e+.086)],[...l,r*(e+.096)],.012,qe,.013,1,5)}}}function w5(n){let{box:t,rod:e,tube:i}=n,r=$e(n);K3(n,-.85,.464,.241),K3(n,.95,.464,.241),t(0,.304,0,2.795,.211,.938,qe,1),t(-.516,.844,0,1.693,1.159,1.082,14076331,26),r([[.34,.34],[.34,1.226],[.698,1.207],[1.083,.741],[1.373,.677],[1.402,.383]],0,.963,go,11,.024),t(.846,.983,0,.037,.538,.906,Tc,1,[0,0,.631]);for(let s of aa){t(-.526,.685,.546*s,1.683,.158,.024,ls,1),t(-1.146,1.127,.55*s,.267,.308,.019,3757907,1);for(let o=0;o<3;o++)t(-1.146,1.127,.568*s,.052,.252,.019,go,-1,[0,0,o*1.047]);t(-.381,1.105,.556*s,.901,.327,.02,Tc,1);for(let o of aa)t(-.381+.218*o,1.105,.57*s,.389,.273,.018,4411216,1);t(.624,.918,.494*s,.413,.429,.018,Tc,1),t(.553,.62,.492*s,.438,.123,.021,ls,1),e([.808,.784,.509*s],[.658,1.162,.507*s],.018,qe),t(1.407,.561,s*.37,.026,.117,.174,9472894,1),t(.219,1.506,s*.277,.132,.081,.323,s===1?6105629:2704218,1)}t(1.414,.485,0,.024,.148,.503,as,13),t(1.415,.313,0,.09,.11,.983,qe,1,[.022,-.036,.07]),t(-.483,1.44,0,1.843,.041,1.118,11183514,25);for(let s=0;s<8;s++)t(-.87+.067*s,1.485,0,.038,.056,.483,qe,13);t(-1.37,.974,.236,.025,.873,.476,8157026,25),t(-1.397,.947,-.681,.04,1.014,.501,go,26,[0,-.091,-.018]),t(-1.415,.998,-.679,.062,.144,.51,ls,1,[0,-.091,-.018]),t(-1.404,.879,-.23,.019,.821,.415,as,1),oa(n,71,.041,.654,2.491,.311,44)}function T5(n){let{box:t,rod:e,tube:i,ball:r}=n,s=$e(n);s([[-2.58,.439],[-2.695,.746],[-2.441,1.043],[-1.908,1.365],[-.586,1.329],[-.019,1.055],[.431,.641],[-.017,.338],[-1.67,.18]],0,1.292,9339251,25,.046),s([[-2.652,.629],[-2.626,.835],[-2.491,1.033],[-1.929,1.38],[-1.541,1.365],[-1.743,.704]],0,1.325,Tc,1,.017);for(let a of aa){let l=a*.689;for(let f of[-2.235,-1.721])e([f,.716,l],[f+.119,f<-2?1.274:1.378,l],.028,go,.036,1);e([-2.572,.693,l],[-1.531,.709,l],.033,go,.034,1),e([-2.502,1.011,l],[-1.946,1.376,l],.037,go,.037,1),e([-1.966,1.38,l],[-1.423,1.358,l],.033,go,.038,1),t(-1.986,.515,l,.972,.149,.047,ls,1,[0,0,.101]),t(-1.072,.825,l,.908,.916,.063,as,1);for(let f=0;f<3;f++)t(-1.294+f*.225,.605,l+.052*a,.174,.258,.071,5131584,7);t(-.274,.844,l,.574,.843,.121,9406328,25,[0,.095*a,-.103]),t(-.291,1.016,l+.073*a,.43,.275,.038,Tc,1),t(-.29,.641,l+.066*a,.55,.117,.03,ls,1),t(-1.038,.372,.763*a,1.132,.065,.307,qe,1,[.047*a,0,.079]),e([-1.792,.243,.49*a],[-1.624,.109,.751*a],.055,qe),e([-.19,.329,.42*a],[-.265,.132,.736*a],.055,qe),e([-2.327,.089,.762*a],[.23,.113,.734*a],.052,qe,.047,1,12),e([-2.514,.224,.766*a],[-2.325,.087,.76*a],.051,qe),e([-1.384,1.334,.325*a],[.038,1.294,.293*a],.265,qe,.206,1,16),e([-.204,1.31,.305*a],[.183,1.396,.306*a],.182,6834485,.152,1,16),e([.184,1.396,.306*a],[.19,1.398,.306*a],.124,as,.119,1,16);for(let f=0;f<7;f++)t(-1.355+f*.081,1.41,.568*a,.041,.129,.023,as,1,[0,0,-.272])}e([-2.699,.736,0],[-1.93,1.398,0],.03,qe),r(-2.629,.518,.093,.263,.238,.241,qe,1),e([-.162,.772,0],[.974,.654,.042],.444,6642511,.225,1,14),e([1.141,.473,.161],[2.705,.479,.49],.208,11510925,.096,11,14);for(let a=0;a<7;a++)e([.883,.522+a*.038,.046],[1.344,.344+.038*a,.201],.022,a%2?qe:M1);for(let a of[1.74,1.962,2.159])e([a,.481,.161+(a-1.14)*.21],[a+.113,.481,.183+(a-1.14)*.21],.181-(a-1.74)*.087,ls,.177-(a-1.74)*.087,1,12);s([[2.317,.443],[2.694,.404],[2.878,1.27],[2.68,1.244]],.494,.105,ls,1,.009),t(2.332,.542,.357,.237,.055,1.165,qe,1,[-.27,-.162,.07]);for(let a=0;a<3;a++)t(2.651,.852,.563,.076,.663,.046,as,1,[0,0,a*1.047+.328]);e([2.653,.852,.414],[2.653,.852,.646],.072,qe),i(-.94,1.655,0,.081,.392,qe,.092,12,1);for(let a of[1.564,1.688,1.805])i(-.94,a,0,.227,.061,qe,.204,12,1);for(let[a,l,f]of[[1.863,.616,.453],[-1.588,-.64,.265],[.388,-1.176,.426],[-.449,1.301,.482]]){let u=Math.hypot(a,l),h=(d,p=0)=>[-.94+d*a-p*l/u,1.811-d*f,d*l+p*a/u];for(let d of aa)e(h(.039,d*.038),h(.32,d*.079),.027,qe);t(...h(.634),Math.hypot(u,f)*.709,.041,.194,3486770,1,[0,-Math.atan2(l,a),-Math.atan(f/u),"YXZ"]),t(...h(.953),.068,.047,.182,M1,1,[0,-Math.atan2(l,a),-Math.atan(f/u),"YXZ"])}oa(n,814,.036,.116,5.451,2.477,96)}function A5(n){let{box:t,rod:e,tube:i}=n;t(0,.081,0,4.789,.162,1.482,Q3,28);for(let r of[-1.96,-.635,.805]){t(r,1.115,-.438,.128,1.965,.124,qe,1,[.035,0,.025]),t(r,.319,-.397,.255,.413,.301,Q3,28),t(r,.674,.043,.481,.962,.372,r>0?qe:ls,1),t(r,.898,.254,.407,.384,.097,go,1),t(r,.969,.311,.294,.105,.038,as,1),t(r,.804,.316,.219,.047,.038,qe,13);for(let s of aa)e([r+s*.195,1.051,.204],[r+s*.327,.459,.306],.019,as),e([r+s*.327,.459,.306],[r+s*.241,.324,.326],.019,as)}for(let r=0;r<14;r++)t(-2.24+r*.23,2.087,-.091,.229,.083,1.443,11905176,23,[.026,0,.038]);t(-.762,2.098,.623,3.223,.304,.073,ls,1),t(-1.129,2.118,.674,1.854,.277,.032,S5,31);for(let r of aa){let s=r*.544;for(let o=0;o<8;o++)e([-2.235+o*.399,1.876,s],[-2.034+o*.399,2.051,s],.018,qe);t(-.723,1.893,s,3.261,.053,.064,qe),e([.813,1.908,s],[2.395,.406,s],.058,qe)}t(1.628,1.263,-.015,2.012,.085,1.154,9864564,23,[.033,0,-.774]),t(1.65,1.352,.579,2.109,.265,.092,ls,1,[.059,0,-.78]),oa(n,913,1.616,.284,1.349,.719,43)}var Q3=8485747;function ty(n){let t=n.x<32;switch(n.i){case 0:return t?null:$3;case 2:return t?T5:null;case 3:return t?J3:null;case 6:return t?w5:null;case 7:return t?A5:null;default:return null}}var Ac=8864035,fi=3157032,E5=2039839,lr=5065796,la=9735031,Ti=7750709,b1=12629396,Ah=4610391,cs=[-1,1];function ey(n,t,e,i,r,s,o){for(let a=0;a<e;a++){let l=t(),f=t(),c=.02+.18*t()**2;a%4===0?n.box(i+(l-.5)*s,c*.33,r+(f-.5)*o,c*1.7,c*.66,c*.88,a%8===0?Ti:fi,12,[.274,l*7,.12]):n.put(new jn,i+(l-.5)*s,.027+c*.16,r+(f-.5)*o,c,c*.43,c*.91,a%2===1?lr:la,[.4,5*l,.64],10)}}function ny(n){let{box:t,rod:e,put:i}=n,r=$e(n),s=oe(4568);r([[-1.91,.22],[-1.92,.54],[-1.73,.649],[1.78,.71],[1.923,.58],[1.881,.218],[1.56,.173],[-1.51,.144]],0,1.22,5130556,11,.024),t(0,.585,0,3.68,.104,1.191,fi,13);for(let o of cs){for(let l of cs){let f=l*1.263,c=u=>[f,.263,u*o];e(c(.45),c(.68),.266,E5,.26,13,24),e(c(.669),c(.692),.176,Ti,.16,11,20),e(c(.69),c(.709),.103,lr,.096,13,16);for(let u=0;u<6;u++){let h=u*1.0472;t(f+.13*Math.cos(h),.262+.13*Math.sin(h),.699*o,.031,.031,.024,fi,13)}}let a=.599*o;t(.03,.65,a,3.678,.078,.059,b1,11),t(.106,1.309,a,3.412,.099,.065,Ti,11,[.006,.004,.026]);for(let l=0;l<8;l++){let f=-1.794+l*.457;l>1&&!(o===1&&l===7)&&(t(f+.212,.484,a+.023*o,.436,.208,.054,l>2?Ah:Ac,11),t(f+.211,.591,a+.052*o,.434,.033,.015,b1,11)),!(l===1||l===2&&o===1)&&(e([f,.612,a],[f+.028+s()*.034,1.32+f*.021,a+.018*o],.034,l<3?fi:b1,.026,11,7),(l===4||l===6&&o<0)&&(t(f+.251,.992,a,.413,.575,.019,2569784,13),e([f+.064,1.179,a+.019*o],[f+.269,1.043,a+.019*o],.006,la),e([f+.269,1.043,a+.019*o],[f+.392,.757,a+.019*o],.005,la)),l<6&&(t(f+.138,.79,.388*o,.083,.447,.302,l<3?fi:4405039,7,[.04,0,.113+s()*.24]),t(f+.268,.694,.389*o,.225,.086,.295,fi,7)))}for(let l of[-1.813,1.81])e([l,.539,a],[l*.956,1.34,a],.046,lr,.035,11);t(1.925,.547,.482*o,.03,.113,.173,fi,13),e([1.933,.552,.505*o],[1.955,.552,.505*o],.045,la,.049,11,12)}t(1.903,.279,0,.083,.098,1.253,lr,13),t(1.799,1.337,0,.066,.166,1.218,Ah,11),t(1.841,1.333,0,.034,.119,.862,2697506,13),e([1.902,.625,.079],[1.775,1.304,.057],.027,lr);for(let o=0;o<8;o++){let a=-1.563+o*.441;if(o===1||o===2)continue;let l=o===0?1.136:1.368+a*.024;t(a,l,0,.449,.077,1.261,o===0?Ac:o===3?fi:la,11,[o===0?.33:0,0,o===0?-.341:.021]),o>2&&e([a,l+.031,-.595],[a,l+.031,.595],.022,lr,.023,11)}t(.64,1.456,.048,.801,.132,.839,8418904,11);for(let o=0;o<10;o++)t(.328+.064*o,1.53,.048,.026,.023,.675,fi,13);for(let o=0;o<4;o++){let a=-1.566+o*.269,l=[a-.078,1.105+s()*.15,.16];e([a,1.265,-.572],l,.024,Ti,.019,11),e(l,[a+.043,1.116,.61],.018,Ti,.02,11)}t(1.491,.708,.787,.063,1.114,.412,Ah,11,[0,.376,.153]),t(1.527,.974,.791,.071,.409,.369,fi,13,[0,.376,.153]),t(1.532,.148,.71,.375,.091,.32,fi,13),ey(n,s,78,-1.21,0,1.54,1.866)}function iy(n){let{rod:t,box:e,tube:i,ring:r,put:s}=n,o=oe(754);e(0,.128,0,5.73,.246,2.684,lr,10);for(let l of cs){let f=l*1.218;for(let c=0;c<5;c++){let u=-2.701+c*1.335,d=c===3&&l===1?.851:2.388;e(u,d*.5,f,.155,d,.165,la,10);for(let p of cs)e(u+.079*p,d*.5,f,.025,d,.179,Ac,11);if(c!==4&&(e(u+.666,.556,f,1.206,.644,.129,c===0?Ac:Ti,12),!(c===2&&l===1)&&(e(u+.666,1.081,f,1.208,.393,.143,la,10),!(c===3&&l===1)))){e(u+.674,2.229,f,1.192,.19,.137,Ti,11);for(let p=0;p<5;p++){let m=u+.104+p*.267;c!==1&&p<4&&o()>.37&&e(m+.133,1.7,f,.256,.831,.011,2370603,13),t([m,1.28,f],[m+o()*.029,2.151,f],.018,fi)}e(u+.667,1.827,f,1.226,.035,.035,fi,11)}}for(let c=0;c<7;c++){let u=-2.6+c*.841,h=[u,3.104,0];if(c>3&&l===1||(t([u,2.279,f],h,.049,Ti,.043,11),t([u,2.29,f],[u,2.29,0],.036,lr),t([u,2.29,.593*l],[u,2.67,.593*l],.036,Ti),c===6||c===4||c===2&&l===1))continue;let d=new Ce(1,1,32,6),p=d.attributes.position;for(let m=0;m<p.count;m++){let x=p.getX(m)+.5,g=p.getY(m)+.5,y=l===1?1-g:g,v=c===3?(.627+.347*o())*x*x:c===5?.301*y*x:0;p.setXYZ(m,.89*x,3.117-.84*y+.024*Math.cos(x*50.265)-v,l*1.355*y)}d.computeVertexNormals(),s(d,u-.043,0,0,1,1,1,c%3===0?Ti:6911351,void 0,11)}}for(let l=0;l<4;l++){let f=-1.947+l*.821;e(f,.406,.261,.662,.36,1.02,fi,10),t([f,.863,-.5],[f,.863,.759],.306,l===2?Ac:Ah,.306,11,16),t([f,.863,.751],[f,.863,.802],.232,lr,.217,13,16),t([f,.9,.05],[f,1.513,.05],.078,Ti,.079,11)}t([-2.3,1.486,.06],[1.118,1.486,.06],.107,Ti,.109,11);let a=2.016;i(a,2.253,-.384,.478,4.438,7422002,.342,24,12),i(a,4.481,-.384,.351,.13,fi,.359,24,11),i(a,4.552,-.384,.312,.014,1316374,.31,24,13);for(let l=0;l<7;l++)r(a,.719+l*.582,-.384,.46-l*.018,.027,lr);for(let l=0;l<15;l++)t([a-.159,.53+.257*l,.134],[a+.159,.53+.257*l,.134],.017,lr);for(let l of cs)t([a+l*.158,.374,.134],[a+l*.158,4.251,.134],.021,Ti);for(let l=0;l<7;l++)e(.483+.147*l,.739-.036*l,.719,.16,.042,1.383,l%2===0?lr:Ti,11,[.574,.041,.104]);ey(n,o,159,.898,.677,3.923,1.574)}function ry(n,t){let e=oe(713128),i=(o,a,l,f,c,u=0)=>{n.save(),n.translate(o,a),n.rotate(u),n.fillStyle=c,n.fillRect(-l/2,-f/2,l,f);let h=Math.floor(l*f*75);for(let d=0;d<h;d++)n.fillStyle=d%3?"#322e2887":"#483c3296",n.fillRect((e()-.5)*l,(e()-.5)*f,.016+e()*.064,.014+e()*.026);n.restore()},r="#e4d9b787",s="#d1a05193";for(let[o,a,l,f]of t){let c=Math.hypot(l-o,f-a),u=a===f,h=a===30?2.19:1.48,d=m=>u?Math.abs(m+o-18)<1.76||Math.abs(m+o-46)<1.76:Math.abs(m-10)<1.82||Math.abs(m-38)<1.82||Math.abs(m-30)<2.52;n.save(),n.translate(o,a),n.rotate(u?0:Math.PI/2);let p=n.createLinearGradient(0,-h,0,h);for(let[m,x]of[[0,"#201a17a0"],[.115,"#161a226e"],[.4,"#1c1c1d2a"],[.57,"#191e2035"],[.93,"#16182269"],[1,"#231d18a0"]])p.addColorStop(m,x);n.fillStyle=p,n.fillRect(0,-h,c,2*h);for(let m=.17;m<c;m+=.932){if(d(m))continue;let x=m%2<1?1:-1;for(let g of cs){let y=g*(h-.206);if(e()<.88&&i(m,y,.87,.044,"#e4dfbc76"),e()<.86){let v=g*(h-.066);i(m,v,.906,.116,"#24231fd9"),i(m,v,.859,.084,e()<.21?"#887967aa":"#81796c7a")}}if(x===1&&e()<.85&&i(m,0,.761,.049,u?s:r),e()<.145){let g=x*(h-.34);i(m,g,.416,.244,"#1b191a");for(let y=0;y<7;y++)i(m-.169+y*.056,g,.024,.201,"#98928bd0")}}for(let m=0;m<15;m++){let x=e()*c,g=(e()-.5)*h*1.5;if(!d(x))for(let y of cs)n.beginPath(),n.lineWidth=.032+e()*.038,n.strokeStyle="#211f2153",n.moveTo(x,g+y*.33),n.quadraticCurveTo(x+.867,g+y*.33,x+1.66,g+.237+y*.33),n.stroke()}n.restore()}for(let o of[18,46])for(let a of[10,30,38]){let l=a===30?2.21:1.466;for(let f of cs)i(o+.665*f,a+(l+.237)*f,1.302,.093,r),i(o+1.853*f,a-.63*f,.092,1.217,r);for(let f=0;f<9;f++)e()<.16||i(o+(f-4)*.272,a-(l+.813),.162,.711,"#d3d3c394")}for(let o of[10,30])for(let a of[28.37,35.63]){let l=a<30?-1:1,f=o===10?1.39:2.12;for(let c of cs)for(let u=0;u<5;u++)i(a+l*(u*.184),o+c*(f-.273),.093,.407,s,l*c*.51);i(a+l*1.102,o,.075,1.6*f,r)}for(let o=0;o<16;o++)i(7.224+o*.256,21.286,.093,.371,s,-.51);i(9.142,21.561,4.236,.08,r);for(let o=0;o<3;o++)i(11.437+o*.334,21.584,.189,1.22,r);for(let[o,a,l]of[[19.29,29.08,0],[42.897,30.98,Math.PI],[22.12,9.351,0],[39.132,10.692,Math.PI],[17.351,19.524,Math.PI/2]]){n.save(),n.translate(o,a),n.rotate(l),i(0,0,1.186,.116,r);for(let f of cs)i(.46,.123*f,.489,.123,r,-f*.61);n.restore()}}function sy(){let n=Array.from({length:2},()=>new Un(320,1536)),t={value:new st},e=new Di,i=new Uo;i.projectionMatrix.identity();let r=new pn({uniforms:{slope:t},side:yi,vertexColors:!0,vertexShader:`uniform vec2 slope;
  varying vec3 c;
  void main(){
   vec3 p=(modelMatrix*vec4(position,1.)).xyz;
   vec2 q=p.xz+(p.y-.03)*slope;
   gl_Position=vec4((q.x-32.)/4.,1.-q.y/22.,.82-.23*p.y,1.);
   c=min(color.rgb*.36,vec3(.55));
  }`,fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"}),s={time:{value:0},eye:{value:new N},reflection:{value:n[0].texture},shade:{value:n[1].texture}},o=1/0;function a(d){d.updateWorldMatrix(!0,!0),d.traverse(p=>{if(!p.isMesh||!p.geometry.hasAttribute("color"))return;let m=new ge(p.geometry,r);m.matrixAutoUpdate=!1,m.matrix.copy(p.matrixWorld),m.frustumCulled=!1,e.add(m)})}function l(d,p,m){if(s.time.value=m,s.eye.value.set(p.b*wi,tn,p.a*wi),Math.abs(o-p.b)<.024)return;let x=!Number.isFinite(o);o=p.b;let g=d.getRenderTarget(),y=d.getClearColor(new Ht),v=d.getClearAlpha();d.setClearColor(0,0);for(let M=0;M<(x?2:1);M++)M===1?t.value.set(31/29,21/29):t.value.set(p.b*wi/tn,p.a*wi/tn),d.setRenderTarget(n[M]),d.clear(),d.render(e,i);d.setRenderTarget(g),d.setClearColor(y,v)}let f=new pn({uniforms:s,vertexShader:`varying vec2 p;void main(){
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
  }`}),c=$r.tiles.flatMap((d,p)=>d===2?[eo(p)]:[]),u=new Ce(1.001,1.001);u.rotateX(-Math.PI/2);let h=new kn(u,f,c.length);return c.forEach(({x:d,y:p},m)=>h.setMatrixAt(m,new ne().makeTranslation(d,.034,p))),{mesh:h,register:a,refresh:l,dispose(){for(let d of n)d.dispose();e.clear(),r.dispose(),f.dispose(),u.dispose(),h.dispose()}}}var Ai=8996146,R5=12818256,fs=6448486,I0=2631464,C5=10263439,yo=5723730,Eh=13879469,C0=2633006,xo=[-1,1];function oy(n,t){let{box:e,rod:i,tube:r,ring:s}=n,o=t==="washout",a=t==="deck";if(e(0,.135,0,1.989,.253,.352,C5,10),e(0,.244,0,2.001,.047,.381,7829877,10),a){for(let l of[-.941,-.381,.381,.941])e(l,.396,0,.057,.362,.076,fs,13),e(l,.31,.046,.098,.128,.036,C0,13);for(let l of xo)e(0,.418,.086*l,2,.121,.042,8882304,11);e(0,.593,0,2,.054,.081,yo,13);for(let l=0;l<6;l++)e((l-2.5)*.33,.444,.114,.125,.067,.015,l%2?12158005:Eh,13,[0,0,.09])}else{for(let l=0;l<6;l++)e(-.825+l*.33,.088,.174,.258,.173,.064,6898991,13);for(let l of xo){let f=.543*l;s(f,.157,.289,.201,.064,2368033,[0,0,.1]);for(let c=0;c<9;c++){let u=c*Math.PI*2/9;e(f+.263*Math.cos(u),.157+.263*Math.sin(u),.288,.029,.053,.104,I0,13,[0,0,u])}i([f,.348,.361],[f,.306,.026],.016,fs),r(f,.298,.031,.076,.109,I0,.075,10,13),r(f,.366,.031,.092,.039,Ai,.092,12,13)}o?i([-.994,.51,0],[.23,.083,.344],.022,Ai,.022,13):(e(-.965,.36,0,.067,.233,.078,yo,13),e(.11,.385,0,.065,.259,.075,yo,13),i([-1,.504,0],[1,.504,0],.024,Ai,.024,13))}}function ay(n){let{box:t,rod:e,tube:i,ring:r}=n;$e(n)([[-1.95,-.452],[-2.18,.315],[-1.83,.301],[-1.762,.227],[-.91,.271],[.355,.317],[1.704,.436],[2.206,.602],[1.758,-.311]],0,1.238,8406317,11),t(0,.348,0,3.326,.077,1.249,4866359,13),t(-.352,.623,.05,1.566,.61,.987,9472375,11),t(.017,1.117,.04,.986,.439,1.03,4737345,13),t(.017,1.185,.04,1.02,.273,1.074,1581091,13),t(.014,1.358,.04,1.204,.073,1.148,11906972,11);for(let o of xo){for(let a=0;a<4;a++)t(-.485+a*.33,1.173,o*.543+.04,.032,.309,.043,11249295,13);for(let a=0;a<3;a++)t(.53*o,1.167,.04+(a-1)*.493,.057,.325,.033,Eh,13);for(let a=0;a<5;a++){let l=-1.659+a*.776;a===1&&o>0||(e([l,.273,.632*o],[l,.552+.043*a,.654*o],.022,Ai,.022,13),a<4&&e([l,.552+.043*a,.654*o],[l+.778,.593+.043*a,.652*o],.017,yo),r(l,.153,o*.689,.178,.069,I0,[0,0,.085]))}e([.167,.394,o*.461],[.086,2.03,0],.012,I0)}e([.112,1.346,0],[.059,2.343,0],.031,fs,.017,13),e([.062,2.245,0],[.517,2.065,-.123],.021,Ai,.013),e([-.926,.897,-.087],[-1.054,1.741,-.06],.174,Ai,.166,11,16),i(-1.061,1.702,-.06,.176,.118,C0,.191,16,13,[0,0,.147]);for(let o=0;o<4;o++)t(-.803,.632+o*.073,.55,.44,.034,.027,C0,13)}function ly(n){let{rod:t,box:e,ring:i,tube:r,led:s}=n;for(let o of xo){e(0,.104,o*.747,3.94,.19,.153,yo,13);for(let a of xo){e(a*1.268,.286,o*.748,.737,.323,.302,Ai,11);for(let l of xo)t([1.27*a+l*.219,.291,.654*o],[1.27*a+l*.219,.291,.96*o],.133,I0,.133,13,12);t([1.277*a,.32,.767*o],[.722*a,2.73,.571*o],.166,Ai,.116,11,8),t([1.277*a,.621,.751*o],[.066*a,2.411,.571*o],.059,fs,.059,13),t([1.277*a,.476,.74*o],[.722*a,2.44,-.57*o],.045,Ai,.045,13)}e(0,2.43,o*.646,2.36,.251,.164,Ai,11)}r(0,2.715,0,.903,.358,5327168,.93,22,13),e(0,2.988,0,3.571,.206,1.865,fs,13),e(-.946,3.475,0,1.59,.838,1.439,6846329,11);for(let o=0;o<6;o++)e(-1.669+o*.254,3.919,0,.031,.048,1.396,fs,13);for(let o of xo){e(-1.192,3.552,o*.731,.719,.372,.041,C0,1),t([-.348,3.28,.515*o],[-.102,5.784,.161*o],.081,Ai,.069,13),t([-.102,5.784,.161*o],[5.265,4.738,.297*o],.022,C0),t([-.102,5.784,.161*o],[-1.684,3.911,.65*o],.028,C0);for(let a of[3.291,3.495])e(.019,a,o*.934,3.51,.027,.028,yo,13);for(let a=0;a<10;a++)e(-1.716+a*.386,3.306,o*.928,.026,.451,.023,yo);for(let a=0;a<2;a++)e(2.17,4.094+a*.594,o*.35,6.443,.091,.076,Ai,13);for(let a=0;a<16;a++){let l=a*.396-.981,f=4.096+a%2*.591;t([l,f,o*.352],[l+.396,8.783-f,o*.352],.039,a%4===0?fs:Ai,.037,13,6),a%2===1&&e(l,4.68,0,.069,.067,.703,fs,13)}t([4.95,4.035,o*.33],[4.862,2.027,o*.125],.017,I0)}e(.784,3.302,1.015,.616,.231,.015,Eh,21),e(4.96,4.046,0,.532,.192,.907,R5,11),e(4.86,2.031,0,.328,.242,.315,9791288,11),i(4.859,1.823,0,.136,.038,fs,[0,0,0]),e(.784,3.568,.528,1.17,1.051,.902,Ai,11),e(.784,3.728,.528,1.214,.548,.944,2570307,13);for(let o=0;o<5;o++)e(.197+.293*o,3.72,1.014,.038,.586,.032,9602421,13);e(.786,4.055,.521,1.343,.087,1.083,Eh,11);for(let o=0;o<12;o++)e(1.527-o*.031,.397+o*.217,.875,.507,.043,.042,fs,13);for(let o of xo)t([1.524+o*.24,.313,.88],[1.17+o*.24,2.897,.887],.026,yo);s(-.099,5.869,0,.114,.146,.107,16737089)}var Rh=10195589,I5=8668722,_o=4077362,ca=7552553,vo=5392708,cy=1778469,Ch=[-1,1];function fy(n,t){let{put:e,box:i,rod:r}=n,s=oe(174+t*79),o=(p,m,x,g)=>{let y=new jn(1,0);e(y,p,m,x,g,.4*g,g*.68,[vo,I5,Rh,_o,6905944][Math.floor(s()*5)],[s()*.3,s()*6,s()*.25],1)};if(t===1||t===6){$e(n)([[-1.3,.23],[-1.26,.53],[-.84,.62],[.304,.607],[1.168,.491],[1.28,.285],[1.2,.173],[-1.14,.163]],0,.949,t===6?7554873:4346708,1,.027),i(-.29,.547,0,1.361,.07,.897,_o,1);for(let m of Ch){let x=.422*m;r([.079,.948,x],[.536,.54,x],.032,ca,.027,1),r([-.956,.918,x],[-1.21,.508,x],.033,_o,.039,1),r([-.434,.523,x],[-.476,.938,x],.04,_o,.035,1),i(-.879,.717,x,.407,.234,.017,cy,1,[0,0,.13]),i(-.19,.429,m*.486,.021,.327,.023,_o),i(-.022,.475,m*.491,.091,.017,.023,vo);for(let g of Ch){let y=g*.853;r([y,.246,x-.13],[y,.246,x+.13],.238,2170653,.224,1,15),r([y,.247,x-.143],[y,.246,x+.143],.121,ca,.128,1,12)}i(-.095,.661,.206*m,.164,.291,.265,3353379,1,[0,0,.15])}i(-.429,.939,0,1.13,.055,.947,t===6?8667689:vo,1,[0,0,-.047]),i(.822,.702,0,.708,.068,.917,ca,1,[0,0,.485]),i(1.263,.341,0,.099,.141,.811,1579034,1),i(1.215,.175,0,.126,.134,.994,a(),1,[.107,-.106,.1]);for(let m=0;m<52;m++)o(s()*2.77-1.39,.04,(s()-.5)*1.497,.034+s()*.153);return}function a(){return s()>.5?_o:vo}if(t===7){for(let p of[-1,0,1]){let m=p*1.42;i(m,.208,0,1.366,.399,.58,vo,1,[.017,.09*p,0]),i(m,.514,0,1.332,.3,.252,Rh,1,[.04,.09*p,.021*p]);for(let x=0;x<4;x++)i(m-.461+x*.289,.535,.139,.161,.259,.024,3093299,1,[0,.09*p,-.46]);for(let x of Ch)r([m+x*.52,.545,.038],[m+x*.529,.93+s()*.2,.012],.026,ca,.021,1)}for(let p=0;p<92;p++){let m=p*.775,x=(p+1)*.775;r([p*.047-2.1,.864+.2*Math.cos(m),Math.sin(m)*.24],[(p+1)*.047-2.1,.864+.2*Math.cos(x),Math.sin(x)*.24],.014,_o,.013,1,4)}for(let p=0;p<78;p++)o((s()-.5)*4.68,.063,(s()-.5)*1.41,.066+s()*.16);return}let l=t===0||t===2?5.63:3.66,f=t===0||t===2?2.63:1.68,c=l>5?6:4,u=l/c,h=t===3?1:t===0?3:2,d=t===0?7356725:t===2?9012597:6706250;i(0,.107,0,l,.212,f,vo,1);for(let p=0;p<c;p++){let m=-l*.5+u*(p+.5),x=Math.max(0,h-Math.floor((1+Math.cos((p+t)*1.28))*1.24));for(let g=0;g<x;g++){let y=g*1.094+.214;(g===0||s()>.55)&&i(m,y,0,u,.106,f,a(),10);for(let v of Ch){let M=(f*.5-.112)*v;if(!(v===1&&g>0&&s()<.57)&&(i(m-.391,y+.526,M,.139,1.069,.214,8484976,10),i(m+.379,y+.526,M,.175,1.056,.238,d,10),i(m,y+.161,M,.931,.259,.191,11835529,12),i(m,y+.974,M,.923,.147,.219,8879730,10),i(m,y+.274,M+.008*v,.651,.052,.275,Rh,1),s()<.43&&i(m,y+.581,M-.071*v,.66,.591,.014,cy,1),s()<.83&&r([m-.128,y+.225,M],[m-.121,y+.977,M],.016,_o),s()<.77&&i(m,y+.644,M,.702,.039,.064,ca,1,[0,0,.07]),g===x-1))for(let T=0;T<6;T++){let S=m+(T-2.5)*.141,_=.049+.46*s()**2;i(S,y+1.047+_/2,M,.133,_,.149,s()<.62?d:vo,1),s()<.52&&r([S,y+1.071,M],[S+s()*.3-.15,y+1.198+_,M+s()*.12],.015,ca,.009,1,5)}}if((p===0||p===c-1)&&i(m+Math.sign(m)*.382,y+.562,0,.154,1.102,f,d,1),g===x-1&&s()<.65){i(m,y+.925,.06,u,.113,f*.75,vo,1,[.277,0,-.04]);for(let v=0;v<8;v++)o(m+(s()-.5)*.81,y+1.04,(s()-.5)*f*.45,.056+s()*.204)}}x===0&&(i(m,.412,.031,.873,.183,f*.82,Rh,1,[.251,.14,-.105]),r([m-.227,.224,-f*.45],[m+.174,1.139,f*.39],.071,ca,.057,1));for(let g=0;g<43;g++){let y=(s()-.5)*f,v=.177+s()*.509;o(m+(s()-.5)*u,v*.61,y,.075+s()*(x?.151:.266))}}for(let p=0;p<5;p++){let m=(s()-.5)*l*.73;i(m,.496,s()-.5,.109,.112,1.252,a(),1,[s()*.5,s()*3,s()*.25])}}function uy(n,t,e,i){let r=oe(571752),s=[];for(let a=0;a<4;a++){let l=document.createElement("canvas");l.width=l.height=610;let f=l.getContext("2d"),c=t.width/2,u=t.height/2;f.drawImage(t,a%2*c+4,Math.floor(a/2)*u+4,c-8,u-8,0,0,610,610),f.globalCompositeOperation="destination-in";let h=f.createRadialGradient(305,305,85,305,305,303);h.addColorStop(0,"#000"),h.addColorStop(.55,"#000d"),h.addColorStop(1,"#0000"),f.fillStyle=h,f.fillRect(0,0,610,610),s.push(l)}function o(a,l,f,c,u,h,d=1){n.save(),n.globalAlpha=d,n.translate(l,f),n.rotate(h),n.drawImage(s[a],-c/2,-u/2,c,u),n.restore()}for(let a=0;a<172;a++){let l=1+r()*62,f=1+r()*42;if(l>29&&l<35)continue;i.some(([u,h,d,p])=>Math.abs(u===d?l-u:f-h)<1.4)||o(r()<.57?3:2,l,f,3.4+r()*6,4+r()*4,r()*6,.41+r()*.48)}for(let[a,l,f,c]of i){let u=l===c,h=Math.hypot(f-a,c-l);for(let d=0;d<h;d+=1.53+r()*1.3){let p=u?a+d:a,m=u?l:l+d;if(p>28&&p<36)continue;let x=(r()<.5?-1:1)*(l===30?2.12:1.63);o(0,p,m,3.36+r()*3,3+r()*1.46,r()*4,.44+r()*.3),o(r()<.58?2:1,p+(u?0:x),m+(u?x:0),3.2+r()*2.6,1.6+r()*1.7,u?0:Math.PI/2,.54+r()*.33)}}for(let{x:a,y:l,w:f,h:c,i:u}of e){o(1,a,l,f*1.85+2,c*1.96+1,0,.96);for(let h=0;h<4;h++)o(u===6||u===1?0:1,a+(r()-.5)*f*1.1,l+(r()-.5)*c*1.22,1.9+r()*2,1.6+r()*2,r()*6,.79)}for(let a of[8.8,55.2])o(2,a,23.9,6,3.94,.41,.7),o(3,a,26.8,5.3,5.3,1.1,.94),o(1,a+(a<32?4:-4),32.46,5.75,2.13,.17,.74);for(let[a,l,f]of[[6.1,31.05,1.01],[14.6,24.85,1.24],[20.7,30.97,.79],[26.7,27.3,.9],[11,18,1.26],[26,9,.92],[9,12,1.46],[40,11,.82],[46.6,27.5,1.41],[50.3,31.08,1.23],[58.9,26,.89],[37,31,.69],[15,38,.87],[48,37,1.32]]){o(1,a,l,f*3.42,f*3.76,r(),.77),n.save(),n.translate(a,l),n.rotate(r()*6),n.scale(f,f*.857);for(let u=0;u<110;u++){n.rotate(2.402);let h=r();n.fillStyle=u%4?"#1c171849":"#1e19176a",n.fillRect(.22,-.046,h*h*1.617,.014+r()*.071)}let c=n.createRadialGradient(0,0,.07,0,0,1.45);for(let[u,h]of[[0,"#110f0efa"],[.25,"#221d18e0"],[.45,"#42392aa2"],[.62,"#37271d8f"],[1,"#221c1800"]])c.addColorStop(u,h);n.fillStyle=c,n.fillRect(-1.45,-1.45,2.9,2.9);for(let u=0;u<189;u++){n.rotate(.916);let h=.51+r()**2*.94;n.fillStyle=u%3?"#1b1a19bf":"#b3a793a4",n.fillRect(h,0,r()*.104,r()*.073)}n.restore()}}function Mo(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function P5(n,t){let e=window.smallFront?32:64,i=Mo(64*e,44*e),r=i.getContext("2d"),s=oe(738);r.scale(e,e);for(let u=0;u<64;u+=15)for(let h=0;h<44;h+=10){let d=u%30?-1:1,p=h%20?-1:1;r.save(),r.translate(u+(d<0?15:0),h+(p<0?10:0)),r.scale(d,p),r.drawImage(t.wild,0,0,15,10),r.restore()}let o=Mo(896,608),a=o.getContext("2d");a.drawImage(t.paving,0,0,896,608),a.globalCompositeOperation="destination-in";for(let[u,h]of[[896,0],[0,608]]){let d=a.createLinearGradient(0,0,u,h);d.addColorStop(0,"#0000"),d.addColorStop(.139,"#000"),d.addColorStop(.853,"#000"),d.addColorStop(1,"#0000"),a.fillStyle=d,a.fillRect(0,0,896,608)}for(let u of[1,15,37,51])for(let h of[2,22,31])r.drawImage(o,u-.72,h-.62,15.44,10.74);r.globalAlpha=.38;for(let u=0;u<1200;u++){let h=s()*64,d=s()*44,p=s()*1.4+.2,m=r.createRadialGradient(h,d,0,h,d,p);m.addColorStop(0,u%4?"#101b23":"#9aaeb0"),m.addColorStop(1,"#1e1c2200"),r.fillStyle=m,r.fillRect(h-p,d-p,p*2,p*2)}r.globalAlpha=1;for(let[u,h,d,p]of Wo){let m=Math.hypot(d-u,p-h),x=Math.atan2(p-h,d-u),g=h===30?2.19:1.48;r.save(),r.translate(u,h),r.rotate(x),r.fillStyle="#302e2ab3",r.fillRect(0,-g-.21,m,2*g+.42);for(let y=0;y<m;y+=8){r.save(),r.translate(y,0),y/8%2&&(r.translate(8,0),r.scale(-1,1));let v=528+Math.floor(67*(1+Math.sin(y*1.12+h)));r.drawImage(t.district,525,v,481,318,0,-g,8,g*2),r.restore()}r.fillStyle="#2029364a",r.fillRect(0,-g,m,g*2);for(let y of[-1,1]){r.fillStyle="#c8c0a484",r.fillRect(0,y*(g-.19),m,.077);for(let v=0;v<m;v+=1.65)r.fillRect(v,y*.092,.94,.052);for(let v=0;v<8;v++)r.fillStyle="#0a0c1218",r.fillRect(0,y*(s()+.46),m,.062)}for(let y=6;y<m;y+=13)r.fillStyle="#d4cfaf79",r.font="bold .62px monospace",r.fillText("➜",y,.98);r.restore()}r.save(),r.translate(21.76,16.51),r.fillStyle="#36363563",r.fillRect(-2.392,-2.874,4.917,5.721),r.strokeStyle=r.fillStyle="#c8c5a687",r.lineWidth=.133,r.beginPath(),r.arc(0,0,2.164,0,2*Math.PI),r.stroke();for(let u of[-1,1])r.fillRect(.683*u-.111,-1.016,.222,2.032);r.fillRect(-.7,-.123,1.4,.246);for(let u=0;u<4;u++)r.rotate(Math.PI*.5),r.fillRect(-.427,-2.476,.854,.121);r.restore(),r.save(),r.fillStyle="#d8c9a272";for(let u=19.69;u<22.12;u+=.332)r.fillRect(u,20.07,.158,1.526);for(let u=22.24;u<26.28;u+=.442)r.fillRect(u,22.52,.28,.125);r.restore(),uy(r,t.blight,ws,Wo),r.font="900 1.44px monospace",r.fillStyle="#dad6bf6b",r.fillText("W–07",11.3,25.7),r.fillText("E–04",49,25.7);for(let u=0;u<3500;u++){let h=s()*64,d=s()*44;r.fillStyle=u%2?"#14121682":"#c5ada252",r.fillRect(h,d,s()*.13,s()*.064)}for(let u of[...ws,...Mi,...no]){r.save(),r.translate(u.x,u.y),r.scale(u.w||2,u.h||2);let h=r.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,"#11131ac9"),h.addColorStop(1,"#11141500"),r.fillStyle=h,r.fillRect(-1,-1,2,2),r.restore()}ry(r,Wo);let l=oe(4107);for(let[u,h,d,p]of[[10,30,0,"S-07"],[41,30,0,"S-08"],[22,10,0,"N-04"],[46,17,1.571,"E-12"],[18,20,1.571,"W-07"]]){r.save(),r.translate(u,h),r.rotate(d),r.font="900 1.23px monospace",r.fillStyle="#fbd99b82",r.fillText(p,-1.4,.47);for(let m of[-1,1]){r.fillStyle="#d9bb774f",r.fillRect(-2,m*1.07,4,.065);for(let x=0;x<7;x++)r.save(),r.translate(2.1+x*.265,m*.57),r.rotate(m*.51),r.fillRect(-.09,-.35,.135,.7),r.restore();r.fillStyle="#191c2073";for(let x=0;x<190;x++)r.fillRect(l()*9-4,m*(.54+l()*.245),.24,.024)}for(let m=0;m<250;m++)r.fillStyle=m%3?"#29292566":"#9d897544",r.fillRect(l()*6-2,l()*2.4-1.2,.16*l(),.085*l());r.restore()}let f=oe(781);for(let[u,h,d]of[[20.42,16.92,2.47],[5.38,34.821,1.93],[13.622,39.903,1.857],[24.81,20.84,1.617]])for(let p=0;p<60;p++){let m=f()*6.283,x=f()*d,g=u+Math.cos(m)*x,y=h+Math.sin(m)*x,v=r.createRadialGradient(g,y,0,g,y,.33+f()*.61);v.addColorStop(0,"#1b140e83"),v.addColorStop(1,"#2d211600"),r.fillStyle=v,r.fillRect(g-1,y-1,2,2)}for(let u of[10,30,38])for(let h=0;h<18;h++){let d=s()*64,p=u+(s()-.5)*2.4;r.save(),r.translate(d,p),r.rotate(s()*.24-.12),r.fillStyle="#0f141d26";for(let m=0;m<34;m++)for(let x of[-1,1])r.fillRect(.083*m,x*.35,.043,.148);r.restore()}for(let u=0;u<84;u++){let h=s()*64,d=s()*44;if(!$r.tiles[Le({x:h,y:d})]&&d<22)continue;r.save(),r.translate(h,d),r.scale(.2+s()*2,.08+s()*.48);let p=r.createLinearGradient(0,-1,0,1);p.addColorStop(0,"#1923236b"),p.addColorStop(.86,"#8a949418"),p.addColorStop(1,"#ebf2da2e"),r.fillStyle=p,r.beginPath();for(let m=0;m<25;m++){let x=m/24*Math.PI*2;r.lineTo(Math.cos(x)*(.75+s()*.3),Math.sin(x)*(.42+s()*.56))}r.closePath(),r.fill(),r.restore()}for(let u of[8,12,27.58,32.45,39.72])for(let h of[16,48]){r.save(),r.translate(h,u),r.scale(1,1.6);let d=r.createRadialGradient(0,0,.07,0,0,2.1);d.addColorStop(0,"#ffc26e30"),d.addColorStop(1,"#ffab4200"),r.fillStyle=d,r.fillRect(-2.1,-2.1,4.2,4.2),r.restore()}r.save(),r.globalCompositeOperation="soft-light",r.globalAlpha=.32;for(let u=0;u<64;u+=6)for(let h=0;h<44;h+=6){r.save(),r.translate(u+(u%12?6:0),h+(h%12?6:0)),r.scale(u%12?-1:1,h%12?-1:1);let d=t.scale.width*.5;r.drawImage(t.scale,5,d+5,d-10,d-10,0,0,6,6),r.restore()}r.restore();let c=new pi(i);return c.colorSpace=ln,c.anisotropy=8,c}var Ec=5595239,Ih=2567218,hy=9851702;function dy(n){return n==="ore"?ve("portOre",Xx):n==="crane"?ve("portCrane",ly):n==="tug"?ve("portTug",ay):["deck","pier","washout"].includes(n)?ve("port"+n,t=>oy(t,n)):ve("port"+n,({box:t,rod:e,ring:i,led:r,tube:s,ball:o,pad:a})=>{if(n==="post"||n==="lamp"){let l=n==="post";if(!l){s(0,.36,0,.26,.7,Ec,.194,12,1);for(let f=0;f<3;f++)s(0,.34+.14*f,0,.247-f*.014,.076,hy)}l&&(s(0,.24,0,.7,.48,Ec,.51,8,0),i(0,.42,0,.52,.044,hy));for(let f of[-1,1])if(e([f*.093,0,0],[0,2.9,0],.071,Ih,.046),t(.32*f,2.89,0,.74,.071,.11,Ih),t(.622*f,2.9,0,.336,.126,.25,Ec),r(.62*f,2.83,.076,.244,.104,.15,l?16760900:16772809),l){t(0,2.1,.18*f,.99,.676,.063,Ec,11),t(0,2.117,.219*f,.909,.414,.028,14078141,20);for(let c=0;c<4;c++)t((c-1.5)*.199,1.836,.222*f,.099,.08,.037,c%2?Ih:14201202,13,[0,0,-.483])}}else{let l=[10240811,3301751,12032603,7698772][n];t(0,.55,0,2.86,1.1,1.24,l,0);for(let f=-1;f<=1;f+=2){t(f*1.435,.53,0,.08,1.06,1.19,Ec,1);for(let c=-1;c<=1;c+=2)t(f*1.482,.56,c*.27,.055,.97,.041,12238260);for(let c=-8;c<=8;c++)t(c*.152,.56,.622*f,.059,.96,.049,l);t(.65,.68,f*.66,.58,.24,.013,14010283,0),t(0,1.104,f*.63,2.95,.055,.042,Ih)}}})}function py(n){let t=$r,e=n.foliage,i=oe(932),r=new bn,s=[],o=[],a=sy(),l=new Map,f=[],c=[[],[],[],[]],u=P5(t,n),h=u.clone();h.colorSpace=Bi,h.needsUpdate=!0;let d=new ge(new Ce(64,44),new Sn({map:u,roughness:.83,bumpMap:h,bumpScale:.137,metalness:.06}));d.rotation.x=-Math.PI/2,d.position.set(64/2,0,44/2),d.receiveShadow=!0,r.add(d);function p(E,w,A,R=0,C=0){let L=dy(E).clone();return L.position.set(w,C,A),L.rotation.y=R,r.add(L),Math.abs(w-32)<=7&&E!=="ore"&&a.register(L),L}for(let E of Mi)p("ore",E.x,E.y);for(let E of no)p("post",E.x,E.y);for(let E of ws){let{x:w,y:A,w:R,h:C,i:L}=E;if([0,1,2,3,6,7,8,10].includes(L)){let B=ty(E);if(B){let J=ve("coast:district"+L,B).clone();J.rotation.y=L===2?-Math.PI/2:L===6?.036:0,J.position.set(w,0,A),r.add(J);continue}let O=L===10&&w<32||L===1&&w>32,G=(L===0&&w<32||L===2&&w>32?ve("coast:pump",iy):O?ve("coast:bus",ny):ve("ruin:"+L,J=>fy(J,L))).clone();L===10&&s.push(G),G.position.set(w,0,A),G.rotation.y=(C>R?Math.PI/2:0)+(w>32?Math.PI:0)+(O?-.039:[1,6].includes(L)?.15:0),r.add(G);continue}if(L===4||L===5){p("crane",w,A,(w>32?Math.PI:0)+(L===5?w>32?.98:-.98:0));continue}let U=C>R;for(let B=0;B<Math.max(1,Math.floor(Math.max(R,C)/3));B++)for(let O=0;O<Math.floor(Math.min(R,C)/1.21);O++){let W=B*3-(Math.max(R,C)>=6?1.5:0),G=O*1.3-(Math.min(R,C)>=2.43?.65:0);for(let J=0;J<1+(L+B+O)%2;J++)p((L+O+B+J)%4,w+(U?G:W),A+(U?W:G),U?1.57:0,J*1.13)}}for(let[E,w]of[[29,Math.PI/2],[35,-Math.PI/2]]){for(let[A,R]of[[0,8],[12,27],[33,44]])for(let C=A+1;C<R;C+=2)p((C+E)%5?"pier":"washout",E,C,w);for(let A of[8,12,27,33])if(p("lamp",E,A),E===29)for(let R=0;R<3;R++)p("deck",30+2*R,A,A===8||A===27?Math.PI:0)}for(let[E,w,A]of[[30.364,23.72,1.16],[33.34,36.83,-1.35]]){let R=dy("tug").clone();R.position.set(E,-.094,w),R.rotation.set(.248,A,-.127,"YXZ"),r.add(R),a.register(R)}let m=[];for(let E of[16,48])for(let w of[8,12,27.58,32.45,39.72])m.push(p("lamp",E,w));for(let E=0;E<$r.tiles.length;E++){let w=eo(E);(w.x<1||w.x>63||w.y<1||w.y>43)&&$r.tiles[E]===3&&i()<.61&&c[0].push([w.x,w.y,2+i()*3])}for(let E=0;E<850;E++){let w=i()*64,A=i()*44,R=$r.tiles[Le({x:w,y:A})];!R&&(A<22||A>31||w<2||w>62||i()<.055)&&c[i()<.6?1:3].push([w,A,.39+i()**2*1.5]),!R&&A<21&&i()<.23&&c[0].push([w,A,2+i()*2]),R===1&&i()<.09&&c[3].push([w,A,.35+i()*.44])}let x=oe(5827),g=[[],[],[]],y=[[],[],[]];for(let[E,w]of c[0].entries()){let A=w[0]<1.1||w[0]>62.9||w[1]<1.1||w[1]>42.9;if(ws.some(R=>Math.abs(w[0]-R.x)<R.w*.5+.35&&Math.abs(w[1]-R.y)<R.h*.5+.37)){w[2]=0;continue}if(!(x()<(A?.56:.17))){if(!A&&x()<.35){w[2]=0;continue}g[E%3].push(new ne().makeRotationY(x()*6).scale(new N(.94,w[2]/2.76,.94)).setPosition(w[0],0,w[1])),w[2]=0}}c[0]=c[0].filter(E=>E[2]>0);for(let[E,w]of[[11.7,22.4],[7.2,21.1],[15.38,21.22],[20.36,24.53],[2.78,35.96],[40.83,24.2],[48.42,23.45],[50.33,22.562],[56,21.1]])for(let A=0;A<2;A++)g[A].push(new ne().makeRotationY(x()*6).scale(new N(.868,.482+x()*.679,.98)).setPosition(E+x()*.867,0,w+.528*x()));for(let[E,w]of[[6.1,31.05],[14.6,24.85],[20.7,30.97],[26.7,27.3],[5,35],[9,20],[24,21],[43,17],[40,21],[37,31],[59,35],[55,20],[8.4,23.41],[52,24],[16,32.5],[46,27.3]]){let A=2+Math.floor(x()*6),R=x()*6.283;for(let C=0;C<A;C++){let L=R+(x()-.5)*3.82,U=.529+x()*1.186,B=.366+x()*.593;y[C%3].push(new ne().makeRotationY(L).scale(new N(B*(.62+x()*.8),B*(.39+x()*.58),B)).setPosition(E+Math.cos(L)*U,0,w+Math.sin(L)*U))}}for(let E=0;E<3;E++)for(let[w,A,R]of[["tree",qx,g],["debris",Yx,y]]){let C=ve("port"+w+E,L=>A(L,E)).children[0];_(C.geometry,C.material,R[E])}let v=Mo(1240,1240),M=v.getContext("2d");M.drawImage(e,0,0,1240,1240);let T=M.getImageData(0,0,1240,1240),S=T.data;for(let E=0;E<S.length;E+=4){let w=Math.min(S[E],S[E+2])-S[E+1];w>21&&(S[E+3]=Math.max(0,255-(w-21)*6),S[E]=Math.min(S[E],S[E+1]+22),S[E+2]=Math.min(S[E+2],S[E+1]+6))}M.putImageData(T,0,0);for(let[E,w]of c.entries()){let A=Mo(600,600);A.getContext("2d").drawImage(v,E%2*620+10,Math.floor(E/2)*620+10,600,600,0,0,600,600);let R=new pi(A);R.colorSpace=ln,R.anisotropy=4;let C=new Ce(1,1);C.rotateX(-.74);let L=new Zn({map:R,side:yi,alphaTest:.48,color:E===0?9669751:E===1?8617591:10395546});f.push(R,C,L),_(C,L,w.map(([U,B,O],W)=>new ne().makeScale((W%2?-1:1)*O*(.917+.214*Math.cos(U*2.16)),O*(E?.79+.192*Math.sin(B*7):1),O).setPosition(U,O*.34,B-.15*O)))}function _(E,w,A,R=!0){let C=new kn(E,w,A.length);A.forEach((L,U)=>C.setMatrixAt(U,L)),R&&o.push([C,A]),C.receiveShadow=!0,C.castShadow=R,r.add(C)}for(let[E,w]of l)_(E.geometry,E.material,w);r.add(a.mesh);let b=[];return{g:r,lampVisible(E,w){return!b.some(A=>Math.abs(A.x-E)<A.r&&Math.abs(A.y-w)<A.r)},sea:a,land:d,layout(E){for(let w of s)w.visible=zi(E)===$r},clearSites(E){b=E;for(let w of m)w.visible=this.lampVisible(w.position.x,w.position.z);for(let[w,A]of o){let R=0;for(let C of A){let L=C.elements[12],U=C.elements[14];E.some(B=>Math.abs(B.x-L)<B.r&&Math.abs(B.y-U)<B.r)||w.setMatrixAt(R++,C)}w.count=R,w.instanceMatrix.needsUpdate=!0,w.boundingSphere=null}},dispose(){for(let E of r.children)E.isInstancedMesh&&E!==a.mesh&&E.dispose();f.forEach(E=>E.dispose()),d.material.map.dispose(),d.material.dispose(),d.geometry.dispose(),a.dispose()}}}var S1=6;function my(n,t){let e=0,i=new Set(t);for(let[r,s]of n){if(!s.mesh.rig)continue;let o=s.unit,a=i.has(r)&&o.team===0&&o.hp>0&&!o.in&&!o.sleep&&!s.fellAt;a&&e++,s.highlight!==a&&(s.highlight=a,s.mesh.traverse(l=>{l.isSkinnedMesh&&(a?l.layers.enable(S1):l.layers.disable(S1))}))}return e}function gy(n){let t=new Un(1,1,{depthTexture:new tr(1,1),samples:0}),e=new Un(1,1,{depthTexture:new tr(1,1),samples:0}),i=new Zn({colorWrite:!1}),r=new st,s={image:{value:t.texture},range:{value:t.depthTexture},personnel:{value:e.depthTexture},showThrough:{value:!1},lineWidth:{value:1},pixel:{value:new st},weather:{value:z3()},site:{value:new Ae},span:{value:new st},elapsed:{value:0},flames:{value:new Float32Array(Th*4)},radius:{value:1},strength:{value:1}},o=new Di,a=new Mr(-1,1,1,-1,0,2),l=new pn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;
 uniform sampler2D image, range, personnel;
 uniform bool showThrough;
 uniform float lineWidth;
 uniform vec2 pixel;
 uniform float radius,strength;
 vec3 color(vec2 p){return texture2D(image,p).rgb;}
 float depth(vec2 p){return texture2D(range,p).x*234.;}
 ${V3}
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
 }`}),f=new ge(new Ce(2,2),l);return f.frustumCulled=!1,o.add(f),(c,u,h,d,p,m)=>{if(!d){n.render(c,u);return}if(s.site.value.set(h.x,h.y,h.a,h.b),s.span.value.set(h.w/h.u,h.h/h.u),s.elapsed.value=m.clock,G3(m,h,s.flames.value),n.getDrawingBufferSize(r),(t.width!==r.x||t.height!==r.y)&&t.setSize(r.x,r.y),s.pixel.value.set(1/r.x,1/r.y),s.radius.value=Math.max(3,h.u*n.getPixelRatio()*.38),s.strength.value=d===2?1:.9,n.setRenderTarget(t),n.render(c,u),s.showThrough.value=p>0,p){e.setSize(r.x,r.y),s.lineWidth.value=n.getPixelRatio()*1.45;let x=u.layers.mask,g=n.shadowMap.autoUpdate,y=c.overrideMaterial;try{u.layers.set(S1),n.shadowMap.autoUpdate=!1,c.overrideMaterial=i,n.setRenderTarget(e),n.render(c,u)}finally{c.overrideMaterial=y,n.shadowMap.autoUpdate=g,u.layers.mask=x}}n.setRenderTarget(null),n.render(o,a)}}var xy=12,yy=840,L5=new Set(["0tank","0arty","0truck"]);function D5(){let n=[],t=new Map,e,i=-1;return(r,s)=>{if(e!==r&&(e=r,n=[],t.clear(),i=-1),r.frame===i)return n;i=r.frame;let o=new Set;for(let l of s){if(!L5.has(l.type)||l.hp<=0||r.known[Le(l)]!==2)continue;o.add(l.id);let f=t.get(l.id);if(f){let c=l.x-f.x,u=l.y-f.y,h=Math.hypot(c,u);if(h<.188)continue;if(h<.975){let d=l.type==="0truck",p=Math.atan2(u,c);for(let m of[-1,1]){let x=(l.x+f.x)*.5-m*u/h*.68,g=(l.y+f.y)*.5+m*c/h*.68;!ki(x,g)&&r.known[Le({x,y:g})]===2&&n.push({x,y:g,t:r.clock,angle:p,length:h+.018,width:d?.217:.335,truck:d})}}}t.set(l.id,{x:l.x,y:l.y})}for(let l of t.keys())o.has(l)||t.delete(l);let a=Math.max(0,n.length-yy);for(;a<n.length&&r.clock-n[a].t>=xy;)a++;return a&&(n=n.slice(a)),n}}function _y(n){let t=D5(),e=new pn({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 uv0;varying vec3 param;
 void main(){uv0=uv;param=instanceColor;
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 uv0;varying vec3 param;
 void main(){
 vec2 p=uv0-.5;
 float side=abs(p.y)*2.;
 float groove=fract(uv0.x*param.x*9.+side*param.y);
 float v=(1.-smoothstep(.62,.97,side))*(.12+.21*(1.-smoothstep(.41,.56,groove)));
 gl_FragColor=vec4(.026,.016,.009,v*param.z);
 #include <colorspace_fragment>
 }`}),i=new kn(new Ce(1,1),e,yy);i.frustumCulled=!1,i.renderOrder=-2,i.instanceMatrix.setUsage(Vo),n.add(i);let r=new Je,s=new Ht;return(o,a)=>{let l=t(o,Array.from(a.values(),c=>c.unit)),f=0;for(let c of l)o.known[Le(c)]===2&&(r.rotation.set(-Math.PI/2,-c.angle,0,"YXZ"),r.position.set(c.x,.012,c.y),r.scale.set(c.length,c.width,1),r.updateMatrix(),i.setMatrixAt(f,r.matrix),i.setColorAt(f++,s.setRGB(c.length,c.truck?.547:.07,1-((o.clock-c.t)/xy)**2)));i.visible=f>0,i.count=f,f&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}}function vy(n,t){let e=t?.[n];if(!e)return"media/"+n;if(!e.startsWith("data:image/webp;base64,"))return e;let i=atob(e.slice(e.indexOf(",")+1)),r=new Uint8Array(i.length);for(let o=0;o<r.length;o++)r[o]=i.charCodeAt(o);let s=URL.createObjectURL(new Blob([r],{type:"image/webp"}));return t[n]=s,s}var Ph=n=>document.querySelector(n),Ty,Ay,Ey,Ry,Cy=Math.PI,dt={x:17,y:53,z:1,u:30},qi=new Map;var Yi,P0,Ei;var L0,Lh,Ri,ui,ii,K,ei;var N5,A1,w1,E1;var D0=n=>vy(n,window.bundle),Ic=1,My,Iy,R1;function C1(n){Ic=n,Yi&&(Yi.shadowMap.enabled=n!==0,K.canvas.width=1)}var by;function Dh(){return new Promise(n=>{let t=setTimeout(n,180);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(t),n()}))})}var Rc=new Map;function Py(n){if(!Rc.has(n)){let t=new Image;t.src=D0(n+".webp"),Rc.set(n,t.decode().then(()=>t).catch(e=>{throw Rc.delete(n),e}))}return Rc.get(n)}function I1(n){return by??=(async()=>{let t={};return await Promise.all(["alloy","paving","weave","fabrics","crew","dock","scale","industrial","district"].map(async e=>{t[e]=await Py(e),n?.(Object.keys(t).length)})),S3(t.fabrics),M3(t.alloy,t.paving,t.weave,t.crew,t.dock,t.scale,t.industrial,t.district),t})().catch(t=>{throw by=null,t})}async function Ly(n){window.loadingScreen("正在解码战场贴图 · 请保持页面在前台",0);let t=I1(),e=0,i=!1;for(let f of Rc.values())f.then(()=>{i||n?.(++e)},()=>{});let r=await t;if(i=!0,n?.(Object.keys(r).length),await Promise.all(["wild","foliage","blight"].map(async f=>{r[f]=await Py(f),n?.(Object.keys(r).length)})),window.loadingScreen("资源已就绪 · 正在初始化战场…",100),await Dh(),Yi=new s0({canvas:Ph("#scene"),antialias:!window.smallFront,alpha:!0,powerPreference:window.smallFront?"default":"high-performance"}),Ph("#scene").addEventListener("webglcontextlost",()=>window.loadingScreen("设备图形资源不足，请关掉多余页面后重试。",null,!0)),Yi.shadowMap.enabled=!window.smallFront,Yi.localClippingEnabled=!0,Yi.shadowMap.type=bs,rx(),Ey=gy(Yi),Ei=new Di,Ei.background=new Ht(1383971),P0=new Mr(-1,1,1,-1,1,235),Lh=new No(14018047,9074523,1.32),Ri=new Js(16769453,2.39),Ri.castShadow=!0,Ri.shadow.mapSize.set(2048,2048),Ri.shadow.bias=-23e-5,Ri.shadow.normalBias=.03,Object.assign(Ri.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:1,far:150}),Ei.add(Lh,Ri,Ri.target),K=Ph("#hud").getContext("2d"),ei=Ph("#radar").getContext("2d"),N5=Mo(64,44),A1=Mo(64,44),window.smallFront)Lh.intensity=1.5;else{let f=new M0,c=new to(Yi);Ei.environment=c.fromScene(f,.08).texture,Ei.environmentIntensity=.34,c.dispose(),f.dispose()}let s=new Js(9292799,1.35);s.position.set(12,5,-6),Ei.add(s),Ri.color.setHex(16767658),Ri.intensity=3.3,Lh.intensity=1.05,Yi.toneMapping=ko,Yi.toneMappingExposure=1.04,window.loadingScreen("正在构建断潮港地形…",null),await Dh(),L0=py(r),Ei.add(L0.g),Ay=N3(Ei),Ry=_y(Ei),Ty=H3(Ei);let o=Mo(128,128),a=o.getContext("2d"),l=a.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"#060604ea"),l.addColorStop(.47,"#08070abb"),l.addColorStop(1,"#110c0e00"),a.fillStyle=l,a.fillRect(0,0,128,128),Iy=new Sn({map:new pi(o),transparent:!0,depthWrite:!1}),R1=new Ce(1,1),R1.rotateX(-Cy/2)}function U5(n=Ne[0]){dt.z=.88,dt.x=n.x+2,dt.y=n.y-2.5,Pc()}function Pc(){let n=K.canvas,t=Math.min(devicePixelRatio,window.smallFront&&Ic===0?1:innerWidth<750?1.5:[1,1.55,2][Ic]);ui=n.clientWidth,ii=n.clientHeight,!(!ii||!ui)&&((n.width!==Math.round(ui*t)||n.height!==Math.round(ii*t))&&(Yi.setPixelRatio(t),Yi.setSize(ui,ii,!1),n.width=Math.round(ui*t),n.height=Math.round(ii*t),K.setTransform(t,0,0,t,0,0)),F3(dt,ui,ii))}var Qt=(n,t=0)=>O3(dt,n,t),Ps=n=>B3(dt,n),P1=(n,t)=>Zi(Ps(it(ui/2+n,ii/2+t)));function Uh(n,t=it(ui/2,ii/2)){let e=Ps(t);dt.z=Zt(dt.z*n,.38,3.1),Pc();let i=Ps(t);dt.x+=e.x-i.x,dt.y+=e.y-i.y,Pc()}function Zi(n){n&&(dt.x=n.x,dt.y=n.y,Pc())}var Nh=n=>gt(n).fly?2.35:gt(n).house?gt(n).rad*.59:gt(n).body==="inf"?.58:.53;function Dy(n,t){let e=null,i=1/0;for(let r of n.all){if(!lo(n,r))continue;let s=Qt(r,Nh(r)),o=gt(r),a=St(t,s)/(Math.max(14,dt.u*(o.rad+.15))*(o.house?1.1:1));a<=1.12&&a<i&&(i=a,e=r)}return e}function yn(n,t,e,i=1,r=!1){let s=Qt(n);K.beginPath(),K.ellipse(s.x,s.y,t*dt.u,t*dt.u*tn,0,0,7),r?(K.fillStyle=e,K.fill()):(K.lineWidth=i,K.strokeStyle=e,K.stroke())}function hn(n,t,e,i=1){K.strokeStyle=e,K.lineWidth=i,K.beginPath(),K.moveTo(n.x,n.y),K.lineTo(t.x,t.y),K.stroke()}function ni(n,t,e="#fff"){K.font="bold 12px sans-serif",K.textAlign="center";let i=K.measureText(t).width;K.fillStyle="#0a1015da",K.fillRect(n.x-i/2-5,n.y-13,i+10,19),K.fillStyle=e,K.fillText(t,n.x,n.y)}function F5(n){if(E1!==n.frame){let e=A1.getContext("2d"),i=e.createImageData(64,44);for(let r=0;r<n.known.length;r++)i.data[4*r]=4,i.data[4*r+1]=13,i.data[4*r+2]=21,i.data[4*r+3]=[179,110,0][n.known[r]];e.putImageData(i,0,0),E1=n.frame}let t=Qt(it(0,0));K.save(),K.translate(t.x,t.y),K.transform(dt.a,dt.b*tn,-dt.b,dt.a*tn,0,0),K.drawImage(A1,0,0,64*dt.u,44*dt.u),K.restore()}function Ye(n,t,e,i){if(t<=0)return;let r=K.createRadialGradient(n.x,n.y,0,n.x,n.y,t);r.addColorStop(0,"#fff3d8"),r.addColorStop(.25,e),r.addColorStop(1,e+"00"),K.globalAlpha=i,K.fillStyle=r,K.fillRect(n.x-t,n.y-t,2*t,2*t),K.globalAlpha=1}function Cc(n,t,e,i=!1){let r=nr.half,s=i?Fp:nr.width,o=[[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,l])=>Qt(Zo(n,a,l)));K.beginPath();for(let a of o)K.lineTo(a.x,a.y);if(K.closePath(),K.fillStyle=e,K.fill(),K.strokeStyle=t,K.lineWidth=1.6,K.stroke(),!i)for(let a=-3;a<=3;a++){let l=Qt(Zo(n,a,-.64));hn(l,Qt(Zo(n,a+.37,.38)),t,1.2)}}function O5(n,t){for(let e of n.lines||[]){if(n.clock>e.end||e.i&&n.known[Le(e)]!==2)continue;let i=n.clock-e.start,r=Si(n,e.from);if(i<0){let o=e.i?"#ff7560":"#ffb34a";if(Cc(e,o,"#ff662322"),r){let a=1+i/nr.arm;for(let l=-3;l<=3;l++){let f=Zo(e,l*1.01,0),c=u=>Qt(it(r.x+(f.x-r.x)*u,r.y+(f.y-r.y)*u),1.1*(1-u)+Math.sin(u*Cy)*2.8);hn(c(Math.max(0,a-.067)),c(a),o,1.9),Ye(c(a),.212*dt.u,o,.95)}}ni(Qt(e,.63),e.i?"燃烧弹来袭 · 立即分散":"封锁准备",o);continue}let s=Math.min(1,(e.end-n.clock)*2);for(let o=0;o<31;o++){let a=o*73.37%1,l=(o/30-.5)*6.95,f=.703*Math.sin(o*5.49),c=Zo(e,l,f);if(ki(c.x,c.y))continue;let u=Qt(c,.09),h=(i*(1.38+a*.72)+a)%1,d=dt.u*(.68+.21*Math.sin(a*6.28+i*6));Ye(u,d*1.48,"#ff5c0e",s*.31),rr(K,o,0,u.x+h*h*d*.74,u.y-d*(.38+h*1.55),d*(.61+.63*h),s*.39*(1-h),a+h),K.save(),K.globalCompositeOperation="lighter",rr(K,o,2,u.x+h*d*.24,u.y-d*h*.83,d*(.8-h*.52),s*(.9-.65*h),a*3+h*.91),K.restore();let p=Qt(c,h*(1.47+a));hn(it(p.x+d*.22*h,p.y),it(p.x+d*.25*h,p.y-.05*dt.u),"#ffc87f",.92)}}}function L1(n,t,e){return it(n.x+Math.cos(-.33)*t+Math.sin(-.33)*e,n.y+Math.cos(-.33)*e-Math.sin(-.33)*t)}var B5={hq:[.359,1.517,1.492],camp:[0,1.104,1.096],plant:[1.086,2.123,.775],tech:[-.178,.817,1.057]};function k5(n,t){O5(n,t),K.save();let e=(i,r,s,o,a)=>{if(!r||Math.abs(dt.x-i.x)>dt.extentX+4||Math.abs(dt.y-i.y)>dt.extentY+7)return;let l=Qt(i,o);a&&Ye(l,s*dt.u*(.54+.12*Math.sin(t*15+i.y)),"#ff7112",r*.74);for(let f=0;f<7;f++){let c=(t*.45+f/7+i.x)%1,u=s*dt.u*(.19+c*.58),h=l.x+dt.u*(c*c*1.86+Math.sin(f*4)*.14),d=l.y-c*dt.u*s*2.95;rr(K,f,a?0:1,h,d,u*1.39,r*(1-c)*.88,f*2.63+c),a&&c<.36&&rr(K,f,2,h,d,u*1.59,r*(1-c/.36),f-c*3)}K.globalAlpha=1};if(n.map!=="port-before-annex")for(let i of[9,55]){let r=it(i,20);n.known[Le(r)]===2&&e(r,.63,1.08,.58,!1)}for(let[i,r,s,o]of x1){let a=it(i,r);n.known[Le(a)]===2&&e(a,.79,o,s,!0)}for(let i of n.scars||[])n.clock-i.t<13&&n.known[Le(i)]===2&&e(i,1-(n.clock-i.t)/13,i.r,.16,!0);for(let i of n.all){let r=gt(i);if(!(i.build||!lo(n,i)))if((r.house||r.body==="armor")&&bc(i)){let s=bc(i)===2,o=r.house?it(i.x+.32*r.rad,i.y+.71*r.rad):i;e(o,1-i.hp/i.max,r.rad*.76,Nh(i),s),s&&r.house&&e(it(i.x-.41*r.rad,i.y-.26*r.rad),.88,.55*r.rad,1.02,!0)}else if(i.type==="0grid")for(let[s,o,a]of o1)e(L1(i,s,a),.36,.696,o,!1);else i.walk&&r.body==="armor"&&!r.boat&&r.side===0&&e(it(i.x-Math.cos(i.angle)*.91,i.y-Math.sin(i.angle)*.91),.32,.35,.08,!1)}for(let i of n.fx){if(n.known[Le(i)]!==2&&n.known[Le({x:i.tx,y:i.ty})]!==2)continue;let r=Qt(i,i.air?2.5:i.h||.74),s=Qt({x:i.tx,y:i.ty},i.up?2.38:.55),o=i.kind,a=(n.clock-i.t)/i.life,l=(i.r||.8)*dt.u;if(o==="shockfront"){let h=1-(1-a)**3;yn(i,i.r*h,"rgba(255,211,121,"+(1-a)+")",4-3*a),Ye(r,l*.8,"#ffdf8a",Math.max(0,1-a*4));for(let d=0;d<30;d++){let p=Math.sin(2.4*d)*l,m=Math.cos(2.4*d)*l*tn,x=y=>it(r.x+p*y,r.y+m*y-l*1.6*y*(1-y)),g=Math.min(1,a*(1+d%4*.27));g<1&&hn(x(Math.max(0,g-.057)),x(g),"rgba(255,189,95,"+(1-g)+")",1.7)}continue}if(o==="claws"){let h=dt.u*(.4+.49*a);if(i.contact){for(let d=-1;d<=1;d++){let p=it(s.x+d*h*.22,s.y);hn(it(p.x-.3*h,p.y+.42*h),it(p.x+.35*h,p.y-.42*h),"#ff693d",2*(1-a)+.4)}Ye(s,h,"#e93216",1-a)}rr(K,1,0,r.x,r.y,h,.53*(1-a),a);continue}if(o==="cry"){let h=i.count>0?"#ff6751":"#ffbb85";for(let d of[a,a-.18,a-.36])d>0&&yn(i,i.r*d,h+Math.max(16,Math.round(216*(1-d))).toString(16),2.2);Ye(r,dt.u*(.5+a),h,.68*(1-a)),ni(it(r.x,r.y-.7*dt.u-34-18*a),"破冰奔袭 × "+i.count,h);continue}if(o==="money"){ni(it(r.x,r.y-a*33),i.text,"#ffe481");continue}if(o==="down")continue;if(["spawn","turn"].includes(o)){let h=o==="turn"||o==="down"?"#ff4825":It[i.f]?.hue||"#ffbb48";yn(i,.2+a*1.3,h+"77",2),Ye(r,dt.u*a,h,.49*(1-a)),o==="turn"&&ni(it(r.x,r.y-a*34),"同化","#ff7e5a");continue}if(["acidBurst","orbBurst","boom","blast","spore","emp"].includes(o)){let h=o==="emp"?"#24cafa":o==="acidBurst"?"#a4db43":o==="orbBurst"?"#ce76ff":"#ff6b12";Ye(r,l*(.25+a)*1.52,h,Math.min(1,1.6-1.6*a)),yn(i,(i.r||.7)*a,h+"b0",1.6);for(let d=0;d<13;d++){let p=a*l*(.77+d%5*.15),m=Math.sin(d*43)*p,x=Math.cos(d*43)*p*tn-l*a*.6;if(hn(it(r.x+m*.87,r.y+x*.87),it(r.x+m,r.y+x),"#ffde98",1.46),d%3===0){let g=r.x+m*.581,y=r.y+x*.741;rr(K,d,0,g,y,l*(.18+a*.713),Math.sin(Math.PI*a)*.87,d*3+a),(o==="boom"||o==="blast")&&rr(K,d,2,g,y,l*(.19+a*.9),Math.max(0,1.32-a*1.84),d*2.11+a*2)}}continue}if(o==="bullet"||o==="missile"||o==="lob"||o==="shell"){let h=i.soldier?ox(i,qi.get(i.soldier)?.mesh):null,d=h?Qt(it(h.x,h.z),h.y):r;ax(K,i,d,s,dt.u,n.clock-i.t,hn,Ye);continue}let f={laser:"#50e6ff",arc:"#78eaff",ice:"#9bdfff",acid:"#beff43",heal:"#75ff85",drain:"#fa4671",spike:"#c9f75a",rail:"#ffe4d3"}[o]||"#ffaf40",c=h=>it(r.x+(s.x-r.x)*h,r.y+(s.y-r.y)*h),u=i.emitter&&qi.get(i.emitter)?.mesh;if(u){for(let h of[-1,1]){let d=i.air?u.localToWorld(new N(.365,-.23,h*.416)):u.getObjectByName("cutter"+h).localToWorld(new N(.892,0,0)),p=Qt(it(d.x,d.z),d.y);hn(p,s,f+"65",5),hn(p,s,f,1.4),Ye(p,dt.u*.38,f,1-a)}continue}if(o==="arc"){let h=r;for(let d=1;d<11;d++){let p=c(d/10);p.y+=Math.sin(t*44+d*2)*5,hn(h,p,f,1.7),h=p}}else if(["laser","heal","drain","rail"].includes(o))hn(r,s,f+"65",6),hn(r,s,f,2);else if(o==="fire")for(let h=0;h<6;h++)Ye(c((a+h*.14)%1),dt.u*.72,"#ff6614",.68);else if(o==="bite")Ye(s,16,f,1-a);else{let h=c(a);hn(c(Math.max(0,a-.16)),h,f,2),Ye(h,9,f,1)}Ye(r,dt.u*.62,f,(1-a)*.78)}for(let i of n.events)if(i.f!==2){if(i.salvo!==void 0){let r=i.due-n.clock,s=i.i?"#ff684e":"#ffdc8c";if(r<1.14)for(let o=-1;o<=1;o++){let a=f=>Qt(it(i.x+o*1.29+f*5,i.y+o*.52-f*1.8),f*14),l=a(r);hn(a(r+.54),l,"#ff8c4352",8),hn(a(r+.25),l,"#fff4d3",2.5),Ye(l,dt.u*.8,"#ff9f42",.93)}if(n.events.some(o=>o.f===0&&o.i===i.i&&o.due<i.due))continue;yn(i,i.r,s,2.5),yn(i,i.r*Math.min(1,r/3),s+"b0",1),ni(Qt(i),"天穹  "+(i.salvo+1)+"/3   "+r.toFixed(1)+" 秒",s);continue}yn(i,5,i.i?"#ff6246":"#91ebff",2),ni(Qt(i),"打击  "+Math.ceil(i.due-n.clock)+"s")}K.restore()}var us="#71efc2",Ur="#ff6454",Sy=0;function T1(n){fc(n.mesh),g0(n.mesh),n.assembly?.dispose(),Ei.remove(n.root),n.mesh.rig?.skeleton.dispose()}function z5(n,t,e){let i=Zt(t-Sy,0,.08);if(Sy=t,My!==n){for(let o of qi.values())T1(o);qi.clear(),E1=-1,My=n,w1=-1}Object.assign(P0,{left:-dt.dx,right:dt.dx,top:dt.dy*tn,bottom:-dt.dy*tn}),P0.position.set(dt.x+75*wi*dt.b,75*tn,dt.y+75*wi*dt.a),P0.lookAt(dt.x,0,dt.y),P0.updateProjectionMatrix(),Ri.position.set(dt.x-31,29,dt.y-21),Ri.target.position.set(dt.x,0,dt.y);let r=Math.max(12,dt.extentX+3,dt.extentY+3);if(Object.assign(Ri.shadow.camera,{left:-r,right:r,top:r,bottom:-r}),Ri.shadow.camera.updateProjectionMatrix(),L0.sea.refresh(Yi,dt,t),w1!==n.rev){w1=n.rev,L0.layout(n.map);let o=n.all.filter(a=>gt(a).house).map(a=>({...a,r:gt(a).rad+.44}));for(let a of n.all)a.type==="0plant"&&o.push({...L1(a,0,2.87),r:1.67});L0.clearSites(o)}let s=new Set;for(let o of n.all){if(!lo(n,o)||Math.abs(o.x-dt.x)>dt.extentX+3||Math.abs(o.y-dt.y)>dt.extentY+5)continue;s.add(o.id);let a=qi.get(o.id),l=gt(o),f=l.key,c=l.side===2,u=o.sleep||f==="hq"&&o.build>l.time*.7125,h=l.house?bc(o):0;if(!a||a.start!==u||h!==a.level){a&&T1(a);let M=new bn,T=R0(Nr(l,u,o.id),l,h),S=T.getObjectByName("arm1")?wh(T,c):T.clone(),_=new ge(R1,Iy);M.add(S,_),Ei.add(M),_.position.y=.044,_.scale.setScalar(u&&c?2:l.rad*3.42),a={root:M,mesh:S,start:u,level:h,heading:-o.angle},l.house&&o.build&&!u&&(a.assembly=q3(T,S,l,M)),qi.set(o.id,a)}let{root:d,mesh:p}=a;a.unit=o;let m=u&&c?1.36:l.id==="2inf"?1.015+o.id%6*.028:{runner:1.17,rex:2.08,brute:1.56,bomb:1.18,howl:1.12}[f]||1,x=t*(o.rage>0?19:13)+o.id,g=o.walk?Math.sin(x):0;d.position.set(o.x,0,o.y),p.scale.set(m,m*(c&&l.house?1+.021*Math.sin(t*3+o.id):1),m),p.position.y=l.fly?2.1+.11*Math.sin(3*t):o.walk&&!["0truck","0arty","0tank"].includes(o.type)?.064*Math.abs(g):0;let y=l.house&&!u,v=y?-.33:-o.angle;if(a.heading+=Math.atan2(Math.sin(v-a.heading),Math.cos(v-a.heading))*(1-Math.exp(-i*14)),p.rotation.y=y?v:a.heading,p.rotation.z=c&&(!l.house||u)?-.055-.13*Math.max(0,o.cd)-Math.abs(g)*.088:0,a.assembly&&(o.build?a.assembly.update(o.build,t):(a.assembly.dispose(),a.assembly=null)),p.rig){let M=p.rig.bones.weapon&&o.walk?zi(n.map).tiles[Le(o)]:0;Mc(p,o,t,n.clock,i,0,M===1||M===4?1.18:1);continue}if(l.id==="0plant"&&!o.build){let M=o.team===0?o.q[0]:null;lh(p,M,Nr,!!(M&&M.left<2.6&&zp(n,o,mt[M.type])),h)}if((l.id==="0tank"||l.id==="0arty")&&px(p,o),l.id==="0truck"){b2(p,o);continue}if(l.id==="1mech"){dc(p,o,t,i,n.clock);continue}if(l.id==="1drone"){ch(p,o,t,i,n.clock);continue}for(let M of p.children){let T=M.name;if(T==="radar"&&(M.rotation.y=t*.86),T.startsWith("jack")){let[S,_]=T.slice(4).split(":").map(Number),b=o.sleep?0:Zt((4-o.build)/.83,0,1);M.rotation.y=S*_*1.54*(1-b*b*(3-2*b)),M.position.y=.676+.24*(1-b),M.position.z=S*(.977+.18*b)}if(T==="turret"){let S=Math.max(0,1-(n.clock-(o.fired??-5))/.25);M.rotation.y=-o.angle-p.rotation.y,M.position.x=(l.house?0:-.043)-S*.145*Math.cos(M.rotation.y),M.position.z=S*.145*Math.sin(M.rotation.y)}T==="rotor"&&(M.rotation.y=t*14),T.startsWith("leg")&&(M.rotation.z=g*(T==="leg1"?1:-1)*.58),T.startsWith("arm")&&(M.rotation.z=(T==="arm1"?-1:1)*g*(c?.37:.095)+(c?.28*Math.sin(x*.45)+o.cd*.36:0))}}for(let[o,a]of qi)if(!s.has(o)){if(a.mesh.rig&&a.unit.hp<=0&&n.known[Le(a.unit)]===2&&(a.fellAt??=n.clock,n.clock-a.fellAt<1.28)){let l=I3(n.clock,a.fellAt);Mc(a.mesh,a.unit,t,n.clock,i,l),a.mesh.position.y-=Math.max(0,n.clock-a.fellAt-.82)*.8;continue}T1(a),qi.delete(o)}e.ghostHeight=Y3(Ei,n,e,t),Ay(n),Ry(n,qi),Ty(qi,e),Ey(Ei,P0,dt,Ic,Ic&&my(qi,e.ids),n)}function G5(n){let t=ei.canvas.width/64,e=ei.canvas.height/44;ei.setTransform(t,0,0,e,0,0);for(let r=0;r<2816;r++){let s=r%64,o=Math.floor(r/64);ei.fillStyle=["#31423f","#545753","#173c4b","#202b2d","#a3916e"][zi(n.map).tiles[r]],ei.fillRect(s,o,1,1),ei.fillStyle=["#05101e99","#08111e52","#00000000"][n.known[r]],ei.fillRect(s,o,1,1)}let i=(r,s,o)=>{ei.fillStyle=o,ei.fillRect(r.x-s,r.y-s,2*s,2*s)};for(let r of Mi)i(r,1,"#ffbb3c");for(let r of n.posts)i(r,1.1,[us,Ur][r.owner]||"#eee5c8");for(let r of n.all)(lo(n,r)||wn(r)==="hq")&&i(r,wn(r)==="hq"?1.6:gt(r).house?.91:.54,r.team?Ur:us);ei.strokeStyle="white",ei.lineWidth=.36,ei.beginPath();for(let r of[it(0,0),it(ui,0),it(ui,ii),it(0,ii)]){let s=Ps(r);ei.lineTo(s.x,s.y)}ei.closePath(),ei.stroke()}function D1(n,t,e){Pc(),z5(n,e,t),K.clearRect(0,0,ui,ii);for(let o of n.scars){if(n.known[Le(o)]!==2||n.clock-o.t>50)continue;let a=Qt(o),l=o.r*dt.u;K.save(),K.globalAlpha=Math.min(.54,(50-(n.clock-o.t))/9),K.translate(a.x,a.y),K.scale(1,tn);let f=K.createRadialGradient(0,0,0,0,0,l*1.32);f.addColorStop(0,"#161213db"),f.addColorStop(.56,"#191516b9"),f.addColorStop(1,"#110d0b00"),K.fillStyle=f,K.fillRect(-l*1.4,-l*1.4,l*2.8,l*2.8);for(let c=0;c<23;c++)K.rotate(2.39),K.fillStyle=c%2?"#171515b3":"#322722a6",K.fillRect(l*(.18+c%8*.087),0,l*.147,l*.09);K.restore()}let i=K.createRadialGradient(ui*.45,ii*.44,ii*.12,ui*.45,ii*.44,Math.max(ui,ii)*.72);i.addColorStop(0,"#ffedc905"),i.addColorStop(.53,"#0b1c310e"),i.addColorStop(1,"#000818aa"),K.fillStyle=i,K.fillRect(0,0,ui,ii),F5(n),K.save(),K.globalCompositeOperation="screen";for(let o of[16,48])for(let a of[8,12,27.58,32.45,39.72])if(!(!L0.lampVisible(o,a)||n.known[Le({x:o,y:a})]!==2))for(let l of[-1,1])Ye(Qt({x:o+l*.622,y:a},2.87),dt.u*.32,"#ffce8e",.19);for(let o of n.all){if(!qi.has(o.id)||!gt(o).house||!Ee(o)||ze(n,o))continue;let a=gt(o),l=a.rad;if(a.side===0&&(a.key==="camp"||a.key==="plant"||a.key==="hq"||a.key==="tech")){let[f,c,u]=B5[a.key],h=L1(o,f,u);Ye(Qt(h,c),dt.u*.352,"#ffd797",.315),Ye(Qt(h,.21),dt.u*.68,"#ffac58",.145)}a.side===1&&Ye(Qt(o,l),dt.u*l,"#43baff",.16)}K.restore(),k5(n,e);for(let o of n.posts){let a=[us,Ur][o.owner]||"#ffdc8c";yn(o,2.8,a+"9c",2),ni(Qt(o,3.18),o.name+(o===n.posts[0]?" · 侦察":" · 增收")+(o.meter?" "+Math.round(100*o.meter)+"%":o.owner===-1?" · 争夺":o.owner?" · 敌占":" · 我方"),a)}n.teams[0].side===0&&dt.z>.65&&ni(Qt(Mi[0],1.43),"琥珀矿","#ffd984");let r=gn(n);if(t.plan){let o=[...r.sites.map(a=>[a,6]),...r.list.filter(a=>Ee(a)&&gt(a).house).map(a=>[a,Bp(a)])];K.beginPath();for(let[a,l]of o){let f=Qt(a),c=dt.u*l;K.moveTo(f.x+c,f.y),K.ellipse(f.x,f.y,c,c*tn,0,0,Math.PI*2)}K.fillStyle=us+"0f",K.fill(),K.save();for(let a=0;a<o.length;a++){let[l,f]=o[a],c=!1;K.beginPath();for(let u=0;u<=144;u++){let h=u*Math.PI/72,d=it(l.x+Math.cos(h)*f,l.y+Math.sin(h)*f);if(o.some(([m,x])=>l!==m&&St(m,d)<x)){c=!1;continue}let p=Qt(d);c?K.lineTo(p.x,p.y):K.moveTo(p.x,p.y),c=!0}K.strokeStyle=us+"ac",K.lineWidth=1.35,K.stroke()}K.restore()}for(let o of n.all){if(!qi.has(o.id))continue;let a=gt(o),l=a.side===2,f=t.ids.includes(o.id),c=o.team?Ur:t.hoverRole===o.type&&(t.roster||t.ids).includes(o.id)?"#ffda83":us,u=a.rad;if(o.leap){let p=o.leap,m=Zt((n.clock-p.t)/Dn.wind,0,1),x=o.team?"#ff6949":"#ffbd68";K.setLineDash([4,4]),hn(Qt(o),Qt(p),x+"88",1.25),K.setLineDash([]);let g=p.radius??Dn.radius;yn(p,g,x+"7d",1.1),yn(p,g*(1-m*.77),x,1.65)}if(f){if(o.type==="2howl"&&t.ids.length===1&&(yn(o,u0,ze(n,o)?"#88888896":"#ff835aba",1.75),!ze(n,o)))for(let g of r.list)!gt(g).house&&Ee(g)&&St(o,g)<=u0&&!ze(n,g)&&yn(g,gt(g).rad+.09,g.chill>0?"#9fe8ff":"#ff975891",1.6);if(o.type==="1tower"&&Ee(o)){for(let g of r.list)g!==o&&g.type===o.type&&Ee(g)&&St(o,g)<=8&&!ze(n,g)&&hn(Qt(o,1.6),Qt(g,1.6),r.supply-r.load>=18?"#89f3ff":"#ff7a43",2);yn(o,6,"#68ebff96",1.4)}let p=Ts[a.gun];K.setLineDash([5,5]),p&&t.ids.length===1&&!o.sleep&&yn(o,p.reach+u,c+"79");let m=o,x=t.ids.length<=4||t.ids[0]===o.id;for(let g of x?o.rally?[o.rally]:o.cmds:[])hn(Qt(m),Qt(g),c,1.4),yn(g,.28,c),m=g;K.setLineDash([])}let h=Qt(o,a.fly?3.24:a.house?u*1.3+1:u*1.4+1.14),d=Zt(dt.u*u*1.42,17,104);if(o.burning>n.clock){let p=Qt(o,.52);rr(K,o.id,2,p.x,p.y,dt.u*.405,.74,e*4)}if(n.clock-o.blocked<.15){let p=Qt(o,.98);Ye(p,dt.u*.45,"#ffdc8d",.96)}if(o.sleep){if(!a.side){let p=Math.cos(o.angle),m=Math.sin(o.angle);for(let x of[-1,1]){let g=it(o.x+2*p-x*.609*m,o.y+2*m+x*.609*p);Ye(Qt(g,.98),dt.u*.18,"#ffdda6",.46),Ye(Qt(it(o.x+1.572*p-x*.38*m,o.y+1.572*m+x*.38*p),1.708),dt.u*.26,"#ffe2a9",.33);let y=Qt(it(g.x+p*.82,g.y+m*.82),.02);K.save(),K.translate(y.x,y.y),K.scale(1,tn),K.rotate(o.angle+Math.atan2(dt.b,dt.a)),K.scale(1.94,.66),Ye(it(0,0),dt.u*.96,"#ffc26c",.24),K.restore()}}ni(Qt(o,a.side===0?4.21:a.side===2?2.52:3.58),It[a.side].seed,"#ffe4a1");continue}if(a.house&&dt.z>.51&&!o.build){let p={hq:"◆",grid:"ϟ",camp:"▲",tower:"✛",mine:"⬢",plant:"⚙",tech:"✦",scan:"◎",beam:"◇",silo:"↑",thorn:"✹"}[a.key]||"◆",m={grid:"#ffde74",camp:"#8debc6",mine:"#ffae72",plant:"#92cfff",tower:"#ffabac",tech:"#d9a8ff",scan:"#62ffde",beam:"#87ccff",silo:"#ff9476"}[a.key];ni(it(h.x,h.y-17),(o.team?"敌 ":"")+p+" "+a.name+(a.key==="scan"&&!o.team?ze(n,o)||!r.on?" · 离线":n.clock%30<6?" · 截听中":" · "+Math.ceil(30-n.clock%30)+"s":""),o.team?Ur:m||"#eff7f5")}else if(!a.house&&!o.build){a.key==="escort"&&!o.team&&ni(it(h.x,h.y-15),o.missiles?"反甲导弹":"速射机炮",o.missiles?"#ffbb69":us);let p=o.team?Ur:a.key==="at"?"#ffa255":a.miner?"#ffda69":a.body==="inf"?"#75f3d1":"#83cfff";K.save(),K.translate(h.x,h.y-7),K.fillStyle=p,K.strokeStyle="#071217",K.lineWidth=1.6,K.beginPath(),o.team?(K.moveTo(-5,-3),K.lineTo(5,-3),K.lineTo(0,4)):a.key==="at"||a.fly?(K.moveTo(0,-5),K.lineTo(5,0),K.lineTo(0,5),K.lineTo(-5,0)):a.body==="inf"?K.arc(0,0,3.5,0,Math.PI*2):K.rect(-5,-3,10,6),K.closePath(),K.fill(),K.stroke(),K.restore(),f&&t.ids.length===1&&ni(it(h.x,h.y-24),a.name,p)}if((f||t.hoverRole===o.type&&(t.roster||t.ids).includes(o.id)||o.team&&(!l||a.house)||o.build||o.hp<o.max-.01||o.q.length)&&(K.fillStyle="#090f14",K.fillRect(h.x-d/2-1,h.y-1,d+2,6),K.fillStyle=o.build?"#ffe286":c,K.fillRect(h.x-d/2,h.y,d*(o.build?1-o.build/a.time:o.hp/o.max),4),o.shield>0&&(K.fillStyle="#69dcff",K.fillRect(h.x-d/2,h.y-3,d*o.shield/(o.max*.32),2))),(ze(n,o)||!r.on&&!o.team&&a.power<0)&&ni(it(h.x,h.y-9),ze(n,o)?"失能":"缺电",Ur),o.disease>n.clock&&ni(it(h.x,h.y-7),"感染",Ur),l&&o.team&&!a.house){let p=Qt(o,Nh(o)+.72);Ye(p,dt.u*.33,"#ff3009",.29)}o.shield>0&&n.clock-o.lastHit<.3&&Ye(Qt(o,Nh(o)),dt.u*(u+.56),"#42cffe",.46),a.house&&a.side===2&&!o.sleep&&Ye(Qt(o,u),dt.u*u,"#ff3413",.17+.06*Math.sin(e*6))}if(t.plan&&t.cursor){let o=t.cursor,a=t.plan,l=ir(n,0,a,o),f=l?Ur:us;yn(o,a.rad,f+"5b",1,!0),yn(o,a.rad,f,2);for(let u of[-1,1])for(let h of[-1,1]){let d=u*(a.rad+.06),p=h*(a.rad+.06),m=Qt(it(o.x+d,o.y+p));hn(m,Qt(it(o.x+d*.56,o.y+p)),f,2),hn(m,Qt(it(o.x+d,o.y+p*.56)),f,2)}let c=Qt(o,(t.ghostHeight||a.rad)+.28);if(c.y=Math.max(24,c.y),ni(c,l||"可放置 · "+a.name,f),a.id==="1tower"){yn(o,8,"#7dd6ff8a",1.3);for(let u of r.list)u.type===a.id&&Ee(u)&&St(u,o)<=8&&!ze(n,u)&&hn(Qt(o,1.5),Qt(u,1.5),"#82edff",2)}}let s=n.teams[0].ambush;if(s&&!t.skill){let o=s.paused?"#ff8a67":"#ffcd6a";K.setLineDash([5,4]),Cc(eh(s),o+"ae","#ffbd5814",!0),K.setLineDash([]),Cc(s,o,"#ff8c2026"),ni(Qt(s,.4),s.paused?"预设暂停":"预设 · 等待敌群",o)}if(t.skill==="line"||t.skill==="standby"){let o=ic(r,n.clock);for(let a of o)yn(a,nr.range,"#ffb253c0",1.6);if(t.cursor&&o.length){let a=t.cursor,l=o.sort((c,u)=>St(a,c)-St(a,u))[0],f=St(a,l)<=nr.range&&!ki(a.x,a.y);t.skill==="standby"&&f&&(K.setLineDash([6,5]),Cc(eh(th(l,a)),"#ffcf8c","#ffbd581e",!0),K.setLineDash([])),Cc(th(l,a),f?"#ffb253":Ur,f?"#ff991922":"#ff33002c"),hn(Qt(l,1.2),Qt(a),f?"#ffb253":Ur)}}else t.skill&&t.cursor&&yn(t.cursor,5,"#ffbb5c",2);if(t.marker&&e-t.marker.t<.7&&yn(t.marker,.23+(e-t.marker.t)*1.16,us,2),t.box){let{a:o,b:a}=t.box;K.fillStyle="#65d7cc22",K.fillRect(o.x,o.y,a.x-o.x,a.y-o.y),K.strokeStyle=us,K.strokeRect(o.x,o.y,a.x-o.x,a.y-o.y)}(n.frame%3===0||t.mapTime===void 0||e-t.mapTime>.14)&&(G5(n),t.mapTime=e)}function Ny(){let{x:n,y:t,z:e}=dt;return{x:n,y:t,z:e}}function Uy(n){let t=n.view;if(t&&[t.x,t.y,t.z].every(Number.isFinite)?(dt.z=Zt(t.z,.38,3.1),Zi(t)):U5(),n.started)for(let e of n.all){let i=gt(e),r=Nr(i,e.sleep||i.key==="hq"&&e.build>i.time*.7125,e.id);m1(r,i.side===2),i.house&&R0(r,i,bc(e))}}var wy=0;function Fy(n){let t=++wy;if(window.smallFront||!window.requestIdleCallback||navigator.deviceMemory<4)return;let e=n.teams.flatMap(s=>wr[s.side]||[]).filter(s=>s.side<3),i=[];for(let s of e)for(let o=0;o<(s.id==="2inf"?5:1);o++)i.push(()=>m1(Nr(s,!1,o),s.side===2));for(let s of[1,2])for(let o of e)o.house&&i.push(()=>R0(Nr(o),o,s));function r(s){t!==wy||!i.length||n.won!==null||((s.didTimeout||s.timeRemaining()>3)&&!document.hidden&&i.shift()(),requestIdleCallback(r,{timeout:550}))}requestIdleCallback(r,{timeout:550})}var H5=new gi(.016,.039,3,10).rotateZ(-Math.PI/2).translate(1.5,0,0),W5=new Zn({color:5569279}),cr,hs,N0,Oe,Ci,ds,Fh=0,ji=document.createElement("canvas");ji.tabIndex=0;ji.setAttribute("aria-label","拖动或按左右键旋转模型，滚轮缩放");function X5(){cr=new s0({canvas:ji,antialias:!0,alpha:!0,powerPreference:"high-performance"}),cr.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.4),2)),cr.shadowMap.enabled=!0,cr.shadowMap.type=bs,cr.toneMapping=ko,cr.toneMappingExposure=1.16,hs=new Di,N0=new Mr(-1,1,1,-1,.01,40);let n=new to(cr),t=new M0;hs.environment=n.fromScene(t,.06).texture,n.dispose(),t.dispose(),hs.environmentIntensity=.49,hs.add(new No(13098495,5982528,1.09));for(let[f,c,u,h,d]of[[16772832,2.53,4,6,3],[12702948,3.05,-4,3,-5],[9940419,.73,0,1,4]]){let p=new Js(f,c);p.position.set(u,h,d),u===4&&(p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.normalBias=.004,p.shadow.bias=-24e-5,hs.userData.key=p),hs.add(p)}ds=new bn,hs.add(ds),Ci=new bn,hs.add(Ci);let e=new ge(new gi(.728,.733,.021,96),new Sn({color:857886,roughness:.91,metalness:.08,envMapIntensity:.16}));e.position.y=-.012,e.receiveShadow=!0,Ci.add(e);for(let f of[.58,.707]){let c=new ge(new Fl(f-.004,f,96),new Zn({transparent:!0,opacity:.62}));c.rotation.x=-Math.PI/2,c.position.y=.001,Ci.add(c)}let i=[];for(let f=0;f<72;f++){let c=f*Math.PI/36;for(let u of[.666,f%6?.689:.705])i.push(u*Math.cos(c),.001,u*Math.sin(c))}let r=new He;r.setAttribute("position",new Xt(i,3));let s=document.createElement("canvas");s.width=s.height=128;let o=s.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"#01060cf5"),a.addColorStop(.53,"#03081280"),a.addColorStop(1,"#01040900"),o.fillStyle=a,o.fillRect(0,0,128,128);let l=new ge(new Ce(1,1),new Zn({transparent:!0,map:new pi(s),depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.002,Ci.add(l),Ci.add(new yl(r,new Ya({color:11977928})))}var N1;function Oh(){N1?.remove(),N1=null,Fh++,Oe&&(fc(Oe),g0(Oe),Oe.rig?.skeleton.dispose(),ds.remove(Oe),Oe=null),ji.remove()}async function Oy(n,t,e=0,i=!1){Oh();let r=Fh;if(await I1(),!n.isConnected||r!==Fh)return;cr||X5();let s=R0(Nr(t,i),t,i?0:e);if(Oe=s.getObjectByName("arm1")?wh(s,t.side===2):s.clone(),i&&t.id==="0hq")for(let Z of Oe.children){if(!Z.name.startsWith("jack"))continue;let[nt,wt]=Z.name.slice(4).split(":").map(Number);Z.rotation.y=nt*wt*1.54,Z.position.y=.916}t.id==="0tank"&&(Oe.position.x=-.219),t.id==="0arty"&&(Oe.position.x=-.646),ds.add(Oe),ds.rotation.y=i&&t.id==="0hq"?.245:["0grid","0hq","0mine","0camp","0plant"].includes(t.id)?.74:t.id==="0at"?-.602:t.id==="0tank"?.204:t.id==="0arty"?-1.534:t.id==="0inf"?.055:t.miner?.54:t.fly?.22:t.id==="1mech"||t.id==="2runner"?-.11:Oe.rig?.23:.48;let o=new oi().setFromObject(Oe),a=o.max.y,l=Math.max(o.max.z-o.min.z,o.max.x-o.min.x),f=Math.max(a*1.22,l*(t.id==="0tank"?1.02:.94))*(t.house&&!i?1.12:1),c=hs.userData.key,u=c.shadow.camera,h=f*.93;Object.assign(u,{top:h,bottom:-h,left:-h,right:h,near:.1,far:25}),c.shadow.normalBias=.0028*f,u.updateProjectionMatrix(),Ci.children[3].scale.setScalar(Oe.rig?.63:1.12),Ci.visible=!t.fly,Ci.scale.setScalar(f*.916),Ci.position.y=t.fly?-.28*f:Math.min(0,o.min.y);for(let Z=1;Z<=2;Z++)Ci.children[Z].material.color.setHex(It[t.side].color);n.replaceChildren(ji);let d=t.id==="2pit"?.94:t.id==="2forge"?.57:["0camp","0plant","0tower"].includes(t.id)?.246:t.id==="0tank"?.146:t.id==="0arty"?.142:t.miner?.19:t.fly?-.44:t.house&&!i?.49:Oe.rig?.145:.36,p=t.id==="0plant"?.896:t.id==="0arty"?.948:1,m,x=0,g=!1;ji.onpointerdown=Z=>{m={x:Z.clientX,y:Z.clientY},ji.setPointerCapture(Z.pointerId)},ji.onpointermove=Z=>{m&&(ds.rotation.y+=(Z.clientX-m.x)*.012,d=er.clamp(d+(Z.clientY-m.y)*.006,t.fly?-.51:.044,1.37),m={x:Z.clientX,y:Z.clientY})},ji.onlostpointercapture=()=>{m=null},ji.onwheel=Z=>{Z.preventDefault(),p=er.clamp(p*Math.exp(-Z.deltaY*.0018),.75,y?2.74:2.3)},ji.onkeydown=Z=>{["ArrowLeft","ArrowRight"].includes(Z.key)&&(ds.rotation.y+=Z.key==="ArrowRight"?.24:-.24,Z.preventDefault(),Z.stopPropagation())};let y=n.parentElement.querySelector("[data-portrait]");y&&(y.onclick=()=>{let Z=p<1.79;p=Z?2.74:1,d=Z?.045:.145,y.textContent=Z?"全身":"近看"});let v=n.parentElement.querySelector("[data-profile]");if(v){let Z=ds.rotation.y,nt=0;v.onclick=()=>{nt=(nt+(t.id==="0at"?2:1))%3,ds.rotation.y=[Z,Math.PI*.5-.43,-Math.PI*.5-.43][nt],v.textContent=["侧面","另一侧","复位"][t.id==="0at"?(3-nt)%3:nt]}}let M=n.parentElement.querySelector("[data-cargo]"),T=!1,S=-100,_=0;M&&(M.onclick=()=>{T||(S=performance.now()*.001),T=!T,M.textContent=T?"装满":"卸货"});let b=n.parentElement.querySelector("[data-leap],[data-strike]"),E=[];if(t.id==="1drone"||t.id==="1mech")for(let Z of[-1,1]){let nt=t.fly?Oe:Oe.getObjectByName("cutter"+Z),wt=new ge(H5,W5);wt.position.set(t.fly?.365:.892,t.fly?-.23:0,t.fly?.416*Z:0),wt.scale.setScalar(t.fly?.6:1),nt.add(wt),E.push(wt)}let w=Oe.rig?.bones.weapon?cx(Oe,t.id==="0at"):null,A=-100;b&&(b.onclick=()=>{let Z=performance.now()*.001;w&&Z<A+.27||(A=Z+(w?.42:0))});let R=n.parentElement.querySelector("[data-assemble]"),C=n.parentElement.querySelector("[data-order]"),L="0tank",U=.71,B=!1,O=!0,W;if(R){let Z=document.createElement("label");N1=Z,Z.className="assemblySlider",Z.innerHTML='<b></b><input type="range" min="0" max="1000" step="1" aria-label="装甲车间装配进度"><output></output>',(n.closest(".pairGrid")||n.closest(".showcase")).after(Z);let nt=Z.querySelector("input"),wt=Z.querySelector("b"),q=Z.querySelector("output");nt.oninput=()=>{U=Number(nt.value)/1e3,O=!1,B=!1,R.textContent=U>=1?"重播":"继续"},W=()=>{let ft=mt[L].name,xt=(U<.22?"底盘就位":U<.587?"吊装炮塔":U<.69?"解除吊索":U<.825?"收回吊钩":"整车待发")+" · "+Math.round(100*U)+"%";wt.textContent!==ft&&(wt.textContent=ft),q.textContent!==xt&&(q.textContent=xt,nt.setAttribute("aria-valuetext",xt)),nt.value=String(Math.round(U*1e3))},R.onclick=()=>{(O||U>=1)&&(U=0,O=!1),B=!B,R.textContent=B?"暂停":"继续"},C.onclick=()=>{L=L==="0tank"?"0arty":"0tank",C.textContent=L==="0tank"?"换自行炮":"换坦克"}}let G=n.parentElement.querySelector("[data-preview]");G&&(G.onclick=()=>{g=!g,G.textContent=g?"静止":Oe.rig||t.miner||t.id==="0tank"||t.id==="0arty"||t.id==="1mech"?"行进":"旋转"});function J(Z){if(r!==Fh||!n.isConnected||(requestAnimationFrame(J),document.hidden||Z-x<30))return;let nt=n.clientWidth,wt=n.clientHeight;if(!nt||!wt)return;let q=x?Math.min(.065,(Z-x)/1e3):0;x=Z,(ji.width!==Math.floor(nt*cr.getPixelRatio())||ji.height!==Math.floor(wt*cr.getPixelRatio()))&&cr.setSize(nt,wt,!1);let ft=Z*.001,ut=ft-A,xt=t.id==="2runner",ht=Dn.wind+Dn.flight,zt=xt&&ut<ht,Ue=xt&&ut<ht+.55?Math.sin(Math.PI*ut/(ht+.55))**2:0,qt=nt/wt,ce=Math.max(f*.521,l*.587/qt)*(1+.36*Ue)/p;Object.assign(N0,{left:-ce*qt,right:ce*qt,bottom:-ce,top:ce}),N0.updateProjectionMatrix();let Me=t.fly?0:a*(t.id==="0plant"?.434:.49)+.34*Ue+Math.max(0,p-1)*a*(w?.167:.173);if(N0.position.set(Math.cos(.43)*Math.cos(d)*12,Me+Math.sin(d)*12,Math.sin(.43)*Math.cos(d)*12),Ci.visible=!t.fly||d>.07,N0.lookAt(0,Me,0),Oe.rig)Mc(Oe,{id:3,type:t.id,walk:g&&!zt,prepare:w&&ut<0?1+ut/.42:0,lastHit:-10,leap:zt?{t:A}:null,landed:xt&&!zt?A+ht:-10,fired:xt||ut<0?-10:A},ft,ft,q);else if(t.id==="0tank"||t.id==="0arty")g&&(_+=q*1.47,m0(Oe,_));else if(t.id==="0truck"){let tt=T?Math.min(1,(ft-S)/1.65):0;g&&!(tt>0&&tt<1)&&(_+=q*1.64),Ip(Oe,_,Math.min(1,Math.max(0,1-(tt-.32)*4)),tt)}else t.id==="1mech"?dc(Oe,{id:3,walk:g,fired:A},ft,q,ft):(t.id==="1drone"&&ch(Oe,{id:3,fired:A},ft,q,ft),!m&&g&&(ds.rotation.y+=q*.57));R&&(B&&(U=Math.min(1,U+q/mt[L].time),U>=1&&(B=!1,R.textContent="重播")),W(),lh(Oe,{type:L,left:mt[L].time*(1-U)},Nr,!1,e)),w&&w(ut);for(let tt of E)tt.visible=ft-A<.29;for(let tt of Oe.children)tt.name==="radar"&&(tt.rotation.y+=q*.6),tt.name==="rotor"&&(tt.rotation.y+=q*15);Oe.rig?Ci.children[3].material.opacity=1-Math.min(1,Oe.position.y)*.84:Ci.children[3].material.opacity=1,cr.render(hs,N0)}requestAnimationFrame(J)}var he=n=>document.querySelector(n),q5=n=>[...document.querySelectorAll(n)],Jt=(n,t,e="")=>'<button data-action="'+n+'" class="'+e+'">'+t+"</button>";function Os(n){try{return JSON.parse(localStorage.getItem("af3.r16."+n))}catch{return null}}function F0(n,t){try{return t==null?localStorage.removeItem("af3.r16."+n):localStorage.setItem("af3.r16."+n,JSON.stringify(t)),!0}catch{return!1}}function G0(n){return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")}window.smallFront=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<600;var Y=null,ot={},Be=0,bo=2,U1=!1,Nc=!1,Ns=Os("mute")||!1,fr,O0=Os("quality")??(window.smallFront?0:1),By=0,Hh=0,Bh=0,ky="",ha=0,So=!0,zy=-1,k0=1,kh=-1,B1=0,Ls=new Set,fa=null,B0=!!Os("dragMap"),ua=!!Os("edgeScroll"),Us=null,U0=n=>n.house?["tower","beam"].includes(n.key)?1:0:n.body==="inf"?2:3,Br=he("#hud"),hr=he("#modal"),Lc=he("#radar"),Wh=new Audio(D0("harbor.m4a")),Xh=new Audio(D0("alarm.m4a"));Wh.loop=!0;Wh.volume=.26;Xh.volume=.47;for(let n of new Set([...It.map(t=>t.atlas),"cover","reinforcements"]))document.body.style.setProperty("--"+n,'url("'+D0(n+".webp")+'")');function Fc(){q5('[data-action="mute"]').forEach(n=>n.textContent=Ns?"静音":"声音开"),Ns||!Y||hr.open?(Wh.pause(),Xh.pause()):Wh.play().catch(()=>{})}function G1(){Ns||(Xh.currentTime=0,Xh.play().catch(()=>{}))}window.addEventListener("pointerdown",()=>{!Ns&&window.AudioContext&&(fr??=new AudioContext,fr.resume().catch(()=>{}))});function H0(n,t=.12,e=.035,i=!1){if(!fr||Ns)return;let r=fr.currentTime,s=fr.createGain(),o=fr.createOscillator();if(o.type=i?"triangle":"sine",o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(n*.32,r+t),s.gain.setValueAtTime(e,r),s.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(s).connect(fr.destination),o.start(),o.stop(r+t),i){let a=fr.createBuffer(1,Math.ceil(fr.sampleRate*t),fr.sampleRate),l=a.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=Math.random()*2-1;let f=fr.createBufferSource(),c=fr.createBiquadFilter();c.frequency.value=n*5,f.buffer=a,f.connect(c).connect(s),f.start()}}var Y5=["0torch","0field","0escort","0scan","0beam","0silo","2thorn"],Fs=n=>{let t=Y5.indexOf(n.id);return t>=0?'<div class="pic" style="background-image:var(--reinforcements);background-size:400% 200%;background-position:'+t%4*100/3+"% "+Math.floor(t/4)*100+'%"></div>':'<div class="pic" style="background-image:var(--'+It[n.side].atlas+");background-position:"+n.slot%4*100/3+"% "+Math.floor(n.slot/4)*50+'%"></div>'};function V1(n){let t=Ts[n.gun];return Fs(n)+"<h3>"+n.name+"　<small>"+n.cost+" "+It[n.side].resource+" / "+n.time+" 秒</small></h3><p>"+n.tip+"</p><small>耐久 "+n.hp+(n.power?"　电力 "+(n.power>0?"+":"")+n.power:"")+(n.count>1?"　每批 "+n.count+" 人":"")+"</small><p>"+(t?t.name+" · "+t.damage+" 伤害 / "+t.cd+" 秒 · 射程 "+t.reach+"<br>":"")+(n.id==="2runner"?"飞扑 · "+Dn.damage+" 基础伤害 · 蓄势 "+Dn.wind+" 秒 · 冷却 "+Dn.cooldown+" 秒<br>":"")+"前置　"+(n.needs.map(e=>oo(n.side,e)).join(" ＋ ")||"起始核心")+(Y&&Be===n.side&&f0(n,gn(Y)).length?'<br><span class="alert">尚缺　'+f0(n,gn(Y)).join("、")+"</span>":"")+"</p>"}function Gy(n){if(!Y||Y.won!==null||Be!==n.side||!Y.started||n.key==="hq")return"";let t=gn(Y),e=qp(t,n),i=t.have.has(n.key),r=t.team.track===n.key;return'<section class="routePanel"><small>本局条件　'+e.filter(s=>s.done).length+" / "+e.length+'</small><div class="branches">'+e.map(s=>{let o=s.item&&ta(Y,t,s.item),a=(s.done?"✓ ":o?"◷ ":"◇ ")+s.name+(!s.done&&o?" "+o.seconds+"s":"");return s.item?Jt("info"+s.item.id,a,s.done?"done":""):"<span>"+a+"</span>"}).join("")+"</div>"+(i?"<b>已在战场部署</b>":r?Jt("unpin","停止追踪"):Jt("track"+n.id,"追踪"+n.name+"　→","gold"))+"</section>"}function zh(n){n&&(Ji([n]),Zi(n))}function Vy(){Hn();let n=Zp(Y);if(n.job)return zh(Si(Y,n.job.unit));if(n.post){Zi(n.post),n.post.name&&en("选中地面部队，点击"+n.post.name+"金圈并守满 6 秒");return}if(n.skill)return V0("skill");if(n.reason&&n.d)return Gh(Be,n.d.id);n.d&&H1(n.d)}function Z5(){let n=gn(Y),t=lc(Y,n);if(!t)return;let e=t.origin?.name,i=t.wait>0&&t.wait<=25?"尸潮预警　"+t.wait+" 秒":"拦截尸潮",r=e?t.origin.name+"已被感染群落占领。":"敌方目前从东岸感染源增援。";Or(i,'<div class="brief"><div class="theater"><canvas width="640" height="440" id="board"></canvas><div><i></i>我军　<i></i>敌军　<i></i>聚集区</div></div><section><small>断潮港　 /　防守方案</small><h3>01　守住桥口</h3><p>'+t.text+"</p>"+Jt("intercept",t.action,"gold")+"<h3>02　切断兵源</h3><p>"+r+"派地面部队夺取"+t.station.name+"，独守 6 秒。"+(e?"占领后，尚未出现的援兵会中断。":"守住据点，迫使尸群从对岸出发。")+"</p>"+Jt("outpost","定位"+t.station.name)+Jt("close","返回战场")+"</section></div>",!0),ex(he("#board").getContext("2d"),Y,t)}function j5(){let n=gn(Y),t=lc(Y,n);if(ps(),!t)return;if(!n.on)return Vy();let e=n.list.find(o=>o.type===t.tower?.id&&Ee(o));if(t.line&&e)return zh(e),V0("standby");if(e&&Be===1&&n.supply-n.load>=18)return zh(e);let i=e?Be===1?mt["1grid"]:mt["0plant"]:t.tower;if(!i)return Zi(Ne[0]);let r=ta(Y,n,i);if(r)return zh(Si(Y,r.unit));let s=Kr(Y,0,i,n);if(!s)return H1(i);Yp(Y,i)?en("已追踪"+i.name+" · "+s):en(s)}function Hy(){let n=Y.teams[0],t=Object.entries(n.first||{}).filter(([e])=>mt[Be+e]||e==="post");return t.length?'<details class="timeline"><summary>本局进度　'+t.length+" 项</summary><ol>"+t.map(([e,i])=>"<li><time>"+G0(i)+"</time>　"+(e==="post"?"首次占站":mt[Be+e].name)+"</li>").join("")+"</ol></details>":""}function J5(n,t,e){let i=It[Be],r=ot.plan,s=t.title,o=t.body,a="",l=t.pin?"追踪　"+t.pin.name:"下一步",f=Y.teams[1],c=Y.started&&It[f.side].swarm&&Qo(Y)<=25;if(!Y.started)l="部署　/　01";else if(r)l="选址　/　"+r.name,s="确认建造位置",o="点战场放置，或用下方推荐位置。红色区域无法施工。",r.id==="1tower"&&(o="8 格内连线可联动。完工后剩余 "+(n.supply-n.load+r.power)+" 电力，放电需要 18。");else if(ot.skill||ot.go||ot.boxMode)l="战术指令",s=ot.skill?ot.skill==="standby"?"预设火带":ot.skill==="line"?"燃烧封锁":i.skill:ot.go?"指定进攻路线":"框选部队",o=ot.skill==="standby"?"在桥口点选火带位置。3 个可见地面敌人进入虚线区后自动开火。":ot.skill==="line"?"点击机枪堡圈内地面。火带垂直于炮塔射击方向。":ot.skill?i.tip:ot.go?"点击战场或小地图，部队沿途交战。":"拖动方框，松开选中。";else if(c&&!t.emergency){let d=lc(Y,n);l="警报　/　"+(d.origin?.name||"东岸"),s="拦截尸潮",o=d.text,a=Jt("defense","看方案")}else t.action&&(a=Jt("next",t.action));t.pin&&!e&&!c&&(a+=Jt("unpin","取消追踪"));let u=t.needs?.filter(d=>d.done&&t.d?.needs.includes(d.key))||[],h=!e&&!c&&u.length>=2&&!t.busy&&!t.reason?'<div class="requisites">'+u.map(d=>"<em>✓ "+d.name+"</em>").join("")+"</div>":"";Fr("#guide",'<div class="directive"><div><small>'+l+"</small><b>"+s+"</b></div><div>"+a+"</div></div><span>"+o+"</span>"+h),he("#guide").classList.toggle("urgent",!!t.emergency||!!c&&!e)}function qh(){he("#teams").innerHTML=It.map((n,t)=>'<button data-action="side'+t+'" style="--hue:'+n.hue+'" class="faction '+(Be===t?"on":"")+'">'+Fs(mt[t+n.portrait])+"<div><b>"+n.name+"</b><br><span>"+n.tag+"</span></div><small>"+n.code+"</small></button>").join(""),bo===Be&&(bo=Be===2?0:2),he("#rival").innerHTML=It.map((n,t)=>t===Be?"":'<option value="'+t+'" '+(bo===t?"selected":"")+">"+n.name+"</option>").join(""),he("#resume").hidden=!Os("auto")&&!Os("manual"),Fc()}he("#rival").onchange=n=>bo=+n.target.value;function Or(n,t,e=!1){Oh(),hr.className=e?"wide":"",hr.innerHTML="<header><h2>"+n+"</h2>"+Jt("close","×")+"</header>"+t,hr.open||hr.showModal(),Ls.clear(),Fc(),he("#tip").hidden=!0}function ps(){Oh(),hr.close(),Fc(),Hh=performance.now(),So=!0}var Uc=!1;function z0(n,t=0,e=n==="0hq"||n==="2hq"){let i=mt[n],r=he("#detail .showroom"),s=he("#detail [data-action=preview]");Uc=!0,s&&(s.textContent="查看原画"),r.innerHTML='<div class="shelf">模型载入中…</div><div class="tools">'+(i.key==="hq"?Jt("toggleBase",e?"展开后":"展开前"):"")+(["0inf","0at"].includes(i.id)?"<button data-portrait>近看</button><button data-profile>侧面</button><button data-strike>开火</button>":"")+(["0tank","0arty"].includes(i.id)?"<button data-profile>侧面</button>":"")+(n==="0plant"&&!t?"<button data-assemble>装配</button><button data-order>换自行炮</button>":"")+(i.miner?"<button data-cargo>卸货</button>":"")+(i.house&&!e?Jt("damaged",t?"修复":"重损"):"")+"<button data-preview>"+(i.id==="0tank"||i.id==="0arty"||i.id==="0truck"||i.id==="1mech"||i.body==="inf"||i.side===2&&(!i.house||e)?"行进":"旋转")+"</button>"+(n==="2runner"?"<button data-leap>扑击</button>":i.id==="1mech"||i.id==="1drone"?"<button data-strike>开火</button>":i.side===2&&!i.house?"<button data-strike>攻击</button>":"")+"<small>拖动查看</small></div>",r.dataset.damage=String(t),r.dataset.initial=String(e),Oy(r.firstElementChild,i,t,e).catch(()=>{r.isConnected&&(r.innerHTML="<p>当前设备无法预览模型。</p>")})}function $5(n){let t=mt[n],e=wr[t.side],i=e.findIndex(r=>r.id===n);Uc=!0,Or(t.name+"　 /　"+It[t.side].name,'<nav class="pairNav">'+Jt("info"+n,"‹ 返回档案")+"<div>"+Jt("pair"+e[(i+e.length-1)%e.length].id,"上一项")+"<small>"+String(i+1).padStart(2,"0")+" / "+e.length+"</small>"+Jt("pair"+e[(i+1)%e.length].id,"下一项")+'</div></nav><section id="detail" class="paired"><div class="pairGrid"><div class="board">'+Fs(t)+'<b>原画</b></div><div class="showcase" data-unit="'+n+'"><div class="showroom"></div><b>实机模型</b></div></div>'+V1(t).slice(Fs(t).length)+Gy(t)+"</section>",!0),z0(n)}function Gh(n=Be,t=n+"hq",e=!1){Uc=!1,Or("作战档案",It.map((i,r)=>Jt("atlas"+r,i.name,r===n?"on":"")).join("")+"<p>"+It[n].tag+"　 /　"+It[n].skill+" · "+It[n].tip+'</p><div class="catalog"><div class="gallery">'+wr[n].map(i=>Jt("info"+i.id,Fs(i)+"<b>"+i.name+"</b>",i.id===t?"on":"")).join("")+'</div><section id="detail"><div data-unit="'+t+'" class="showcase">'+Jt("pair"+t,"并排对照","pairOpen")+Jt("preview","查看实机模型")+'<div class="showroom">'+Fs(mt[t])+"</div></div>"+V1(mt[t]).slice(Fs(mt[t]).length)+Gy(mt[t])+"</section></div><p>占领北站或南站需要地面战斗单位驻守 6 秒，可增加收入并扩展建造范围。摧毁对岸核心即胜利。</p>"+Jt("close",Y?"返回战场":"返回部署"),!0),e&&z0(t)}function Wy(n){let t=n==="2pit";Or("感染群落　/　建筑观察",'<section id="detail" class="mutation"><nav>'+Jt("morphPit","腐化坑",t?"on":"")+Jt("morphForge","血肉熔炉",t?"":"on")+'</nav><div class="showcase" data-unit="'+n+'"><div class="showroom"></div></div><h3>'+mt[n].name+"　<small>"+(t?"资源回收":"重型孵化")+"</small></h3><p>"+(t?"向下拖动看环形齿列和中央巨口。腐化坑吞噬附近遗骸，为尸群补充血肉。":"转动模型看中央母卵和外围七枚卵囊。血肉熔炉可孵化破门者，占领聚集区后可唤醒暴君。")+"</p>"+Jt("morphSide","选择感染群落","gold")+Jt("close","返回部署")+"</section>",!0),z0(n)}function Hn(){ot.plan=null,ot.skill=!1,ot.boxMode=!1,ot.go=!1,ot.box=null,ot.cursor=null,So=!0}function Ji(n){Hn(),ot.roster=null,ot.role=null,ot.hoverRole=null,ot.ids=[...new Set(n.map(t=>t.id))],H0(490,.082,.017)}var ur=()=>ot.ids.map(n=>Si(Y,n)).filter(n=>n&&n.hp>0);function en(n){ky=n,ha=performance.now()+2450,So=!0}function da(n="auto"){if(!Y||Y.won!==null)return!1;Y.view=Ny();let t=F0(n,Y);return t||en("存储不可用，无法保存战局"),t}function Xy(){return["auto","manual"].map(n=>{let t=Os(n);return t?.version===3?Jt("load"+n,(n==="auto"?"自动":"手动")+" · "+It[t.teams[0].side].name+" "+G0(t.clock)):""}).join("")}function Dc(){!Y||Y.won!==null||(da(),Or("战局暂停　"+G0(Y.clock),"<p>地面点击为沿途交战，右键强制移动。点敌人集火，点己方设施再点地面设集结点。右键或中键拖图，也可点「拖图」切换左键。点「边滚」开启边缘卷屏。单指拖图，双指缩放。矿车卸货时哨狼贴身护送多收 35。哨狼靠近猎车兵切换导弹，工兵可修车。坦克不擅拆楼，带长弓拆裂甲孢巢。火控中心和截听阵列解锁天穹发射井。北站提供 14 格视野，南站每秒收入 7。Shift 追加，Ctrl + 数字编队，数字调用。方向键平移，滚轮缩放，空格定位警报。</p>"+Jt("close","继续战斗","gold")+Jt("save","手动存档")+Jt("atlas","作战档案")+(Y.started&&It[bo].swarm?Jt("defense","尸潮防守"):"")+Hy()+"<p>读取进度</p>"+Xy()+"<p>显示与节奏</p>"+Jt("grade","画质 · "+["流畅","标准","高"][O0])+Jt("rate","速度 × "+k0)+Jt("mute",Ns?"静音":"声音开")+"<hr>"+Jt("restart","重新开始")+Jt("menu","返回部署")))}function k1(){F0("auto",null);let n=Y.teams[0];Or(Y.won?"行动成功":"核心失守","<p>"+It[n.side].name+"　 /　"+G0(Y.clock)+"　击毁 "+n.kills+"　损失 "+n.deaths+"</p><p>"+(It[n.side].summary?.(n)??It[n.side].resource+"收入 "+Math.floor(n.income))+"</p>"+Hy()+Jt("again","再战一次","gold")+Jt("menu","返回部署")+Jt("review","查看战场"))}function qy(){da(),Y=null,ps(),he("#battle").hidden=!0,he("#menu").hidden=!1,qh()}async function F1(n){if(!Nc){Nc=!0,window.loadingScreen("正在准备战场…",U1?null:0),ps(),he("#error").textContent="正在装载断潮港…";try{U1||(await Ly(t=>window.loadingScreen("战场贴图　"+t+" / 12",Math.round(t/12*100))),C1(O0),U1=!0),fa=null,Us=null,Y=n,Be=Y.teams[0].side,bo=Y.teams[1].side,he("#menu").hidden=!0,he("#battle").hidden=!1,he("#error").textContent="",document.body.style.setProperty("--hue",It[Be].hue),ot={ids:[],marker:null},Hn(),kh=-1,B1=Y.clock,k0=1,Bh=0,ha=0,window.loadingScreen("正在绘制首帧…",null),await Dh(),Uy(n),Ji([bi(Y)]),z1(),D1(Y,ot,performance.now()/1e3),Hh=performance.now(),Fy(n),window.loadingScreen(""),da(),Fc()}catch(t){console.error(t),Y=null,qy(),window.loadingScreen(/webgl|context/i.test(t.message)?"无法开启 3D 画面，请用支持 WebGL 2 的浏览器。":/decode|image/i.test(t.message)?"贴图未能载入，请检查网络后重试。":"战场初始化失败，可重新加载。",null,!0),he("#error").innerHTML='战区加载失败，请确认浏览器支持 WebGL 2。<a href="https://outbreak.mission-july.com/classic/">打开经典版</a>'}finally{Nc=!1}}}function H1(n){let t=Kr(Y,0,n);if(t)return en(t);if(fa=U0(n),n.house)ha=0,Hn(),ot.plan=n,ot.cursor=rc(Y,0,n),ot.cursor&&(Math.abs(ot.cursor.x-dt.x)>dt.dx-2||Math.abs(ot.cursor.y-dt.y)>dt.dy-2)&&Zi(ot.cursor);else{let e=jo(Y,0,n,ot.ids[0]);if(e)return en(e);let i=Si(Y,Y.teams[0].lastFactory);i&&Ji([i]),en(n.name+" 已加入队列"),H0(810,.15)}So=!0}function Yy(n){if(!ot.plan||!n)return;let t=nh(Y,0,ot.plan,n);if(t){en(t),ot.cursor=n;return}Ji([Y.all.at(-1)]),H0(178,.28,.09,!0),en("施工开始"),he("#tip").hidden=!0}function V0(n){if(So=!0,n==="mute"){Ns=!Ns,F0("mute",Ns),Fc();return}if(n==="close"){if(Y?.won!=null){ps();return}ps();return}if(!Y&&(n==="morphPit"||n==="morphForge"))return Wy(n==="morphPit"?"2pit":"2forge");if(!Y&&n==="morphSide")return ps(),Be=2,qh();if(n.startsWith("side"))return Be=+n.slice(4),qh();if(n.startsWith("pair"))return $5(n.slice(4));if(n==="toggleBase")return z0(he("#detail .showcase").dataset.unit,0,he("#detail .showroom").dataset.initial!=="true");if(n==="preview"||n==="damaged"){let e=he("#detail .showcase").dataset.unit;return n==="damaged"?z0(e,Number(he("#detail .showroom").dataset.damage)?0:2,!1):Uc?Gh(mt[e].side,e):z0(e)}if(n.startsWith("atlas"))return Gh(n.length===5?Be:Number(n.slice(5)));if(n.startsWith("info"))return Gh(mt[n.slice(4)].side,n.slice(4),Uc);if(n==="resume")return Or("继续作战",Xy());if(n==="start"&&Os("auto"))return Or("开始新战局？","<p>将覆盖自动存档。手动存档保持不变。</p>"+Jt("new","确认进入","gold")+Jt("close","取消"));if(n==="start"||n==="new")return F1(Op(Be,bo,he("#level").selectedIndex));if(n.startsWith("load")){let e=Os(n.slice(4));if(e?.version===3)try{return F1(Q2(e))}catch(i){return Or("无法读档",i.message)}return Or("无法读档","此存档不可用。")}if(!Y)return;if(Y.won!==null&&!["menu","again","review","pause","home","in","out"].includes(n))return k1();if(n.startsWith("dept-")){Hn(),ha=0,fa=Number(n.slice(5));return}if(n==="drag"||n==="edges"){Us=null,Hn(),n==="drag"?(B0=!B0,F0("dragMap",B0),en(B0?"左键拖动地图 · 点框选可临时选兵":"左键拖框选兵 · 右键拖动地图")):(ua=!ua,F0("edgeScroll",ua),en(ua?"边缘卷屏已开启":"边缘卷屏已关闭"));return}if(n.startsWith("role-")){let e=ot.roster||ot.ids,i=jp(Y,e),r=n.slice(5);r==="all"||r===ot.role?Ji([...i.values()].flat()):i.has(r)&&(Ji(i.get(r)),ot.roster=e,ot.role=r);return}let t=ur()[0];switch(n){case"defense":return Z5();case"intercept":return j5();case"outpost":{let e=lc(Y);ps(),Hn(),e&&(Zi(e.station),en("地面部队在金圈内独守 6 秒"));return}case"next":return Vy();case"unpin":delete Y.teams[0].track,hr.open&&ps();return;case"pause":return Y.won===null?Dc():k1();case"menu":return qy();case"save":{let e=da("manual");Dc(),hr.querySelector("h2").textContent=e?"已保存手动进度":"保存失败";break}case"restart":return Or("确认重新开始？","<p>将替换当前战局和自动存档。</p>"+Jt("again","重新部署","gold")+Jt("close","取消"));case"again":return F1(Op(Be,bo,Y.difficulty));case"review":ps();return;case"grade":return O0=(O0+1)%3,C1(O0),F0("quality",O0),Dc();case"rate":return k0=k0===1?1.5:k0===1.5?.75:1,Dc();case"deploy":V2(Y)&&(H0(126,.47,.16,!0),Zi(Ne[0]),da());break;case"home":Zi(bi(Y)||Ne[0]);break;case"all":Ji(Tr(Y)),ot.ids.length||en("暂无作战部队");break;case"box":ha=0,Hn(),ot.boxMode=!0;break;case"go":if(ur().some(e=>gt(e).speed)||Ji(Tr(Y)),!ot.ids.length)return en("需要先生产作战单位");Hn(),ha=0,ot.go=!0;break;case"cry":{let e=Vp(Y,0,t);e?en(e):(G1(),en("已解除范围内减速 · 奔袭 4 秒"));return}case"hold":case"stop":Kn(Y,ur(),n),en(n==="stop"?"已停止":"原地驻守");break;case"in":case"out":Uh(n==="in"?1.24:.806);break;case"danger":Zi(Y.danger||Y.posts[1]);break;case"cancel":Hn();break;case"auto":{let e=rc(Y,0,ot.plan);e?Yy(e):en("推荐位置已满，请在战场空地选址");break}case"repair":t&&(t.repair=!t.repair);break;case"sell":t&&(H2(Y,t),Ji([]));break;case"disarm":delete Y.teams[0].ambush,en("预设已解除，未消耗燃烧弹");return;case"standby":case"line":if(Y.teams[0].lineReady>Y.clock)return en("燃烧弹尚未补充");if(!gn(Y).on)return en("先恢复电网");Hn(),ot.skill=n;break;case"skill":Hn(),ot.skill=!0;break;default:if(n.startsWith("track")){let e=mt[n.slice(5)];Yp(Y,e)&&(ps(),Hn(),en("追踪目标 · "+e.name));return}n.startsWith("buy")&&H1(mt[n.slice(3)]),n.startsWith("refund")&&t&&kp(Y,t,+n.slice(6))}}document.addEventListener("click",n=>{let t=n.target.closest("[data-action]");t&&!Nc&&V0(t.dataset.action)});hr.addEventListener("cancel",n=>{n.preventDefault(),V0("close")});function Fr(n,t){let e=he(n);e._html!==t&&(e.innerHTML=t,e._html=t)}function z1(){let n=gn(Y),t=n.team,e=Y.teams[1],i=It[Be],r=Zp(Y,n),s=ur()[0],o=ot.skill||ot.plan||ot.go||ot.boxMode,a=C=>"<b>"+C+"</b>";Fr("#metrics",I2(n).map(C=>'<span class="'+(C.alert?"alert":"")+'">'+C.name+" "+a(C.value)+(C.max==null?"":"/"+C.max)+"</span>").join("")+"<span>"+G0(Y.clock)+"</span>"),Fr("#identity","<b>"+i.name+"</b><small>"+i.code+" / 07</small>"),J5(n,r,o);let l=he("#departments"),f=n.have.has("hq");l.hidden=!f;let c=wr[Be].filter(C=>oc(C,n)),u=r.d&&U0(r.d),h=fa??u??0;f&&Fr("#departments",(Be===2?["巢区","尸群","巨兽"]:["建筑","防御","步兵",Be===1?"机动":"载具"]).map((L,U)=>{let B=Be===2&&U?U+1:U,O=c.filter(G=>U0(G)===B),W=O.some(G=>ta(Y,n,G));return'<button data-action="dept-'+B+'" class="'+(h===B?"on":O.length?"":"locked")+'" aria-pressed="'+(h===B)+'">'+L+(W?" •":B===u?" ◂":"")+"</button>"}).join(""));for(let[C,L]of[["drag",B0],["edges",ua],["box",ot.boxMode],["go",ot.go]]){let U=he('[data-action="'+C+'"]');U.classList.toggle("on",!!L),U.setAttribute("aria-pressed",!!L)}let d=It[e.side].swarm,p=Math.ceil(d?e.firstWave-Y.clock-1e-7:e.attack-Y.clock),m=Y.started&&Y.clock<13&&Y.won===null&&!o;Fr("#objective",m?(Number.isFinite(p)?(d?"首波尸潮最快 ":"敌军预计出击 ")+G0(p)+" 后":"尸潮集结中断")+"<br>北站扩大视野，南站每秒多收 2。":"");let x=Y.started?c.filter(C=>U0(C)===h):[mt[Be+"hq"]],g=x.map(C=>{let L=ta(Y,n,C),U=L?.count||0,B=L?.remaining||0,O=Kr(Y,0,C,n),W=!Y.started;return'<button data-id="'+C.id+'" data-action="'+(W?"deploy":"buy"+C.id)+'" class="card '+(W?"big on":(O?"dim ":"")+(r.d===C&&!r.busy?"on":""))+'">'+Fs(C)+'<div class="text">'+(W?i.deploy:C.name)+"<small><span>"+(W?"开始行动　→":"◆ "+C.cost)+"</span><span>"+C.time+"s</span></small></div>"+(U?"<i>× "+U+" · "+(Si(Y,L.unit)?.q[0]?.blocked?"受阻":L.seconds+"s")+'</i><u style="width:'+Math.round((1-B/C.time)*100)+'%"></u>':r.d===C&&!W?"<i>下一步</i>":"")+"</button>"}).join("");if(!x.length&&Y.started&&bi(Y)&&(g="<p>核心正在展开 · "+Math.ceil(bi(Y).build)+" 秒</p>"),!x.length&&f){let C=wr[Be].find(L=>L.key!=="hq"&&U0(L)===h);g=C?'<div class="lockedCard">'+C.name+" · 尚未解锁<br>需要"+f0(C,n).join("、")+Jt("info"+C.id,"查看解锁路径")+"</div>":""}let y=he("#cards").dataset.next!==r.d?.id,v=he("#cards"),M=x.map(C=>C.id).join();if(!x.length||v.dataset.batch!==M)v.dataset.batch=M,Fr("#cards",g);else if(v._html!==g){let C=document.createElement("template");C.innerHTML=g;for(let[L,U]of Array.from(v.children).entries()){let B=C.content.children[L];U.className=B.className,U.innerHTML!==B.innerHTML&&U.replaceChildren(...B.childNodes)}v._html=g}if(fa!==null&&r.d&&y&&!o&&!r.busy&&U0(r.d)!==fa&&c.includes(r.d)&&(fa=null,So=!0),y&&r.d){he("#cards").dataset.next=r.d.id;let C=he("#cards .on");C&&C.scrollIntoView({block:"nearest",inline:"nearest"})}let T="";if(Y.started&&Ee(bi(Y))&&!ot.plan&&!o&&x.length<=3&&innerHeight>620&&innerWidth>950&&(T='<div class="tactics"><small>战术提示</small><p>'+(["点建筑卡后在空地放置，或选推荐位置。尽快造出第一辆矿车，再守住基地东侧的路口。","用富余电力制造算力，保持供电可让部队脱战回盾。用无人机越过河道。","让行尸驻留南站 6 秒，夺取前线兵源。狂躁达到 60 后，从离目标最近的巢区发起奔袭。"][Be]||i.tag)+"</p></div>"),s){let C=gt(s);if(T+=ur().length>1?"已选择 "+ur().length+" 个单位":(s.sleep?i.seed:C.name)+"　"+Math.ceil(s.hp)+" / "+s.max+(s.shield?"　盾 "+Math.ceil(s.shield):""),C.miner&&ur().length===1&&(T+="<br>"+(s.dump?"卸货中":s.cargo?"满载返程":s.work?"装矿中 · "+Math.floor(Rp(s)*100)+"%":"空载采集")),s.type==="2howl"&&ur().length===1){let L=ih(Y,s);T+="<br>"+(ze(Y,s)?"尖啸失能":"覆盖 "+L.length+" · 减速 "+L.filter(U=>U.chill>0).length)+Jt("cry",s.nextCry>Y.clock?"恢复 "+Math.ceil(s.nextCry-Y.clock)+" 秒":"破冰奔袭 · 20 狂躁","gold")}s.type==="2runner"&&ur().length===1&&(T+="<br>飞扑 · "+(s.leap?"已锁定落点":s.chill>0||ze(Y,s)?"受阻":s.hold?"驻守中":s.nextLeap>Y.clock?Math.ceil(s.nextLeap-Y.clock)+" 秒":"就绪")),C.house&&Ee(s)&&(s.type==="1tower"&&(T+="<br>"+(Gp(Y,n,s)?"双塔联动":"过载放电")+" · "+(n.supply-n.load<18?"需要 18 余电":s.discharge>Y.clock?Math.ceil(s.discharge-Y.clock)+" 秒":"就绪")),s.type==="0tower"&&!n.have.has("plant")&&(T+="<br>装甲车间解锁燃烧封锁"),s.hp<s.max&&(T+=Jt("repair",s.repair?"停止修理":"维修")),C.key!=="hq"&&(T+=Jt("sell","拆除"))),s.q.length&&(T+="<br>"+(s.q[0]?.blocked?"出口受阻，请移开车间周围的部队<br>":"")+s.q.map((L,U)=>Jt("refund"+U,"× "+mt[L.type].name)).join("")),s.build&&C.key!=="hq"&&(T+=Jt("sell","取消施工"))}if(ot.roster||ot.ids.length>1){let C=jp(Y,ot.roster||ot.ids);if(C.size>1||ot.roster&&C.size){let L=[...C.values()].reduce((O,W)=>O+W.length,0),U=ot.role?mt[ot.role].name+" · "+(C.get(ot.role)?.length||0):"已选 "+L+" 个单位",B=[...C].map(([O,W])=>{let G=mt[O];return'<button data-action="role-'+O+'" aria-pressed="'+(O===ot.role)+'" title="单选'+G.name+'">'+Fs(G)+"<span>"+G.name+"</span><b>"+W.length+"</b></button>"}).join("");T='<div class="squadHead"><b>'+U+"</b>"+(ot.role?Jt("role-all","选回全队 "+L):"<span>点头像单选兵种</span>")+'</div><div class="squad">'+B+"</div>"+(ot.role&&s&&ur().length===1?T:"")}}Fr("#focus",T),ot.hoverRole=he("#focus .squad button:hover")?.dataset.action.slice(5);let S=Be===0&&n.have.has("plant")&&n.have.has("tower");Fr("#orders",(ot.plan?Jt("auto","推荐位置建造","gold"):"")+(ot.skill==="line"?Jt("standby","改为预设"):ot.skill==="standby"?Jt("line","改为手动"):"")+(t.ambush&&!o?Jt("disarm","撤伏"):"")+(o?Jt("cancel","取消"):(n.have.has(i.requires)?Jt("skill",i.skill+(t.ability>Y.clock?" "+Math.ceil(t.ability-Y.clock)+"s":i.skillCost?" "+i.skillCost:""),"on"):"")+(S?Jt("line","燃烧封锁"+(t.lineReady>Y.clock?" "+Math.ceil(t.lineReady-Y.clock)+"s":""),t.lineReady>Y.clock?"":"fire-order"):"")+Jt("atlas","档案")));let _=ac(Y,1,Ne[0]),b=It[e.side].swarm,E=b?Qo(Y):Math.ceil(e.attack-Y.clock),w=!Y.started||Y.won!==null?"":E<=25&&E>0?(b?(_?.name||"东岸")+" · 第 "+(e.waves+1)+" 波尸潮":"敌军即将出击")+"　"+E+" 秒":b&&E<=0?(_?.name||"东岸")+"尸潮正在集结":"";E>25&&(kh=-1),Y.started&&b&&E<=18&&kh!==e.waves&&(kh=e.waves,_&&(Y.danger=it(_.x,_.y)),G1());let A=b&&Y.started&&E<=25&&Y.won===null;he("#warning").dataset.action=A?"defense":"danger";let R=Y.logs.find(C=>C.warn&&Y.clock-C.t<6);Fr("#warning",A?w+"　防守方案 ›":R?.text||w),Fr("#hint",performance.now()<ha?ky:ot.plan?"点空地放置 · "+ot.plan.name:ot.skill?ot.skill==="standby"?"预设火带 · 3 个敌人进入虚线区时开火":ot.skill==="line"?"点击机枪堡圈内 · 横向燃烧 6.5 秒":"指定目标 · "+i.skill:ot.go?"点击战场或小地图进攻":ot.boxMode?"拖框选择部队":Y.started?"":"点击「"+i.deploy+"」开始　·　现在可自由观察"),Fr("#messages",Y.logs.filter(C=>!C.warn&&Y.clock-C.t<5).slice(0,2).map(C=>"<div>"+C.text+"</div>").join("")),So=!1,zy=By}he("#cards").addEventListener("pointerover",n=>{let t=n.target.closest("[data-id]");if(!t||n.pointerType==="touch")return;let e=mt[t.dataset.id],i=Kr(Y,0,e);he("#tip").innerHTML=V1(e)+(i&&Y.started?'<p class="alert">'+i+"</p>":""),he("#tip").hidden=!1});he("#cards").onpointerleave=()=>he("#tip").hidden=!0;he("#cards").onclick=()=>he("#tip").hidden=!0;function Oc(n,t=Br){let e=t.getBoundingClientRect();return it(n.clientX-e.left,n.clientY-e.top)}var Ds=new Map,On,Vh,O1;function Zy(n,t=!1,e=!1,i=!1){let r=i?n:Ps(n),s=i?null:Dy(Y,n),o=ur();if(t&&(ot.plan||ot.skill||ot.boxMode||ot.go))return Hn();if(Y.won===null){if(ot.plan)return Yy(r);if(ot.skill){let a=ot.skill==="line"||ot.skill==="standby"?J2(Y,0,r,ot.skill==="standby"):l0(Y,0,r);if(!a&&ot.skill==="standby"&&en("火带已预设 · 等待敌群"),a)return en(a);It[Be].swarm&&G1(),Hn()}else if(!t&&s&&!s.team&&!ot.go){let a=O1?.id===s.id&&performance.now()-O1.time<345;O1={id:s.id,time:performance.now()},Ji(a?$o(Y).filter(l=>l.type===s.type):e?[...o,s]:[s]);return}else if(o.length&&Y.started){let a=s?.team===1?s:null;Kn(Y,o,a?"focus":t?"move":"attack",a||r,a,e),H0(330,.1),Hn()}else{Ji([]);return}ot.marker={...r,t:performance.now()/1e3}}}Br.oncontextmenu=n=>n.preventDefault();Br.onpointerdown=n=>{n.isTrusted&&Br.setPointerCapture(n.pointerId),Us=null;let t=Oc(n);if(Ds.set(n.pointerId,t),Ds.size===2){Vh=St(...Ds.values()),On=null,ot.box=null;return}On={a:t,last:t,pan:!ot.boxMode&&(n.pointerType==="touch"||n.button!==0||n.altKey||B0),right:n.button===2,middle:n.button===1}};Br.onpointermove=n=>{let t=Oc(n);if(Us=n.pointerType==="mouse"&&!On&&ua?t:null,Ds.has(n.pointerId)&&Ds.set(n.pointerId,t),Ds.size===2){let[e,i]=Ds.values(),r=St(e,i);r&&Vh&&Uh(r/Vh,it((e.x+i.x)/2,(e.y+i.y)/2)),Vh=r;return}if((ot.plan||ot.skill)&&(ot.cursor=Ps(t)),!(!On||St(On.a,t)<6&&!On.moved)){if(On.moved=!0,On.pan){let e=Ps(On.last),i=Ps(t);Zi(it(dt.x+e.x-i.x,dt.y+e.y-i.y))}else ot.box={a:On.a,b:t};On.last=t}};Br.onpointerup=n=>{if(Ds.delete(n.pointerId),!!On){if(ot.box){let{a:t,b:e}=ot.box,i=$o(Y).filter(r=>{let s=Qt(r,gt(r).fly?2:.5);return!gt(r).house&&(s.x-t.x)*(s.x-e.x)<=0&&(s.y-t.y)*(s.y-e.y)<=0});Ji(n.shiftKey?ur().concat(i):i)}else!On.moved&&!On.middle&&Zy(Oc(n),On.right,n.shiftKey);On=null}};Br.onpointerleave=()=>Us=null;Br.onpointercancel=n=>{Ds.delete(n.pointerId),On=null,ot.box=null};Br.onwheel=n=>{n.preventDefault(),Uh(Math.exp(-n.deltaY*.0016),Oc(n))};Lc.oncontextmenu=n=>n.preventDefault();Lc.onpointerdown=n=>{let t=Oc(n,Lc),e=it(t.x/Lc.clientWidth*64,t.y/Lc.clientHeight*44);ot.skill||ot.go||n.button===2?Zy(e,n.button===2,n.shiftKey,!0):Zi(e)};window.addEventListener("keydown",n=>{if(!Y||hr.open)return;let t=n.key.toLowerCase();if(t==="escape"){ot.plan||ot.go||ot.skill||ot.boxMode?Hn():V0("pause");return}if(t.startsWith("arrow")){n.preventDefault(),Ls.add(t);return}if(n.repeat)return;if(/^\d$/.test(t)){n.preventDefault(),n.ctrlKey||n.metaKey?(Y.groups[t]=ot.ids.slice(),en("已保存编队 "+t)):Ji((Y.groups[t]||[]).map(i=>Si(Y,i)).filter(Boolean));return}if(t===" "&&n.target.matches?.("button:focus-visible"))return;let e={f:"all",h:"home",a:"go",g:"hold",s:"stop"," ":"danger","=":"in","-":"out",p:"pause"}[t];e&&(n.preventDefault(),V0(e))});window.onkeyup=n=>Ls.delete(n.key.toLowerCase());window.onblur=()=>{Ls.clear(),Us=null};document.addEventListener("visibilitychange",()=>{document.hidden&&Y?.won===null&&!hr.open&&Dc()});window.addEventListener("pagehide",()=>da());function jy(n){requestAnimationFrame(jy),By=n;let t=Math.min(.16,(n-Hh)/1e3);if(Hh=n,!Y||hr.open||document.hidden||Nc)return;let e=t*665;if(ua&&Us&&!On&&!ot.plan&&!ot.boxMode&&!ot.skill&&!ot.go){let i=(o,a)=>o<18?-(18-o)/18:o>a-18?(o-a+18)/18:0,r=i(Us.x,Br.clientWidth),s=i(Us.y,Br.clientHeight);(r||s)&&P1(e*r,e*s)}if(Ls.size&&P1(e*(Ls.has("arrowright")-Ls.has("arrowleft")),e*(Ls.has("arrowdown")-Ls.has("arrowup"))),Y.won===null){for(Bh+=t*k0;Bh>=.05;)K2(Y),Bh-=.05,Y.frame&&Y.frame%300===0&&Y.won===null&&da();Y.won!==null&&(z1(),k1());let i=Y.fx.find(r=>r.t>B1&&Y.known[Le(r)]===2);if(i){let r=["blast","missile","shell","lob"].includes(i.kind);H0(r?122:i.kind==="bite"?207:i.kind==="spawn"?830:520,r?.34:.127,r?.11:.031,i.kind!=="spawn"),B1=Y.clock}}(So||n-zy>210)&&z1(),D1(Y,ot,n/1e3)}async function K5(){let n=[...new Set([...It.map(i=>i.atlas),"cover","reinforcements"])],t=1,e=()=>window.loadingScreen("加载入口资源　"+t+" / "+(n.length+1),Math.round(t/(n.length+1)*100));e();try{await Promise.all(n.map(async i=>{let r=new Image;r.src=D0(i+".webp"),await r.decode(),t++,e()})),qh(),window.loadingScreen(""),location.hash==="#hive"&&Wy("2pit"),requestAnimationFrame(jy)}catch{window.loadingScreen("首页资源加载失败，请检查网络后重试。",null,!0)}}K5();})();
