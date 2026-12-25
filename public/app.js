(()=>{var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,mh=1,vd=2;var uo=1,fl=2,ur=3,Oi=0,We=1,un=2,hi=0,dr=1,rs=2,gh=3,_h=4,yd=5;var os=100,Md=101,Sd=102,bd=103,Td=104,Ed=200,wd=201,Ad=202,Rd=203,xh=204,vh=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,Ia=0,La=1,Da=2,ks=3,Na=4,Ua=5,Fa=6,Oa=7,pl=0,Bd=1,zd=2,$n=0,fo=1,po=2,mo=3,as=4,go=5,_o=6,xo=7;var yh=300,ui=301,Bi=302,vo=303,yo=304,ji=1e3,Wn=1001,Ba=1002,Re=1003,ml=1004;var Mh=1005;var hn=1006,kd=1007;var ls=1008;var mn=1009,Sh=1010,bh=1011,fr=1012,gl=1013,zn=1014,dn=1015,je=1016,_l=1017,xl=1018,cs=1020,Th=35902,Eh=35899,wh=1021,Ah=1022,kn=1023,qn=1026,Jn=1027,vl=1028,yl=1029,zi=1030,Ml=1031;var Sl=1033,Mo=33776,So=33777,bo=33778,To=33779,bl=35840,Tl=35841,El=35842,wl=35843,Al=36196,Rl=37492,Cl=37496,Pl=37488,Il=37489,Eo=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,kl=37815,Gl=37816,Hl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,$l=36495,Jl=36283,Kl=36284,wo=36285,Ql=36286;var Or=2300,za=2301,Ra=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Gd=3200;var Ao=0,Hd=1,di="",Ge="srgb",Br="srgb-linear",zr="linear",de="srgb";var Ca=7680;var Vd=519,Wd=512,Xd=513,qd=514,Rh=515,Yd=516,Zd=517,Ch=518,Ph=519,$d=35044;var Ih="300 es",wn=2e3,Gs=2001;function Ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rp.Float16Array=Float16Array);function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=Hs("canvas");return i.style.display="block",i}var Pu={},Vs=null;function Lh(...i){let t="THREE."+i.shift();Vs?Vs("log",t,...i):console.log(t,...i)}function Kd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=Kd(i);let t="THREE."+i.shift();if(Vs)Vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Kd(i);let t="THREE."+i.shift();if(Vs)Vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,Ot(...i))}function Qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jd={[Ia]:Ia,[Da]:Fa,[Na]:Na,[ks]:Ua,[La]:La,[Fa]:Da,[Oa]:Oa,[Ua]:ks},Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,Bs=Math.PI/180,Ws=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Dh(i,t){return(i%t+t)%t}function Pp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ip(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function Dp(i,t=1){return t-Math.abs(Dh(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function Bp(i){return i*(.5-Math.random())}function zp(i){i!==void 0&&(Iu=i);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(i){return i*Bs}function Gp(i){return i*Ws}function Hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*u,l*d,a*h);break;case"YZY":i.set(l*d,a*c,l*u,a*h);break;case"ZXZ":i.set(l*u,l*d,a*c,a*h);break;case"XZX":i.set(a*c,l*p,l*f,a*h);break;case"YXY":i.set(l*f,a*c,l*p,a*h);break;case"ZYZ":i.set(l*p,l*f,a*c,a*h);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jl={DEG2RAD:Bs,RAD2DEG:Ws,generateUUID:hs,clamp:Yt,euclideanModulo:Dh,mapLinear:Pp,inverseLerp:Ip,lerp:Nr,damp:Lp,pingpong:Dp,smoothstep:Np,smootherstep:Up,randInt:Fp,randFloat:Op,randFloatSpread:Bp,seededRandom:zp,degToRad:kp,radToDeg:Gp,isPowerOfTwo:Hp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:Wp,normalize:ef,denormalize:tf},j=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==d||h!==f||c!==p){let _=l*d+h*f+c*p+u*v;_<0&&(d=-d,f=-f,p=-p,v=-v,_=-_);let g=1-a;if(_<.9995){let x=Math.acos(_),E=Math.sin(x);g=Math.sin(g*x)/E,a=Math.sin(a*x)/E,l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+v*a}else{l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+v*a;let x=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=x,h*=x,c*=x,u*=x}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-a*f,t[e+2]=h*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new I,Lu=new yn,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],_=s[3],g=s[6],x=s[1],E=s[4],M=s[7],w=s[2],b=s[5],m=s[8];return r[0]=o*v+a*x+l*w,r[3]=o*_+a*E+l*b,r[6]=o*g+a*M+l*m,r[1]=h*v+c*x+u*w,r[4]=h*_+c*E+u*b,r[7]=h*g+c*M+u*m,r[2]=d*v+f*x+p*w,r[5]=d*_+f*E+p*b,r[8]=d*g+f*M+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*h-c*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new Xt,Du=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var ee=Xp();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Hs("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Yp=0,Lc=new I,on=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=hn,o=ls,a=kn,l=mn,h=i.DEFAULT_ANISOTROPY,c=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=hs(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=yh;on.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],_=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-_)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+_)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,M=(f+1)/2,w=(g+1)/2,b=(c+d)/4,m=(u+v)/4,T=(p+_)/4;return E>M&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=m/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=m/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((_-p)*(_-p)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(_-p)/x,this.y=(u-v)/x,this.z=(d-c)/x,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,u,d,f,p,v,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,d,f,p,v,_)}set(t,e,n,s,r,o,a,l,h,c,u,d,f,p,v,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,p=a*c,v=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-v*h,e[9]=-a*l,e[2]=v-d*h,e[6]=p+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=v-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,p=a*c,v=a*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,p=a*l,v=a*h;e[0]=l*c,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*h,p=a*l,v=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=o*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,$p)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),bi.crossVectors(n,_n),bi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),bi.crossVectors(n,_n)),bi.normalize(),$o.crossVectors(_n,bi),s[0]=bi.x,s[4]=$o.x,s[8]=_n.x,s[1]=bi.y,s[5]=$o.y,s[9]=_n.y,s[2]=bi.z,s[6]=$o.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],_=n[10],g=n[14],x=n[3],E=n[7],M=n[11],w=n[15],b=s[0],m=s[4],T=s[8],D=s[12],P=s[1],B=s[5],C=s[9],R=s[13],N=s[2],U=s[6],z=s[10],k=s[14],K=s[3],W=s[7],Z=s[11],rt=s[15];return r[0]=o*b+a*P+l*N+h*K,r[4]=o*m+a*B+l*U+h*W,r[8]=o*T+a*C+l*z+h*Z,r[12]=o*D+a*R+l*k+h*rt,r[1]=c*b+u*P+d*N+f*K,r[5]=c*m+u*B+d*U+f*W,r[9]=c*T+u*C+d*z+f*Z,r[13]=c*D+u*R+d*k+f*rt,r[2]=p*b+v*P+_*N+g*K,r[6]=p*m+v*B+_*U+g*W,r[10]=p*T+v*C+_*z+g*Z,r[14]=p*D+v*R+_*k+g*rt,r[3]=x*b+E*P+M*N+w*K,r[7]=x*m+E*B+M*U+w*W,r[11]=x*T+E*C+M*z+w*Z,r[15]=x*D+E*R+M*k+w*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],_=t[11],g=t[15],x=l*f-h*d,E=a*f-h*u,M=a*d-l*u,w=o*f-h*c,b=o*d-l*c,m=o*u-a*c;return e*(v*x-_*E+g*M)-n*(p*x-_*w+g*b)+s*(p*E-v*w+g*m)-r*(p*M-v*b+_*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],_=t[14],g=t[15],x=e*a-n*o,E=e*l-s*o,M=e*h-r*o,w=n*l-s*a,b=n*h-r*a,m=s*h-r*l,T=c*v-u*p,D=c*_-d*p,P=c*g-f*p,B=u*_-d*v,C=u*g-f*v,R=d*g-f*_,N=x*R-E*C+M*B+w*P-b*D+m*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(a*R-l*C+h*B)*U,t[1]=(s*C-n*R-r*B)*U,t[2]=(v*m-_*b+g*w)*U,t[3]=(d*b-u*m-f*w)*U,t[4]=(l*P-o*R-h*D)*U,t[5]=(e*R-s*P+r*D)*U,t[6]=(_*M-p*m-g*E)*U,t[7]=(c*m-d*M+f*E)*U,t[8]=(o*C-a*P+h*T)*U,t[9]=(n*P-e*C-r*T)*U,t[10]=(p*b-v*M+g*x)*U,t[11]=(u*M-c*b-f*x)*U,t[12]=(a*D-o*B-l*T)*U,t[13]=(e*B-n*D+s*T)*U,t[14]=(v*E-p*w-_*x)*U,t[15]=(c*w-u*E+d*x)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,p=r*u,v=o*c,_=o*u,g=a*u,x=l*h,E=l*c,M=l*u,w=n.x,b=n.y,m=n.z;return s[0]=(1-(v+g))*w,s[1]=(f+M)*w,s[2]=(p-E)*w,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+g))*b,s[6]=(_+x)*b,s[7]=0,s[8]=(p+E)*m,s[9]=(_-x)*m,s[10]=(1-(d+v))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let h=1/o,c=1/a,u=1/l;return Nn.elements[0]*=h,Nn.elements[1]*=h,Nn.elements[2]*=h,Nn.elements[4]*=c,Nn.elements[5]*=c,Nn.elements[6]*=c,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=wn,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===wn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Gs)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===wn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Gs)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new I,Nn=new le,Zp=new I(0,0,0),$p=new I(1,1,1),bi=new I,$o=new I,_n=new I,Uu=new le,Fu=new yn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,Ou=new I,Es=new yn,ti=new le,Jo=new I,wr=new I,Kp=new I,Qp=new yn,Bu=new I(1,0,0),zu=new I(0,1,0),ku=new I(0,0,1),Gu={type:"added"},jp={type:"removed"},ws={type:"childadded",child:null},Dc={type:"childremoved",child:null},Nc=!0,Uc=!0,Oe=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Yn,n=new yn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Nc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(wr,Jo,this.up):ti.lookAt(Jo,wr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ti),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),ws.child=t,this.dispatchEvent(ws),ws.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};Oe.DEFAULT_UP=new I(0,1,0);var An=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let v of t.hand.values()){let _=e.getJointPose(v,n),g=this._getHandJoint(h,v);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Dh(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fc(o,r,t+1/3),this.g=Fc(o,r,t),this.b=Fc(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ee.workingToColorSpace(rn.copy(this),t),Math.round(Yt(rn.r*255,0,255))*65536+Math.round(Yt(rn.g*255,0,255))*256+Math.round(Yt(rn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ge){ee.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Yi),Un.s===0&&(Un.h=Yi.h),Yi.s===0&&(Yi.h=Un.h);let n=Nr(Un.h,Yi.h,e),s=Nr(Un.s,Yi.s,e),r=Nr(Un.l,Yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Nt;Nt.NAMES=nf;var Gr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oi=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new I,ei=new I,Oc=new I,ni=new I,As=new I,Rs=new I,Hu=new I,Bc=new I,zc=new I,kc=new I,Gc=new _e,Hc=new _e,Vc=new _e,Zs=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ei.subVectors(n,e),Oc.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ei),l=Fn.dot(Oc),h=ei.dot(ei),c=ei.dot(Oc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),Gc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ei.subVectors(t,e),Fn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Fn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),Rs.subVectors(r,n),Bc.subVectors(t,n);let l=As.dot(Bc),h=Rs.dot(Bc);if(l<=0&&h<=0)return e.copy(n);zc.subVectors(t,s);let c=As.dot(zc),u=Rs.dot(zc);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(As,o);kc.subVectors(t,r);let f=As.dot(kc),p=Rs.dot(kc);if(p>=0&&f<=p)return e.copy(r);let v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Rs,a);let _=c*p-f*u;if(_<=0&&u-c>=0&&f-p>=0)return Hu.subVectors(r,s),a=(u-c)/(u-c+(f-p)),e.copy(s).addScaledVector(Hu,a);let g=1/(_+v+d);return o=v*g,a=d*g,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Qo.subVectors(this.max,Ar),Cs.subVectors(t.a,Ar),Ps.subVectors(t.b,Ar),Is.subVectors(t.c,Ar),!Wc(e0,Cs,Ps,Is,Qo)))return!1;Ti.subVectors(Ps,Cs),Ei.subVectors(Is,Ps),Zi.subVectors(Cs,Is);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return Wc(e,Cs,Ps,Is,Qo)?(jo.crossVectors(Ti,Ei),e=[jo.x,jo.y,jo.z],Wc(e,Cs,Ps,Is,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new I,new I,new I,new I,new I,new I,new I,new I],On=new I,Ko=new Rn,Cs=new I,Ps=new I,Is=new I,Ti=new I,Ei=new I,Zi=new I,Ar=new I,Qo=new I,jo=new I,$i=new I,e0=[1,0,0,0,1,0,0,0,1];function Wc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),h=e.dot($i),c=n.dot($i);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Fe=new I,ta=new j,n0=0,vn=class extends Bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$d,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?Nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var $s=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},i0=new Rn,Rr=new I,Xc=new I,ai=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Xc)),this.expandByPoint(Rr.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s0=0,En=new le,qc=new Oe,Ls=new I,xn=new Rn,Cr=new Rn,Hn=new I,ea=new I,na=new I,Ve=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?Js:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,xn.min),na.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(xn.min,Cr.min),na.addVectors(xn.max,Cr.max),xn.expandByPoint(ea),xn.expandByPoint(na)):(xn.expandByPoint(Cr.min),xn.expandByPoint(Cr.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Hn.fromBufferAttribute(a,h),l&&(Ls.fromBufferAttribute(t,h),Hn.add(Ls)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new I,l[D]=new I;let c=new I,u=new I,d=new I,f=new j,p=new j,v=new j,_=new I,g=new I;function x(D,P,B){h[D]=h[P]=h[B]=1,c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,B),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),v.fromBufferAttribute(r,B),u.sub(c),d.sub(c),p.sub(f),v.sub(f);let C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(C),a[D].add(_),a[P].add(_),a[B].add(_),l[D].add(g),l[P].add(g),l[B].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,P=E.length;D<P;++D){let B=E[D],C=B.start,R=B.count;for(let N=C,U=Math.min(t.count,C+R);N<U;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new I,w=new I,b=new I,m=new I;function T(D){b.fromBufferAttribute(s,D),m.copy(b);let P=a[D];M.copy(P),M.sub(b.multiplyScalar(b.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),w.crossVectors(m,P);let C=w.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,C)}for(let D=0,P=n.count;D<P;++D)h[D]&&T(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,h=new I,c=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,_),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,_),a.add(c),l.add(c),h.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hn.fromBufferAttribute(t,e),Hn.normalize(),t.setXYZ(e,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let v=0,_=l.length;v<_;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new vn(d,c,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new I,r0=new I,o0=new Xt,cn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||o0.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},a0=0,Zn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=dr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=vh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new j().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new j().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new I,Zc=new I,ia=new I,sa=new I,Ai=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zc.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),h=sa.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*l-a,d=o*a-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let v=1/c;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zc).addScaledVector(ia,d),f}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,_=e.z-o.z,g=n.x-o.x,x=n.y-o.y,E=n.z-o.z,M=Math.abs(l),w=Math.abs(h),b=Math.abs(c),m,T,D,P,B,C,R,N,U,z,k,K;if(M>=w&&M>=b?(D=l,C=u,U=p,K=g,l>=0?(m=h,T=c,P=d,B=f,R=v,N=_,z=x,k=E):(m=c,T=h,P=f,B=d,R=_,N=v,z=E,k=x)):w>=b?(D=h,C=d,U=v,K=x,h>=0?(m=c,T=l,P=f,B=u,R=_,N=p,z=E,k=g):(m=l,T=c,P=u,B=f,R=p,N=_,z=g,k=E)):(D=c,C=f,U=_,K=E,c>=0?(m=l,T=h,P=u,B=d,R=p,N=v,z=g,k=x):(m=h,T=l,P=d,B=u,R=v,N=p,z=x,k=g)),D===0)return null;let W=m/D,Z=T/D,rt=1/D,vt=P-W*C,Ft=B-Z*C,q=R-W*U,dt=N-Z*U,Tt=z-W*K,Dt=k-Z*K,ft=Tt*dt-Dt*q,It=vt*Dt-Ft*Tt,Me=q*Ft-dt*vt;if(s){if(ft<0||It<0||Me<0)return null}else if((ft<0||It<0||Me<0)&&(ft>0||It>0||Me>0))return null;let Bt=ft+It+Me;if(Bt===0)return null;let Kt=rt*(ft*C+It*U+Me*K);return(Bt>0?Kt<0:Kt>0)?null:this.at(Kt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new le,Ji=new Ai,ra=new ai,Wu=new I,oa=new I,aa=new I,la=new I,Xu=new I,qu=new I,Yu=new I,ca=new j,ha=new j,ua=new j,$c=new _e,da=new _e,Zu=new I,fa=new I,ne=class extends Oe{constructor(t=new Ve,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){da.setScalar(0);for(let h=0,c=o.length;h<c;h++){let u=l[h];u!==0&&($c.fromBufferAttribute(o[h],e),a?da.addScaledVector($c,u):da.addScaledVector($c.sub(n),u))}n.add(da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(ra.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(ra,Wu)===null||Ji.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let _=d[p],g=o[_.materialIndex],x=Math.max(_.start,f.start),E=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let M=x,w=E;M<w;M+=3){let b=a.getX(M),m=a.getX(M+1),T=a.getX(M+2);s=pa(this,g,t,n,h,c,u,b,m,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let _=p,g=v;_<g;_+=3){let x=a.getX(_),E=a.getX(_+1),M=a.getX(_+2);s=pa(this,o,t,n,h,c,u,x,E,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let _=d[p],g=o[_.materialIndex],x=Math.max(_.start,f.start),E=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let M=x,w=E;M<w;M+=3){let b=M,m=M+1,T=M+2;s=pa(this,g,t,n,h,c,u,b,m,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let _=p,g=v;_<g;_+=3){let x=_,E=_+1,M=_+2;s=pa(this,o,t,n,h,c,u,x,E,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function l0(i,t,e,n,s,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fa);return h<e.near||h>e.far?null:{distance:h,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,oa),i.getVertexAttribute("position",l,aa),i.getVertexAttribute("position",h,la);let c=l0(i,t,e,n,oa,aa,la,Zu);if(c){let u=new I;Zs.getBarycoord(Zu,oa,aa,la,u),s&&(i.getVertexAttribute("uv",a,ca),i.getVertexAttribute("uv",l,ha),i.getVertexAttribute("uv",h,ua),c.uv=new j().addScaledVector(ca,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),r&&(i.getVertexAttribute("uv1",a,ca),i.getVertexAttribute("uv1",l,ha),i.getVertexAttribute("uv1",h,ua),c.uv1=new j().addScaledVector(ca,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),o&&(i.getVertexAttribute("normal",a,Xu),i.getVertexAttribute("normal",l,qu),i.getVertexAttribute("normal",h,Yu),c.normal=new I().addScaledVector(Xu,u.x).addScaledVector(qu,u.y).addScaledVector(Yu,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new I,materialIndex:0};Zs.getNormal(oa,aa,la,d.normal),c.face=d,c.barycoord=u}return c}var Hr=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,h=Re,c=Re,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new le,$u=new le,ma=[],Ju=new Rn,c0=new le,Pr=new ne,Ir=new ai,Ri=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Ju.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Ir.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),$u.multiplyMatrices(n,Ds),Pr.matrixWorld=$u,Pr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,vl,dn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new ai,h0=new j(.5,.5),ga=new I,Ci=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],_=r[10],g=r[11],x=r[12],E=r[13],M=r[14],w=r[15];if(s[0].setComponents(h-o,f-c,g-p,w-x).normalize(),s[1].setComponents(h+o,f+c,g+p,w+x).normalize(),s[2].setComponents(h+a,f+u,g+v,w+E).normalize(),s[3].setComponents(h-a,f-u,g-v,w-E).normalize(),n)s[4].setComponents(l,d,_,M).normalize(),s[5].setComponents(h-l,f-d,g-_,w-M).normalize();else if(s[4].setComponents(h-l,f-d,g-_,w-M).normalize(),e===wn)s[5].setComponents(h+l,f+d,g+_,w+M).normalize();else if(e===Gs)s[5].setComponents(l,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=h0.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new le,Va=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ts=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wa=new I,Xa=new I,Qu=new le,Lr=new Ai,_a=new ai,Jc=new I,ju=new I,qa=class extends Oe{constructor(t=new Ve,e=new ts){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wa.fromBufferAttribute(e,s-1),Xa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wa.distanceTo(Xa);t.setAttribute("lineDistance",new ce(n,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Qu.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(Qu);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=f,_=p-1;v<_;v+=h){let g=c.getX(v),x=c.getX(v+1),E=xa(this,t,Lr,l,g,x,v);E&&e.push(E)}if(this.isLineLoop){let v=c.getX(p-1),_=c.getX(f),g=xa(this,t,Lr,l,v,_,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,_=p-1;v<_;v+=h){let g=xa(this,t,Lr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=xa(this,t,Lr,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Wa.fromBufferAttribute(a,s),Xa.fromBufferAttribute(a,r),e.distanceSqToSegment(Wa,Xa,Jc,ju)>n)return;Jc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Jc);if(!(h<t.near||h>t.far))return{distance:h,point:ju.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var td=new I,ed=new I,Qs=class extends qa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)td.fromBufferAttribute(e,s),ed.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+td.distanceTo(ed);t.setAttribute("lineDistance",new ce(n,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vr=class extends on{constructor(t=[],e=ui,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends on{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends on{constructor(t,e,n=zn,s,r,o,a=Re,l=Re,h,c=qn,u=1){if(c!==qn&&c!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wr=class extends li{constructor(t,e=zn,n=ui,s,r,o=Re,a=Re,l,h=qn){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$e=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(u,2));function p(v,_,g,x,E,M,w,b,m,T,D){let P=M/m,B=w/T,C=M/2,R=w/2,N=b/2,U=m+1,z=T+1,k=0,K=0,W=new I;for(let Z=0;Z<z;Z++){let rt=Z*B-R;for(let vt=0;vt<U;vt++){let Ft=vt*P-C;W[v]=Ft*x,W[_]=rt*E,W[g]=N,h.push(W.x,W.y,W.z),W[v]=0,W[_]=0,W[g]=b>0?1:-1,c.push(W.x,W.y,W.z),u.push(vt/m),u.push(1-Z/T),k+=1}}for(let Z=0;Z<T;Z++)for(let rt=0;rt<m;rt++){let vt=d+rt+U*Z,Ft=d+rt+U*(Z+1),q=d+(rt+1)+U*(Z+1),dt=d+(rt+1)+U*Z;l.push(vt,Ft,dt),l.push(Ft,q,dt),K+=6}a.addGroup(f,K,D),f+=K,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ci=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,v=[],_=n/2,g=0;x(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function x(){let M=new I,w=new I,b=0,m=(e-t)/n;for(let T=0;T<=r;T++){let D=[],P=T/r,B=P*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,N=R*l+a,U=Math.sin(N),z=Math.cos(N);w.x=B*U,w.y=-P*n+_,w.z=B*z,u.push(w.x,w.y,w.z),M.set(U,m,z).normalize(),d.push(M.x,M.y,M.z),f.push(R,1-P),D.push(p++)}v.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let P=v[D][T],B=v[D+1][T],C=v[D+1][T+1],R=v[D][T+1];(t>0||D!==0)&&(c.push(P,B,R),b+=3),(e>0||D!==r-1)&&(c.push(B,C,R),b+=3)}h.addGroup(g,b,0),g+=b}function E(M){let w=p,b=new j,m=new I,T=0,D=M===!0?t:e,P=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,_*P,0),d.push(0,P,0),f.push(.5,.5),p++;let B=p;for(let C=0;C<=s;C++){let N=C/s*l+a,U=Math.cos(N),z=Math.sin(N);m.x=D*z,m.y=_*P,m.z=D*U,u.push(m.x,m.y,m.z),d.push(0,P,0),b.x=U*.5+.5,b.y=z*.5*P+.5,f.push(b.x,b.y),p++}for(let C=0;C<s;C++){let R=w+C,N=B+C;M===!0?c.push(N,N+1,R):c.push(N+1,N,R),T+=3}h.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},js=class i extends ci{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ya=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new I,M=new I,w=new I;for(let b=0;b<e.length;b+=3)f(e[b+0],E),f(e[b+1],M),f(e[b+2],w),l(E,M,w,x)}function l(x,E,M,w){let b=w+1,m=[];for(let T=0;T<=b;T++){m[T]=[];let D=x.clone().lerp(M,T/b),P=E.clone().lerp(M,T/b),B=b-T;for(let C=0;C<=B;C++)C===0&&T===b?m[T][C]=D:m[T][C]=D.clone().lerp(P,C/B)}for(let T=0;T<b;T++)for(let D=0;D<2*(b-T)-1;D++){let P=Math.floor(D/2);D%2===0?(d(m[T][P+1]),d(m[T+1][P]),d(m[T][P])):(d(m[T][P+1]),d(m[T+1][P+1]),d(m[T+1][P]))}}function h(x){let E=new I;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(x),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function c(){let x=new I;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let M=_(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(M,1-w)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let E=o[x+0],M=o[x+2],w=o[x+4],b=Math.max(E,M,w),m=Math.min(E,M,w);b>.9&&m<.1&&(E<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,E){let M=x*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function p(){let x=new I,E=new I,M=new I,w=new I,b=new j,m=new j,T=new j;for(let D=0,P=0;D<r.length;D+=9,P+=6){x.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),b.set(o[P+0],o[P+1]),m.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),w.copy(x).add(E).add(M).divideScalar(3);let B=_(w);v(b,P+0,x,B),v(m,P+2,E,B),v(T,P+4,M,B)}}function v(x,E,M,w){w<0&&x.x===1&&(o[E]=x.x-1),M.x===0&&M.z===0&&(o[E]=w/2/Math.PI+.5)}function _(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var va=new I,ya=new I,Kc=new I,Ma=new Zs,tr=class extends Ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Bs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){o?(h[0]=o.getX(p),h[1]=o.getX(p+1),h[2]=o.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);let{a:v,b:_,c:g}=Ma;if(v.fromBufferAttribute(a,h[0]),_.fromBufferAttribute(a,h[1]),g.fromBufferAttribute(a,h[2]),Ma.getNormal(Kc),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let E=(x+1)%3,M=u[x],w=u[E],b=Ma[c[x]],m=Ma[c[E]],T=`${M}_${w}`,D=`${w}_${M}`,P=d.get(D);P?(Kc.dot(P.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(m.x,m.y,m.z)),d.set(D,null)):d.has(T)||d.set(T,{index0:h[x],index1:h[E],normal:Kc.clone()})}}for(let p of d.values())if(p){let{index0:v,index1:_}=p;va.fromBufferAttribute(a,v),ya.fromBufferAttribute(a,_),f.push(va.x,va.y,va.z),f.push(ya.x,ya.y,ya.z)}this.setAttribute("position",new ce(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new j:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new le;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new j){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Za=class extends er{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var nd=new I,id=new I,Qc=new Uh,jc=new Uh,th=new Uh,$a=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(id.subVectors(s[0],s[1]).add(s[0]),h=id);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(c),f);v<1e-4&&(v=1),p<1e-4&&(p=v),_<1e-4&&(_=v),Qc.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,v,_),jc.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,v,_),th.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,v,_)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),jc.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),th.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Qc.calc(l),jc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function u0(i,t){let e=1-i;return e*e*t}function d0(i,t){return 2*(1-i)*i*t}function f0(i,t){return i*i*t}function Ur(i,t,e,n){return u0(i,t)+d0(i,e)+f0(i,n)}function p0(i,t){let e=1-i;return e*e*e*t}function m0(i,t){let e=1-i;return 3*e*e*i*t}function g0(i,t){return 3*(1-i)*i*i*t}function _0(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return p0(i,t)+m0(i,e)+g0(i,n)+_0(i,s)}var qr=class extends Sn{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends Sn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y),Fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends Sn{constructor(t=new j,e=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Sn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Sn{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Sn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y),Ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new j){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(sd(a,l.x,h.x,c.x,u.x),sd(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this}},oh=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:$a,CubicBezierCurve:qr,CubicBezierCurve3:Ja,EllipseCurve:er,LineCurve:Yr,LineCurve3:Ka,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Qa,SplineCurve:$r}),ja=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends ja{constructor(t){super(),this.type="Path",this.currentPoint=new j,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yr(this.currentPoint.clone(),new j(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zr(this.currentPoint.clone(),new j(t,e),new j(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new qr(this.currentPoint.clone(),new j(t,e),new j(n,s),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new er(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nr=class extends Jr{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jr().fromJSON(s))}return this}};function x0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=b0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let c=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return Kr(r,o,e,a,l,h,0),o}function sf(i,t,e,n,s){let r;if(s===N0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=rd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=rd(o/n|0,i[o],i[o+1],r);return r&&ir(r,r.next)&&(jr(r),r=r.next),r}function ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||Ae(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&R0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?y0(i,n,s,r):v0(i)){t.push(l.i,i.i,h.i),jr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=M0(ns(i),t),Kr(i,t,e,n,s,r,2)):o===2&&S0(i,t,e,n,s,r):Kr(ns(i),t,e,n,s,r,1);break}}}function v0(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(s,r,o),u=Math.min(a,l,h),d=Math.max(s,r,o),f=Math.max(a,l,h),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&Dr(s,a,r,l,o,h,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function y0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,u=r.y,d=o.y,f=Math.min(a,l,h),p=Math.min(c,u,d),v=Math.max(a,l,h),_=Math.max(c,u,d),g=ah(f,p,t,e,n),x=ah(v,_,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=g&&M&&M.z<=x;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=_&&E!==s&&E!==o&&Dr(a,c,l,u,h,d,E.x,E.y)&&Ae(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=_&&M!==s&&M!==o&&Dr(a,c,l,u,h,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=_&&E!==s&&E!==o&&Dr(a,c,l,u,h,d,E.x,E.y)&&Ae(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=_&&M!==s&&M!==o&&Dr(a,c,l,u,h,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function M0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ir(n,s)&&of(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),jr(e),jr(e.next),e=i=s),e=e.next}while(e!==i);return ns(e)}function S0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I0(o,a)){let l=af(o,a);o=ns(o,o.next),l=ns(l,l.next),Kr(o,t,e,n,s,r,0),Kr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=sf(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(P0(h))}s.sort(T0);for(let r=0;r<s.length;r++)e=E0(s[r],e);return e}function T0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function E0(i,t){let e=w0(i,t);if(!e)return t;let n=af(e,i);return ns(n,n.next),ns(e,e.next)}function w0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ir(i,e))return e;do{if(ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rf(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(u<c||u===c&&(e.x>o.x||e.x===o.x&&A0(o,e)))&&(o=e,c=u)}e=e.next}while(e!==a);return o}function A0(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function R0(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Dr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rf(i,t,e,n,s,r,o,a)}function I0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L0(i,t)&&(Qr(i,t)&&Qr(t,i)&&D0(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||ir(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ir(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=ba(Ae(i,t,e)),r=ba(Ae(i,t,n)),o=ba(Ae(e,n,i)),a=ba(Ae(e,n,t));return!!(s!==r&&o!==a||s===0&&Sa(i,e,t)||r===0&&Sa(i,n,t)||o===0&&Sa(e,i,n)||a===0&&Sa(e,t,n))}function Sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function L0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function D0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function af(i,t){let e=lh(i.i,i.x,i.y),n=lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rd(i,t,e,n){let s=lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ch=class{static triangulate(t,e,n=2){return x0(t,e,n)}},Qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];od(t),ad(n,t);let o=t.length;e.forEach(od);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ad(n,e[l]);let a=ch.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function od(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var to=class i extends Ve{constructor(t=new nr([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:U0,E,M=!1,w,b,m,T;if(g){E=g.getSpacedPoints(c),M=!0,d=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(c,tt),b=new I,m=new I,T=new I}d||(_=0,f=0,p=0,v=0);let D=a.extractPoints(h),P=D.shape,B=D.holes;!Qi.isClockWise(P)&&(P=P.reverse());for(let tt=0,ht=B.length;tt<ht;tt++){let at=B[tt];Qi.isClockWise(at)&&(B[tt]=at.reverse())}function R(tt){let at=10000000000000001e-36,Et=tt[0];for(let _t=1;_t<=tt.length;_t++){let qt=_t%tt.length,Lt=tt[qt],Qt=Lt.x-Et.x,se=Lt.y-Et.y,ue=Qt*Qt+se*se,O=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Et.x),Math.abs(Et.y)),Ne=at*O*O;if(ue<=Ne){tt.splice(qt,1),_t--;continue}Et=Lt}}R(P),B.forEach(R);let N=B.length,U=P;for(let tt=0;tt<N;tt++){let ht=B[tt];P=P.concat(ht)}function z(tt,ht,at){return ht||kt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,at)}let k=P.length;function K(tt,ht,at){let Et,_t,qt,Lt=tt.x-ht.x,Qt=tt.y-ht.y,se=at.x-tt.x,ue=at.y-tt.y,O=Lt*Lt+Qt*Qt,Ne=Lt*ue-Qt*se;if(Math.abs(Ne)>Number.EPSILON){let jt=Math.sqrt(O),me=Math.sqrt(se*se+ue*ue),lt=ht.x-Qt/jt,Ce=ht.y+Lt/jt,zt=at.x-ue/me,Wt=at.y+se/me,A=((zt-lt)*ue-(Wt-Ce)*se)/(Lt*ue-Qt*se);Et=lt+Lt*A-tt.x,_t=Ce+Qt*A-tt.y;let y=Et*Et+_t*_t;if(y<=2)return new j(Et,_t);qt=Math.sqrt(y/2)}else{let jt=!1;Lt>Number.EPSILON?se>Number.EPSILON&&(jt=!0):Lt<-Number.EPSILON?se<-Number.EPSILON&&(jt=!0):Math.sign(Qt)===Math.sign(ue)&&(jt=!0),jt?(Et=-Qt,_t=Lt,qt=Math.sqrt(O)):(Et=Lt,_t=Qt,qt=Math.sqrt(O/2))}return new j(Et/qt,_t/qt)}let W=[];for(let tt=0,ht=U.length,at=ht-1,Et=tt+1;tt<ht;tt++,at++,Et++)at===ht&&(at=0),Et===ht&&(Et=0),W[tt]=K(U[tt],U[at],U[Et]);let Z=[],rt,vt=W.concat();for(let tt=0,ht=N;tt<ht;tt++){let at=B[tt];rt=[];for(let Et=0,_t=at.length,qt=_t-1,Lt=Et+1;Et<_t;Et++,qt++,Lt++)qt===_t&&(qt=0),Lt===_t&&(Lt=0),rt[Et]=K(at[Et],at[qt],at[Lt]);Z.push(rt),vt=vt.concat(rt)}let Ft;if(_===0)Ft=Qi.triangulateShape(U,B);else{let tt=[],ht=[];for(let at=0;at<_;at++){let Et=at/_,_t=f*Math.cos(Et*Math.PI/2),qt=p*Math.sin(Et*Math.PI/2)+v;for(let Lt=0,Qt=U.length;Lt<Qt;Lt++){let se=z(U[Lt],W[Lt],qt);It(se.x,se.y,-_t),Et===0&&tt.push(se)}for(let Lt=0,Qt=N;Lt<Qt;Lt++){let se=B[Lt];rt=Z[Lt];let ue=[];for(let O=0,Ne=se.length;O<Ne;O++){let jt=z(se[O],rt[O],qt);It(jt.x,jt.y,-_t),Et===0&&ue.push(jt)}Et===0&&ht.push(ue)}}Ft=Qi.triangulateShape(tt,ht)}let q=Ft.length,dt=p+v;for(let tt=0;tt<k;tt++){let ht=d?z(P[tt],vt[tt],dt):P[tt];M?(m.copy(w.normals[0]).multiplyScalar(ht.x),b.copy(w.binormals[0]).multiplyScalar(ht.y),T.copy(E[0]).add(m).add(b),It(T.x,T.y,T.z)):It(ht.x,ht.y,0)}for(let tt=1;tt<=c;tt++)for(let ht=0;ht<k;ht++){let at=d?z(P[ht],vt[ht],dt):P[ht];M?(m.copy(w.normals[tt]).multiplyScalar(at.x),b.copy(w.binormals[tt]).multiplyScalar(at.y),T.copy(E[tt]).add(m).add(b),It(T.x,T.y,T.z)):It(at.x,at.y,u/c*tt)}for(let tt=_-1;tt>=0;tt--){let ht=tt/_,at=f*Math.cos(ht*Math.PI/2),Et=p*Math.sin(ht*Math.PI/2)+v;for(let _t=0,qt=U.length;_t<qt;_t++){let Lt=z(U[_t],W[_t],Et);It(Lt.x,Lt.y,u+at)}for(let _t=0,qt=B.length;_t<qt;_t++){let Lt=B[_t];rt=Z[_t];for(let Qt=0,se=Lt.length;Qt<se;Qt++){let ue=z(Lt[Qt],rt[Qt],Et);M?It(ue.x,ue.y+E[c-1].y,E[c-1].x+at):It(ue.x,ue.y,u+at)}}}Tt(),Dt();function Tt(){let tt=s.length/3;if(d){let ht=0,at=k*ht;for(let Et=0;Et<q;Et++){let _t=Ft[Et];Me(_t[2]+at,_t[1]+at,_t[0]+at)}ht=c+_*2,at=k*ht;for(let Et=0;Et<q;Et++){let _t=Ft[Et];Me(_t[0]+at,_t[1]+at,_t[2]+at)}}else{for(let ht=0;ht<q;ht++){let at=Ft[ht];Me(at[2],at[1],at[0])}for(let ht=0;ht<q;ht++){let at=Ft[ht];Me(at[0]+k*c,at[1]+k*c,at[2]+k*c)}}n.addGroup(tt,s.length/3-tt,0)}function Dt(){let tt=s.length/3,ht=0;ft(U,ht),ht+=U.length;for(let at=0,Et=B.length;at<Et;at++){let _t=B[at];ft(_t,ht),ht+=_t.length}n.addGroup(tt,s.length/3-tt,1)}function ft(tt,ht){let at=tt.length;for(;--at>=0;){let Et=at,_t=at-1;_t<0&&(_t=tt.length-1);for(let qt=0,Lt=c+_*2;qt<Lt;qt++){let Qt=k*qt,se=k*(qt+1),ue=ht+Et+Qt,O=ht+_t+Qt,Ne=ht+_t+se,jt=ht+Et+se;Bt(ue,O,Ne,jt)}}}function It(tt,ht,at){l.push(tt),l.push(ht),l.push(at)}function Me(tt,ht,at){Kt(tt),Kt(ht),Kt(at);let Et=s.length/3,_t=x.generateTopUV(n,s,Et-3,Et-2,Et-1);oe(_t[0]),oe(_t[1]),oe(_t[2])}function Bt(tt,ht,at,Et){Kt(tt),Kt(ht),Kt(Et),Kt(ht),Kt(at),Kt(Et);let _t=s.length/3,qt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);oe(qt[0]),oe(qt[1]),oe(qt[3]),oe(qt[1]),oe(qt[2]),oe(qt[3])}function Kt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function oe(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oh[s.type]().fromJSON(s)),new i(n,t.options)}},U0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new j(r,o),new j(a,l),new j(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new j(o,1-l),new j(h,1-u),new j(d,1-p),new j(v,1-g)]:[new j(a,1-l),new j(c,1-u),new j(f,1-p),new j(_,1-g)]}};function F0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class i extends Ya{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},eo=class i extends Ve{constructor(t=[new j(0,-.5),new j(.5,0),new j(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new I,d=new j,f=new I,p=new I,v=new I,_=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:_=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-_,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:_=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-_,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=e;x++){let E=n+x*c*s,M=Math.sin(E),w=Math.cos(E);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*w,o.push(u.x,u.y,u.z),d.x=x/e,d.y=b/(t.length-1),a.push(d.x,d.y);let m=l[3*b+0]*M,T=l[3*b+1],D=l[3*b+0]*w;h.push(m,T,D)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){let M=E+x*t.length,w=M,b=M+t.length,m=M+t.length+1,T=M+1;r.push(w,b,T),r.push(m,T,b)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Cn=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,f=[],p=[],v=[],_=[];for(let g=0;g<c;g++){let x=g*d-o;for(let E=0;E<h;E++){let M=E*u-r;p.push(M,-x,0),v.push(0,0,1),_.push(E/a),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let E=x+h*g,M=x+h*(g+1),w=x+1+h*(g+1),b=x+1+h*g;f.push(E,M,b),f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var is=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new I,d=new I,f=[],p=[],v=[],_=[];for(let g=0;g<=n;g++){let x=[],E=g/n,M=o+E*a,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),m=0;g===0&&o===0?m=.5/e:g===n&&l===Math.PI&&(m=-.5/e);for(let T=0;T<=e;T++){let D=T/e,P=s+D*r;u.x=-b*Math.cos(P),u.y=w,u.z=b*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),_.push(D+m,1-E),x.push(h++)}c.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let E=c[g][x+1],M=c[g][x],w=c[g+1][x],b=c[g+1][x+1];(g!==0||o>0)&&f.push(E,M,b),(g!==n-1||l<Math.PI)&&f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ld(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var fi={clone:us,merge:an},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new j().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rr=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var no=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tl=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,_=v*p,g=-d*_+2*d*v-d*p,x=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*p+1,E=(-1-f)*_+(1.5+f)*v+.5*p,M=f*_-f*v;for(let w=0;w!==a;++w)r[w]=g*o[c+w]+x*o[h+w]+E*o[l+w]+M*o[u+w];return r}},il=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},sl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-e)/(s-e),v=1-p;for(let _=0;_!==a;++_)r[_]=o[h+_]*v+o[l+_]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[h+p],_=o[l+p],g=f*d+p*2,x=u[g],E=u[g+1],M=t*d+p*2,w=c[M],b=c[M+1],m=G0(n,e,x,w,s);r[p]=lf(m,v,E,b,_)}return r}};function lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function k0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function G0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=lf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=k0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ta(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ta(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ta(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cp(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){kt("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=za;var Li=class extends bn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Or;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";var al=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="number";var ll=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)yn.slerpFlat(r,0,o,h-a,o,h,l);return r}},io=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends bn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Or;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ud(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ud(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ud(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new hl,or=class{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,ul=class extends or{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Pa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Us.get(o);u===void 0&&(u=[],Us.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Hs("img");function l(){c(),e&&e(this);let u=Us.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function h(u){c(),s&&s(u),Pa.remove(`image:${t}`);let d=Us.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var so=class extends or{constructor(t){super(t)}load(t,e,n,s){let r=new on,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ar=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lr=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new le,dd=new I,fd=new I,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ea=new I,wa=new yn,Vn=new I,oo=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,wa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,wa,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ea,wa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,wa,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new I,pd=new j,md=new j,Qe=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hh=class extends ro{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},ao=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ss=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends ro{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fs=-90,Os=1,cr=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Fs,Os,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Fs,Os,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Fs,Os,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Fs,Os,t,e);l.layers=this.layers,this.add(l);let h=new Qe(Fs,Os,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=H0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function H0(){this._document.hidden===!1&&this.reset()}var Oh="\\[\\]\\.:\\/",V0=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",W0="[^"+Oh.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Bh),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),$0=new RegExp("^"+X0+q0+Y0+Z0+"$"),J0=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(t){let e=$0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(e.objectIndex)||Aa.includes(s)||Aa.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=dh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z6=new Float32Array(1);var gd=new le,co=class{constructor(t,e,n=0,s=1/0){this.ray=new Ai(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return fh(t,this,n,e),n.sort(_d),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fh(t[s],this,n,e);return n.sort(_d),n}};function _d(i,t){return i.distance-t.distance}function fh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fh(r[o],t,e,!0)}}var hr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ho=class extends Bn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function zh(i,t,e,n){let s=K0(n);switch(e){case wh:return i*t;case vl:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case El:return Math.max(i,8)*Math.max(t,8)/2;case Al:case Rl:case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Eo:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yl:case Zl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case mn:case Sh:return{byteLength:1,components:1};case fr:case bh:case je:return{byteLength:2,components:1};case _l:case xl:return{byteLength:2,components:4};case zn:case gl:case dn:return{byteLength:4,components:1};case Th:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function If(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function s2(i){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,h,c){let u=h.array,d=h.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let v=d[f],_=d[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let _=d[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var r2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o2=`#ifdef USE_ALPHAHASH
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
#endif`,a2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u2=`#ifdef USE_AOMAP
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
#endif`,d2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f2=`#ifdef USE_BATCHING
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
#endif`,p2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x2=`#ifdef USE_IRIDESCENCE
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
#endif`,v2=`#ifdef USE_BUMPMAP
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
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R2=`#define PI 3.141592653589793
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
} // validated`,C2=`vec3 transformedNormal = objectNormal;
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
#endif`,P2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N2="gl_FragColor = linearToOutputTexel( gl_FragColor );",U2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F2=`#ifdef USE_ENVMAP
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
#endif`,O2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k2=`#ifdef USE_ENVMAP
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
#endif`,G2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X2=`#ifdef USE_GRADIENTMAP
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
}`,q2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J2=`#ifdef USE_ANISOTROPY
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
#endif`,K2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,t4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r4=`uniform sampler2D t2D;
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
}`,o4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a4=`uniform float backgroundBlurriness;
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
}`,l4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h4=`#include <common>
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
}`,u4=`#if DEPTH_PACKING == 3200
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
}`,d4=`#define DISTANCE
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
}`,f4=`#define DISTANCE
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
}`,p4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g4=`uniform float scale;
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
}`,_4=`uniform vec3 diffuse;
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
}`,x4=`#include <common>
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
}`,v4=`uniform vec3 diffuse;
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
}`,y4=`#define LAMBERT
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
}`,M4=`#define LAMBERT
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
}`,S4=`#define MATCAP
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
}`,b4=`#define MATCAP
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
}`,T4=`#define NORMAL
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
}`,E4=`#define NORMAL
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
}`,w4=`#define PHONG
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
}`,A4=`#define PHONG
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
}`,R4=`#define STANDARD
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
}`,C4=`#define STANDARD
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
}`,P4=`#define TOON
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
}`,I4=`#define TOON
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
}`,L4=`uniform float size;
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
}`,D4=`uniform vec3 diffuse;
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
}`,N4=`#include <common>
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
}`,U4=`uniform vec3 color;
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
}`,F4=`uniform float rotation;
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
}`,O4=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:r2,alphahash_pars_fragment:o2,alphamap_fragment:a2,alphamap_pars_fragment:l2,alphatest_fragment:c2,alphatest_pars_fragment:h2,aomap_fragment:u2,aomap_pars_fragment:d2,batching_pars_vertex:f2,batching_vertex:p2,begin_vertex:m2,beginnormal_vertex:g2,bsdfs:_2,iridescence_fragment:x2,bumpmap_pars_fragment:v2,clipping_planes_fragment:y2,clipping_planes_pars_fragment:M2,clipping_planes_pars_vertex:S2,clipping_planes_vertex:b2,color_fragment:T2,color_pars_fragment:E2,color_pars_vertex:w2,color_vertex:A2,common:R2,defaultnormal_vertex:C2,displacementmap_pars_vertex:P2,displacementmap_vertex:I2,emissivemap_fragment:L2,emissivemap_pars_fragment:D2,colorspace_fragment:N2,colorspace_pars_fragment:U2,envmap_fragment:F2,envmap_common_pars_fragment:O2,envmap_pars_fragment:B2,envmap_pars_vertex:z2,envmap_physical_pars_fragment:J2,envmap_vertex:k2,fog_vertex:G2,fog_pars_vertex:H2,fog_fragment:V2,fog_pars_fragment:W2,gradientmap_pars_fragment:X2,lightmap_pars_fragment:q2,lights_lambert_fragment:Y2,lights_lambert_pars_fragment:Z2,lights_pars_begin:$2,lights_toon_fragment:K2,lights_toon_pars_fragment:Q2,lights_phong_fragment:j2,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,lightprobes_pars_fragment:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:_m,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:Tm,normal_pars_vertex:Em,normal_vertex:wm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Nm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Gm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:$m,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:t4,uv_pars_vertex:e4,uv_vertex:n4,worldpos_vertex:i4,background_vert:s4,background_frag:r4,backgroundCube_vert:o4,backgroundCube_frag:a4,cube_vert:l4,cube_frag:c4,depth_vert:h4,depth_frag:u4,distance_vert:d4,distance_frag:f4,equirect_vert:p4,equirect_frag:m4,linedashed_vert:g4,linedashed_frag:_4,meshbasic_vert:x4,meshbasic_frag:v4,meshlambert_vert:y4,meshlambert_frag:M4,meshmatcap_vert:S4,meshmatcap_frag:b4,meshnormal_vert:T4,meshnormal_frag:E4,meshphong_vert:w4,meshphong_frag:A4,meshphysical_vert:R4,meshphysical_frag:C4,meshtoon_vert:P4,meshtoon_frag:I4,points_vert:L4,points_frag:D4,shadow_vert:N4,shadow_frag:U4,sprite_vert:F4,sprite_frag:O4},Io=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:hi});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=hn),new cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new ne(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ic(i,t,e){return new Io(i,{minFilter:ls,generateMipmaps:t,type:je,colorSpace:Br,depthBuffer:e})}function gr(i,t,e){return new Be({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:We,blending:hi,depthTest:!1,depthWrite:!1})}function hf(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var B4=256,df=256,z4=512,Hh=class{constructor(t){this._cubeMapGenerator=new nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ro(6/r),16),B4),a=Math.min(2*o,df),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ic(o,!1,!1),n.texture.minFilter=hn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=k4());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ui||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ro(s),df),z4);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function k4(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Qn={basic:{uniforms:an([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:an([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:an([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:an([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:an([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:an([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:an([St.points,St.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:an([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:an([St.common,St.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:an([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:an([St.sprite,St.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:an([St.common,St.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:an([St.lights,St.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Qn.physical={uniforms:an([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var tc={r:0,b:0,g:0},G4=new le,Lf=new Xt;Lf.set(-1,0,0,0,1,0,0,0,1);function H4(i,t,e,n,s,r){let o=new Nt(0),a=s===!0?0:1,l,h,c=null,u=0,d=null,f=new WeakMap,p=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let m=b.mapping;(m===ui||m===Bi||m===vo||m===yo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(w):b=t.get(b)}return b}function _(w){let b=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let T=w.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==T){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Hh(i)),m.renderTarget=p.fromTexture(b,T,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function g(w){let b=!1,m=v(w);m===null?E(o,a):m&&m.isColor&&(E(m,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,b){let m=v(b);m&&m.isCubeTexture?(h===void 0&&(h=new ne(new $e(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:us(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G4.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Lf),h.material.toneMapped=ee.getTransfer(m.colorSpace)!==de,(c!==m||u!==m.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=m,u=m.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ne(new Cn(2,2),new Be({name:"BackgroundMaterial",uniforms:us(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ee.getTransfer(m.colorSpace)!==de,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,b){w.getRGB(tc,Fh(i)),e.buffers.color.setClear(tc.r,tc.g,tc.b,b,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:g,addToRenderList:x,dispose:M}}function V4(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,C,R,N,U){let z=!1,k=u(B,N,R,C);r!==k&&(r=k,h(r.object)),z=f(B,N,R,U),z&&p(B,N,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(B,C,R,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function h(B){return i.bindVertexArray(B)}function c(B){return i.deleteVertexArray(B)}function u(B,C,R,N){let U=N.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let k=B.isInstancedMesh===!0?B.id:0,K=z[k];K===void 0&&(K={},z[k]=K);let W=K[R.id];W===void 0&&(W={},K[R.id]=W);let Z=W[U];return Z===void 0&&(Z=d(l()),W[U]=Z),Z}function d(B){let C=[],R=[],N=[];for(let U=0;U<e;U++)C[U]=0,R[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:N,object:B,attributes:{},index:null}}function f(B,C,R,N){let U=r.attributes,z=C.attributes,k=0,K=R.getAttributes();for(let W in K)if(K[W].location>=0){let rt=U[W],vt=z[W];if(vt===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor)),rt===void 0||rt.attribute!==vt||vt&&rt.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function p(B,C,R,N){let U={},z=C.attributes,k=0,K=R.getAttributes();for(let W in K)if(K[W].location>=0){let rt=z[W];rt===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor));let vt={};vt.attribute=rt,rt&&rt.data&&(vt.data=rt.data),U[W]=vt,k++}r.attributes=U,r.attributesNum=k,r.index=N}function v(){let B=r.newAttributes;for(let C=0,R=B.length;C<R;C++)B[C]=0}function _(B){g(B,0)}function g(B,C){let R=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;R[B]=1,N[B]===0&&(i.enableVertexAttribArray(B),N[B]=1),U[B]!==C&&(i.vertexAttribDivisor(B,C),U[B]=C)}function x(){let B=r.newAttributes,C=r.enabledAttributes;for(let R=0,N=C.length;R<N;R++)C[R]!==B[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function E(B,C,R,N,U,z,k){k===!0?i.vertexAttribIPointer(B,C,R,U,z):i.vertexAttribPointer(B,C,R,N,U,z)}function M(B,C,R,N){v();let U=N.attributes,z=R.getAttributes(),k=C.defaultAttributeValues;for(let K in z){let W=z[K];if(W.location>=0){let Z=U[K];if(Z===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Z!==void 0){let rt=Z.normalized,vt=Z.itemSize,Ft=t.get(Z);if(Ft===void 0)continue;let q=Ft.buffer,dt=Ft.type,Tt=Ft.bytesPerElement,Dt=dt===i.INT||dt===i.UNSIGNED_INT||Z.gpuType===gl;if(Z.isInterleavedBufferAttribute){let ft=Z.data,It=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Me=Z.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Bt=0;Bt<W.locationSize;Bt++)g(W.location+Bt,ft.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)_(W.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Bt=0;Bt<W.locationSize;Bt++)E(W.location+Bt,vt/W.locationSize,dt,rt,It*Tt,(Me+vt/W.locationSize*Bt)*Tt,Dt)}else{if(Z.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)g(W.location+ft,Z.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ft=0;ft<W.locationSize;ft++)_(W.location+ft);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ft=0;ft<W.locationSize;ft++)E(W.location+ft,vt/W.locationSize,dt,rt,vt*Tt,vt/W.locationSize*ft*Tt,Dt)}}else if(k!==void 0){let rt=k[K];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(W.location,rt);break;case 3:i.vertexAttrib3fv(W.location,rt);break;case 4:i.vertexAttrib4fv(W.location,rt);break;default:i.vertexAttrib1fv(W.location,rt)}}}}x()}function w(){D();for(let B in n){let C=n[B];for(let R in C){let N=C[R];for(let U in N){let z=N[U];for(let k in z)c(z[k].object),delete z[k];delete N[U]}}delete n[B]}}function b(B){if(n[B.id]===void 0)return;let C=n[B.id];for(let R in C){let N=C[R];for(let U in N){let z=N[U];for(let k in z)c(z[k].object),delete z[k];delete N[U]}}delete n[B.id]}function m(B){for(let C in n){let R=n[C];for(let N in R){let U=R[N];if(U[B.id]===void 0)continue;let z=U[B.id];for(let k in z)c(z[k].object),delete z[k];delete U[B.id]}}}function T(B){for(let C in n){let R=n[C],N=B.isInstancedMesh===!0?B.id:0,U=R[N];if(U!==void 0){for(let z in U){let k=U[z];for(let K in k)c(k[K].object),delete k[K];delete U[z]}delete R[N],Object.keys(R).length===0&&delete n[C]}}}function D(){P(),o=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:_,disableUnusedAttributes:x}}function W4(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function X4(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==kn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let T=m===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==mn&&m!==dn&&!T&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Ot("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:b}}function q4(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!_)r?c(null):h();else{let x=r?0:n,E=x*4,M=g.clippingState||null;l.value=M,M=c(p,d,E,f);for(let w=0;w!==E;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,p){let v=u!==null?u.length:0,_=null;if(v!==0){if(_=l.value,p!==!0||_===null){let g=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(_===null||_.length<g)&&(_=new Float32Array(g));for(let E=0,M=f;E!==v;++E,M+=4)o.copy(u[E]).applyMatrix4(x,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}var ff=256,Y4=3,Z4=20,Df=256,Nf=16,$4=3,J4=new I,K4=new Nt,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=J4}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(K4));let _=new cr(n,s,c);return _.position.copy(a),_.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,Ro(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Bi?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ic(t,!1,!1),n=Math.log2(t)-Y4;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q4(),this._integrationMaterial=j4());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$4)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Q4(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function j4(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function t1(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z4}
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
	`)}function e1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vo||f===yo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Io(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",h),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===vo||f===yo,v=f===ui||f===Bi;if(p||v){let _=e.get(d),g=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new mr(i)),_=p?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new mr(i)),_=p?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function a(d,f){return f===vo?d.mapping=ui:f===yo&&(d.mapping=Bi),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function c(p){let v=p.attributes;for(let _ in v)t.update(v[_],i.ARRAY_BUFFER)}function u(p){let v=p.index,_=p.attributes.position,g=0;if(_===void 0)return;let x=v!==null?v.count:_.count-1,E=_.count>=65535?Js:$s,M=new E(Math.ceil(x/3)*6,1),w=M.array;if(v!==null){let m=v.array;g=v.version;for(let T=0,D=0;T<x;T+=3){let P=m[T+0],B=m[T+1],C=m[T+2];w[D++]=P,w[D++]=B,w[D++]=B,w[D++]=C,w[D++]=C,w[D++]=P}}else{g=_.version;for(let m=0,T=0;m<x;m+=3){let D=m+0,P=m+1,B=m+2;w[T++]=D,w[T++]=P,w[T++]=P,w[T++]=B,w[T++]=B,w[T++]=D}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){let v=r.get(p);if(v){let _=p.index;_!==null&&v.version<_.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function s1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function h(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let _=0;_<f;_++)v+=d[_];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let M=a.attributes.position.count*E,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*u),m=new kr(b,M,w,u);m.type=dn,m.needsUpdate=!0;let T=E*4;for(let P=0;P<u;P++){let B=_[P],C=g[P],R=x[P],N=M*w*4*P;for(let U=0;U<B.count;U++){let z=U*T;f===!0&&(s.fromBufferAttribute(B,U),b[N+z+0]=s.x,b[N+z+1]=s.y,b[N+z+2]=s.z,b[N+z+3]=0),p===!0&&(s.fromBufferAttribute(C,U),b[N+z+4]=s.x,b[N+z+5]=s.y,b[N+z+6]=s.z,b[N+z+7]=0),v===!0&&(s.fromBufferAttribute(R,U),b[N+z+8]=s.x,b[N+z+9]=s.y,b[N+z+10]=s.z,b[N+z+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new j(M,w)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function a1(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var l1={[fo]:"LINEAR_TONE_MAPPING",[po]:"REINHARD_TONE_MAPPING",[mo]:"CINEON_TONE_MAPPING",[as]:"ACES_FILMIC_TONE_MAPPING",[_o]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function c1(i,t,e,n,s,r){let o=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new Ve;c.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ne(c,u),f=new ss(-1,1,1,-1,0,1),p=null,v=null,_=!1,g,x=null,E=[],M=!1,w=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let T=0;T<E.length;T++){let D=E[T];D.setSize&&D.setSize(b,m)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;let m=o.width,T=o.height;E.length>0&&a===null&&(a=new He(m,T,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new He(m,T,{type:je,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(P=>P.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&h===null&&(h=new li(m,T),r===!0&&(h.format=Jn,h.type=cs)),o.dispose(),o.depthTexture=D?h:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let P=0;P<E.length;P++){let B=E[P];B.setSize&&B.setSize(m,T),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(h)}},this.begin=function(b,m){if(_||b.toneMapping===$n&&E.length===0)return!1;if(x=m,m!==null){let T=m.width,D=m.height;(o.width!==T||o.height!==D)&&this.setSize(T,D)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,_=!0;let m=performance.now(),T=(m-w)/1e3;w=m;let D=o,P=a;for(let B=0;B<E.length;B++){let C=E[B];C.enabled!==!1&&(C.render(b,P,D,T),C.needsSwap!==!1&&(D=P,P=P===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},ee.getTransfer(p)===de&&(u.defines.SRGB_TRANSFER="");let B=l1[v];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(x),b.render(d,f),x=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Uf=new on,Ff=new li(1,1),Of=new Wr(1),Bf=new kr,zf=new Ha,kf=new Vr,pf=[],mf=[],gf=new Float32Array(16),_f=new Float32Array(9),xf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rc(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),qe(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),qe(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),qe(e,n)}}function _1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function oc(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(Ff):r=Uf,e.setTexture2D(t||r,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(Of):r=kf,e.setTextureCube(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function C1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return M1;case 36294:return S1;case 36295:return b1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}function P1(i,t){i.uniform1fv(this.addr,t)}function I1(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function L1(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function D1(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function N1(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U1(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F1(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O1(i,t){i.uniform1iv(this.addr,t)}function B1(i,t){i.uniform2iv(this.addr,t)}function z1(i,t){i.uniform3iv(this.addr,t)}function k1(i,t){i.uniform4iv(this.addr,t)}function G1(i,t){i.uniform1uiv(this.addr,t)}function H1(i,t){i.uniform2uiv(this.addr,t)}function V1(i,t){i.uniform3uiv(this.addr,t)}function W1(i,t){i.uniform4uiv(this.addr,t)}function X1(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=oc(Ff):o=Uf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function q1(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function Y1(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=oc(Of):o=kf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Z1(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bf,r[o])}function $1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return D1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return k1;case 5125:return G1;case 36294:return H1;case 36295:return V1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C1(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$1(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function J1(i,t,e){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),o=kh.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){vf(e,h===void 0?new Vh(a,i,t):new Wh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Xh(a),vf(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);J1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K1=37297,Q1=0;function j1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mf=new Xt;function tg(i){ee._getMatrix(Mf,ee.workingColorSpace,i);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+j1(i.getShaderSource(t),a)}else return r}function eg(i,t){let e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ng={[fo]:"Linear",[po]:"Reinhard",[mo]:"Cineon",[as]:"ACESFilmic",[_o]:"AgX",[xo]:"Neutral",[go]:"Custom"};function ig(i,t){let e=ng[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ec=new I;function sg(){ee.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function og(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(lg,cg)}function cg(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qh(e)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(hg,ug)}function ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dg={[uo]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function fg(i){return dg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pg={[Bi]:"ENVMAP_MODE_REFRACTION"};function mg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gg={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function _g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gg[i.combine]||"ENVMAP_BLENDING_NONE"}function xg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=mg(e),u=_g(e),d=rg(e),f=og(r),p=s.createProgram(),v,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Po).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Po).join(`
`),_.length>0&&(_+=`
`)):(v=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),_=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Jt.tonemapping_pars_fragment:"",e.toneMapping!==$n?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=qh(o),o=bf(o,e),o=Tf(o,e),a=qh(a),a=bf(a,e),a=Tf(a,e),o=Ef(o),a=Ef(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=g+v+o,E=g+_+a,M=yf(s,s.VERTEX_SHADER,x),w=yf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(w)||"",N=B.trim(),U=C.trim(),z=R.trim(),k=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let W=Sf(s,M,"vertex"),Z=Sf(s,w,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+W+`
`+Z)}else N!==""?Ot("WebGLProgram: Program Info Log:",N):(U===""||z==="")&&(K=!1);K&&(P.diagnostics={runnable:k,programLog:N,vertexShader:{log:U,prefix:v},fragmentShader:{log:z,prefix:_}})}s.deleteShader(M),s.deleteShader(w),m=new pr(s,p),T=ag(s,p)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,K1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var vg=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zh(t),e.set(t,n)),n}},Zh=class{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}};function yg(i){return i===zi||i===Eo||i===wo}function Mg(i,t,e,n,s,r){let o=new qs,a=new Yh,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,T,D,P,B,C){let R=P.fog,N=B.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=t.get(m.envMap||U,z),K=d[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Ot("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,rt=Z!==void 0?Z.length:0,vt=0;N.morphAttributes.position!==void 0&&(vt=1),N.morphAttributes.normal!==void 0&&(vt=2),N.morphAttributes.color!==void 0&&(vt=3);let Ft,q,dt,Tt;if(K){let Mt=Qn[K];Ft=Mt.vertexShader,q=Mt.fragmentShader}else{Ft=m.vertexShader,q=m.fragmentShader;let Mt=a.getVertexShaderStage(m),$t=a.getFragmentShaderStage(m);a.update(m,Mt,$t),dt=Mt.id,Tt=$t.id}let Dt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),It=B.isInstancedMesh===!0,Me=B.isBatchedMesh===!0,Bt=!!m.map,Kt=!!m.matcap,oe=!!k,tt=oe&&k.isPMREMTexture===!0,ht=!!m.aoMap,at=!!m.lightMap,Et=!!m.bumpMap&&m.wireframe===!1,_t=!!m.normalMap,qt=!!m.displacementMap,Lt=!!m.emissiveMap,Qt=!!m.metalnessMap,se=!!m.roughnessMap,ue=m.anisotropy>0,O=m.clearcoat>0,Ne=m.diffuseRoughness>0,jt=m.dispersion>0,me=m.retroreflectivity>0,lt=m.iridescence>0,Ce=m.sheen>0,zt=m.transmission>0,Wt=ue&&!!m.anisotropyMap,A=O&&!!m.clearcoatMap,y=O&&!!m.clearcoatNormalMap,G=O&&!!m.clearcoatRoughnessMap,nt=Ne&&!!m.diffuseRoughnessMap,Q=lt&&!!m.iridescenceMap,ct=lt&&!!m.iridescenceThicknessMap,pt=Ce&&!!m.sheenColorMap,$=Ce&&!!m.sheenRoughnessMap,J=!!m.specularMap,ut=!!m.specularColorMap,wt=!!m.specularIntensityMap,L=zt&&!!m.transmissionMap,Y=zt&&!!m.thicknessMap,it=!!m.gradientMap,ot=!!m.alphaMap,xt=m.alphaTest>0,yt=!!m.alphaHash,Gt=!!m.extensions,st=$n;m.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Zt=tt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Pt={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:Ft,fragmentShader:q,defines:m.defines,customVertexShaderID:dt,customFragmentShaderID:Tt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:Me,batchingColor:Me&&B._colorsTexture!==null,instancing:It,instancingColor:It&&B.instanceColor!==null,instancingMorph:It&&B.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Bt,matcap:Kt,envMap:oe,envMapMode:oe&&k.mapping,envMapPMREM:tt,envMapMaxLod:tt?Zt.length-1:null,envMapSize:tt?Zt[0].width:null,aoMap:ht,lightMap:at,bumpMap:Et,normalMap:_t,displacementMap:qt,emissiveMap:Lt,normalMapObjectSpace:_t&&m.normalMapType===Hd,normalMapTangentSpace:_t&&m.normalMapType===Ao,packedNormalMap:_t&&m.normalMapType===Ao&&yg(m.normalMap.format),metalnessMap:Qt,roughnessMap:se,anisotropy:ue,anisotropyMap:Wt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Ne,diffuseRoughnessMap:nt,dispersion:jt,retroreflection:me,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Ce,sheenColorMap:pt,sheenRoughnessMap:$,specularMap:J,specularColorMap:ut,specularIntensityMap:wt,transmission:zt,transmissionMap:L,thicknessMap:Y,gradientMap:it,opaque:m.transparent===!1&&m.blending===dr&&m.alphaToCoverage===!1,alphaMap:ot,alphaTest:xt,alphaHash:yt,combine:m.combine,mapUv:Bt&&f(m.map.channel),aoMapUv:ht&&f(m.aoMap.channel),lightMapUv:at&&f(m.lightMap.channel),bumpMapUv:Et&&f(m.bumpMap.channel),normalMapUv:_t&&f(m.normalMap.channel),displacementMapUv:qt&&f(m.displacementMap.channel),emissiveMapUv:Lt&&f(m.emissiveMap.channel),metalnessMapUv:Qt&&f(m.metalnessMap.channel),roughnessMapUv:se&&f(m.roughnessMap.channel),anisotropyMapUv:Wt&&f(m.anisotropyMap.channel),clearcoatMapUv:A&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(m.sheenRoughnessMap.channel),specularMapUv:J&&f(m.specularMap.channel),specularColorMapUv:ut&&f(m.specularColorMap.channel),specularIntensityMapUv:wt&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:Y&&f(m.thicknessMap.channel),alphaMapUv:ot&&f(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||ue),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(Bt||ot),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&_t===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Bt&&m.map.isVideoTexture===!0&&ee.getTransfer(m.map.colorSpace)===de,decodeVideoTextureEmissive:Lt&&m.emissiveMap.isVideoTexture===!0&&ee.getTransfer(m.emissiveMap.colorSpace)===de,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===un,flipSided:m.side===We,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Gt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&m.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function v(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)T.push(D),T.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(_(T,m),g(T,m)),T.push(m.customProgramCacheKey),T.join()}function _(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function g(m,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let T=d[m.type],D;if(T){let P=Qn[T];D=fi.clone(P.uniforms)}else D=m.uniforms;return D}function E(m,T){let D=c.get(T);return D!==void 0?++D.usedTimes:(D=new xg(i,T,m,s),h.push(D),c.set(T,D)),D}function M(m){if(--m.usedTimes===0){let T=h.indexOf(m);h[T]=h[h.length-1],h.pop(),c.delete(m.cacheKey),m.destroy()}}function w(m){a.remove(m)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:b}}function Sg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,_,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:_,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=o(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=_,x.group=g),t++,x}function l(d,f,p,v,_,g,x){x.reversedDepth===!0&&(_=-_);let E=a(d,f,p,v,_,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function h(d,f,p,v,_,g){let x=a(d,f,p,v,_,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function c(d,f){e.length>1&&e.sort(d||bg),n.length>1&&n.sort(f||Af),s.length>1&&s.sort(f||Af)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function Tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rf,i.set(n,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Nt};break;case"SpotLight":e={position:new I,direction:new I,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ag=0;function Rg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cg(i){let t=new Eg,e=wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new le,o=new le;function a(h){let c=0,u=0,d=0,f=0,p=0,v=0,_=0,g=0,x=0,E=0,M=0,w=0,b=0,m=0,T=0,D=0;h.sort(Rg);for(let B=0,C=h.length;B<C;B++){let R=h[B],N=R.color,U=R.intensity,z=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===zi?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=N.r*U,u+=N.g*U,d+=N.b*U;else if(R.isSunLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,Z=e.get(R);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=k;let rt=W.getViewportCount();for(let vt=0;vt<rt;vt++)n.sunShadowMatrix[v+vt]=W.getMatrix(vt),n.sunShadowCascade[v+vt]=W._cascadeData[vt];v+=rt,p++}n.sun[f]=K,f++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,Z=e.get(R);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[_]=Z,n.directionalShadowMap[_]=k,n.directionalShadowMatrix[_]=R.shadow.matrix,w++}n.directional[_]=K,_++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(N).multiplyScalar(U),K.distance=z,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[x]=K;let W=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,W.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[x]=W.matrix,R.castShadow){let Z=e.get(R);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=k,m++}x++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(N).multiplyScalar(U),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=K,E++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let W=R.shadow,Z=e.get(R);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=K,g++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(U),K.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[M]=K,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==_||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==E||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==m||P.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=_,n.spot.length=x,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,P.sunLength=f,P.directionalLength=_,P.pointLength=g,P.spotLength=x,P.rectAreaLength=E,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=m,P.numSpotMaps=T,n.version=Ag++)}function l(h,c){let u=0,d=0,f=0,p=0,v=0,_=0,g=c.matrixWorldInverse;for(let x=0,E=h.length;x<E;x++){let M=h[x];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=n.hemi[_];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Cf(i){let t=new Cg(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Pg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cf(i),t.set(s,[a])):r>=o.length?(a=new Cf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`,Dg=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Ng=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Pf=new le,Co=new I,Gh=new I;function Ug(i,t,e){let n=new Ci,s=new j,r=new j,o=new _e,a=new tl,l=new el,h={},c=e.maxTextureSize,u={[Oi]:We,[We]:Oi,[un]:un},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:Ig,fragmentShader:Lg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ne(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let g=this.type;this.render=function(b,m,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===fl&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),C=i.state;C.setBlending(hi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=g!==this.type;R&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=b.length;N<U;N++){let z=b[N],k=z.shadow;if(k===void 0){Ot("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ur){if(z.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new He(s.x,s.y,{format:zi,type:je,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new li(s.x,s.y,dn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Re,k.map.depthTexture.magFilter=Re}else z.isPointLight?(k.map=new Io(s.x),k.map.depthTexture=new Wr(s.x,zn)):(k.map=new He(s.x,s.y),k.map.depthTexture=new li(s.x,s.y,zn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=qn,this.type===uo?(k.map.depthTexture.compareFunction=W?Ch:Rh,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Re,k.map.depthTexture.magFilter=Re);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,T);let rt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let vt=0;vt<Z;vt++){let Ft=k.getCamera(vt);if(z.isPointLight){let q=k.camera,dt=k.matrix,Tt=z.distance||q.far;Tt!==q.far&&(q.far=Tt,q.updateProjectionMatrix()),Co.setFromMatrixPosition(z.matrixWorld),q.position.copy(Co),Gh.copy(q.position),Gh.add(Dg[vt]),q.up.copy(Ng[vt]),q.lookAt(Gh),q.updateMatrixWorld(),dt.makeTranslation(-Co.x,-Co.y,-Co.z),Pf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Pf,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(k.map),i.clear());let q=k.getViewport(vt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),C.viewport(o)}n=k.getFrustum(vt),M(m,T,Ft,z,rt,this.type)}k.isPointLightShadow!==!0&&this.type===ur&&x(k,T),k.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(D,P,B)};function x(b,m){let T=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new He(s.x,s.y,{format:zi,type:je}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,T,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,T,f,v,null)}function E(b,m,T,D){let P=null,B=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)P=B;else if(P=T.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let C=P.uuid,R=m.uuid,N=h[C];N===void 0&&(N={},h[C]=N);let U=N[R];U===void 0&&(U=P.clone(),N[R]=U,m.addEventListener("dispose",w)),P=U}if(P.visible=m.visible,P.wireframe=m.wireframe,D===ur?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:u[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=i.properties.get(P);C.light=T}return P}function M(b,m,T,D,P,B){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===ur)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let N=t.update(b),U=b.material;if(Array.isArray(U)){let z=N.groups;for(let k=0,K=z.length;k<K;k++){let W=z[k],Z=U[W.materialIndex];if(Z&&Z.visible){let rt=E(b,Z,D,B);b.onBeforeShadow(i,b,m,T,N,rt,W),i.renderBufferDirect(T,null,N,rt,b,W),b.onAfterShadow(i,b,m,T,N,rt,W)}}}else if(U.visible){let z=E(b,U,D,B);b.onBeforeShadow(i,b,m,T,N,z,null),i.renderBufferDirect(T,null,N,z,b,null),b.onAfterShadow(i,b,m,T,N,z,null)}}let R=b.children;for(let N=0,U=R.length;N<U;N++)M(R[N],m,T,D,P,B)}function w(b){b.target.removeEventListener("dispose",w);for(let T in h){let D=h[T],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Fg(i,t){function e(){let L=!1,Y=new _e,it=null,ot=new _e(0,0,0,0);return{setMask:function(xt){it!==xt&&!L&&(i.colorMask(xt,xt,xt,xt),it=xt)},setLocked:function(xt){L=xt},setClear:function(xt,yt,Gt,st,Zt){Zt===!0&&(xt*=st,yt*=st,Gt*=st),Y.set(xt,yt,Gt,st),ot.equals(Y)===!1&&(i.clearColor(xt,yt,Gt,st),ot.copy(Y))},reset:function(){L=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,it=null,ot=null,xt=null;return{setReversed:function(yt){if(Y!==yt){let Gt=t.get("EXT_clip_control");yt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Y=yt;let st=xt;xt=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(yt){yt?ft(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(yt){it!==yt&&!L&&(i.depthMask(yt),it=yt)},setFunc:function(yt){if(Y&&(yt=jd[yt]),ot!==yt){switch(yt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=yt}},setLocked:function(yt){L=yt},setClear:function(yt){xt!==yt&&(xt=yt,Y&&(yt=1-yt),i.clearDepth(yt))},reset:function(){L=!1,it=null,ot=null,xt=null,Y=!1}}}function s(){let L=!1,Y=null,it=null,ot=null,xt=null,yt=null,Gt=null,st=null,Zt=null;return{setTest:function(Pt){L||(Pt?ft(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Pt){Y!==Pt&&!L&&(i.stencilMask(Pt),Y=Pt)},setFunc:function(Pt,Mt,$t){(it!==Pt||ot!==Mt||xt!==$t)&&(i.stencilFunc(Pt,Mt,$t),it=Pt,ot=Mt,xt=$t)},setOp:function(Pt,Mt,$t){(yt!==Pt||Gt!==Mt||st!==$t)&&(i.stencilOp(Pt,Mt,$t),yt=Pt,Gt=Mt,st=$t)},setLocked:function(Pt){L=Pt},setClear:function(Pt){Zt!==Pt&&(i.clearStencil(Pt),Zt=Pt)},reset:function(){L=!1,Y=null,it=null,ot=null,xt=null,yt=null,Gt=null,st=null,Zt=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},u={},d={},f=new WeakMap,p=[],v=null,_=!1,g=null,x=null,E=null,M=null,w=null,b=null,m=null,T=new Nt(0,0,0),D=0,P=!1,B=null,C=null,R=null,N=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let Z=null,rt={},vt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),q=new _e().fromArray(vt),dt=new _e().fromArray(Ft);function Tt(L,Y,it,ot){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(L,yt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<it;Gt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Y+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let Dt={};Dt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(ks),_t(!1),qt(mh),ft(i.CULL_FACE),at(hi);function ft(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function It(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function Me(L,Y){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[L]===Y?!1:(i.bindFramebuffer(L,Y),d[L]=Y,!0)}function Bt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Kt(L,Y){let it=p,ot=!1;if(L){it=f.get(Y),it===void 0&&(it=[],f.set(Y,it));let xt=L.textures;if(it.length!==xt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Gt=xt.length;yt<Gt;yt++)it[yt]=i.COLOR_ATTACHMENT0+yt;it.length=xt.length,ot=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ot=!0);ot&&i.drawBuffers(it)}function oe(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let tt={[os]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};tt[bd]=i.MIN,tt[Td]=i.MAX;let ht={[Ed]:i.ZERO,[wd]:i.ONE,[Ad]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function at(L,Y,it,ot,xt,yt,Gt,st,Zt,Pt){if(L===hi){_===!0&&(It(i.BLEND),_=!1);return}if(_===!1&&(ft(i.BLEND),_=!0),L!==yd){if(L!==g||Pt!==P){if((x!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),x=os,w=os),Pt)switch(L){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",L);break}else switch(L){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",L);break}E=null,M=null,b=null,m=null,T.set(0,0,0),D=0,g=L,P=Pt}return}xt=xt||Y,yt=yt||it,Gt=Gt||ot,(Y!==x||xt!==w)&&(i.blendEquationSeparate(tt[Y],tt[xt]),x=Y,w=xt),(it!==E||ot!==M||yt!==b||Gt!==m)&&(i.blendFuncSeparate(ht[it],ht[ot],ht[yt],ht[Gt]),E=it,M=ot,b=yt,m=Gt),(st.equals(T)===!1||Zt!==D)&&(i.blendColor(st.r,st.g,st.b,Zt),T.copy(st),D=Zt),g=L,P=!1}function Et(L,Y){L.side===un?It(i.CULL_FACE):ft(i.CULL_FACE);let it=L.side===We;Y&&(it=!it),_t(it),L.blending===dr&&L.transparent===!1?at(hi):at(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;a.setTest(ot),ot&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(L){B!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),B=L)}function qt(L){L!==xd?(ft(i.CULL_FACE),L!==C&&(L===mh?i.cullFace(i.BACK):L===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),C=L}function Lt(L){L!==R&&(k&&i.lineWidth(L),R=L)}function Qt(L,Y,it){L?(ft(i.POLYGON_OFFSET_FILL),(N!==Y||U!==it)&&(N=Y,U=it,o.getReversed()&&(Y=-Y,it=-it),i.polygonOffset(Y,it))):It(i.POLYGON_OFFSET_FILL)}function se(L){L?ft(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function ue(L){L===void 0&&(L=i.TEXTURE0+z-1),Z!==L&&(i.activeTexture(L),Z=L)}function O(L,Y,it){it===void 0&&(Z===null?it=i.TEXTURE0+z-1:it=Z);let ot=rt[it];ot===void 0&&(ot={type:void 0,texture:void 0},rt[it]=ot),(ot.type!==L||ot.texture!==Y)&&(Z!==it&&(i.activeTexture(it),Z=it),i.bindTexture(L,Y||Dt[L]),ot.type=L,ot.texture=Y)}function Ne(){let L=rt[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function lt(){try{i.texSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function G(){try{i.texImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Q(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ct(L,Y){u[L]!==Y&&(i.pixelStorei(L,Y),u[L]=Y)}function pt(L){q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function $(L){dt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),dt.copy(L))}function J(L,Y){let it=h.get(Y);it===void 0&&(it=new WeakMap,h.set(Y,it));let ot=it.get(L);ot===void 0&&(ot=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,ot,ot),it.set(L,ot))}function ut(L,Y,it){let xt=h.get(Y).get(L);l[xt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,it),l[xt]=it)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},Z=null,rt={},d={},l={},f=new WeakMap,p=[],v=null,_=!1,g=null,x=null,E=null,M=null,w=null,b=null,m=null,T=new Nt(0,0,0),D=0,P=!1,B=null,C=null,R=null,N=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:It,bindFramebuffer:Me,getBoundFramebuffer:Bt,drawBuffers:Kt,useProgram:oe,setBlending:at,setMaterial:Et,setFlipSided:_t,setCullFace:qt,setLineWidth:Lt,setPolygonOffset:Qt,setScissorTest:se,activeTexture:ue,bindTexture:O,unbindTexture:Ne,compressedTexImage2D:jt,compressedTexImage3D:me,texImage2D:G,texImage3D:nt,pixelStorei:ct,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:y,texSubImage2D:lt,texSubImage3D:Ce,compressedTexSubImage2D:zt,compressedTexSubImage3D:Wt,scissor:pt,viewport:$,reset:wt}}function Og(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new j,c=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return _?new OffscreenCanvas(A,y):Hs("canvas")}function x(A,y,G){let nt=1,Q=Wt(A);if((Q.width>G||Q.height>G)&&(nt=G/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(nt*Q.width),pt=Math.floor(nt*Q.height);d===void 0&&(d=g(ct,pt));let $=y?g(ct,pt):d;return $.width=ct,$.height=pt,$.getContext("2d").drawImage(A,0,0,ct,pt),Ot("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+pt+")."),$}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,y,G,nt,Q,ct=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&pt&&($=pt.R16_EXT),G===i.SHORT&&pt&&($=pt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),y===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&pt&&($=pt.RG16_EXT),G===i.SHORT&&pt&&($=pt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_SHORT&&pt&&($=pt.RGB16_EXT),G===i.SHORT&&pt&&($=pt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let J=ct?zr:ee.getTransfer(Q);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=J===de?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&pt&&($=pt.RGBA16_EXT),G===i.SHORT&&pt&&($=pt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function m(A,y){let G;return A?y===null||y===zn||y===cs?G=i.DEPTH24_STENCIL8:y===dn?G=i.DEPTH32F_STENCIL8:y===fr&&(G=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zn||y===cs?G=i.DEPTH_COMPONENT24:y===dn?G=i.DEPTH_COMPONENT32F:y===fr&&(G=i.DEPTH_COMPONENT16),G}function T(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Re&&A.minFilter!==hn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),v.register(A,y,y)}function P(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function B(A){R(A.target)}function C(A){N(A.target)}function R(A){A.removeEventListener("dispose",B),P(A),z(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&u.delete(A)}function N(A){A.removeEventListener("dispose",C),P(A),K(A)}function U(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?N(y):R(y))}p.clear(),u.clear()}function z(A){let y=n.get(A);if(y.__webglInit===void 0)return;let G=A.source,nt=f.get(G);if(nt){let Q=nt[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(A),Object.keys(nt).length===0&&f.delete(G)}n.remove(A)}function k(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let G=A.source,nt=f.get(G);delete nt[y.__cacheKey],o.memory.textures--}function K(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&R(G),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ct=0;ct<y.__webglFramebuffer[Q].length;ct++)i.deleteFramebuffer(y.__webglFramebuffer[Q][ct]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=A.textures;for(let Q=0,ct=nt.length;Q<ct;Q++){let pt=n.get(nt[Q]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(nt[Q])}n.remove(A)}let W=0;function Z(){W=0}function rt(){return W}function vt(A){W=A}function Ft(){let A=W;return A>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function q(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function dt(A,y){let G=n.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let nt=A.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,A,y);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function Tt(A,y){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){at(G,A,y);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function Dt(A,y){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){at(G,A,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function ft(A,y){let G=n.get(A);if(A.version>0&&G.__version!==A.version){Et(G,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let It={[ji]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Me={[Re]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[kd]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},Bt={[Wd]:i.NEVER,[Ph]:i.ALWAYS,[Xd]:i.LESS,[Rh]:i.LEQUAL,[qd]:i.EQUAL,[Ch]:i.GEQUAL,[Yd]:i.GREATER,[Zd]:i.NOTEQUAL};function Kt(A,y){let G=y.magFilter,nt=y.minFilter;if(y.type===dn&&y.format!==qn&&y.format!==Jn&&t.has("OES_texture_float_linear")===!1&&((G!==Re||nt!==Re&&nt!==ml)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Re,nt=nt!==Re&&nt!==hn&&y.mipmaps.length>0?ml:Re),i.texParameteri(A,i.TEXTURE_WRAP_S,It[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,It[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,It[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Me[G]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Me[nt]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Re||y.minFilter!==Mh&&y.minFilter!==ls||y.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function oe(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",B),D(y));let nt=y.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let ct=q(y);if(ct!==A.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[ct].usedTimes++;let pt=Q[A.__cacheKey];pt!==void 0&&(Q[A.__cacheKey].usedTimes--,pt.usedTimes===0&&k(y)),A.__cacheKey=ct,A.__webglTexture=Q[ct].texture}return G}function tt(A,y,G){return Math.floor(Math.floor(A/G)/y)}function ht(A,y,G,nt){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,nt,y.data);else{ct.sort((wt,L)=>wt.start-L.start);let pt=0;for(let wt=1;wt<ct.length;wt++){let L=ct[pt],Y=ct[wt],it=L.start+L.count,ot=tt(Y.start,y.width,4),xt=tt(L.start,y.width,4);Y.start<=it+1&&ot===xt&&tt(Y.start+Y.count-1,y.width,4)===ot?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++pt,ct[pt]=Y)}ct.length=pt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let wt=0,L=ct.length;wt<L;wt++){let Y=ct[wt],it=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),xt=it%y.width,yt=Math.floor(it/y.width),Gt=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Gt,st,G,nt,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function at(A,y,G){let nt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=oe(A,y),ct=y.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+G);let pt=n.get(ct);if(ct.version!==pt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=ee.getPrimaries(ee.workingColorSpace),Zt=y.colorSpace===di?null:ee.getPrimaries(y.colorSpace),Pt=y.colorSpace===di||st===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=x(y.image,!1,s.maxTextureSize);J=zt(y,J);let ut=r.convert(y.format,y.colorSpace),wt=r.convert(y.type),L=b(y.internalFormat,ut,wt,y.normalized,y.colorSpace,y.isVideoTexture);Kt(nt,y);let Y,it=y.mipmaps,ot=y.isVideoTexture!==!0,xt=pt.__version===void 0||Q===!0,yt=ct.dataReady,Gt=T(y,J);if(y.isDepthTexture)L=m(y.format===Jn,y.type),xt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ut,wt,null));else if(y.isDataTexture)if(it.length>0){ot&&xt&&e.texStorage2D(i.TEXTURE_2D,Gt,L,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)Y=it[st],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,wt,Y.data):e.texImage2D(i.TEXTURE_2D,st,L,Y.width,Y.height,0,ut,wt,Y.data);y.generateMipmaps=!1}else ot?(xt&&e.texStorage2D(i.TEXTURE_2D,Gt,L,J.width,J.height),yt&&ht(y,J,ut,wt)):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ut,wt,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ot&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,L,it[0].width,it[0].height,J.depth);for(let st=0,Zt=it.length;st<Zt;st++)if(Y=it[st],y.format!==kn)if(ut!==null)if(ot){if(yt)if(y.layerUpdates.size>0){let Pt=zh(Y.width,Y.height,y.format,y.type);for(let Mt of y.layerUpdates){let $t=Y.data.subarray(Mt*Pt/Y.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,Y.width,Y.height,1,ut,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ut,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,L,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ut,wt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,L,Y.width,Y.height,J.depth,0,ut,wt,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ot&&xt&&e.texStorage2D(i.TEXTURE_2D,Gt,L,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)Y=it[st],y.format!==kn?ut!==null?ot?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,L,Y.width,Y.height,0,Y.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,wt,Y.data):e.texImage2D(i.TEXTURE_2D,st,L,Y.width,Y.height,0,ut,wt,Y.data)}else if(y.isDataArrayTexture)if(ot){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,L,J.width,J.height,J.depth),yt)if(y.layerUpdates.size>0){let st=zh(J.width,J.height,y.format,y.type);for(let Zt of y.layerUpdates){let Pt=J.data.subarray(Zt*st/J.data.BYTES_PER_ELEMENT,(Zt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,J.width,J.height,1,ut,wt,Pt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,wt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ut,wt,J.data);else if(y.isData3DTexture)ot?(xt&&e.texStorage3D(i.TEXTURE_3D,Gt,L,J.width,J.height,J.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,wt,J.data)):e.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ut,wt,J.data);else if(y.isFramebufferTexture){if(xt)if(ot)e.texStorage2D(i.TEXTURE_2D,Gt,L,J.width,J.height);else{let st=J.width,Zt=J.height;for(let Pt=0;Pt<Gt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,L,st,Zt,0,ut,wt,null),st>>=1,Zt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),u.add(y),st.onpaint=$t=>{let Ue=$t.changedElements;for(let Ln of u)Ue.includes(Ln.image)&&(Ln.needsUpdate=!0)},st.requestPaint();return}let Zt;try{Zt=st.getElementImageDefaultSize(J)}catch($t){if($t.name!=="InvalidStateError")throw $t;st.requestPaint();return}let Pt=Math.ceil(Zt.width),Mt=Math.ceil(Zt.height);if(Pt===0||Mt===0)return;(xt||A.__width!==Pt||A.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Pt,A.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Pt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&xt){let st=Wt(it[0]);e.texStorage2D(i.TEXTURE_2D,Gt,L,st.width,st.height)}for(let st=0,Zt=it.length;st<Zt;st++)Y=it[st],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ut,wt,Y):e.texImage2D(i.TEXTURE_2D,st,L,ut,wt,Y);y.generateMipmaps=!1}else if(ot){if(xt){let st=Wt(J);e.texStorage2D(i.TEXTURE_2D,Gt,L,st.width,st.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,wt,J)}else e.texImage2D(i.TEXTURE_2D,0,L,ut,wt,J);E(y)&&y.mipmapsAutoUpdate===!0&&M(nt),pt.__version=ct.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Et(A,y,G){if(y.image.length!==6)return;let nt=oe(A,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let ct=n.get(Q);if(Q.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let pt=ee.getPrimaries(ee.workingColorSpace),$=y.colorSpace===di?null:ee.getPrimaries(y.colorSpace),J=y.colorSpace===di||pt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=y.isCompressedTexture||y.image[0].isCompressedTexture,wt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Mt=0;Mt<6;Mt++)!ut&&!wt?L[Mt]=x(y.image[Mt],!0,s.maxCubemapSize):L[Mt]=wt?y.image[Mt].image:y.image[Mt],L[Mt]=zt(y,L[Mt]);let Y=L[0],it=r.convert(y.format,y.colorSpace),ot=r.convert(y.type),xt=b(y.internalFormat,it,ot,y.normalized,y.colorSpace),yt=y.isVideoTexture!==!0,Gt=ct.__version===void 0||nt===!0,st=Q.dataReady,Zt=T(y,Y);Kt(i.TEXTURE_CUBE_MAP,y);let Pt;if(y.isDepthTexture){if(xt=m(y.format===Jn,y.type),Gt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,Y.width,Y.height,0,it,ot,null)}else if(ut){yt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,Y.width,Y.height);for(let Mt=0;Mt<6;Mt++){Pt=L[Mt].mipmaps;for(let $t=0;$t<Pt.length;$t++){let Ue=Pt[$t];y.format!==kn?it!==null?yt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t,0,0,Ue.width,Ue.height,it,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t,xt,Ue.width,Ue.height,0,Ue.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t,0,0,Ue.width,Ue.height,it,ot,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t,xt,Ue.width,Ue.height,0,it,ot,Ue.data)}}}else{if(Pt=y.mipmaps,yt&&Gt){Pt.length>0&&Zt++;let Mt=Wt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(wt){yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,L[Mt].width,L[Mt].height,it,ot,L[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,L[Mt].width,L[Mt].height,0,it,ot,L[Mt].data);for(let $t=0;$t<Pt.length;$t++){let Ln=Pt[$t].image[Mt].image;yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t+1,0,0,Ln.width,Ln.height,it,ot,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t+1,xt,Ln.width,Ln.height,0,it,ot,Ln.data)}}else{yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it,ot,L[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,it,ot,L[Mt]);for(let $t=0;$t<Pt.length;$t++){let Ue=Pt[$t];yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t+1,0,0,it,ot,Ue.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,$t+1,xt,it,ot,Ue.image[Mt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function _t(A,y,G,nt,Q,ct){let pt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),J=b(G.internalFormat,pt,$,G.normalized,G.colorSpace),ut=n.get(y),wt=n.get(G);if(wt.__renderTarget=y,!ut.__hasExternalTextures){let L=Math.max(1,y.width>>ct),Y=Math.max(1,y.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,J,L,Y,y.depth,0,pt,$,null):e.texImage2D(Q,ct,J,L,Y,0,pt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),lt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,wt.__webglTexture,0,me(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,wt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(A,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let nt=y.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ct=m(y.stencilBuffer,Q),pt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),ct,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ct,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,A)}else{let nt=y.textures;for(let Q=0;Q<nt.length;Q++){let ct=nt[Q],pt=r.convert(ct.format,ct.colorSpace),$=r.convert(ct.type),J=b(ct.internalFormat,pt,$,ct.normalized,ct.colorSpace);lt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),J,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(A,y,G){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let ct=nt?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||ct.width!==y.width||ct.height!==y.height)&&(ct.width=y.width,ct.height=y.height,y.depthTexture.needsUpdate=!0),nt?ft(y.depthTexture,0):dt(y.depthTexture,0);let pt=Q.__webglTexture,$=me(y),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ut=y.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===qn)lt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,pt,0);else if(y.depthTexture.format===Jn)lt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(A){let y=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=nt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Lt(y.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Lt(y.__webglFramebuffer[0],A,0):Lt(y.__webglFramebuffer,A,0);else if(G){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=i.createRenderbuffer(),qt(y.__webglDepthbuffer[nt],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),qt(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,y,G){let nt=n.get(A);y!==void 0&&_t(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Qt(A)}function ue(A){let y=A.texture,G=n.get(A),nt=n.get(y);A.addEventListener("dispose",C),D(A);let Q=A.textures,ct=A.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=y.version,o.memory.textures++),ct){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let J=0;J<y.mipmaps.length;J++)G.__webglFramebuffer[$][J]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pt)for(let $=0,J=Q.length;$<J;$++){let ut=n.get(Q[$]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&lt(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let J=Q[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ut=r.convert(J.format,J.colorSpace),wt=r.convert(J.type),L=b(J.internalFormat,ut,wt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)_t(G.__webglFramebuffer[$][J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else _t(G.__webglFramebuffer[$],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let $=0,J=Q.length;$<J;$++){let ut=Q[$],wt=n.get(ut),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,wt.__webglTexture),Kt(L,ut),_t(G.__webglFramebuffer,A,ut,i.COLOR_ATTACHMENT0+$,L,0),E(ut)&&M(L)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),Kt($,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)_t(G.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,$,J);else _t(G.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,$,0);E(y)?M($):y.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Qt(A)}function O(A){let y=A.textures;for(let G=0,nt=y.length;G<nt;G++){let Q=y[G];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ct=w(A),pt=n.get(Q).__webglTexture;e.bindTexture(ct,pt),M(ct),e.unbindTexture()}}}let Ne=[];function jt(A){if(A.samples>0){if(lt(A)===!1){let y=A.textures,G=A.width,nt=A.height,Q=i.COLOR_BUFFER_BIT,ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(A),$=y.length>1;if($)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let wt=n.get(y[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,Q,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ne.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let wt=n.get(y[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function lt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ce(A){let y=o.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function zt(A,y){let G=A.colorSpace,nt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Br&&G!==di&&(ee.getTransfer(G)===de?(nt!==kn||Q!==mn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",G)),y}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Ft,this.resetTextureUnits=Z,this.getTextureUnits=rt,this.setTextureUnits=vt,this.setTexture2D=dt,this.setTexture2DArray=Tt,this.setTexture3D=Dt,this.setTextureCube=ft,this.rebindTextures=se,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=lt,this.dispose=U}function Bg(i,t){function e(n,s=di){let r,o=ee.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===bh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===je)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Ah)return i.RGB;if(n===kn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Mo||n===So||n===bo||n===To)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Tl||n===El||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Eo||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Rl)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===Zl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Kl||n===wo||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:zg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",_=new $h,g={},x=e.getContextAttributes(),E=null,M=null,w=[],b=[],m=new j,T=null,D=null,P=new Qe;P.viewport=new _e;let B=new Qe;B.viewport=new _e;let C=[P,B],R=new dl,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let dt=w[q];return dt===void 0&&(dt=new Ys,w[q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(q){let dt=w[q];return dt===void 0&&(dt=new Ys,w[q]=dt),dt.getGripSpace()},this.getHand=function(q){let dt=w[q];return dt===void 0&&(dt=new Ys,w[q]=dt),dt.getHandSpace()};function z(q){let dt=b.indexOf(q.inputSource);if(dt===-1)return;let Tt=w[dt];Tt!==void 0&&(Tt.update(q.inputSource,q.frame,h||o),Tt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let q=0;q<w.length;q++){let dt=b[q];dt!==null&&(b[q]=null,w[q].disconnect(dt))}N=null,U=null,_.reset();for(let q in g)delete g[q];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(m.width,m.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Dt=null,ft=null;x.depth&&(ft=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=x.stencil?Jn:qn,Dt=x.stencil?cs:zn);let It={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new He(d.textureWidth,d.textureHeight,{format:kn,type:mn,depthTexture:new li(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new He(f.framebufferWidth,f.framebufferHeight,{format:kn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(q){for(let dt=0;dt<q.removed.length;dt++){let Tt=q.removed[dt],Dt=b.indexOf(Tt);Dt>=0&&(b[Dt]=null,w[Dt].disconnect(Tt))}for(let dt=0;dt<q.added.length;dt++){let Tt=q.added[dt],Dt=b.indexOf(Tt);if(Dt===-1){for(let It=0;It<w.length;It++)if(It>=b.length){b.push(Tt),Dt=It;break}else if(b[It]===null){b[It]=Tt,Dt=It;break}if(Dt===-1)break}let ft=w[Dt];ft&&ft.connect(Tt)}}function W(q,dt){dt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(dt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let dt=q.near,Tt=q.far;_.texture!==null&&(_.depthNear>0&&(dt=_.depthNear),_.depthFar>0&&(Tt=_.depthFar)),R.near=B.near=P.near=dt,R.far=B.far=P.far=Tt,(N!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,U=R.far),R.layers.mask=q.layers.mask|6,P.layers.mask=R.layers.mask&-5,B.layers.mask=R.layers.mask&-3;let Dt=q.parent,ft=R.cameras;W(R,Dt);for(let It=0;It<ft.length;It++)W(ft[It],Dt);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,R,Dt)};function Z(q,dt,Tt){Tt===null?q.matrix.copy(dt.matrixWorld):(q.matrix.copy(Tt.matrixWorld),q.matrix.invert(),q.matrix.multiply(dt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(dt.projectionMatrix),q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ws*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(q){return g[q]};let rt=null;function vt(q,dt){if(c=dt.getViewerPose(h||o),p=dt,c!==null){let Tt=c.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Dt=!1;Tt.length!==R.cameras.length&&(R.cameras.length=0,Dt=!0);for(let Bt=0;Bt<Tt.length;Bt++){let Kt=Tt[Bt],oe=null;if(f!==null)oe=f.getViewport(Kt);else{let ht=u.getViewSubImage(d,Kt);oe=ht.viewport,Bt===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let tt=C[Bt];tt===void 0&&(tt=new Qe,tt.layers.enable(Bt),tt.viewport=new _e,C[Bt]=tt),tt.matrix.fromArray(Kt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Kt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(oe.x,oe.y,oe.width,oe.height),Bt===0&&(R.matrix.copy(tt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Dt===!0&&R.cameras.push(tt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Bt=u.getDepthInformation(Tt[0]);Bt&&Bt.isValid&&Bt.texture&&_.init(Bt,s.renderState)}if(ft&&ft.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<Tt.length;Bt++){let Kt=Tt[Bt].camera;if(Kt){let oe=g[Kt];oe||(oe=new Xr,g[Kt]=oe);let tt=u.getCameraImage(Kt);oe.sourceTexture=tt}}}}for(let Tt=0;Tt<w.length;Tt++){let Dt=b[Tt],ft=w[Tt];Dt!==null&&ft!==void 0&&ft.update(Dt,dt,h||o)}rt&&rt(q,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Ft=new If;Ft.setAnimationLoop(vt),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}},Gg=new le,Gf=new Xt;Gf.set(-1,0,0,0,1,0,0,0,1);function Hg(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,Fh(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,x,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),u(_,g)):g.isMeshPhongMaterial?(r(_,g),c(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),d(_,g),g.isMeshPhysicalMaterial&&f(_,g,M)):g.isMeshMatcapMaterial?(r(_,g),p(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),v(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?l(_,g,x,E):g.isSpriteMaterial?h(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===We&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===We&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let x=t.get(g),E=x.envMap,M=x.envMapRotation;E&&(_.envMap.value=E,_.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Gf),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,x,E){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*x,_.scale.value=E*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function u(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function d(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,x){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===We&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,g){g.matcap&&(_.matcap.value=g.matcap)}function v(_,g){let x=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vg(i,t,e,n){let s={},r={};function o(x,E){let M=E.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,E){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",_));let w=E.program;n.updateUBOMapping(x,w);let b=t.render.frame;r[x.id]!==b&&(h(x),r[x.id]=b)}function l(x){let E=i.createBuffer(),M=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(x){let E=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,m=M.length;b<m;b++){let T=M[b];if(Array.isArray(T))for(let D=0,P=T.length;D<P;D++)c(T[D],b,D,w);else c(T,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,E,M,w){if(d(x,E,M,w)===!0){let b=x.__offset,m=x.value;if(Array.isArray(m)){let T=0;for(let D=0;D<m.length;D++){let P=m[D],B=v(P,!0);u(P,x.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,E,M){typeof x=="number"||typeof x=="boolean"?E[M]=x:x.isMatrix3?(E[M]=x.elements[0],E[M+1]=x.elements[1],E[M+2]=x.elements[2],E[M+3]=0,E[M+4]=x.elements[3],E[M+5]=x.elements[4],E[M+6]=x.elements[5],E[M+7]=0,E[M+8]=x.elements[6],E[M+9]=x.elements[7],E[M+10]=x.elements[8],E[M+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-M),M):x.toArray(E,M)}function d(x,E,M,w){let b=x.value,m=E+"_"+M;if(Array.isArray(b)){w[m]===void 0&&(w[m]=[]);let T=w[m],D=!1;for(let P=0;P<b.length;P++)f(b[P],T,P)===!0&&(D=!0);return D}return f(b,w,m)}function f(x,E,M){if(E[M]===void 0)return typeof x=="number"||typeof x=="boolean"?E[M]=x:ArrayBuffer.isView(x)?E[M]=x.slice():E[M]=x.clone(),!0;{let w=E[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let E=x.uniforms,M=0,w=16;for(let m=0,T=E.length;m<T;m++){let D=Array.isArray(E[m])?E[m]:[E[m]];for(let P=0,B=D.length;P<B;P++){let C=D[P],R=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(E[m])||Array.isArray(C.value),U=M;for(let k=0,K=R.length;k<K;k++){let W=R[k],Z=v(W,N),rt=M%w,vt=rt%Z.boundary,Ft=rt+vt;M+=vt,Ft!==0&&w-Ft<Z.storage&&(M+=w-Ft),k===0&&(U=M),M+=Z.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((M-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}let b=M%w;return b>0&&(M+=w-b),x.__size=M,x.__cache={},this}function v(x,E){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(x){let E=x.target;E.removeEventListener("dispose",_),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var Wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function Xg(){return Kn===null&&(Kn=new Hr(Wg,16,16,zi,je),Kn.name="DFG_LUT",Kn.minFilter=hn,Kn.magFilter=hn,Kn.wrapS=Wn,Kn.wrapT=Wn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var sc=class{constructor(t={}){let{canvas:e=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,_=new Set([Sl,Ml,yl]),g=new Set([mn,zn,fr,cs,_l,xl]),x=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,m=[],T=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,C=null,R=null,N=null,U=null;this._outputColorSpace=Ge;let z=0,k=0,K=null,W=-1,Z=null,rt=new _e,vt=new _e,Ft=null,q=new Nt(0),dt=0,Tt=e.width,Dt=e.height,ft=1,It=null,Me=null,Bt=new _e(0,0,Tt,Dt),Kt=new _e(0,0,Tt,Dt),oe=!1,tt=new Ci,ht=new Va,at=!1,Et=!1,_t=new le,qt=new I,Lt=new _e,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ue(){return K===null?ft:1}let O=n;function Ne(S,F){return e.getContext(S,F)}let jt,me,lt,Ce,zt,Wt,A,y,G,nt,Q,ct,pt,$,J,ut,wt,L,Y,it,ot,xt,yt;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),O===null){let F="webgl2";if(O=Ne(F,S),O===null)throw Ne(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(S){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),kt("WebGLRenderer: "+S.message),S}function Gt(){jt=new n1(O),jt.init(),ot=new Bg(O,jt),me=new X4(O,jt,t,ot),lt=new Fg(O,jt),me.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),R=O.createFramebuffer(),N=O.createFramebuffer(),U=O.createFramebuffer(),Ce=new r1(O),zt=new Sg,Wt=new Og(O,jt,lt,zt,me,ot,Ce),A=new e1(P),y=new s2(O),xt=new V4(O,y),G=new i1(O,y,Ce,xt),nt=new a1(O,G,y,xt,Ce),L=new o1(O,me,Wt),J=new q4(zt),Q=new Mg(P,A,jt,me,xt,J),ct=new Hg(P,zt),pt=new Tg,$=new Pg(jt),wt=new H4(P,A,lt,nt,p,l),ut=new Ug(P,nt,me),yt=new Vg(O,Ce,me,lt),Y=new W4(O,jt,Ce),it=new s1(O,jt,Ce),Ce.programs=Q.programs,P.capabilities=me,P.extensions=jt,P.properties=zt,P.renderLists=pt,P.shadowMap=ut,P.state=lt,P.info=Ce}v!==mn&&(D=new c1(v,e.width,e.height,a,s,r));let st=new Jh(P,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=jt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=jt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(S){S===void 0||S===ft||(ft=S,this.setSize(Tt,Dt,!1))},this.getSize=function(S){return S.set(Tt,Dt)},this.setSize=function(S,F,X=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=S,Dt=F,e.width=Math.floor(S*ft),e.height=Math.floor(F*ft),X===!0&&(e.style.width=S+"px",e.style.height=F+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Tt*ft,Dt*ft).floor()},this.setDrawingBufferSize=function(S,F,X){Tt=S,Dt=F,ft=X,e.width=Math.floor(S*X),e.height=Math.floor(F*X),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(v===mn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(rt)},this.getViewport=function(S){return S.copy(Bt)},this.setViewport=function(S,F,X,H){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,F,X,H),lt.viewport(rt.copy(Bt).multiplyScalar(ue()).round())},this.getScissor=function(S){return S.copy(Kt)},this.setScissor=function(S,F,X,H){S.isVector4?Kt.set(S.x,S.y,S.z,S.w):Kt.set(S,F,X,H),lt.scissor(vt.copy(Kt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){lt.setScissorTest(oe=S)},this.setOpaqueSort=function(S){It=S},this.setTransparentSort=function(S){Me=S},this.getClearColor=function(S){return S.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,X=!0){let H=0;if(S){let V=!1;if(K!==null){let mt=K.texture.format;V=_.has(mt)}if(V){let mt=K.texture.type,At=g.has(mt),gt=wt.getClearColor(),bt=wt.getClearAlpha(),Ut=gt.r,Ht=gt.g,re=gt.b;At?(x[0]=Ut,x[1]=Ht,x[2]=re,x[3]=bt,O.clearBufferuiv(O.COLOR,0,x)):(E[0]=Ut,E[1]=Ht,E[2]=re,E[3]=bt,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),C=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),D!==null&&D.dispose(),wt.dispose(),pt.dispose(),$.dispose(),Wt.dispose(),zt.dispose(),A.dispose(),nt.dispose(),G.dispose(),xt.dispose(),yt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",yu),st.removeEventListener("sessionend",Mu),Wi.stop()};function Zt(S){S.preventDefault(),Lh("WebGLRenderer: Context Lost."),B=!0}function Pt(){Lh("WebGLRenderer: Context Restored."),B=!1;let S=Ce.autoReset,F=ut.enabled,X=ut.autoUpdate,H=ut.needsUpdate,V=ut.type;Gt(),Ce.autoReset=S,ut.enabled=F,ut.autoUpdate=X,ut.needsUpdate=H,ut.type=V}function Mt(S){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $t(S){let F=S.target;F.removeEventListener("dispose",$t),Ue(F)}function Ue(S){Ln(S),zt.remove(S)}function Ln(S){let F=zt.get(S).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,X,H,V,mt){F===null&&(F=Qt);let At=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=Tp(S,F,X,H,V);lt.setMaterial(H,At);let bt=X.index,Ut=1;if(H.wireframe===!0){if(bt=G.getWireframeAttribute(X),bt===void 0)return;Ut=2}let Ht=X.drawRange,re=X.attributes.position,Ct=Ht.start*Ut,te=(Ht.start+Ht.count)*Ut;mt!==null&&(Ct=Math.max(Ct,mt.start*Ut),te=Math.min(te,(mt.start+mt.count)*Ut)),bt!==null?(Ct=Math.max(Ct,0),te=Math.min(te,bt.count)):re!=null&&(Ct=Math.max(Ct,0),te=Math.min(te,re.count));let Pe=te-Ct;if(Pe<0||Pe===1/0)return;xt.setup(V,H,gt,X,bt);let xe,ge=Y;if(bt!==null&&(xe=y.get(bt),ge=it,ge.setIndex(xe)),V.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*ue()),ge.setMode(O.LINES)):ge.setMode(O.TRIANGLES);else if(V.isLine){let en=H.linewidth;en===void 0&&(en=1),lt.setLineWidth(en*ue()),V.isLineSegments?ge.setMode(O.LINES):V.isLineLoop?ge.setMode(O.LINE_LOOP):ge.setMode(O.LINE_STRIP)}else V.isPoints?ge.setMode(O.POINTS):V.isSprite&&ge.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))ge.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let en=V._multiDrawStarts,Rt=V._multiDrawCounts,ln=V._multiDrawCount,fe=bt?y.get(bt).bytesPerElement:1,Xi=zt.get(H).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)Xi.setValue(O,"_gl_DrawID",nn),ge.render(en[nn]/fe,Rt[nn])}else if(V.isInstancedMesh)ge.renderInstances(Ct,Pe,V.count);else if(X.isInstancedBufferGeometry){let en=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,en);ge.renderInstances(Ct,Pe,Rt)}else ge.render(Ct,Pe)};function vu(S,F,X,H){C!==null&&S.isNodeMaterial&&C.setObject(H,S),at===!0&&J.setState(S,X,!1),S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=We,S.needsUpdate=!0,Er(S,F,H),S.side=Oi,S.needsUpdate=!0,Er(S,F,H),S.side=un):Er(S,F,H)}this.compile=function(S,F,X=null){X===null&&(X=S),C!==null&&C.renderStart(S,F,X),b=$.get(X),b.init(F),T.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),Et=this.localClippingEnabled,at=J.init(this.clippingPlanes,Et),at===!0&&J.setGlobalState(this.clippingPlanes,F),C!==null&&ut.render(b.state.shadowsArray,X,F);let H=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let gt=mt[At];vu(gt,X,F,V),H.add(gt)}else vu(mt,X,F,V),H.add(mt)}),b=T.pop(),C!==null&&C.renderEnd(),H},this.compileAsync=function(S,F,X=null){let H=this.compile(S,F,X);return new Promise(V=>{function mt(){if(H.forEach(function(At){let bt=zt.get(At).currentProgram;(bt===void 0||bt.isReady())&&H.delete(At)}),H.size===0){V(S);return}setTimeout(mt,10)}jt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ac=null;function Sp(S){Ac&&Ac(S)}function yu(){Wi.stop()}function Mu(){Wi.start()}let Wi=new If;Wi.setAnimationLoop(Sp),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(S){Ac=S,st.setAnimationLoop(S),S===null?Wi.stop():Wi.start()},st.addEventListener("sessionstart",yu),st.addEventListener("sessionend",Mu),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;C!==null&&C.renderStart(S,F);let X=st.enabled===!0&&st.isPresenting===!0,H=D!==null&&(K===null||X)&&D.begin(P,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,F,K),b=$.get(S,T.length),b.init(F),b.state.textureUnits=Wt.getTextureUnits(),T.push(b),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ht.setFromArrayCamera(F):tt.setFromProjectionMatrix(_t,wn,F.reversedDepth),Et=this.localClippingEnabled,at=J.init(this.clippingPlanes,Et),w=pt.get(S,m.length),w.init(),m.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=P.xr.getDepthSensingMesh();At!==null&&Rc(At,F,-1/0,P.sortObjects)}Rc(S,F,0,P.sortObjects),w.finish(),C!==null&&C.updateLights(b.state.lightsArray),P.sortObjects===!0&&w.sort(It,Me),se=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,se&&wt.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),at===!0&&J.beginShadows();let V=b.state.shadowsArray;if(ut.render(V,S,F),at===!0&&J.endShadows(),(H&&D.hasRenderPass())===!1){let At=w.opaque,gt=w.transmissive;if(b.setupLights(),F.isArrayCamera){let bt=F.cameras;if(gt.length>0)for(let Ut=0,Ht=bt.length;Ut<Ht;Ut++){let re=bt[Ut];bu(At,gt,S,re)}se&&wt.render(S);for(let Ut=0,Ht=bt.length;Ut<Ht;Ut++){let re=bt[Ut];Su(w,S,re,re.viewport)}}else gt.length>0&&bu(At,gt,S,F),se&&wt.render(S),Su(w,S,F)}K!==null&&k===0&&(Wt.updateMultisampleRenderTarget(K),Wt.updateRenderTargetMipmap(K)),H&&D.end(P),S.isScene===!0&&S.onAfterRender(P,S,F),xt.resetDefaultState(),W=-1,Z=null,T.pop(),T.length>0?(b=T[T.length-1],Wt.setTextureUnits(b.state.textureUnits),at===!0&&J.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,C!==null&&C.renderEnd()};function Rc(S,F,X,H){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let At=F.isArrayCamera?ht:tt;if(!S.frustumCulled||S.intersectsFrustum(At)){H&&Lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let gt=nt.update(S),bt=S.material;bt.visible&&w.push(S,gt,bt,X,Lt.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let At=F.isArrayCamera?ht:tt;if(!S.frustumCulled||S.intersectsFrustum(At)){let gt=nt.update(S),bt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Lt.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Lt.copy(gt.boundingSphere.center)),Lt.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(bt)){let Ut=gt.groups;for(let Ht=0,re=Ut.length;Ht<re;Ht++){let Ct=Ut[Ht],te=bt[Ct.materialIndex];te&&te.visible&&w.push(S,gt,te,X,Lt.z,Ct,F)}}else bt.visible&&w.push(S,gt,bt,X,Lt.z,null,F)}}}let mt=S.children;for(let At=0,gt=mt.length;At<gt;At++)Rc(mt[At],F,X,H)}function Su(S,F,X,H){let{opaque:V,transmissive:mt,transparent:At}=S;b.setupLightsView(X),at===!0&&J.setGlobalState(P.clippingPlanes,X),H&&lt.viewport(rt.copy(H)),V.length>0&&Yo(V,F,X),mt.length>0&&Yo(mt,F,X),At.length>0&&Yo(At,F,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function bu(S,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ct=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new He(1,1,{generateMipmaps:!0,type:Ct?je:mn,minFilter:ls,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let mt=b.state.transmissionRenderTarget[H.id],At=H.viewport||rt;mt.setSize(At.z*P.transmissionResolutionScale,At.w*P.transmissionResolutionScale);let gt=P.getRenderTarget(),bt=P.getActiveCubeFace(),Ut=P.getActiveMipmapLevel();P.setRenderTarget(mt),P.getClearColor(q),dt=P.getClearAlpha(),dt<1&&P.setClearColor(16777215,.5),P.clear(),se&&wt.render(X);let Ht=P.toneMapping;P.toneMapping=$n;let re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),at===!0&&J.setGlobalState(P.clippingPlanes,H),Yo(S,X,H),Wt.updateMultisampleRenderTarget(mt),Wt.updateRenderTargetMipmap(mt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,Pe=F.length;te<Pe;te++){let xe=F[te],{object:ge,geometry:en,material:Rt,group:ln}=xe;if(Rt.side===un&&ge.layers.test(H.layers)){let fe=Rt.side;Rt.side=We,Rt.needsUpdate=!0,Tu(ge,X,H,en,Rt,ln),Rt.side=fe,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Wt.updateMultisampleRenderTarget(mt),Wt.updateRenderTargetMipmap(mt))}P.setRenderTarget(gt,bt,Ut),P.setClearColor(q,dt),re!==void 0&&(H.viewport=re),P.toneMapping=Ht}function Yo(S,F,X){let H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,mt=S.length;V<mt;V++){let At=S[V],{object:gt,geometry:bt,group:Ut}=At,Ht=At.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),gt.layers.test(X.layers)&&Tu(gt,F,X,bt,Ht,Ut)}}function Tu(S,F,X,H,V,mt){C!==null&&V.isNodeMaterial&&C.setObject(S,V),S.onBeforeRender(P,F,X,H,V,mt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(P,F,X,H,S,mt),V.transparent===!0&&V.side===un&&V.forceSinglePass===!1?(V.side=We,V.needsUpdate=!0,P.renderBufferDirect(X,F,H,V,S,mt),V.side=Oi,V.needsUpdate=!0,P.renderBufferDirect(X,F,H,V,S,mt),V.side=un):P.renderBufferDirect(X,F,H,V,S,mt),S.onAfterRender(P,F,X,H,V,mt)}function Eu(S){let F=0;for(let X of S)X.texture!==null&&F++;return F}function Er(S,F,X){F.isScene!==!0&&(F=Qt);let H=zt.get(S),V=b.state.lights,mt=b.state.shadowsArray,At=V.state.version,gt=Q.getParameters(S,V.state,mt,F,X,b.state.lightProbeGridArray),bt=Q.getProgramCacheKey(gt),Ut=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=A.get(S.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",$t),Ut=new Map,H.programs=Ut,H.programVariants=new Map);let re=Ut.get(bt);if(re!==void 0){if(H.currentProgram===re&&H.lightsStateVersion===At)return Au(S,gt),re}else gt.uniforms=Q.getUniforms(S),C!==null&&S.isNodeMaterial&&C.build(S,X,gt),S.onBeforeCompile(gt,P),re=Q.acquireProgram(gt,bt),Ut.set(bt,re),H.uniforms=gt.uniforms;let Ct=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=J.uniform),Au(S,gt),H.needsLights=wp(S),H.lightsStateVersion=At,H.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Eu(b.state.lightProbeGridArray),H.currentProgram=re,H.uniformsList=null,re}function bp(S,F,X,H,V){let mt=zt.get(S),At=mt.currentProgram.id+","+H+","+V,gt=mt.programVariants.get(At);return gt===void 0?(gt=Er(S,F,X),mt.programVariants.set(At,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=V),gt}function wu(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=pr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Au(S,F){let X=zt.get(S);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Tp(S,F,X,H,V){F.isScene!==!0&&(F=Qt),Wt.resetTextureUnits();let mt=F.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,gt=K===null?P.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ee.workingColorSpace,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ut=A.get(H.envMap||At,bt),Ht=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,re=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,xe=$n;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xe=P.toneMapping);let ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,en=ge!==void 0?ge.length:0,Rt=zt.get(H),ln=b.state.lights;if(at===!0&&(Et===!0||S!==Z)){let Se=S===Z&&H.id===W;J.setState(H,S,Se)}let fe=!1,Xi=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==ln.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Ut||H.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==J.numPlanes||Rt.numIntersection!==J.numIntersection)||Rt.vertexAlphas!==Ht||Rt.vertexTangents!==re||Rt.morphTargets!==Ct||Rt.morphNormals!==te||Rt.morphColors!==Pe||Rt.morphTargetsCount!==en||Rt.numLightProbeGrids!==Eu(b.state.lightProbeGridArray)?fe=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==xe)&&(Xi=!0):(fe=!0,Rt.__version=H.version);let nn=Rt.currentProgram;(fe===!0||Xi===!0)&&(nn=Xi===!0?bp(H,F,V,gt,xe):Er(H,F,V),C&&H.isNodeMaterial&&C.onUpdateProgram(H,nn,Rt));let Zo=!1,Si=!1,qi=!1,ae=nn.getUniforms(),Ze=Rt.uniforms;if(lt.useProgram(nn.program)&&(Zo=!0,Si=!0,qi=!0),H.id!==W&&(W=H.id,Si=!0),Zo||Z!==S){lt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ae.setValue(O,"projectionMatrix",S.projectionMatrix),ae.setValue(O,"viewMatrix",S.matrixWorldInverse);let ke=ae.map.cameraPosition;ke!==void 0&&ke.setValue(O,qt.setFromMatrixPosition(S.matrixWorld)),me.logarithmicDepthBuffer&&ae.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),Z!==S&&(Z=S,Si=!0,qi=!0)}if(Rt.needsLights&&(ln.state.sunShadowMap.length>0&&ae.setValue(O,"sunShadowMap",ln.state.sunShadowMap,Wt),ln.state.directionalShadowMap.length>0&&ae.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,Wt),ln.state.spotShadowMap.length>0&&ae.setValue(O,"spotShadowMap",ln.state.spotShadowMap,Wt),ln.state.pointShadowMap.length>0&&ae.setValue(O,"pointShadowMap",ln.state.pointShadowMap,Wt)),V.isSkinnedMesh){ae.setOptional(O,V,"bindMatrix"),ae.setOptional(O,V,"bindMatrixInverse");let Se=V.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ae.setValue(O,"boneTexture",Se.boneTexture,Wt))}V.isBatchedMesh&&(ae.setOptional(O,V,"batchingTexture"),ae.setValue(O,"batchingTexture",V._matricesTexture,Wt),ae.setOptional(O,V,"batchingIdTexture"),ae.setValue(O,"batchingIdTexture",V._indirectTexture,Wt),ae.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&ae.setValue(O,"batchingColorTexture",V._colorsTexture,Wt));let Dn=X.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&L.update(V,X,nn),(Si||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ae.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ze.envMapIntensity.value=F.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Xg()),Si){if(ae.setValue(O,"toneMappingExposure",P.toneMappingExposure),Rt.needsLights&&Ep(Ze,qi),mt&&H.fog===!0&&ct.refreshFogUniforms(Ze,mt),ct.refreshMaterialUniforms(Ze,H,ft,Dt,b.state.transmissionRenderTarget[S.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Se=M,ke=0;for(let Gn of b.state.lightProbeGridArray)Gn.texture!==null&&(Se.textures[ke]=Gn.texture,Se.min[ke]=Gn.boundingBox.min,Se.max[ke]=Gn.boundingBox.max,Se.resolution[ke]=Gn.resolution,Se.intensity[ke]=Gn.intensity,ke++);for(let Gn in Se)Se[Gn].length=ke;Ze.probesSH.value=Se.textures,Ze.probesMin.value=Se.min,Ze.probesMax.value=Se.max,Ze.probesResolution.value=Se.resolution,Ze.probesIntensity.value=Se.intensity}pr.upload(O,wu(Rt),Ze,Wt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pr.upload(O,wu(Rt),Ze,Wt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(O,"center",V.center),ae.setValue(O,"modelViewMatrix",V.modelViewMatrix),ae.setValue(O,"normalMatrix",V.normalMatrix),ae.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Se=H.uniformsGroups;for(let ke=0,Gn=Se.length;ke<Gn;ke++){let Cu=Se[ke];yt.update(Cu,nn),yt.bind(Cu,nn)}}return nn}function Ep(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function wp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,F,X){let H=zt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),zt.get(S.texture).__webglTexture=F,zt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let X=zt.get(S);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,X=0){K=S,z=F,k=X;let H=null,V=!1,mt=!1;if(S){let gt=zt.get(S);if(gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),rt.copy(S.viewport),vt.copy(S.scissor),Ft=S.scissorTest,lt.viewport(rt),lt.scissor(vt),lt.setScissorTest(Ft),W=-1;return}else if(gt.__webglFramebuffer===void 0)Wt.setupRenderTarget(S);else if(gt.__hasExternalTextures)Wt.rebindTextures(S,zt.get(S.texture).__webglTexture,zt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if(gt.__boundDepthTexture!==Ht){if(Ht!==null&&zt.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(S)}}let bt=S.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Ut=zt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?H=Ut[F][X]:H=Ut[F],V=!0):S.samples>0&&Wt.useMultisampledRTT(S)===!1?H=zt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[X]:H=Ut,rt.copy(S.viewport),vt.copy(S.scissor),Ft=S.scissorTest}else rt.copy(Bt).multiplyScalar(ft).round(),vt.copy(Kt).multiplyScalar(ft).round(),Ft=oe;if(X!==0&&(H=R),lt.bindFramebuffer(O.FRAMEBUFFER,H)&&lt.drawBuffers(S,H),lt.viewport(rt),lt.scissor(vt),lt.setScissorTest(Ft),V){let gt=zt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,X)}else if(mt){let gt=F;for(let bt=0;bt<S.textures.length;bt++){let Ut=zt.get(S.textures[bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+bt,Ut.__webglTexture,X,gt)}}else if(S!==null&&X!==0){let gt=zt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,X)}W=-1};function Ru(S){let F=zt.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=me.textureFormatReadable(S.format),F.__typeReadable=me.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,X,H,V,mt,At,gt=0){if(!(S&&S.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt){let Ut=lt.getBoundFramebuffer(O.READ_FRAMEBUFFER);lt.bindFramebuffer(O.READ_FRAMEBUFFER,bt);try{let Ht=S.textures[gt],re=Ht.format,Ct=Ht.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let te=Ru(Ht);if(te.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-H&&X>=0&&X<=S.height-V&&O.readPixels(F,X,H,V,ot.convert(re),ot.convert(Ct),mt)}finally{lt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,F,X,H,V,mt,At,gt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt)if(F>=0&&F<=S.width-H&&X>=0&&X<=S.height-V){let Ut=lt.getBoundFramebuffer(O.READ_FRAMEBUFFER);lt.bindFramebuffer(O.READ_FRAMEBUFFER,bt);let Ht=S.textures[gt],re=Ht.format,Ct=Ht.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let te=Ru(Ht);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(F,X,H,V,ot.convert(re),ot.convert(Ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qd(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Pe),O.deleteSync(xe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,X=0){let H=Math.pow(2,-X),V=Math.floor(S.image.width*H),mt=Math.floor(S.image.height*H),At=F!==null?F.x:0,gt=F!==null?F.y:0;Wt.setTexture2D(S,0),lt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,At,gt,V,mt),lt.unbindTexture()},this.copyTextureToTexture=function(S,F,X=null,H=null,V=0,mt=0){let At,gt,bt,Ut,Ht,re,Ct,te,Pe,xe=S.isCompressedTexture?S.mipmaps[mt]:S.image;if(X!==null)At=X.max.x-X.min.x,gt=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Ht=X.min.y,re=X.isBox3?X.min.z:0;else{let ae=Math.pow(2,-V);At=Math.floor(S.width*ae),gt=Math.floor(S.height*ae),S.isDataArrayTexture?bt=xe.depth:S.isData3DTexture?bt=Math.floor(xe.depth*ae):bt=1,Ut=0,Ht=0,re=0}H!==null?(Ct=H.x,te=H.y,Pe=H.z):(Ct=0,te=0,Pe=0);let ge=ot.convert(F.format),en=ot.convert(F.type),Rt;F.isData3DTexture?(Wt.setTexture3D(F,0),Rt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),Rt=O.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),Rt=O.TEXTURE_2D),lt.activeTexture(O.TEXTURE0),lt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),lt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),lt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let ln=lt.getParameter(O.UNPACK_ROW_LENGTH),fe=lt.getParameter(O.UNPACK_IMAGE_HEIGHT),Xi=lt.getParameter(O.UNPACK_SKIP_PIXELS),nn=lt.getParameter(O.UNPACK_SKIP_ROWS),Zo=lt.getParameter(O.UNPACK_SKIP_IMAGES);lt.pixelStorei(O.UNPACK_ROW_LENGTH,xe.width),lt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe.height),lt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),lt.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),lt.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let Si=S.isDataArrayTexture||S.isData3DTexture,qi=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let ae=zt.get(S),Ze=zt.get(F),Dn=zt.get(ae.__renderTarget),Se=zt.get(Ze.__renderTarget);lt.bindFramebuffer(O.READ_FRAMEBUFFER,Dn.__webglFramebuffer),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ke=0;ke<bt;ke++)Si&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(S).__webglTexture,V,re+ke),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,mt,Pe+ke)),O.blitFramebuffer(Ut,Ht,Ut+At,Ht+gt,Ct,te,Ct+At,te+gt,O.DEPTH_BUFFER_BIT,O.NEAREST);lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||zt.has(S)){let ae=zt.get(S),Ze=zt.get(F);lt.bindFramebuffer(O.READ_FRAMEBUFFER,N),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let Dn=0;Dn<bt;Dn++)Si?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ae.__webglTexture,V,re+Dn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ae.__webglTexture,V),qi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,mt,Pe+Dn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,mt),V!==0?O.blitFramebuffer(Ut,Ht,Ut+At,Ht+gt,Ct,te,Ct+At,te+gt,O.COLOR_BUFFER_BIT,O.NEAREST):qi?O.copyTexSubImage3D(Rt,mt,Ct,te,Pe+Dn,Ut,Ht,At,gt):O.copyTexSubImage2D(Rt,mt,Ct,te,Ut,Ht,At,gt);lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qi?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Rt,mt,Ct,te,Pe,At,gt,bt,ge,en,xe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,mt,Ct,te,Pe,xe.width,xe.height,bt,ge,xe.data):O.texSubImage3D(Rt,mt,Ct,te,Pe,At,gt,bt,ge,en,xe):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,Ct,te,At,gt,ge,en,xe.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,Ct,te,xe.width,xe.height,ge,xe.data):O.texSubImage2D(O.TEXTURE_2D,mt,Ct,te,At,gt,ge,en,xe);lt.pixelStorei(O.UNPACK_ROW_LENGTH,ln),lt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe),lt.pixelStorei(O.UNPACK_SKIP_PIXELS,Xi),lt.pixelStorei(O.UNPACK_SKIP_ROWS,nn),lt.pixelStorei(O.UNPACK_SKIP_IMAGES,Zo),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Rt),lt.unbindTexture()},this.initRenderTarget=function(S){zt.get(S).__webglFramebuffer===void 0&&Wt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Wt.setTextureCube(S,0):S.isData3DTexture?Wt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Wt.setTexture2DArray(S,0):Wt.setTexture2D(S,0),lt.unbindTexture()},this.resetState=function(){z=0,k=0,K=null,lt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Hf={type:"change"},Qh={type:"start"},Wf={type:"end"},ac=new Ai,Vf=new cn,Yg=Math.cos(70*jl.DEG2RAD),Ye=new I,gn=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6,Lo=class extends ho{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new yn,this._lastTargetPosition=new I,this._quat=new yn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hr,this._sphericalDelta=new hr,this._scale=1,this._panOffset=new I,this._rotateStart=new j,this._rotateEnd=new j,this._rotateDelta=new j,this._panStart=new j,this._panEnd=new j,this._panDelta=new j,this._dollyStart=new j,this._dollyEnd=new j,this._dollyDelta=new j,this._dollyDirection=new I,this._mouse=new j,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$g.bind(this),this._onPointerDown=Zg.bind(this),this._onPointerUp=Jg.bind(this),this._onContextMenu=i6.bind(this),this._onMouseWheel=jg.bind(this),this._onKeyDown=t6.bind(this),this._onTouchStart=e6.bind(this),this._onTouchMove=n6.bind(this),this._onMouseDown=Kg.bind(this),this._onMouseMove=Qg.bind(this),this._interceptControlDown=s6.bind(this),this._interceptControlUp=r6.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Hf),this.update(),this.state=pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ye.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new I(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ac.origin.copy(this.object.position),ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ac.direction))<Yg?this.object.lookAt(this.target):(Vf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ac.intersectPlane(Vf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(Hf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gn/60*this.autoRotateSpeed*t:gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new j,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Zg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $g(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Jg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wf),this.state=pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Kg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pe.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Qh)}function Qg(i){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jg(i){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(i.preventDefault(),this.dispatchEvent(Qh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wf))}function t6(i){this.enabled!==!1&&this._handleKeyDown(i)}function e6(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=pe.NONE;break}this._handleTouchStartRotate(i),this.state=pe.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=pe.NONE;break}this._handleTouchStartPan(i),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pe.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Qh)}function n6(i){switch(this._trackPointer(i),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pe.NONE}}function i6(i){this.enabled!==!1&&i.preventDefault()}function s6(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function r6(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},o6=new ss(-1,1,1,-1,0,1),jh=class extends Ve{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}},a6=new jh,ki=class{constructor(t){this._mesh=new ne(a6,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,o6)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var lc=class extends Tn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fi.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ki(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Do=class extends Tn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cc=class extends Tn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new j);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lc(xr),this.copyPass.material.blending=hi,this.timer=new lo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Do!==void 0&&(o instanceof Do?n=!0:o instanceof cc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new j);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uc=class extends Tn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Nt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Xf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var vr=class i extends Tn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new j(t.x,t.y):new j(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new He(r,o,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new He(r,o,{type:je,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new He(r,o,{type:je,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Xf;this.highPassUniforms=fi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new j(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fi.clone(xr.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new Mn,this._fsQuad=new ki(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new j(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new Be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new j(.5,.5)},direction:{value:new j(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};vr.BlurDirectionX=new j(1,0);vr.BlurDirectionY=new j(0,1);var No={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var dc=class extends Tn{constructor(){super(),this.isOutputPass=!0,this.uniforms=fi.clone(No.uniforms),this.material=new rr({name:No.name,uniforms:this.uniforms,vertexShader:No.vertexShader,fragmentShader:No.fragmentShader}),this._fsQuad=new ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===po?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===as?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function pi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=a;let h=0;for(let c=0;c<i.length;++c){let u=i[c],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=i[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=qf(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[c].length;++v)f.push(o[c][v][d]);let p=qf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function qf(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?dn:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new vn(o,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let v=c.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var l6=new Float64Array(1),l3=new Int32Array(l6.buffer);var fc=class extends oi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new $e;t.deleteAttribute("uv");let e=new Pi({side:We}),n=new Pi,s=new ao(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ne(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ri(t,n,6),a=new Oe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ne(t,yr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new ne(t,yr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let c=new ne(t,yr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new ne(t,yr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ne(t,yr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ne(t,yr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function yr(i){return new no({color:0,emissive:16777215,emissiveIntensity:i})}var Yf={p25:[[410,352,22,10],[442,352,4,10],[450,352,4,10],[468,352,20,6],[520,352,10,8],[564,352,8,8],[610,352,6,44],[642,352,24,8],[126,354,20,4],[202,354,46,4],[278,354,82,4],[390,354,20,4],[432,354,10,8],[446,354,4,8],[454,354,14,8],[488,354,2,4],[514,354,6,4],[530,354,4,6],[554,354,10,12],[572,354,18,6],[616,354,4,20],[638,354,4,6],[666,354,2,132],[274,356,4,148],[590,356,2,2],[126,358,6,40],[222,358,14,2],[272,358,2,144],[402,358,8,6],[468,358,2,72],[480,358,8,2],[516,358,4,2],[224,360,12,16],[652,360,14,4],[410,362,14,2],[462,362,6,10],[402,364,4,2],[658,364,8,124],[554,366,8,10],[222,368,2,6],[464,372,4,60],[616,374,2,42],[224,376,10,2],[556,376,6,38],[92,378,16,18],[462,380,2,52],[400,384,8,36],[612,396,4,20],[128,398,4,2],[126,402,6,58],[442,406,4,22],[454,406,8,34],[544,406,12,10],[590,406,4,8],[608,406,4,10],[340,408,60,6],[408,408,34,20],[446,408,8,22],[470,408,74,6],[562,408,28,6],[594,408,14,8],[618,408,40,6],[340,414,14,72],[532,414,12,2],[640,414,18,2],[534,416,6,2],[594,416,8,176],[648,416,10,2],[652,418,6,68],[404,420,4,172],[648,424,4,10],[408,428,32,2],[444,428,2,2],[408,430,14,4],[448,430,6,2],[452,432,2,4],[408,434,12,10],[456,440,6,152],[532,440,8,46],[648,440,4,10],[602,442,46,8],[408,444,10,76],[418,456,2,40],[454,456,2,38],[462,456,6,30],[468,458,2,28],[540,458,54,16],[128,460,2,2],[420,462,6,22],[450,462,4,24],[126,464,6,44],[278,464,2,18],[446,464,4,20],[426,468,20,14],[540,474,18,4],[578,474,16,4],[540,478,16,2],[580,478,14,2],[540,480,12,4],[582,480,12,2],[300,482,40,4],[426,482,10,2],[440,482,6,2],[584,482,10,4],[420,484,2,4],[540,484,2,20],[546,484,2,2],[302,486,50,2],[452,486,2,2],[462,486,2,6],[586,486,8,56],[654,486,4,2],[306,488,8,30],[542,488,4,16],[92,490,16,18],[132,492,92,14],[418,506,2,44],[128,508,2,2],[314,510,38,8],[462,510,6,32],[654,510,12,82],[352,512,2,80],[454,512,2,36],[468,512,2,28],[532,512,12,30],[584,512,2,30],[652,512,2,80],[666,512,2,78],[420,516,6,22],[446,516,8,22],[668,516,26,6],[308,518,20,2],[340,518,12,74],[426,518,4,20],[444,518,2,20],[694,518,2,4],[408,520,6,72],[416,520,2,72],[544,520,14,22],[576,520,8,22],[414,522,2,70],[430,522,14,12],[558,522,2,20],[668,522,24,4],[574,524,2,18],[560,526,6,16],[668,526,22,2],[566,528,8,14],[668,528,16,4],[274,532,4,162],[668,532,12,4],[272,534,2,158],[430,534,4,4],[436,534,8,2],[438,536,6,2],[668,536,6,6],[420,538,4,2],[448,538,6,2],[306,540,8,40],[420,540,2,2],[452,540,2,4],[532,542,8,48],[354,548,50,10],[128,550,2,24],[126,552,2,22],[130,552,2,22],[338,554,2,2],[354,558,12,34],[418,564,2,28],[454,566,2,26],[462,566,6,26],[468,568,2,22],[592,568,2,24],[420,570,2,22],[452,570,2,22],[422,572,2,20],[442,572,10,20],[314,574,26,6],[424,576,18,16],[306,580,6,10],[402,582,2,6],[602,582,2,10],[638,582,12,10],[366,584,16,6],[540,584,30,8],[626,584,12,8],[650,584,2,8],[308,590,4,2],[366,590,14,2],[534,590,6,2],[340,592,6,18],[128,600,2,88],[92,602,16,18],[126,602,2,86],[130,602,2,86],[214,626,16,20],[342,634,4,54],[340,636,2,52],[664,636,4,64],[132,638,82,8],[230,638,42,8],[346,638,106,8],[480,638,184,8],[478,640,2,4],[198,646,8,26],[242,646,6,6],[346,646,2,14],[362,646,8,42],[428,646,6,44],[492,646,6,14],[532,646,6,2],[542,646,20,2],[576,646,14,2],[636,646,8,36],[662,646,2,54],[554,648,8,4],[582,648,8,40],[242,652,4,2],[556,652,6,36],[498,654,2,6],[420,660,8,4],[426,664,2,24],[198,672,6,16],[554,672,2,16],[346,676,16,6],[518,676,10,14],[562,676,20,6],[644,676,18,6],[494,678,4,10],[516,678,2,12],[492,680,2,8],[498,680,14,10],[204,682,46,6],[270,682,2,6],[370,682,36,6],[434,682,14,6],[512,682,4,8],[528,682,26,6],[250,684,2,4],[406,684,2,4],[200,688,18,2],[342,688,2,2],[364,688,28,2],[434,688,8,2],[496,688,2,2],[528,688,20,2],[582,688,6,36],[92,692,48,18],[140,696,2,12],[128,710,2,2],[126,714,6,24],[274,714,4,12],[272,716,2,10],[232,718,40,8],[278,718,98,6],[398,718,88,6],[512,718,70,6],[588,718,78,6],[510,720,2,2],[666,720,2,24],[278,724,6,102],[302,724,70,2],[398,724,10,6],[426,724,18,2],[450,724,12,2],[466,724,18,2],[516,724,14,6],[564,724,2,2],[586,724,14,2],[618,724,48,2],[232,726,6,174],[304,726,68,4],[586,726,12,2],[636,726,30,4],[306,730,64,2],[400,730,8,120],[518,730,10,2],[638,730,28,2],[662,732,4,10],[128,738,2,2],[664,742,2,2],[126,764,6,24],[172,772,4,16],[168,774,4,14],[176,774,2,14],[132,776,36,12],[178,776,28,12],[276,782,2,22],[128,798,2,28],[238,798,20,4],[126,800,2,26],[130,800,2,26],[238,802,18,2],[398,816,2,20],[278,848,6,24],[132,850,14,18],[402,850,6,50],[130,852,2,16],[222,854,10,46],[390,854,12,46],[600,854,16,46],[616,858,2,32],[200,864,22,6],[238,864,40,8],[284,864,6,8],[664,864,2,6],[290,866,6,4],[312,866,38,4],[352,866,34,4],[424,866,34,4],[460,866,60,4],[522,866,26,4],[566,866,24,4],[594,866,6,4],[618,866,46,4],[666,866,2,4],[202,870,20,2],[318,870,2,2],[496,888,14,12],[510,890,2,10]],pA:[[188,96,18,52],[366,96,18,54],[474,96,20,18],[586,96,18,52],[764,96,18,50],[186,100,2,4],[494,100,2,2],[474,114,18,20],[186,128,2,8],[182,130,4,6],[258,130,32,6],[686,130,20,6],[90,132,22,22],[144,132,8,6],[206,132,52,6],[290,132,2,2],[298,132,62,6],[384,132,24,6],[492,132,24,6],[610,132,62,6],[680,132,6,6],[706,132,2,2],[710,132,54,6],[848,132,30,6],[296,134,2,4],[476,134,16,2],[516,134,2,2],[608,134,2,4],[878,134,2,20],[112,136,2,12],[258,136,2,2],[282,136,8,98],[480,136,8,28],[146,138,18,4],[856,138,22,14],[764,146,16,2],[586,148,16,2],[378,150,6,32],[858,152,20,2],[874,160,4,52],[480,164,6,170],[486,168,2,178],[384,174,2,14],[386,176,2,12],[240,180,30,6],[696,180,16,6],[270,182,2,4],[382,182,2,14],[712,182,2,8],[238,184,2,6],[714,184,16,6],[240,186,12,4],[730,186,2,4],[380,188,2,8],[378,190,2,6],[730,208,4,78],[728,210,2,6],[734,210,2,76],[478,214,2,80],[488,214,4,82],[90,216,6,14],[134,216,32,14],[874,216,4,14],[96,218,38,12],[166,218,40,10],[764,218,110,12],[878,218,2,10],[166,228,38,2],[132,230,18,2],[180,230,20,2],[280,230,2,2],[768,230,20,2],[820,230,18,2],[262,232,16,10],[380,232,2,10],[684,232,24,8],[278,234,2,10],[284,234,6,126],[378,234,2,10],[382,234,2,4],[280,236,2,8],[354,238,24,6],[590,238,22,6],[282,240,2,122],[588,240,2,4],[684,240,18,2],[264,242,2,2],[684,242,6,2],[380,246,2,34],[726,246,4,6],[378,248,2,32],[382,248,2,32],[724,248,2,4],[728,252,2,34],[90,258,4,54],[874,258,4,54],[94,260,2,54],[878,260,2,54],[278,262,4,6],[276,264,2,4],[332,268,16,18],[622,268,16,16],[330,270,2,16],[348,270,2,16],[614,270,8,14],[638,270,4,14],[680,270,6,14],[290,272,40,14],[350,272,4,14],[612,272,2,12],[642,272,38,12],[614,284,2,2],[900,290,4,24],[896,292,4,22],[52,294,38,18],[96,294,10,20],[864,294,10,20],[880,294,16,20],[904,294,12,18],[488,296,2,16],[764,296,4,34],[768,298,2,32],[818,298,2,10],[816,300,2,8],[820,300,2,10],[862,300,2,12],[106,304,2,8],[154,304,26,8],[790,304,26,4],[822,304,2,4],[848,304,14,4],[150,306,4,6],[612,306,6,20],[240,308,4,12],[712,308,6,12],[790,308,24,2],[848,308,4,4],[858,308,4,2],[238,310,2,6],[244,310,14,10],[270,310,12,8],[618,310,2,14],[684,310,16,8],[718,310,14,8],[790,310,22,2],[56,312,34,2],[162,312,16,2],[232,312,6,4],[258,312,12,6],[682,312,2,6],[700,312,12,6],[732,312,2,4],[790,312,18,2],[904,312,10,2],[790,314,8,2],[258,318,2,2],[686,318,6,2],[718,318,12,2],[92,322,4,46],[874,322,4,46],[90,324,2,44],[878,324,2,24],[290,326,8,6],[614,326,4,2],[290,332,2,2],[482,334,4,12],[466,336,6,4],[498,336,6,4],[472,338,10,8],[488,338,10,8],[470,340,2,22],[498,340,4,22],[466,344,4,4],[240,346,42,6],[472,346,6,2],[492,346,6,2],[684,346,48,6],[234,348,6,6],[350,348,6,16],[472,348,4,14],[494,348,4,14],[682,348,2,2],[732,348,2,4],[612,350,6,8],[240,352,2,2],[264,352,4,2],[476,352,4,10],[698,352,4,2],[714,352,6,2],[730,352,2,2],[768,356,2,62],[192,358,14,60],[290,358,12,4],[328,358,22,4],[390,358,80,4],[480,358,14,4],[502,358,62,4],[614,358,48,4],[764,358,4,58],[770,358,8,58],[878,358,2,10],[284,360,4,2],[356,360,2,4],[336,362,14,2],[650,362,14,2],[654,364,10,6],[168,368,4,22],[794,368,10,8],[166,370,2,6],[804,370,2,6],[164,372,2,4],[172,372,6,18],[792,372,2,14],[794,376,8,10],[164,378,4,12],[162,380,2,10],[802,380,8,6],[52,382,18,18],[898,382,18,18],[70,384,2,14],[94,384,68,6],[178,384,14,6],[812,386,28,6],[94,390,10,2],[130,390,28,2],[94,392,6,4],[94,396,4,2],[650,396,4,202],[648,398,2,198],[654,398,2,200],[92,400,2,54],[874,400,4,94],[90,402,2,50],[94,402,2,50],[878,402,2,88],[312,410,44,8],[380,410,68,18],[518,410,130,14],[656,410,2,10],[310,412,2,4],[378,412,2,146],[448,412,2,22],[516,412,2,10],[686,412,4,88],[356,416,2,6],[690,416,2,174],[766,416,2,2],[770,416,6,2],[314,418,42,6],[314,424,14,12],[564,424,42,6],[618,424,30,4],[684,424,2,30],[376,428,2,10],[380,428,26,4],[412,428,36,2],[620,428,28,2],[424,430,24,2],[564,430,38,2],[624,430,24,2],[380,432,18,2],[432,432,16,2],[566,432,2,2],[582,432,18,4],[626,432,22,2],[380,434,16,24],[434,434,8,2],[628,434,20,4],[314,436,12,156],[436,436,6,6],[582,436,16,2],[582,438,14,4],[630,438,18,30],[628,440,2,26],[376,442,2,116],[438,442,4,2],[582,442,12,12],[518,444,6,46],[516,446,2,42],[524,446,2,64],[566,446,4,6],[578,446,4,6],[594,446,34,8],[374,448,2,110],[564,448,2,4],[570,448,8,4],[326,452,2,10],[582,454,8,138],[620,454,8,2],[90,456,6,36],[372,456,2,66],[624,456,4,4],[380,458,12,134],[442,458,6,30],[448,460,2,28],[526,460,56,20],[626,460,2,4],[392,462,2,42],[684,462,2,8],[394,466,4,20],[632,468,16,14],[398,470,44,10],[326,474,2,2],[326,480,2,4],[398,480,4,2],[408,480,34,2],[526,480,2,2],[432,482,10,4],[636,482,12,2],[638,484,10,28],[278,486,6,4],[304,486,4,10],[434,486,8,2],[684,486,2,44],[284,488,20,8],[308,488,6,10],[326,488,2,4],[436,488,6,6],[656,488,28,10],[282,490,2,40],[526,490,4,20],[60,492,34,20],[394,492,2,12],[898,492,18,18],[52,494,8,16],[438,494,4,2],[812,494,56,16],[876,494,22,12],[94,496,126,12],[284,496,14,2],[326,496,2,2],[636,496,2,2],[750,496,62,12],[868,496,8,14],[220,498,58,6],[284,498,12,16],[310,498,4,2],[656,498,6,2],[670,498,14,2],[692,498,58,8],[278,500,2,2],[312,500,2,10],[656,500,4,14],[672,500,12,8],[636,502,2,4],[220,504,52,2],[686,504,4,86],[660,506,2,8],[876,506,6,2],[94,508,82,2],[662,508,4,10],[674,508,10,6],[800,508,12,2],[876,508,4,2],[54,510,6,2],[170,510,2,2],[666,510,4,8],[874,510,4,92],[898,510,16,2],[90,512,6,88],[280,512,2,6],[442,512,6,32],[640,512,8,30],[670,512,4,6],[278,514,2,4],[448,514,2,28],[518,514,8,78],[284,516,6,14],[308,516,6,12],[392,516,2,38],[516,516,2,76],[638,516,2,10],[656,516,6,14],[680,516,4,14],[326,518,2,2],[394,518,4,26],[572,520,10,6],[678,520,2,8],[408,522,16,14],[526,522,4,6],[398,524,10,12],[424,524,18,12],[574,526,8,4],[526,528,2,16],[528,534,54,10],[372,536,2,22],[398,536,6,2],[428,536,14,4],[398,538,4,2],[434,540,8,2],[436,542,6,10],[642,542,6,50],[394,544,2,10],[632,548,10,4],[326,550,46,8],[438,552,4,2],[636,552,6,12],[684,554,2,10],[326,558,18,6],[326,564,14,28],[638,564,4,6],[442,568,8,24],[392,570,2,22],[394,574,2,18],[340,578,6,14],[346,580,10,12],[396,580,46,12],[526,580,30,12],[614,580,28,12],[378,582,2,10],[590,582,2,10],[356,584,2,8],[578,584,4,8],[692,584,8,6],[204,586,12,60],[310,586,4,6],[656,586,2,6],[680,586,6,4],[700,586,6,4],[752,586,14,60],[556,588,2,2],[312,592,10,2],[314,594,8,2],[314,596,6,2],[908,598,6,22],[56,602,14,20],[900,602,8,18],[914,602,2,18],[52,604,4,16],[898,604,2,16],[92,614,112,4],[786,616,30,6],[122,618,18,6],[158,618,10,6],[170,618,10,4],[784,618,2,4],[54,620,2,2],[650,620,2,36],[904,620,8,2],[172,622,8,2],[316,622,4,18],[648,622,2,18],[652,622,2,34],[786,622,8,2],[800,622,14,2],[122,624,16,2],[160,624,8,2],[786,624,4,2],[800,624,8,2],[246,632,18,8],[654,632,4,8],[92,634,2,48],[264,634,52,6],[658,634,2,6],[662,634,10,6],[702,634,4,6],[710,634,14,6],[90,636,2,46],[94,636,2,46],[660,636,2,4],[672,636,30,4],[706,636,4,4],[874,636,4,26],[452,638,24,6],[572,638,18,6],[626,638,14,8],[324,640,4,12],[338,640,84,6],[540,640,6,6],[568,640,4,6],[640,640,2,12],[318,644,6,10],[328,644,10,8],[450,644,6,4],[462,644,6,2],[528,644,12,6],[546,644,22,6],[642,644,8,8],[338,646,2,8],[342,646,56,2],[416,646,6,34],[544,646,2,10],[568,646,2,6],[630,646,10,4],[654,646,2,10],[342,648,14,2],[360,648,20,6],[422,648,2,26],[624,648,6,4],[342,650,12,2],[530,650,8,2],[546,650,10,2],[562,650,6,2],[634,650,6,2],[324,652,2,2],[332,652,6,2],[342,652,10,4],[546,652,8,2],[646,652,4,2],[334,654,4,2],[360,654,12,2],[546,654,4,2],[648,654,2,2],[344,656,6,2],[362,656,10,4],[344,658,4,2],[754,668,4,38],[752,670,2,36],[210,672,8,18],[476,676,34,6],[750,676,2,8],[510,678,2,52],[748,678,2,4],[512,680,4,10],[498,682,12,50],[624,688,6,60],[212,690,6,14],[876,690,2,20],[908,690,4,20],[52,692,54,16],[864,692,12,18],[878,692,30,18],[912,692,4,28],[210,694,2,10],[106,698,104,6],[758,698,106,6],[338,700,4,166],[106,704,2,4],[136,704,26,2],[814,704,16,2],[862,704,2,6],[54,708,52,2],[62,710,34,4],[882,710,26,4],[910,710,2,10],[72,714,24,2],[882,714,14,2],[78,716,18,2],[882,716,12,2],[80,718,16,8],[246,718,4,6],[276,718,62,14],[342,718,2,14],[462,718,4,14],[630,718,64,14],[882,718,10,4],[250,720,2,10],[274,720,2,10],[344,720,2,12],[694,720,2,10],[74,722,6,4],[882,722,8,2],[252,724,22,6],[696,724,2,6],[882,724,6,20],[82,726,14,4],[454,726,8,6],[466,726,4,4],[492,726,6,4],[532,726,40,4],[698,726,2,2],[418,728,6,10],[84,730,12,2],[466,730,2,2],[494,730,4,2],[534,730,34,2],[90,732,6,30],[336,732,2,12],[680,732,14,2],[888,732,2,12],[684,734,10,2],[686,736,2,2],[86,738,4,4],[418,738,4,28],[890,740,8,4],[342,744,4,4],[422,744,2,18],[874,744,6,84],[626,748,2,2],[534,762,4,104],[532,764,2,44],[538,764,2,102],[248,768,36,6],[306,768,32,6],[626,768,40,6],[686,768,38,4],[342,772,2,8],[686,772,36,2],[90,774,128,14],[250,774,20,2],[336,774,2,2],[344,774,2,4],[704,774,16,2],[752,774,122,14],[626,778,2,78],[624,780,2,76],[628,780,2,76],[342,782,2,6],[336,786,2,12],[90,788,6,80],[212,788,4,2],[754,788,2,2],[246,802,6,4],[342,802,4,46],[336,804,2,38],[346,804,2,42],[248,806,4,14],[252,808,2,26],[540,808,2,20],[714,808,6,20],[720,812,4,6],[230,814,18,4],[532,814,2,54],[724,814,44,4],[722,818,42,2],[250,820,2,14],[248,824,2,10],[246,826,2,4],[716,828,2,2],[874,828,4,8],[96,848,14,20],[858,848,22,20],[188,852,18,48],[366,852,18,48],[588,852,16,48],[764,852,6,48],[342,854,2,8],[586,854,2,46],[770,854,12,46],[344,856,2,4],[110,862,58,6],[212,862,36,6],[716,862,48,6],[800,862,58,6],[168,864,20,4],[210,864,2,28],[254,864,32,6],[342,864,24,4],[384,864,64,6],[458,864,24,6],[494,864,38,6],[540,864,46,6],[604,864,18,6],[634,864,24,6],[714,864,2,4],[782,864,18,4],[456,866,2,2],[482,866,2,2],[492,866,2,2],[622,866,2,2],[632,866,2,2],[658,866,2,2],[186,868,2,6],[206,868,4,24],[212,868,10,12],[228,868,4,4],[344,868,22,2],[762,868,2,30],[782,868,8,2],[858,868,20,2],[222,872,4,4],[222,876,2,4],[212,880,8,4],[212,884,6,4],[212,888,4,4],[474,888,18,12],[206,892,2,4]],pB:[[188,96,18,52],[366,96,16,54],[586,96,18,52],[764,96,18,50],[382,98,2,98],[476,98,14,14],[474,104,2,8],[258,130,32,6],[686,130,20,6],[782,130,6,6],[90,132,22,22],[186,132,2,4],[206,132,52,6],[290,132,2,2],[298,132,62,6],[384,132,12,6],[482,132,6,32],[610,132,62,6],[680,132,6,6],[706,132,2,2],[710,132,54,6],[788,132,6,6],[846,132,34,6],[296,134,2,4],[396,134,2,2],[608,134,2,4],[112,136,2,12],[258,136,2,2],[282,136,8,98],[480,138,2,196],[856,138,24,14],[764,146,16,2],[586,148,16,2],[378,150,4,32],[858,152,22,2],[874,160,4,52],[482,164,4,182],[486,168,2,178],[384,174,2,14],[386,176,2,12],[92,180,2,32],[240,180,30,6],[696,180,16,6],[90,182,2,28],[94,182,2,28],[270,182,2,4],[712,182,2,8],[238,184,2,6],[714,184,16,6],[240,186,12,4],[730,186,2,4],[380,188,2,8],[378,190,2,6],[730,208,4,78],[728,210,2,6],[734,210,2,76],[478,214,2,80],[488,214,4,82],[90,216,6,14],[134,216,32,14],[874,216,4,14],[96,218,38,12],[166,218,40,10],[764,218,110,12],[878,218,2,10],[166,228,38,2],[132,230,18,2],[180,230,20,2],[280,230,2,2],[768,230,20,2],[820,230,18,2],[262,232,16,10],[380,232,2,10],[684,232,24,8],[278,234,2,10],[284,234,6,126],[378,234,2,10],[382,234,2,4],[280,236,2,8],[354,238,24,6],[590,238,22,6],[282,240,2,122],[588,240,2,4],[684,240,18,2],[264,242,2,2],[684,242,6,2],[380,246,2,34],[726,246,4,6],[378,248,2,32],[382,248,2,32],[724,248,2,4],[728,252,2,34],[90,258,4,54],[874,258,4,54],[82,260,8,6],[94,260,2,54],[878,260,2,54],[278,262,4,6],[276,264,2,4],[86,266,4,48],[80,268,6,46],[332,268,16,18],[622,268,16,16],[76,270,4,44],[330,270,2,16],[348,270,2,16],[614,270,8,14],[638,270,4,14],[680,270,6,14],[290,272,40,14],[350,272,4,14],[612,272,2,12],[642,272,38,12],[70,278,6,36],[68,280,2,34],[614,284,2,2],[62,286,6,28],[60,288,2,26],[900,290,4,24],[56,292,4,22],[896,292,4,22],[52,294,4,18],[96,294,10,20],[864,294,10,20],[880,294,16,20],[904,294,12,18],[488,296,2,16],[764,296,4,34],[768,298,2,32],[818,298,2,10],[816,300,2,8],[820,300,2,10],[862,300,2,12],[106,304,2,8],[154,304,26,8],[790,304,26,4],[822,304,2,4],[848,304,14,4],[150,306,4,6],[612,306,6,20],[240,308,4,12],[712,308,6,12],[790,308,24,2],[848,308,4,4],[858,308,4,2],[238,310,2,6],[244,310,14,10],[270,310,12,8],[618,310,2,14],[684,310,16,8],[718,310,14,8],[790,310,22,2],[162,312,16,2],[232,312,6,4],[258,312,12,6],[682,312,2,6],[700,312,12,6],[732,312,2,4],[790,312,18,2],[904,312,10,2],[790,314,8,2],[258,318,2,2],[686,318,6,2],[718,318,12,2],[92,322,4,46],[874,322,4,46],[90,324,2,44],[878,324,2,24],[290,326,8,6],[614,326,4,2],[290,332,2,2],[466,336,6,4],[498,336,6,4],[472,338,10,8],[488,338,10,8],[470,340,2,22],[498,340,4,22],[466,344,4,4],[240,346,42,6],[472,346,6,2],[492,346,6,2],[684,346,48,6],[234,348,6,6],[350,348,6,16],[472,348,4,14],[494,348,4,14],[682,348,2,2],[732,348,2,4],[612,350,6,8],[240,352,2,2],[264,352,4,2],[476,352,4,10],[698,352,4,2],[714,352,6,2],[730,352,2,2],[768,356,2,62],[192,358,14,60],[290,358,12,4],[328,358,22,4],[390,358,80,4],[480,358,14,4],[502,358,62,4],[614,358,48,4],[764,358,4,58],[770,358,8,58],[878,358,2,10],[284,360,4,2],[356,360,2,4],[336,362,14,2],[650,362,14,2],[654,364,10,6],[168,368,4,22],[794,368,10,8],[166,370,2,6],[804,370,2,6],[164,372,2,4],[172,372,6,18],[792,372,2,14],[794,376,8,10],[164,378,4,12],[162,380,2,10],[802,380,8,6],[52,382,18,18],[898,382,18,18],[70,384,2,14],[94,384,68,6],[178,384,14,6],[812,386,28,6],[94,390,10,2],[130,390,28,2],[94,392,6,4],[94,396,4,2],[650,396,4,202],[648,398,2,198],[654,398,2,200],[92,400,2,54],[874,400,4,94],[90,402,2,50],[94,402,2,50],[878,402,2,88],[312,410,44,8],[380,410,68,18],[518,410,130,14],[656,410,2,10],[310,412,2,4],[378,412,2,146],[448,412,2,22],[516,412,2,10],[686,412,4,88],[356,416,2,6],[690,416,2,174],[766,416,2,2],[770,416,6,2],[314,418,42,6],[314,424,14,12],[564,424,42,6],[618,424,30,4],[684,424,2,30],[376,428,2,10],[380,428,24,4],[422,428,26,2],[620,428,28,2],[426,430,22,2],[564,430,38,2],[624,430,24,2],[380,432,18,4],[432,432,16,2],[566,432,2,2],[582,432,18,4],[626,432,22,2],[432,434,10,2],[628,434,20,4],[314,436,12,156],[380,436,16,10],[434,436,8,4],[582,436,16,2],[582,438,14,4],[630,438,18,30],[436,440,6,6],[628,440,2,26],[376,442,2,116],[582,442,12,12],[518,444,6,46],[380,446,12,146],[438,446,4,146],[516,446,2,42],[524,446,2,58],[566,446,4,6],[578,446,4,6],[594,446,34,8],[374,448,2,110],[564,448,2,4],[570,448,8,4],[392,450,2,50],[326,452,2,10],[394,452,2,6],[436,454,2,46],[582,454,8,138],[620,454,8,2],[90,456,6,36],[372,456,2,66],[624,456,4,4],[442,458,6,30],[434,460,2,30],[448,460,2,28],[526,460,56,14],[626,460,2,4],[394,462,4,26],[684,462,2,8],[398,464,2,22],[432,464,2,24],[400,466,2,16],[428,466,4,20],[402,468,2,14],[632,468,16,14],[404,470,24,12],[326,474,2,2],[526,474,32,2],[562,474,20,2],[526,476,10,4],[566,476,16,2],[572,478,10,2],[326,480,2,4],[526,480,2,2],[636,482,12,2],[638,484,10,28],[278,486,6,4],[304,486,4,10],[684,486,2,44],[284,488,20,8],[308,488,6,10],[326,488,2,4],[656,488,28,10],[282,490,2,40],[526,490,2,16],[56,492,38,18],[394,492,2,8],[898,492,16,18],[52,494,4,16],[528,494,2,10],[812,494,56,16],[876,494,22,12],[914,494,2,16],[94,496,126,12],[284,496,14,2],[326,496,2,2],[636,496,2,2],[750,496,62,12],[868,496,8,14],[220,498,58,6],[284,498,12,16],[310,498,4,2],[656,498,6,2],[670,498,14,2],[692,498,58,8],[278,500,2,2],[312,500,2,10],[656,500,4,14],[672,500,12,8],[636,502,2,4],[220,504,52,2],[436,504,2,50],[686,504,4,86],[660,506,2,8],[876,506,6,2],[94,508,82,2],[662,508,4,10],[674,508,10,6],[800,508,12,2],[876,508,4,2],[54,510,38,2],[170,510,2,2],[666,510,4,8],[874,510,4,92],[280,512,2,6],[434,512,2,36],[442,512,6,32],[640,512,8,30],[670,512,4,6],[278,514,2,4],[392,514,2,40],[448,514,2,28],[518,514,8,78],[284,516,6,14],[308,516,6,12],[394,516,4,28],[516,516,2,76],[638,516,2,10],[656,516,6,14],[680,516,4,14],[326,518,2,2],[398,518,2,22],[430,518,4,22],[400,520,2,20],[574,520,8,10],[678,520,2,8],[408,522,16,14],[428,522,2,18],[526,522,2,22],[402,524,6,12],[424,524,4,12],[528,528,2,16],[530,534,52,10],[372,536,2,22],[402,536,2,4],[426,536,2,4],[432,540,2,4],[642,542,6,50],[394,544,2,6],[632,548,10,4],[326,550,46,8],[636,552,6,12],[684,554,2,10],[326,558,18,6],[326,564,14,28],[392,564,2,28],[436,564,2,28],[638,564,4,6],[434,568,2,24],[442,568,8,24],[394,570,2,22],[396,572,4,20],[430,572,4,20],[428,576,2,16],[340,578,6,14],[400,578,4,14],[426,578,2,14],[346,580,10,12],[404,580,22,12],[526,580,30,12],[614,580,28,12],[378,582,2,10],[590,582,2,10],[356,584,2,8],[578,584,4,8],[692,584,8,6],[204,586,12,60],[310,586,4,6],[656,586,2,6],[680,586,6,4],[700,586,6,4],[752,586,14,60],[556,588,2,2],[312,592,10,2],[314,594,8,2],[314,596,6,2],[54,604,18,18],[898,604,18,16],[92,614,112,4],[786,616,30,6],[122,618,18,6],[158,618,10,6],[170,618,10,4],[784,618,2,4],[650,620,2,36],[898,620,16,2],[172,622,8,2],[316,622,4,18],[648,622,2,18],[652,622,2,34],[786,622,8,2],[800,622,14,2],[122,624,16,2],[160,624,8,2],[786,624,4,2],[800,624,8,2],[246,632,18,8],[654,632,4,8],[92,634,2,48],[264,634,52,6],[658,634,2,6],[662,634,10,6],[702,634,4,6],[710,634,14,6],[90,636,2,46],[94,636,2,46],[660,636,2,4],[672,636,30,4],[706,636,4,4],[874,636,4,26],[452,638,24,6],[572,638,18,6],[626,638,14,8],[324,640,4,12],[338,640,84,6],[540,640,6,6],[568,640,4,6],[640,640,2,12],[318,644,6,10],[328,644,10,8],[450,644,6,4],[462,644,6,2],[528,644,12,6],[546,644,22,6],[642,644,8,8],[338,646,2,8],[342,646,56,2],[416,646,6,34],[544,646,2,10],[568,646,2,6],[630,646,10,4],[654,646,2,10],[342,648,14,2],[360,648,20,6],[422,648,2,26],[624,648,6,4],[342,650,12,2],[530,650,8,2],[546,650,10,2],[562,650,6,2],[634,650,6,2],[324,652,2,2],[332,652,6,2],[342,652,10,4],[546,652,8,2],[646,652,4,2],[334,654,4,2],[360,654,12,2],[546,654,4,2],[648,654,2,2],[344,656,6,2],[362,656,10,4],[344,658,4,2],[754,668,4,38],[752,670,2,36],[210,672,8,18],[476,676,34,6],[750,676,2,8],[510,678,2,52],[748,678,2,4],[512,680,4,10],[498,682,12,50],[624,688,6,60],[56,690,34,20],[212,690,6,14],[876,690,38,20],[52,692,4,16],[90,692,16,18],[864,692,12,18],[914,692,2,28],[210,694,2,10],[106,698,104,6],[758,698,106,6],[338,700,4,166],[106,704,2,4],[136,704,26,2],[814,704,16,2],[862,704,2,6],[54,708,2,2],[62,710,34,4],[882,710,26,4],[910,710,4,10],[72,714,24,2],[882,714,14,2],[78,716,18,2],[882,716,12,2],[80,718,16,8],[246,718,4,6],[276,718,62,14],[342,718,2,14],[462,718,4,14],[630,718,64,14],[882,718,10,4],[250,720,2,10],[274,720,2,10],[344,720,2,12],[694,720,2,10],[74,722,6,4],[882,722,8,2],[252,724,22,6],[696,724,2,6],[882,724,6,16],[82,726,14,4],[454,726,8,6],[466,726,4,4],[492,726,6,4],[532,726,40,4],[698,726,2,2],[418,728,6,10],[84,730,12,2],[466,730,2,2],[494,730,4,2],[534,730,34,2],[90,732,6,30],[336,732,2,12],[680,732,14,2],[888,732,2,6],[684,734,10,2],[686,736,2,2],[418,738,4,28],[342,744,4,4],[422,744,2,18],[874,744,6,18],[626,748,2,2],[534,762,4,104],[874,762,4,4],[532,764,2,44],[538,764,2,102],[248,768,36,6],[306,768,32,6],[626,768,40,6],[686,768,38,4],[342,772,2,8],[686,772,36,2],[90,774,128,14],[250,774,20,2],[336,774,2,2],[344,774,2,4],[704,774,16,2],[752,774,126,14],[878,776,2,10],[626,778,2,78],[624,780,2,76],[628,780,2,76],[342,782,2,6],[336,786,2,12],[90,788,6,80],[212,788,4,2],[754,788,2,2],[874,788,4,28],[246,802,6,4],[342,802,4,46],[336,804,2,38],[346,804,2,42],[248,806,4,14],[252,808,2,26],[540,808,2,20],[714,808,6,20],[878,808,2,4],[720,812,4,6],[230,814,18,4],[532,814,2,54],[724,814,44,4],[722,818,42,2],[250,820,2,14],[248,824,2,10],[246,826,2,4],[716,828,2,2],[96,848,14,20],[858,848,22,18],[188,852,18,48],[366,852,18,48],[588,852,16,48],[764,852,6,48],[342,854,2,8],[586,854,2,46],[770,854,12,44],[344,856,2,4],[110,862,58,6],[212,862,36,6],[716,862,48,6],[800,862,58,6],[168,864,20,4],[210,864,2,28],[254,864,32,6],[342,864,24,4],[384,864,64,6],[458,864,24,6],[494,864,38,6],[540,864,46,6],[604,864,18,6],[634,864,24,6],[714,864,2,4],[782,864,18,4],[456,866,2,2],[482,866,2,2],[492,866,2,2],[622,866,2,2],[632,866,2,2],[658,866,2,2],[858,866,20,2],[94,868,14,2],[206,868,4,24],[212,868,10,12],[228,868,4,4],[344,868,22,2],[762,868,2,30],[222,872,4,4],[222,876,2,4],[212,880,8,4],[212,884,6,4],[212,888,4,4],[476,890,16,10],[206,892,2,4],[770,898,10,2]],pC:[[188,96,18,50],[366,96,16,54],[584,96,18,52],[762,96,18,50],[364,98,2,50],[382,98,2,140],[476,98,14,14],[260,130,8,6],[274,130,14,6],[90,132,22,22],[186,132,2,14],[206,132,54,6],[268,132,2,2],[296,132,62,6],[384,132,12,6],[480,132,6,6],[610,132,60,6],[710,132,52,6],[858,132,20,22],[88,134,2,18],[358,134,2,2],[608,134,2,4],[670,134,2,2],[708,134,2,2],[780,134,2,4],[856,134,2,20],[112,136,2,12],[260,136,4,2],[276,136,12,2],[486,136,2,198],[282,138,6,184],[482,138,4,208],[288,142,2,70],[480,142,2,12],[188,146,16,2],[764,146,16,2],[586,148,16,2],[378,150,4,90],[290,152,2,4],[92,158,2,54],[480,158,2,16],[90,160,2,50],[94,160,2,50],[872,160,6,70],[384,174,2,14],[480,178,2,8],[252,180,8,6],[260,182,2,4],[238,184,14,6],[682,184,4,30],[280,186,2,8],[480,200,2,94],[478,214,2,80],[488,214,2,100],[90,216,4,14],[132,216,34,14],[94,218,38,12],[166,218,40,8],[762,218,110,10],[88,220,2,8],[166,226,38,4],[764,228,108,2],[130,230,20,2],[180,230,20,2],[768,230,20,2],[818,230,20,2],[262,232,20,10],[684,232,22,8],[872,232,6,24],[352,238,24,6],[586,238,4,34],[376,240,2,4],[584,240,2,32],[684,240,12,2],[700,240,4,2],[276,242,6,2],[684,242,6,2],[378,244,6,38],[682,244,4,10],[90,258,4,56],[874,258,4,54],[82,260,8,6],[872,260,2,12],[80,262,2,2],[878,262,2,4],[682,264,4,98],[84,266,6,46],[80,268,4,44],[330,268,12,18],[346,268,4,18],[618,268,20,16],[76,270,4,42],[342,270,4,16],[350,270,2,14],[612,270,6,14],[638,270,4,14],[680,270,2,14],[288,272,42,14],[352,272,2,8],[642,272,38,12],[878,274,2,8],[72,280,4,32],[70,282,2,30],[60,286,4,26],[68,286,2,26],[64,288,4,24],[490,290,2,4],[898,290,4,22],[56,292,4,20],[896,292,2,20],[902,292,2,20],[52,294,4,16],[94,294,12,20],[864,294,10,20],[878,294,18,18],[904,294,12,16],[862,300,2,12],[132,304,46,4],[790,304,34,4],[844,304,18,4],[612,306,6,20],[146,308,32,2],[712,308,6,12],[726,308,2,12],[790,308,26,2],[846,308,16,2],[54,310,2,2],[148,310,30,2],[236,310,20,8],[270,310,12,8],[686,310,12,8],[710,310,2,8],[718,310,8,10],[728,310,4,8],[790,310,24,2],[848,310,14,2],[904,310,10,2],[162,312,16,2],[234,312,2,6],[256,312,14,6],[698,312,12,6],[732,312,4,6],[790,312,14,2],[168,314,10,2],[736,314,2,2],[790,314,12,2],[872,316,4,40],[240,318,20,2],[280,318,2,12],[686,318,6,2],[90,322,4,110],[282,322,4,40],[680,322,2,12],[876,322,2,34],[94,324,2,82],[286,326,10,6],[614,326,2,2],[296,328,2,2],[672,328,8,4],[286,332,6,2],[676,332,4,2],[286,334,4,2],[480,334,2,10],[286,336,2,26],[466,336,4,26],[470,338,10,6],[486,338,12,8],[232,342,6,20],[470,344,8,2],[238,346,44,6],[470,346,6,16],[492,346,6,16],[686,346,42,6],[728,348,2,2],[238,352,2,2],[476,352,2,10],[612,352,4,10],[710,352,4,2],[766,356,4,62],[192,358,12,60],[292,358,14,4],[338,358,16,6],[388,358,78,4],[478,358,14,4],[498,358,82,4],[616,358,40,4],[662,358,10,4],[680,358,2,4],[764,358,2,60],[770,358,6,60],[314,360,6,4],[354,360,4,4],[300,362,14,6],[648,362,22,2],[314,364,4,4],[652,364,18,4],[166,368,4,12],[300,368,10,2],[654,368,16,2],[776,368,2,42],[794,368,12,8],[170,370,2,20],[806,370,2,2],[790,372,4,14],[172,374,2,16],[162,376,4,14],[794,376,8,10],[160,378,2,12],[874,378,4,10],[168,380,2,10],[802,380,8,6],[872,380,2,4],[54,382,16,18],[88,382,2,16],[190,382,2,28],[898,382,16,18],[52,384,2,16],[96,384,64,6],[166,384,2,6],[174,384,16,6],[878,384,2,4],[914,384,2,16],[812,386,24,6],[860,386,14,6],[836,388,2,4],[96,390,12,2],[130,390,28,2],[96,392,2,4],[866,392,4,2],[648,396,6,202],[654,398,2,198],[874,398,4,158],[872,400,2,6],[310,410,44,8],[378,410,70,12],[518,410,130,14],[354,412,2,12],[516,412,2,10],[656,412,2,6],[278,414,6,24],[682,416,6,6],[312,418,42,6],[376,418,2,4],[380,422,68,6],[684,422,4,68],[312,424,14,86],[564,424,40,6],[614,424,34,4],[380,428,24,4],[424,428,24,4],[618,428,30,2],[564,430,36,2],[622,430,26,2],[380,432,18,4],[432,432,16,2],[564,432,4,2],[582,432,18,2],[626,432,22,2],[376,434,4,6],[432,434,10,4],[582,434,16,2],[628,434,20,32],[380,436,14,74],[582,436,14,4],[434,438,8,2],[436,440,6,152],[582,440,12,14],[376,442,4,116],[518,444,6,46],[374,446,2,112],[516,446,2,42],[564,446,4,6],[576,446,6,6],[594,446,34,8],[568,448,8,4],[372,450,2,78],[582,454,8,8],[618,454,10,2],[872,454,2,12],[622,456,6,2],[278,458,6,22],[442,458,6,30],[624,458,4,4],[432,460,4,28],[524,460,58,16],[394,462,2,26],[582,462,6,130],[626,462,2,2],[396,464,4,22],[430,464,2,22],[428,466,2,20],[630,466,18,4],[400,468,2,14],[426,468,2,14],[402,470,24,12],[632,470,16,6],[370,476,2,2],[524,476,12,2],[566,476,16,2],[634,476,14,6],[352,478,2,42],[524,478,2,10],[530,478,4,2],[572,478,10,2],[350,480,2,38],[354,480,2,38],[580,480,2,64],[872,480,2,10],[640,482,8,110],[278,486,6,10],[638,486,2,42],[90,488,4,34],[284,488,28,8],[434,488,2,2],[636,488,2,4],[656,488,28,10],[684,490,2,24],[56,492,34,20],[896,492,18,14],[52,494,4,16],[144,494,6,16],[154,494,4,16],[806,494,60,16],[878,494,18,12],[914,494,2,16],[94,496,50,14],[150,496,4,14],[158,496,62,12],[282,496,16,2],[310,496,2,4],[750,496,56,12],[866,496,8,14],[220,498,54,6],[282,498,14,2],[656,498,4,16],[670,498,14,4],[700,498,50,8],[274,500,20,4],[698,500,2,6],[636,502,2,4],[672,502,12,12],[220,504,48,2],[278,504,18,6],[660,506,2,8],[748,506,2,2],[878,506,2,2],[898,506,16,4],[158,508,16,2],[662,508,4,6],[670,508,2,6],[800,508,6,2],[54,510,2,2],[278,510,16,4],[312,510,10,62],[380,510,12,82],[666,510,4,4],[872,510,2,46],[94,512,2,10],[322,512,4,80],[442,512,6,32],[278,514,6,76],[392,514,2,50],[432,514,4,32],[516,514,10,34],[284,516,4,14],[308,516,4,12],[394,516,2,28],[656,516,4,14],[678,516,6,14],[288,518,2,12],[306,518,2,6],[396,518,4,22],[430,518,2,22],[660,518,2,4],[684,518,4,72],[428,520,2,20],[574,520,6,10],[408,522,16,14],[400,524,8,12],[424,524,4,14],[526,524,2,4],[682,530,2,12],[372,532,2,26],[638,532,2,2],[526,534,54,10],[400,536,4,2],[400,538,2,2],[426,538,2,2],[396,540,2,2],[434,546,2,4],[516,548,8,44],[634,548,6,6],[326,550,46,8],[636,554,4,12],[874,556,2,2],[326,558,18,6],[326,564,12,28],[638,566,2,4],[392,568,2,24],[434,568,2,24],[442,568,6,24],[432,570,2,22],[314,572,8,20],[394,572,4,20],[430,572,2,20],[398,574,2,18],[428,576,2,16],[338,578,8,14],[400,578,2,14],[426,578,2,14],[346,580,10,12],[378,580,2,12],[402,580,24,12],[524,580,30,12],[614,580,26,12],[554,582,2,10],[588,582,2,10],[612,582,2,10],[578,584,4,8],[590,584,2,8],[680,584,4,6],[688,584,12,6],[204,586,12,60],[310,586,4,6],[656,586,2,6],[700,586,4,4],[752,586,14,60],[312,592,8,4],[314,596,6,2],[910,602,4,20],[52,604,18,16],[896,604,14,16],[914,604,2,16],[90,614,114,4],[784,616,28,6],[104,618,6,4],[122,618,16,8],[152,618,32,4],[202,618,2,2],[812,618,2,4],[830,618,14,6],[54,620,16,2],[314,620,6,20],[650,620,4,26],[844,620,2,6],[898,620,12,2],[106,622,2,2],[154,622,30,2],[312,622,2,22],[654,622,2,22],[784,622,24,2],[158,624,4,2],[178,624,4,2],[800,624,8,2],[836,624,8,2],[800,626,6,2],[246,632,16,8],[276,632,6,8],[656,632,4,8],[244,634,2,16],[262,634,14,6],[282,634,14,6],[304,634,8,6],[660,634,44,6],[708,634,4,6],[296,636,8,4],[704,636,4,4],[712,636,6,4],[568,638,10,6],[622,638,10,6],[640,638,6,12],[246,640,4,12],[314,640,4,6],[336,640,86,6],[540,640,4,6],[566,640,2,16],[578,640,2,2],[620,640,2,2],[632,640,2,10],[648,640,2,16],[318,644,18,8],[422,644,2,6],[528,644,12,2],[544,644,22,6],[568,644,4,2],[626,644,6,2],[634,644,6,6],[646,644,2,10],[316,646,2,8],[336,646,2,10],[342,646,56,2],[414,646,8,34],[528,646,10,6],[542,646,2,8],[628,646,4,4],[650,646,2,8],[874,646,4,36],[342,648,36,2],[394,648,2,2],[342,650,14,2],[362,650,16,4],[544,650,10,2],[560,650,6,2],[636,650,4,2],[644,650,2,2],[318,652,6,2],[330,652,6,2],[342,652,10,2],[360,652,2,6],[544,652,8,2],[562,652,4,2],[318,654,2,2],[334,654,2,2],[342,654,8,2],[362,654,12,2],[544,654,6,2],[564,654,2,2],[344,656,4,2],[362,656,10,2],[364,658,6,2],[336,666,8,78],[752,668,4,38],[210,670,6,12],[756,670,2,36],[462,672,6,4],[332,676,4,4],[462,676,4,14],[498,676,12,56],[748,676,4,6],[246,678,4,16],[496,678,2,10],[510,678,6,12],[250,680,4,10],[460,680,2,52],[210,682,4,22],[244,682,2,8],[466,682,2,6],[750,682,2,10],[250,690,2,4],[462,690,2,42],[510,690,2,4],[52,692,52,16],[458,692,2,40],[862,692,54,16],[496,696,2,16],[104,698,2,10],[198,698,12,6],[758,698,104,6],[106,702,2,6],[134,702,28,4],[464,702,2,10],[54,708,50,2],[862,708,52,2],[68,710,20,4],[880,710,34,2],[880,712,26,2],[910,712,4,10],[72,714,16,2],[594,714,30,4],[880,714,16,2],[78,716,10,8],[880,716,12,4],[244,718,6,8],[274,718,62,12],[596,718,98,2],[698,718,16,6],[624,720,70,12],[880,720,10,4],[80,724,8,6],[250,724,24,6],[464,724,2,6],[694,724,4,6],[706,724,8,4],[880,724,8,2],[248,726,2,2],[414,726,6,40],[456,726,2,4],[496,726,2,4],[510,726,2,4],[534,726,26,4],[714,726,2,2],[880,726,6,12],[420,728,2,38],[708,728,6,2],[82,730,6,2],[210,730,6,58],[276,730,60,2],[536,730,22,2],[886,730,2,10],[276,732,8,2],[684,732,6,4],[888,732,2,4],[246,734,4,26],[278,734,6,2],[244,736,2,24],[250,736,2,14],[684,736,4,2],[884,738,2,2],[90,742,4,30],[338,744,6,124],[874,744,4,124],[336,756,2,6],[246,762,4,12],[244,764,2,10],[452,764,2,62],[448,766,4,62],[454,766,2,60],[250,768,32,6],[306,768,32,6],[624,768,38,4],[682,768,36,6],[626,772,36,2],[90,774,120,14],[248,774,16,2],[336,774,2,76],[702,774,10,2],[752,774,122,14],[88,776,2,10],[90,788,4,80],[210,788,4,2],[532,788,6,34],[752,788,4,2],[872,788,2,22],[246,798,6,16],[344,800,2,48],[446,804,2,22],[252,806,2,28],[538,806,4,22],[724,812,10,8],[762,812,4,8],[248,814,4,2],[722,814,2,6],[734,814,28,6],[250,816,2,22],[720,816,2,2],[766,816,4,84],[246,820,4,18],[764,820,2,80],[534,822,4,6],[536,828,4,2],[448,830,8,36],[88,848,2,20],[94,848,16,20],[856,848,18,20],[188,852,16,48],[366,852,18,48],[586,852,16,48],[186,854,2,44],[602,854,2,44],[762,854,2,46],[770,854,10,46],[110,862,58,6],[204,862,48,6],[716,862,46,6],[800,862,56,6],[168,864,18,4],[252,864,32,4],[344,864,22,6],[384,864,64,6],[456,864,26,6],[492,864,40,6],[538,864,48,4],[604,864,18,6],[632,864,26,6],[780,864,20,4],[622,866,2,2],[204,868,18,12],[254,868,30,2],[342,868,2,2],[540,868,46,2],[584,870,2,30],[222,872,2,8],[204,880,16,4],[204,884,12,2],[204,886,10,4],[204,890,8,2],[476,890,16,10],[204,892,2,8]],pD:[[188,96,18,52],[366,96,18,52],[474,96,20,18],[586,96,18,52],[764,96,16,52],[474,114,18,20],[272,130,14,6],[90,132,22,22],[186,132,2,4],[206,132,52,6],[286,132,2,230],[298,132,62,6],[384,132,24,6],[492,132,24,6],[580,132,6,6],[610,132,62,6],[710,132,54,6],[780,132,2,14],[858,132,20,22],[258,134,2,4],[296,134,2,4],[408,134,2,2],[476,134,16,2],[608,134,2,4],[856,134,2,18],[878,134,2,20],[112,136,2,14],[274,136,4,2],[282,136,4,44],[288,136,2,222],[480,136,6,198],[290,142,2,4],[486,142,2,204],[370,148,14,2],[586,148,16,2],[590,150,6,6],[290,152,2,4],[596,152,2,6],[592,156,4,2],[594,158,2,2],[874,160,4,52],[382,174,4,14],[378,176,4,10],[386,176,2,12],[92,180,2,32],[284,180,2,182],[90,182,2,28],[94,182,2,28],[730,208,4,78],[728,210,2,10],[734,210,2,76],[282,212,2,20],[478,214,2,80],[488,214,4,82],[90,216,6,14],[132,216,34,14],[874,216,4,14],[96,218,36,12],[166,218,40,10],[764,218,110,12],[878,218,2,10],[166,228,38,2],[132,230,20,2],[180,230,20,2],[728,230,2,8],[768,230,20,2],[818,230,20,2],[262,232,18,10],[684,232,24,10],[280,236,2,8],[354,238,28,6],[282,240,2,22],[352,240,2,2],[382,240,2,2],[278,242,2,2],[702,242,6,2],[728,250,2,36],[90,258,4,54],[764,258,6,46],[874,258,4,54],[82,260,8,6],[94,260,2,54],[878,260,2,52],[86,266,4,46],[80,268,6,44],[332,268,12,18],[348,268,2,18],[622,268,16,16],[76,270,4,42],[330,270,2,16],[344,270,4,16],[350,270,2,14],[614,270,8,14],[638,270,4,14],[680,270,6,14],[282,272,2,54],[290,272,40,14],[352,272,2,12],[612,272,2,12],[642,272,38,12],[72,278,4,34],[68,286,4,26],[62,288,6,24],[900,290,4,22],[56,292,6,20],[896,292,4,20],[52,294,4,16],[96,294,10,20],[864,294,10,20],[880,294,16,18],[904,294,12,16],[488,296,2,16],[862,300,2,12],[106,304,2,8],[132,304,48,4],[790,304,34,4],[844,304,18,4],[108,306,2,6],[110,308,2,2],[146,308,34,2],[712,308,6,12],[790,308,32,4],[846,308,16,2],[54,310,2,2],[148,310,32,2],[238,310,20,8],[270,310,12,8],[686,310,14,8],[718,310,14,6],[764,310,4,20],[850,310,12,2],[904,310,10,2],[162,312,18,2],[228,312,10,4],[258,312,12,6],[682,312,4,4],[700,312,12,6],[732,312,6,4],[768,312,2,18],[790,312,18,2],[168,314,10,2],[790,314,10,2],[230,316,8,2],[684,316,2,2],[718,316,12,4],[734,316,4,2],[240,318,20,2],[280,318,2,6],[688,318,4,2],[92,322,4,46],[874,322,4,46],[90,324,2,44],[878,324,2,44],[290,326,6,6],[296,328,2,4],[766,330,2,2],[282,332,2,30],[290,332,4,2],[290,334,2,2],[482,334,4,12],[466,336,6,4],[472,338,10,8],[488,338,12,8],[470,340,2,18],[500,340,2,22],[234,346,48,6],[472,346,4,16],[494,346,6,16],[684,346,46,4],[350,348,6,16],[686,350,44,2],[234,352,6,2],[476,352,2,10],[768,356,2,62],[192,358,14,60],[296,358,12,4],[340,358,10,6],[390,358,76,4],[478,358,16,4],[502,358,60,4],[622,358,40,4],[764,358,4,58],[770,358,8,58],[356,360,2,4],[300,362,10,6],[648,362,20,6],[310,364,2,4],[668,364,2,4],[168,368,4,12],[302,368,8,2],[654,368,14,2],[794,368,10,6],[166,370,2,2],[792,372,2,14],[172,374,2,16],[794,374,8,12],[162,380,6,10],[170,380,2,10],[802,380,8,6],[54,382,16,18],[900,382,14,18],[52,384,2,16],[70,384,2,14],[92,384,70,6],[168,384,2,6],[174,384,18,6],[898,384,2,16],[914,384,2,16],[812,386,26,6],[94,390,6,6],[106,390,4,2],[130,390,28,2],[190,390,2,2],[94,396,4,2],[650,396,4,202],[648,398,2,198],[654,398,2,200],[92,400,2,54],[874,400,4,94],[90,402,2,50],[94,402,2,50],[878,402,2,88],[312,410,44,8],[380,410,68,18],[518,410,130,14],[656,410,2,10],[310,412,2,4],[378,412,2,146],[448,412,2,22],[516,412,2,10],[686,412,4,88],[356,416,2,6],[690,416,2,84],[766,416,2,2],[770,416,6,2],[314,418,42,6],[314,424,14,12],[564,424,42,6],[614,424,34,4],[376,426,2,12],[380,428,24,4],[424,428,24,4],[618,428,30,2],[564,430,38,2],[624,430,24,2],[380,432,18,4],[432,432,16,2],[566,432,2,2],[582,432,18,2],[626,432,22,2],[432,434,10,2],[582,434,16,4],[628,434,20,2],[314,436,12,156],[380,436,16,8],[434,436,8,2],[630,436,18,28],[436,438,6,6],[582,438,14,16],[628,440,2,24],[376,442,2,116],[380,444,14,2],[438,444,4,148],[518,444,6,46],[380,446,12,146],[516,446,2,42],[524,446,2,42],[566,446,4,6],[578,446,4,6],[596,446,32,8],[684,446,2,8],[374,448,2,110],[564,448,2,4],[570,448,8,4],[392,450,2,48],[326,452,2,4],[394,452,2,6],[436,454,2,44],[582,454,8,138],[620,454,8,2],[90,456,6,36],[372,456,2,66],[622,456,6,2],[442,458,6,30],[624,458,4,2],[326,460,2,2],[434,460,2,30],[448,460,2,28],[526,460,56,14],[626,460,2,4],[394,462,4,26],[398,464,2,22],[432,464,2,24],[632,464,16,10],[326,466,2,4],[400,466,2,16],[428,466,4,18],[402,470,26,12],[326,474,2,2],[526,474,32,2],[562,474,20,2],[634,474,14,8],[526,476,10,2],[566,476,16,2],[526,478,8,2],[572,478,10,2],[526,480,2,2],[640,482,8,60],[430,484,2,2],[278,486,6,4],[684,486,2,44],[284,488,30,6],[326,488,2,4],[638,488,2,4],[656,488,28,10],[282,490,2,38],[56,492,38,20],[394,492,2,6],[898,492,18,18],[52,494,4,16],[144,494,6,16],[284,494,18,2],[306,494,8,2],[806,494,60,16],[876,494,22,12],[94,496,50,14],[150,496,70,12],[284,496,14,4],[308,496,6,2],[326,496,2,2],[750,496,56,12],[866,496,10,14],[220,498,52,6],[310,498,4,2],[656,498,6,2],[670,498,14,2],[700,498,50,8],[278,500,4,6],[284,500,12,14],[312,500,2,10],[656,500,4,14],[672,500,12,14],[636,502,4,4],[698,502,2,2],[220,504,50,2],[686,504,6,86],[436,506,2,50],[660,506,2,8],[876,506,6,2],[150,508,24,2],[662,508,2,6],[800,508,6,2],[876,508,4,2],[54,510,2,2],[664,510,4,4],[874,510,4,92],[898,510,16,2],[90,512,6,88],[280,512,2,6],[442,512,6,32],[278,514,2,4],[392,514,2,40],[434,514,2,32],[448,514,2,28],[518,514,8,78],[284,516,6,14],[308,516,6,12],[394,516,4,28],[516,516,2,76],[638,516,2,4],[656,516,4,12],[680,516,4,14],[398,518,2,22],[430,518,4,22],[660,518,2,10],[678,518,2,10],[400,520,2,20],[574,520,8,10],[408,522,16,14],[428,522,2,18],[526,522,2,8],[402,524,6,12],[424,524,4,12],[638,524,2,2],[526,534,56,10],[402,536,4,2],[426,536,2,4],[402,538,2,2],[432,540,2,2],[372,542,2,16],[642,542,6,50],[394,544,2,8],[634,548,8,4],[326,550,46,8],[636,552,6,12],[326,558,18,6],[684,558,2,6],[326,564,14,28],[436,564,2,28],[638,564,4,6],[392,568,2,24],[434,568,2,24],[442,568,8,24],[394,570,2,22],[396,572,4,20],[432,572,2,20],[430,574,2,18],[400,576,2,16],[428,576,2,16],[340,578,6,14],[346,580,10,12],[378,580,2,12],[402,580,26,12],[526,580,30,12],[614,580,28,12],[590,582,2,10],[356,584,2,8],[578,584,4,8],[682,584,4,6],[692,584,8,6],[204,586,12,60],[310,586,4,6],[656,586,2,6],[680,586,2,4],[700,586,6,4],[752,586,14,60],[556,588,2,2],[312,592,10,2],[314,594,8,2],[314,596,6,2],[908,598,6,22],[56,602,14,18],[900,602,8,18],[914,602,2,18],[52,604,4,16],[898,604,2,16],[92,614,112,4],[786,616,26,6],[116,618,24,4],[154,618,8,6],[164,618,20,6],[784,618,2,4],[812,618,2,4],[832,618,14,6],[316,620,4,24],[650,620,2,20],[830,620,2,4],[118,622,22,2],[648,622,2,18],[652,622,2,18],[786,622,24,2],[122,624,18,2],[164,624,4,2],[180,624,4,2],[786,624,4,2],[802,624,6,4],[836,624,10,2],[256,632,8,8],[276,632,6,8],[658,632,4,8],[246,634,6,6],[272,634,4,6],[282,634,34,6],[654,634,2,6],[662,634,62,4],[252,636,4,4],[264,636,8,4],[656,636,2,4],[874,636,4,26],[452,638,18,6],[574,638,12,6],[624,638,18,12],[662,638,60,2],[320,640,2,16],[338,640,46,6],[388,640,34,6],[470,640,2,8],[540,640,6,6],[568,640,6,4],[586,640,2,2],[642,640,2,10],[318,644,2,12],[322,644,16,8],[450,644,6,4],[466,644,4,6],[528,644,12,6],[546,644,26,2],[644,644,10,8],[338,646,2,8],[342,646,42,2],[388,646,10,2],[416,646,6,34],[544,646,26,4],[342,648,38,2],[422,648,2,28],[342,650,14,2],[360,650,18,2],[530,650,8,2],[544,650,10,2],[562,650,8,4],[624,650,16,2],[322,652,2,2],[332,652,6,2],[342,652,10,2],[360,652,16,2],[544,652,8,2],[624,652,6,2],[646,652,8,2],[334,654,4,2],[342,654,8,2],[360,654,14,2],[544,654,6,2],[564,654,4,2],[648,654,4,2],[344,656,6,2],[364,656,8,2],[344,658,4,2],[364,658,6,2],[754,668,4,38],[752,670,2,36],[210,672,8,10],[498,676,12,56],[750,676,2,8],[510,678,6,8],[748,678,2,4],[212,682,8,6],[510,686,4,2],[212,688,6,16],[510,688,2,42],[624,688,6,72],[54,692,52,18],[864,692,52,18],[52,694,2,14],[758,698,106,6],[106,702,2,8],[136,702,26,4],[862,704,2,6],[338,706,4,160],[62,710,34,4],[882,710,26,4],[910,710,6,10],[72,714,24,2],[596,714,24,6],[882,714,14,2],[904,714,2,2],[78,716,18,2],[882,716,12,2],[80,718,16,8],[246,718,4,6],[276,718,62,14],[342,718,2,14],[630,718,92,6],[882,718,10,4],[250,720,2,10],[274,720,2,10],[344,720,2,12],[722,720,2,2],[882,722,8,2],[252,724,22,6],[630,724,70,4],[708,724,8,6],[882,724,6,14],[82,726,14,6],[536,726,26,6],[416,728,8,10],[630,728,68,2],[630,730,64,2],[90,732,6,30],[276,732,8,4],[336,732,2,8],[684,732,10,2],[888,732,2,6],[684,734,8,2],[686,736,2,2],[418,738,6,22],[886,738,2,2],[874,744,6,18],[418,760,4,6],[534,762,6,104],[874,762,4,4],[532,766,2,102],[626,766,2,92],[246,768,28,6],[306,768,32,6],[624,768,2,90],[628,768,38,6],[686,768,36,6],[722,770,2,2],[90,774,128,14],[250,774,16,2],[628,774,2,84],[702,774,10,2],[752,774,126,14],[878,776,2,10],[336,786,2,12],[90,788,6,80],[210,788,6,2],[754,788,2,2],[874,788,4,28],[342,800,6,42],[336,804,2,36],[248,808,6,6],[540,808,2,20],[714,808,6,24],[878,808,2,4],[720,812,16,6],[250,814,4,20],[736,814,32,4],[724,818,40,2],[248,826,2,4],[716,832,2,2],[874,840,4,28],[342,842,4,2],[96,848,14,20],[858,848,16,20],[878,848,2,18],[188,852,18,48],[366,852,18,48],[588,852,16,48],[764,852,6,48],[586,854,2,46],[770,854,12,44],[110,862,58,6],[206,862,46,6],[718,862,46,6],[800,862,58,6],[168,864,20,4],[252,864,32,4],[342,864,24,4],[384,864,64,6],[458,864,24,6],[494,864,38,6],[540,864,46,6],[604,864,18,6],[634,864,24,6],[716,864,2,4],[782,864,18,4],[456,866,2,2],[482,866,2,2],[492,866,2,2],[622,866,2,2],[632,866,2,2],[658,866,2,2],[186,868,2,6],[206,868,16,12],[254,868,30,2],[344,868,22,2],[762,868,2,32],[222,872,4,4],[222,876,2,4],[206,880,14,4],[206,884,10,4],[206,888,8,4],[474,890,18,10],[206,892,2,6],[492,896,2,2],[770,898,10,2]],p24:[[142,112,20,6],[220,112,50,6],[140,114,2,6],[162,114,2,4],[270,114,2,70],[142,118,4,2],[148,118,4,2],[248,118,22,2],[272,118,2,40],[248,120,6,2],[258,120,12,2],[260,122,10,2],[264,124,6,2],[532,124,8,10],[266,126,4,22],[530,126,2,6],[540,126,2,8],[264,130,2,4],[368,130,10,6],[542,130,2,4],[366,132,2,6],[532,134,6,2],[368,136,8,4],[370,140,4,4],[268,148,2,36],[266,156,2,28],[514,210,4,12],[510,214,4,10],[518,214,2,8],[520,218,2,4],[514,222,2,2],[118,252,124,8],[350,252,28,18],[460,252,38,8],[574,252,20,8],[646,252,32,18],[296,254,54,6],[378,254,26,6],[450,254,10,6],[498,254,14,6],[556,254,18,4],[594,254,2,6],[612,254,34,14],[678,254,6,6],[746,254,26,6],[744,256,2,2],[558,258,16,2],[118,260,8,38],[214,260,6,106],[300,260,50,8],[378,260,2,108],[484,260,14,14],[576,260,8,108],[586,260,6,6],[764,260,8,18],[586,266,4,2],[302,268,48,2],[614,268,32,2],[374,270,4,98],[654,270,6,98],[486,274,10,2],[488,276,6,74],[766,278,4,2],[82,280,36,16],[126,280,6,16],[302,290,2,58],[300,292,2,56],[304,292,2,56],[652,292,2,8],[494,294,2,6],[84,296,34,2],[126,296,4,2],[118,298,6,14],[306,306,68,8],[660,306,22,42],[120,312,2,2],[306,314,32,2],[348,314,4,6],[306,316,30,2],[306,318,22,30],[346,318,2,2],[474,318,14,32],[494,318,14,32],[348,320,2,2],[508,320,2,8],[372,326,2,4],[508,336,2,12],[220,342,8,26],[756,344,16,60],[262,346,4,26],[266,348,2,26],[316,348,12,20],[372,348,2,20],[660,348,20,2],[490,350,6,18],[838,350,6,6],[836,352,2,2],[844,352,2,10],[846,354,4,8],[840,356,4,6],[496,360,10,8],[118,362,6,48],[228,362,12,6],[268,362,48,6],[328,362,22,6],[380,362,70,4],[472,362,18,6],[506,362,4,6],[532,362,44,4],[584,362,26,4],[632,362,22,6],[240,364,2,2],[216,366,4,2],[380,366,68,2],[534,366,42,2],[584,366,24,2],[754,366,2,20],[82,368,16,18],[648,368,10,2],[98,370,2,16],[264,372,2,2],[262,394,4,210],[134,396,78,8],[242,396,20,8],[266,396,2,206],[296,396,8,24],[324,396,16,8],[410,396,26,24],[646,396,6,276],[124,398,10,6],[212,398,30,6],[340,398,28,6],[392,398,18,24],[436,398,22,22],[522,398,124,6],[652,398,2,272],[124,404,2,2],[248,404,14,2],[328,404,14,6],[522,404,22,2],[566,404,56,2],[636,404,10,2],[766,404,4,2],[260,406,2,16],[524,406,8,2],[582,406,10,34],[640,406,6,18],[120,410,4,2],[330,410,12,170],[296,420,6,90],[410,420,6,2],[434,420,18,2],[392,422,14,156],[440,422,12,2],[446,424,6,18],[642,424,4,156],[328,426,2,4],[406,426,2,16],[260,430,2,12],[522,430,8,44],[592,432,50,8],[328,440,2,6],[582,440,8,140],[626,440,16,2],[446,442,4,2],[640,442,2,92],[654,442,90,6],[744,444,2,4],[450,446,6,28],[456,448,2,26],[530,448,52,14],[654,448,14,2],[680,448,22,2],[406,450,4,26],[654,450,2,4],[682,450,4,2],[410,458,40,16],[530,462,26,2],[562,462,20,2],[120,464,2,44],[530,464,12,12],[570,464,12,2],[118,466,2,42],[122,466,2,42],[542,466,2,8],[572,466,10,2],[544,468,4,6],[574,468,8,2],[682,468,4,38],[766,468,4,52],[302,470,14,36],[576,470,6,2],[654,470,28,36],[686,470,2,36],[764,470,2,22],[770,470,2,50],[316,472,14,34],[410,474,6,2],[434,474,18,2],[410,476,2,2],[440,476,12,2],[530,476,10,4],[446,478,6,18],[82,480,16,18],[406,480,2,16],[530,480,8,18],[98,482,2,14],[124,482,92,14],[216,484,2,10],[688,484,40,8],[734,484,30,8],[728,486,6,6],[688,492,30,2],[688,494,28,2],[794,494,6,16],[446,496,4,2],[688,496,2,8],[788,496,6,14],[800,496,20,10],[824,496,34,18],[532,498,6,10],[820,498,4,14],[444,500,2,32],[450,500,8,28],[524,500,6,80],[410,502,2,30],[442,502,2,30],[446,502,2,4],[522,502,2,76],[530,502,2,28],[786,502,2,6],[406,504,4,24],[412,504,2,26],[784,504,2,4],[858,504,2,8],[302,506,12,2],[328,506,2,26],[440,506,2,26],[800,506,4,2],[808,506,12,6],[302,508,6,2],[438,508,2,22],[532,508,4,22],[800,508,2,4],[446,510,4,42],[790,510,4,2],[796,510,4,2],[806,510,2,4],[414,512,24,12],[536,512,2,18],[808,512,10,6],[830,514,28,2],[538,516,2,14],[830,516,4,2],[840,516,16,4],[540,522,42,8],[414,524,10,4],[426,524,12,4],[296,528,4,52],[408,528,2,2],[414,528,4,2],[434,528,4,2],[450,528,6,2],[300,530,2,50],[450,530,2,20],[406,534,2,16],[342,536,50,8],[640,540,2,40],[328,542,2,4],[342,544,28,2],[376,544,16,2],[342,546,12,34],[450,554,8,26],[406,558,2,22],[408,560,2,20],[590,562,2,18],[302,564,28,6],[410,568,40,12],[328,570,2,4],[354,572,8,8],[530,572,16,8],[362,574,4,6],[546,574,12,6],[580,574,2,6],[614,574,26,4],[754,574,18,60],[394,578,12,2],[616,578,24,2],[328,580,8,10],[330,590,6,4],[82,592,16,18],[118,592,6,64],[98,594,2,14],[330,594,4,2],[330,622,4,56],[328,624,2,32],[334,624,2,54],[262,626,6,10],[124,628,138,6],[268,628,60,8],[336,628,104,6],[468,628,178,8],[466,630,2,4],[440,632,2,2],[220,634,42,2],[336,634,60,2],[402,634,38,2],[766,634,4,2],[220,636,10,2],[336,636,22,36],[418,636,6,42],[480,636,8,12],[542,636,36,8],[624,636,22,36],[220,638,8,40],[416,644,2,8],[542,644,34,8],[482,648,6,2],[544,652,32,20],[228,656,2,8],[416,656,2,22],[622,656,2,12],[542,660,2,6],[504,666,12,12],[228,668,2,10],[482,668,4,10],[486,670,2,8],[248,672,82,6],[352,672,44,6],[424,672,14,4],[488,672,16,6],[516,672,34,6],[570,672,34,6],[624,672,8,6],[118,674,6,26],[480,674,2,2],[424,676,12,2],[258,678,16,2],[574,678,12,2],[266,680,8,2],[82,682,36,18],[124,682,8,18],[132,684,2,16],[134,694,62,4],[134,698,60,2],[814,698,18,6],[838,698,6,6],[850,698,14,8],[868,698,2,162],[812,700,2,4],[832,700,6,8],[844,700,6,4],[864,700,4,160],[870,700,2,160],[270,704,2,114],[814,704,6,2],[822,704,10,2],[846,704,4,2],[268,706,2,112],[272,706,2,112],[574,706,6,10],[586,706,2,10],[822,706,6,2],[848,706,2,2],[856,706,8,2],[222,708,46,8],[274,708,90,6],[386,708,50,6],[506,708,68,8],[580,708,6,8],[588,708,182,8],[824,708,4,2],[860,708,4,6],[220,710,2,186],[364,710,2,4],[504,710,2,10],[770,710,2,36],[294,714,66,6],[388,714,6,110],[862,714,2,8],[222,716,6,94],[506,716,10,4],[624,716,66,4],[766,716,4,30],[228,720,2,2],[506,720,8,2],[862,726,2,4],[862,746,2,32],[406,752,10,28],[474,752,18,8],[472,754,2,4],[492,754,2,40],[474,760,8,4],[488,760,4,30],[474,764,6,26],[486,764,2,26],[118,766,76,10],[194,768,2,8],[480,768,6,22],[472,770,2,2],[522,772,14,18],[118,776,72,2],[266,776,2,4],[142,778,14,2],[160,778,10,2],[862,786,2,6],[228,788,18,6],[472,790,6,2],[490,790,2,4],[524,790,12,2],[474,792,4,68],[242,794,4,2],[406,796,10,38],[862,796,2,4],[472,804,2,4],[478,804,14,56],[492,806,2,54],[862,808,2,14],[222,810,4,86],[226,816,2,4],[386,816,2,8],[472,820,2,4],[766,822,6,74],[226,824,2,72],[390,824,4,72],[388,828,2,68],[862,828,2,32],[394,832,4,30],[398,834,4,4],[860,834,2,4],[118,838,6,22],[132,838,4,22],[398,838,2,2],[124,840,8,20],[136,840,2,20],[268,840,6,22],[494,840,28,20],[212,846,8,50],[380,846,8,50],[588,846,16,50],[756,846,10,50],[860,852,2,2],[138,854,10,6],[194,854,18,6],[228,854,40,8],[398,854,22,6],[472,854,2,6],[522,854,16,6],[604,854,2,6],[708,854,48,4],[148,856,2,4],[192,856,2,4],[378,856,2,8],[538,856,2,4],[710,858,46,4],[210,860,2,4],[398,860,16,2],[394,862,2,32],[744,862,12,2],[744,864,4,6],[754,864,2,8],[748,866,2,6],[746,870,2,2],[484,878,4,18],[488,880,12,16]]};var tu={walls:{"A-102":[[0,0,256,16],[340,0,152,16],[536,0,268,20],[808,0,64,16],[336,4,4,20],[492,4,44,16],[804,4,4,16],[0,16,252,4],[340,16,24,4],[368,16,124,4],[808,16,52,4],[864,16,8,32],[0,20,56,4],[64,20,108,4],[228,20,24,36],[340,20,4,4],[368,20,20,4],[568,20,136,4],[0,24,44,4],[64,24,56,4],[160,24,12,12],[252,24,4,4],[372,24,16,4],[564,24,108,4],[676,24,28,4],[0,28,36,8],[64,28,52,4],[564,28,84,4],[688,28,16,20],[68,32,48,4],[568,32,80,4],[0,36,32,4],[68,36,32,4],[108,36,8,12],[164,36,8,8],[604,36,44,4],[0,40,24,8],[72,40,4,12],[92,40,8,16],[604,40,32,4],[68,44,4,8],[76,44,16,16],[168,44,4,4],[604,44,8,4],[620,44,16,4],[8,48,16,4],[64,48,4,4],[100,48,4,16],[624,48,8,4],[12,52,12,8],[104,52,4,12],[68,56,8,4],[92,56,4,8],[228,56,20,68],[72,60,8,4],[84,60,8,4],[0,80,8,612],[608,80,4,48],[688,80,16,300],[868,80,4,612],[8,84,8,28],[612,84,8,44],[864,84,4,604],[604,88,4,16],[860,88,4,32],[368,92,16,96],[604,108,4,20],[8,112,4,580],[336,112,28,16],[384,112,220,16],[672,112,16,16],[332,116,4,4],[364,116,4,160],[620,116,16,8],[664,116,8,8],[232,124,16,4],[620,124,12,4],[336,128,16,4],[356,128,8,4],[384,128,4,4],[476,128,40,148],[360,132,4,144],[860,132,4,92],[12,172,4,16],[384,172,4,4],[368,188,12,88],[380,196,4,12],[12,216,4,8],[380,216,4,8],[784,224,24,16],[820,224,40,16],[704,228,8,12],[772,228,12,8],[808,228,12,12],[860,228,4,100],[776,236,8,4],[12,240,4,28],[380,248,4,8],[232,260,16,116],[332,260,28,12],[380,260,12,16],[516,260,8,12],[588,260,20,16],[612,260,12,16],[628,260,8,16],[640,260,8,16],[664,260,24,16],[228,264,4,112],[392,264,4,12],[584,264,4,4],[608,264,4,12],[624,264,4,12],[636,264,4,12],[648,264,16,12],[12,272,4,48],[336,272,24,4],[516,272,4,4],[12,324,4,4],[860,352,4,36],[264,364,4,20],[308,364,28,16],[344,364,108,20],[460,364,16,20],[484,364,8,20],[580,364,28,16],[248,368,16,16],[268,368,40,16],[336,368,8,320],[452,368,8,16],[476,368,8,16],[492,368,16,8],[576,368,4,16],[608,368,4,20],[684,368,4,16],[572,372,4,4],[680,372,4,4],[236,376,12,8],[492,376,12,4],[308,380,20,4],[492,380,8,4],[580,380,16,4],[600,380,8,8],[688,380,12,4],[332,384,4,304],[344,384,4,304],[584,384,16,8],[584,392,12,300],[596,400,4,292],[12,412,4,4],[860,416,4,176],[348,424,4,176],[856,424,4,28],[856,456,4,8],[12,464,4,212],[16,500,4,48],[604,500,4,76],[608,504,4,24],[600,512,4,48],[608,564,4,8],[348,604,4,68],[860,616,4,36],[80,644,52,160],[744,644,52,160],[600,676,4,16],[16,680,40,12],[132,680,104,12],[240,680,8,12],[252,680,12,12],[268,680,4,12],[284,680,44,12],[352,680,76,12],[464,680,12,12],[484,680,100,12],[604,680,112,12],[728,680,12,12],[796,680,28,12],[860,680,4,4],[12,684,4,4],[56,684,20,8],[236,684,4,8],[248,684,4,8],[264,684,4,8],[272,684,12,8],[428,684,8,8],[460,684,4,8],[476,684,8,8],[716,684,12,8],[824,684,32,8],[796,692,8,4],[412,752,48,52],[460,756,4,12],[408,760,4,16],[460,772,4,20],[408,784,4,20]],"A-104":[[92,0,116,8],[220,0,92,8],[316,0,40,132],[88,4,4,4],[312,4,4,4],[356,80,4,52],[88,88,92,12],[308,88,8,16],[180,92,128,12],[360,92,252,12],[92,100,88,4],[100,104,16,592],[424,104,44,12],[560,104,52,40],[556,108,4,8],[564,144,48,4],[604,160,4,872],[608,164,4,888],[116,216,124,16],[240,224,4,12],[116,232,20,4],[184,232,56,8],[180,236,4,4],[184,240,4,4],[212,240,16,4],[228,292,12,204],[224,296,4,196],[240,312,12,12],[308,312,8,16],[320,312,284,32],[316,316,4,32],[240,324,8,4],[116,340,60,16],[320,344,60,4],[456,344,56,4],[600,344,4,8],[116,356,52,4],[116,360,48,4],[116,364,28,4],[116,368,8,4],[132,368,4,4],[160,388,64,16],[320,404,8,212],[316,408,4,204],[328,408,4,204],[612,424,4,504],[116,432,60,16],[616,432,4,4],[232,496,4,4],[668,500,4,60],[664,504,4,4],[672,504,8,56],[680,508,4,52],[580,512,24,48],[616,512,52,48],[684,512,24,48],[576,516,4,44],[708,516,4,40],[332,528,244,16],[384,544,68,4],[456,544,8,4],[544,544,4,4],[564,544,12,4],[384,548,60,4],[572,548,4,4],[180,552,48,20],[232,552,8,28],[384,552,44,4],[116,556,64,16],[228,556,4,24],[240,556,12,16],[312,556,4,16],[384,556,24,4],[252,560,4,12],[600,560,4,28],[308,564,4,4],[240,572,4,8],[600,592,4,4],[228,632,16,64],[116,648,28,20],[144,652,84,16],[16,680,84,16],[316,680,36,152],[12,684,4,12],[16,696,56,4],[16,700,44,8],[392,728,8,32],[400,732,4,28],[388,736,4,24],[404,736,8,24],[352,744,36,16],[412,744,192,16],[668,744,44,44],[444,760,64,8],[568,760,36,4],[508,764,4,4],[572,764,4,4],[600,764,4,24],[16,780,16,272],[32,816,8,24],[0,820,16,232],[92,820,72,12],[96,832,68,4],[320,832,28,4],[40,836,4,4],[108,836,20,216],[612,936,4,116],[32,1012,76,32],[616,1028,48,24],[668,1028,44,24],[664,1032,4,20],[284,1036,324,16],[280,1040,4,12],[32,1044,20,4],[68,1044,40,4],[128,1044,20,8],[32,1048,16,4],[72,1048,36,4],[148,1048,132,4]],"A-107":[[388,8,44,132],[432,12,4,128],[360,16,28,4],[384,92,4,24],[136,100,248,16],[572,100,84,12],[436,104,136,12],[656,104,4,4],[572,112,72,4],[136,116,60,28],[280,116,48,8],[632,116,12,584],[284,124,44,4],[392,140,40,4],[136,144,56,12],[140,156,12,156],[136,164,4,4],[504,228,128,12],[504,240,56,8],[600,240,32,4],[560,244,4,4],[520,248,40,4],[504,304,16,200],[136,308,4,132],[140,312,8,620],[148,320,292,16],[500,324,4,4],[148,336,284,16],[572,348,60,12],[148,352,4,4],[240,352,52,4],[368,352,52,4],[424,352,8,4],[148,360,4,24],[576,360,56,4],[580,364,36,8],[616,368,4,4],[588,372,28,4],[584,376,16,8],[148,392,4,28],[520,396,24,16],[548,396,36,12],[544,400,4,12],[548,408,28,4],[420,412,12,204],[520,416,4,4],[148,436,4,16],[584,436,4,16],[572,440,12,12],[588,440,44,12],[148,516,4,52],[40,520,100,44],[152,520,24,48],[180,532,240,16],[176,536,4,28],[432,540,4,40],[180,548,52,4],[248,548,120,4],[248,552,8,4],[336,552,28,12],[180,556,4,4],[512,556,4,32],[520,556,20,24],[364,560,4,4],[436,560,4,16],[516,560,4,24],[540,560,4,20],[48,564,32,4],[96,564,44,4],[340,564,24,4],[440,564,4,12],[496,564,16,12],[544,564,88,16],[48,568,12,4],[136,568,4,28],[48,572,8,4],[48,576,4,4],[148,576,4,132],[500,576,12,4],[508,580,4,4],[420,616,8,4],[508,636,12,64],[608,652,20,20],[520,656,88,12],[628,656,4,16],[520,668,72,4],[600,668,8,4],[400,684,32,152],[644,684,84,16],[668,700,60,4],[136,704,4,88],[712,704,16,4],[716,708,12,4],[148,712,4,104],[340,712,12,8],[332,716,8,8],[352,716,4,8],[340,720,4,44],[348,720,4,16],[336,724,4,4],[344,724,4,12],[356,724,8,8],[336,732,4,32],[352,732,8,32],[332,736,4,28],[316,740,16,24],[344,740,8,24],[360,740,4,24],[44,744,40,48],[312,744,4,20],[40,748,4,44],[84,748,4,44],[152,748,160,16],[364,748,36,16],[152,764,16,12],[172,764,12,4],[240,764,68,4],[396,764,4,4],[248,768,60,4],[152,776,8,8],[152,784,4,4],[588,820,64,16],[704,820,24,16],[584,824,4,12],[148,828,4,100],[404,836,24,4],[624,836,16,4],[712,836,16,212],[624,840,12,204],[140,936,12,92],[636,1012,76,24],[40,1032,108,16],[148,1036,320,12],[636,1036,52,4],[692,1036,20,4],[468,1040,4,8],[636,1040,40,4],[696,1040,16,4],[628,1044,44,4],[704,1044,8,4]],"A-101":[[0,0,600,12],[644,0,16,240],[640,4,4,64],[660,4,4,4],[0,12,412,8],[556,12,48,16],[636,12,4,56],[0,20,300,4],[632,20,4,48],[0,24,112,4],[284,24,16,4],[628,24,4,4],[92,28,8,424],[284,28,12,4],[556,28,44,16],[88,32,4,112],[100,32,4,4],[284,32,8,4],[600,32,32,12],[660,32,4,192],[556,44,36,4],[628,44,4,4],[556,48,28,28],[628,52,4,4],[556,76,20,4],[556,80,16,52],[556,132,12,96],[568,144,4,84],[88,180,4,68],[4,192,4,172],[372,212,28,148],[524,212,32,16],[572,212,12,16],[640,212,4,20],[520,216,4,8],[584,216,4,8],[636,216,4,12],[660,228,4,12],[8,240,4,60],[12,248,4,52],[88,252,4,108],[0,256,4,44],[16,256,24,44],[100,284,272,16],[128,300,8,4],[168,300,56,4],[232,300,16,4],[264,300,8,4],[284,300,36,4],[644,300,16,88],[168,304,44,4],[292,304,16,4],[312,304,8,8],[660,304,4,76],[172,308,36,4],[476,308,12,72],[488,332,156,16],[668,344,4,36],[676,344,36,36],[664,348,4,32],[672,348,4,32],[376,360,24,4],[88,380,4,72],[700,380,12,4],[704,384,8,4],[644,412,16,40],[392,420,8,92],[388,424,4,88],[400,424,4,84],[476,432,12,52],[404,436,4,16],[488,436,4,48],[660,436,4,16],[688,436,24,16],[408,440,4,12],[464,440,12,12],[492,440,152,12],[664,440,4,12],[468,452,4,4],[492,452,8,4],[536,452,20,4],[576,452,8,4],[636,452,8,4],[704,452,8,124],[404,456,4,32],[0,476,124,44],[480,484,8,4],[124,492,12,16],[156,492,8,16],[176,492,8,16],[188,492,28,16],[220,492,16,20],[260,492,28,16],[292,492,68,16],[364,492,12,16],[136,496,20,12],[164,496,12,12],[184,496,4,12],[216,496,4,16],[236,496,24,16],[288,496,4,12],[360,496,4,12],[376,496,12,12],[204,508,12,4],[260,508,8,4],[204,512,8,4],[36,520,64,12],[44,532,56,4],[60,536,40,20],[476,536,12,148],[488,544,216,12],[64,556,36,4],[492,556,212,16],[68,560,32,12],[488,560,4,12],[388,568,16,144],[80,572,20,36],[548,572,156,4],[76,604,4,4],[88,608,12,68],[704,612,8,292],[488,668,84,12],[624,668,80,12],[620,672,4,4],[92,676,4,4],[488,680,52,4],[692,680,12,4],[88,684,300,28],[476,684,8,4],[104,712,196,4],[380,712,12,4],[396,712,4,4],[88,716,12,144],[204,716,4,4],[236,716,4,4],[476,744,12,32],[488,748,4,96],[492,764,4,64],[392,772,8,20],[480,776,8,72],[364,780,28,8],[400,780,80,8],[364,788,8,220],[376,788,16,4],[400,788,36,4],[440,788,40,4],[372,792,4,212],[476,792,4,56],[92,860,4,56],[88,864,4,52],[96,864,40,52],[136,868,4,44],[332,876,32,132],[328,880,4,24],[380,900,12,76],[412,900,32,20],[456,900,8,20],[480,900,4,20],[140,904,188,12],[376,904,4,80],[392,904,20,52],[444,904,12,16],[464,904,16,16],[484,904,16,16],[500,908,72,12],[576,908,8,12],[608,908,12,12],[572,912,4,8],[584,912,24,8],[620,912,12,8],[328,916,4,12],[412,920,28,4],[484,920,8,4],[584,920,8,8],[412,924,12,16],[412,940,8,4],[412,944,4,4],[392,956,16,4],[392,960,12,4],[392,964,8,8],[392,972,4,4],[380,976,8,4],[380,980,4,4],[376,996,4,8]],"A-103":[[56,0,24,72],[112,0,576,12],[52,4,4,216],[80,4,4,4],[80,12,4,60],[112,12,44,8],[296,12,392,4],[84,16,4,28],[300,16,388,4],[88,20,4,24],[120,20,36,24],[408,20,280,4],[412,24,4,4],[592,24,96,4],[92,28,28,16],[592,28,12,12],[680,28,8,12],[596,40,8,100],[684,40,4,32],[128,44,28,28],[56,72,16,160],[136,72,20,12],[140,84,16,136],[596,140,4,4],[684,148,4,140],[680,156,4,16],[680,180,4,4],[680,200,4,88],[72,204,4,20],[128,204,12,16],[156,204,36,16],[304,204,28,144],[76,208,4,4],[124,208,4,8],[332,208,4,140],[76,216,4,4],[676,236,4,52],[596,244,12,80],[656,244,20,44],[652,248,4,40],[336,276,260,12],[56,288,12,84],[380,288,92,4],[476,288,116,4],[52,292,4,76],[384,292,16,4],[420,292,8,8],[524,292,8,4],[384,296,4,4],[68,300,4,72],[220,300,12,64],[72,320,148,16],[596,324,8,68],[0,336,52,20],[0,356,16,16],[44,356,8,8],[220,364,8,4],[0,400,12,480],[60,400,12,36],[56,404,4,32],[304,404,12,88],[12,416,4,20],[224,420,8,48],[16,424,12,12],[52,424,4,12],[72,424,152,12],[232,424,12,12],[296,424,8,12],[216,436,8,20],[300,436,4,4],[220,456,4,16],[572,460,116,40],[224,468,4,4],[316,476,256,12],[568,488,4,16],[308,492,4,4],[572,500,36,4],[612,500,76,4],[612,504,68,4],[612,508,64,4],[612,512,36,4],[668,512,8,4],[612,516,28,8],[220,520,12,144],[12,524,208,24],[612,524,24,8],[612,532,20,4],[612,536,16,36],[12,548,164,4],[180,548,40,4],[304,548,12,140],[12,552,152,4],[12,556,12,4],[92,556,8,4],[132,556,4,4],[140,556,20,8],[628,556,4,16],[12,560,4,28],[140,564,16,4],[632,564,4,4],[140,568,12,4],[612,572,12,4],[596,584,12,68],[12,644,84,8],[140,644,80,12],[12,652,80,4],[596,652,8,4],[12,656,4,56],[184,656,16,4],[204,656,16,4],[316,660,292,28],[408,688,52,4],[464,688,4,4],[504,688,8,4],[524,688,36,4],[596,688,8,196],[604,692,4,136],[220,716,12,100],[12,728,4,64],[216,740,4,48],[308,744,8,20],[304,748,4,16],[232,752,72,12],[316,752,28,12],[332,764,12,208],[12,796,4,8],[12,816,4,16],[228,816,4,4],[556,832,40,52],[604,836,4,48],[344,848,28,124],[212,872,120,16],[376,872,180,12],[4,880,8,4],[372,884,16,4],[320,888,12,4],[324,892,8,4],[328,896,4,72]],"A-105":[[0,0,32,128],[324,0,52,164],[376,4,4,156],[612,112,32,12],[32,116,292,8],[400,116,204,8],[608,116,4,4],[396,120,4,4],[32,124,288,4],[400,124,200,4],[624,124,20,4],[0,128,12,240],[628,128,16,728],[324,164,20,176],[344,240,4,64],[324,340,16,256],[0,368,8,424],[8,372,12,268],[20,376,4,236],[340,452,24,16],[368,452,20,16],[392,452,32,16],[364,456,4,12],[388,456,4,12],[424,456,8,20],[416,468,8,8],[420,476,8,4],[416,548,16,56],[448,548,16,52],[412,552,4,48],[432,552,16,48],[464,552,28,48],[492,556,136,44],[328,596,8,4],[416,604,12,4],[20,616,4,8],[8,640,8,4],[8,644,4,40],[412,668,16,72],[8,688,4,104],[252,704,48,12],[252,716,12,116],[432,716,12,16],[448,716,128,16],[612,716,16,16],[264,720,4,112],[428,720,4,12],[444,720,4,12],[608,720,4,12],[268,724,4,12],[548,732,28,4],[552,736,16,28],[420,740,8,4],[12,756,48,40],[548,760,4,4],[556,764,12,4],[24,796,36,4],[556,796,8,64],[28,800,32,32],[552,800,4,60],[564,800,4,32],[412,808,16,24],[428,812,4,44],[24,820,4,12],[20,824,4,8],[0,832,20,24],[40,832,60,24],[132,832,44,24],[188,832,24,20],[220,832,32,24],[256,832,8,24],[268,832,24,24],[400,832,4,24],[416,832,12,24],[444,832,32,20],[488,832,64,24],[580,832,44,20],[20,836,20,20],[100,836,32,16],[176,836,12,16],[212,836,8,20],[252,836,4,20],[264,836,4,20],[292,836,16,16],[404,836,12,20],[432,836,12,20],[476,836,12,20],[564,836,16,20],[624,836,4,20],[100,852,16,4],[120,852,12,4],[176,852,8,4],[196,852,16,4],[292,852,8,4],[448,852,8,4],[460,852,16,4],[580,852,24,4],[612,852,12,4],[528,856,24,4],[564,856,12,4]],"A-106":[[324,52,8,620],[320,56,4,616],[332,56,4,168],[636,56,24,132],[276,60,44,164],[632,60,4,48],[660,60,4,812],[632,124,4,4],[632,132,4,4],[632,152,4,4],[4,172,28,12],[632,172,4,4],[0,176,4,8],[32,176,8,4],[48,176,208,8],[272,176,4,8],[336,176,296,12],[32,180,4,4],[632,180,4,8],[4,184,20,4],[52,184,204,4],[0,188,20,72],[52,188,200,4],[272,188,4,20],[336,188,12,4],[628,188,4,4],[656,188,4,688],[652,196,4,588],[280,224,32,4],[316,224,4,296],[0,260,16,496],[16,264,4,408],[20,284,4,144],[336,300,4,84],[332,304,4,80],[340,304,4,84],[24,392,4,8],[24,420,4,4],[644,440,8,256],[224,524,96,12],[228,536,8,12],[244,536,16,4],[268,536,44,4],[224,540,4,8],[316,540,4,132],[228,620,12,60],[160,624,52,48],[220,624,8,52],[240,624,4,52],[20,628,96,44],[128,628,32,44],[212,628,8,44],[116,632,12,40],[16,676,4,136],[228,680,8,4],[648,696,4,4],[224,744,20,48],[4,756,12,180],[0,760,4,172],[364,780,44,20],[360,784,4,8],[228,792,16,28],[20,796,20,12],[72,796,156,12],[392,800,16,112],[652,800,4,28],[24,808,12,4],[72,808,148,4],[224,808,4,12],[72,812,28,4],[164,812,60,4],[16,816,4,120],[80,816,20,4],[168,816,56,4],[84,820,16,24],[604,836,48,36],[652,840,4,36],[84,844,8,4],[604,872,44,8],[84,880,16,56],[604,880,36,32],[224,884,8,52],[232,888,4,48],[236,892,4,44],[640,892,4,44],[240,896,4,40],[644,896,8,40],[652,900,8,36],[660,908,4,28],[44,912,36,24],[100,912,36,24],[164,912,56,24],[352,912,36,20],[392,912,12,24],[416,912,16,24],[452,912,4,20],[480,912,44,20],[564,912,16,24],[596,912,4,24],[604,912,20,24],[628,912,12,24],[20,916,24,20],[136,916,28,20],[220,916,4,20],[244,916,12,20],[348,916,4,8],[388,916,4,20],[404,916,12,20],[432,916,20,16],[456,916,24,16],[524,916,40,16],[580,916,16,20],[624,916,4,20],[80,920,4,16],[600,920,4,16],[356,932,32,4],[432,932,8,4],[468,932,16,4],[504,932,20,4],[532,932,32,4],[48,936,32,4],[100,936,28,4]],"A-205":[[4,52,32,56],[340,52,52,172],[0,56,4,56],[392,56,4,164],[4,108,28,4],[628,168,36,20],[0,172,44,16],[416,172,200,16],[44,176,296,8],[412,176,4,12],[616,176,4,12],[44,184,292,4],[0,188,20,672],[644,188,20,732],[340,224,20,12],[340,236,16,428],[356,292,4,80],[360,296,4,68],[20,436,12,272],[356,516,92,16],[428,532,20,8],[432,540,12,4],[428,612,24,52],[460,612,16,52],[452,616,8,48],[476,616,32,48],[508,620,136,44],[428,664,20,8],[32,688,4,4],[20,708,8,48],[432,732,12,76],[428,736,4,72],[264,772,52,16],[444,780,148,20],[592,784,4,20],[628,784,16,16],[264,788,20,132],[568,800,24,8],[568,808,16,28],[584,812,4,8],[20,820,16,44],[36,824,36,44],[28,864,4,4],[568,864,16,56],[40,868,32,52],[428,872,20,48],[36,888,4,32],[32,892,4,28],[0,900,32,20],[72,900,192,20],[284,900,36,20],[412,900,16,20],[448,900,120,20],[584,900,60,20]],"A-202":[[0,0,264,20],[348,0,548,20],[0,20,64,4],[68,20,116,4],[240,20,24,12],[348,20,8,8],[380,20,24,4],[576,20,144,8],[880,20,16,24],[0,24,48,4],[52,24,4,4],[68,24,60,4],[168,24,16,4],[236,24,4,32],[380,24,20,4],[0,28,40,8],[72,28,52,4],[176,28,4,4],[576,28,84,4],[688,28,32,4],[76,32,40,4],[120,32,4,4],[240,32,20,96],[576,32,80,4],[692,32,28,12],[0,36,36,4],[76,36,24,4],[620,36,36,4],[0,40,32,8],[84,40,16,20],[620,40,32,8],[76,44,8,16],[100,44,4,20],[704,44,16,4],[884,44,12,4],[0,48,24,4],[72,48,4,8],[104,48,8,8],[636,48,8,4],[636,52,4,4],[108,56,8,8],[92,60,8,4],[236,68,4,4],[0,80,16,624],[16,84,4,620],[620,84,16,48],[704,84,16,304],[880,84,16,616],[380,92,16,120],[348,112,32,20],[396,112,92,20],[492,112,36,168],[532,112,88,20],[636,112,12,20],[684,112,20,20],[344,116,4,16],[488,116,4,16],[528,116,4,164],[648,116,4,16],[680,116,4,12],[340,120,4,8],[244,128,16,4],[372,132,8,148],[396,172,4,8],[380,212,12,68],[720,228,4,16],[792,228,88,16],[724,232,4,12],[240,264,20,124],[340,264,32,16],[392,264,16,16],[468,264,24,16],[532,264,8,16],[596,264,108,12],[236,268,4,120],[600,276,104,4],[260,372,260,16],[588,372,40,16],[696,372,8,16],[340,388,20,312],[596,388,20,316],[360,432,4,52],[876,432,4,40],[360,488,4,28],[20,496,4,120],[24,500,4,116],[616,512,8,64],[876,512,4,4],[360,536,4,4],[360,548,4,52],[876,564,4,40],[620,576,4,4],[360,612,4,8],[360,636,4,20],[84,652,56,156],[764,652,48,160],[760,656,4,156],[812,656,4,152],[144,688,88,16],[364,688,24,16],[548,688,48,16],[616,688,80,16],[20,692,64,12],[140,692,4,8],[232,692,108,12],[388,692,56,12],[472,692,76,8],[696,692,64,8],[816,692,60,12],[444,696,4,8],[876,696,4,4],[344,700,16,4],[476,700,72,4],[696,700,60,4],[420,760,56,52],[88,808,52,4],[424,812,52,4],[764,812,12,4]],"A-207":[[368,0,48,140],[416,8,108,4],[540,8,112,4],[416,96,8,16],[560,96,84,16],[100,100,268,12],[424,100,136,12],[100,112,64,32],[256,112,44,12],[428,112,128,4],[628,112,16,620],[300,116,4,8],[260,124,40,4],[100,144,60,12],[100,156,56,4],[100,160,16,12],[104,172,12,272],[496,232,132,16],[492,236,4,16],[496,248,60,8],[624,248,4,12],[492,308,16,216],[100,316,4,304],[116,332,304,16],[484,332,8,12],[420,336,4,12],[488,344,4,4],[116,348,300,16],[564,360,64,16],[212,364,56,4],[348,364,68,4],[560,364,4,8],[572,376,40,4],[624,376,4,12],[572,380,16,12],[592,380,16,4],[600,384,4,4],[508,412,68,12],[400,428,12,220],[508,428,4,8],[412,432,4,212],[104,444,8,532],[92,448,8,12],[84,452,8,8],[112,452,4,524],[560,456,68,12],[96,464,4,132],[92,468,4,128],[564,468,64,4],[72,472,20,16],[72,488,8,4],[88,488,4,4],[72,492,4,4],[60,496,8,4],[80,496,12,12],[64,500,16,88],[56,504,8,84],[52,508,4,8],[84,508,8,80],[80,512,4,76],[44,516,8,72],[52,520,4,68],[24,524,20,64],[8,536,4,68],[20,536,4,60],[0,540,8,48],[12,540,8,60],[116,540,28,48],[144,556,256,16],[144,572,4,8],[220,572,12,4],[304,572,40,4],[312,576,8,4],[328,576,16,4],[328,580,4,4],[336,580,8,4],[496,580,8,32],[508,580,28,24],[416,584,8,20],[492,584,4,28],[504,584,4,28],[536,584,16,20],[624,584,4,20],[24,588,4,4],[88,588,4,4],[116,588,4,8],[480,588,12,12],[552,588,72,16],[12,600,4,4],[484,600,8,4],[492,664,16,64],[600,680,12,20],[616,680,8,20],[508,684,92,16],[612,684,4,16],[624,684,4,16],[380,712,32,164],[644,712,84,20],[496,728,12,4],[668,732,32,4],[708,732,20,4],[712,736,16,8],[100,740,4,92],[304,772,4,28],[320,772,8,28],[336,772,4,28],[288,776,16,24],[308,776,12,24],[328,776,8,24],[0,780,48,48],[116,780,172,20],[340,780,40,20],[116,800,20,4],[220,800,52,4],[116,804,12,12],[224,804,8,4],[240,804,20,4],[264,804,4,4],[116,816,8,4],[116,820,4,8],[716,856,12,220],[576,860,72,16],[704,860,12,20],[572,864,4,8],[616,876,16,236],[712,880,4,196],[104,980,12,100],[632,1064,80,12],[8,1080,8,32],[100,1080,4,32],[0,1084,8,28],[16,1084,84,28],[104,1084,8,28],[112,1088,344,24],[456,1096,160,16]],"A-204":[[304,0,44,136],[348,4,4,132],[352,88,8,20],[84,92,84,16],[360,92,12,16],[168,96,124,12],[296,96,8,12],[372,96,236,12],[292,100,4,8],[84,108,16,600],[164,108,84,4],[256,108,36,4],[412,108,48,8],[548,108,60,20],[416,116,44,4],[552,128,56,24],[596,168,12,36],[596,204,8,872],[604,216,4,728],[100,224,128,16],[168,240,60,4],[168,244,48,4],[220,244,4,4],[216,296,8,212],[212,300,4,204],[224,300,4,208],[228,320,12,8],[300,320,296,16],[296,324,4,8],[228,328,8,4],[228,332,4,4],[304,336,292,16],[100,348,64,16],[304,352,64,4],[448,352,52,4],[100,364,56,4],[100,368,44,4],[100,372,28,4],[100,376,8,4],[100,380,4,8],[608,392,4,16],[148,396,64,16],[308,412,8,212],[608,412,4,20],[304,416,4,208],[316,416,4,208],[100,440,64,16],[608,440,4,8],[608,464,4,40],[656,512,8,4],[660,516,12,56],[572,520,24,52],[608,520,52,52],[672,520,28,52],[568,524,4,44],[700,524,4,44],[320,536,248,16],[328,552,4,4],[340,552,4,4],[372,552,196,4],[376,556,60,4],[564,556,4,8],[168,560,44,24],[376,560,52,4],[212,564,16,20],[376,564,32,4],[100,568,68,16],[228,568,16,12],[296,568,8,12],[376,568,4,4],[592,572,4,12],[608,572,20,4],[684,572,16,4],[608,576,12,4],[692,576,8,4],[228,580,12,4],[300,580,4,4],[608,580,8,4],[216,584,16,4],[608,584,4,16],[216,588,12,4],[592,604,4,4],[220,640,8,68],[216,644,4,64],[212,648,4,60],[104,656,4,24],[100,660,4,20],[108,660,104,20],[4,688,80,20],[308,688,32,160],[0,692,4,28],[304,692,4,152],[4,708,44,4],[4,712,40,8],[608,716,4,68],[340,756,256,16],[660,756,44,44],[436,772,64,8],[564,772,32,4],[432,776,4,4],[592,776,4,28],[0,792,20,284],[20,832,8,20],[80,832,72,12],[84,844,64,4],[96,848,16,228],[20,852,4,4],[604,948,4,128],[20,1028,76,32],[608,1044,96,32],[268,1052,328,24],[20,1060,16,4],[56,1060,40,4],[112,1060,152,16],[20,1064,12,4],[60,1064,36,8],[264,1064,4,12],[20,1068,8,4],[20,1072,4,4],[64,1072,32,4]],"A-203":[[152,0,588,16],[740,4,4,24],[152,16,16,224],[316,16,424,4],[320,20,420,4],[448,24,164,4],[636,24,104,8],[636,32,12,120],[60,36,92,16],[60,52,32,28],[136,52,16,24],[140,76,12,4],[60,80,16,172],[80,80,4,4],[148,80,4,20],[636,152,4,108],[640,156,4,312],[644,160,4,100],[76,220,8,20],[140,220,12,20],[168,220,36,20],[324,220,32,152],[136,224,4,16],[204,224,4,12],[356,224,4,152],[76,240,4,8],[636,264,4,84],[644,264,4,88],[696,268,48,8],[696,276,44,36],[360,296,276,12],[408,308,228,4],[60,312,16,88],[408,312,44,4],[512,312,12,4],[556,312,8,4],[728,312,4,4],[408,316,12,4],[560,316,4,4],[236,320,12,72],[408,320,8,4],[76,324,4,72],[248,324,4,64],[80,344,156,16],[636,352,4,116],[56,356,4,40],[0,360,56,16],[328,372,28,4],[0,376,40,4],[44,376,12,4],[644,376,4,92],[0,380,32,4],[48,380,8,4],[0,384,24,4],[52,384,4,8],[0,388,16,12],[0,428,16,512],[64,428,16,36],[324,436,16,92],[236,448,12,56],[16,452,16,12],[60,452,4,12],[80,452,156,12],[248,452,12,16],[316,452,8,16],[56,456,4,8],[260,456,4,8],[76,464,36,4],[136,464,12,4],[180,464,20,4],[220,464,16,4],[228,468,8,4],[320,468,4,4],[232,472,4,16],[724,480,12,56],[648,484,4,56],[652,488,4,52],[720,488,4,60],[612,492,36,44],[656,492,64,56],[736,492,4,44],[248,496,4,8],[608,496,4,40],[740,496,4,40],[340,508,268,16],[612,536,20,4],[636,536,8,4],[724,540,4,4],[656,548,40,4],[712,548,8,4],[240,552,8,156],[656,552,28,8],[236,556,4,152],[248,556,4,148],[16,560,220,16],[656,560,24,8],[656,568,20,4],[656,572,16,4],[16,576,176,12],[196,576,40,12],[656,576,12,36],[192,580,4,8],[16,588,160,8],[324,588,12,144],[668,592,4,20],[16,596,12,4],[144,596,28,4],[672,596,4,16],[16,600,8,4],[144,600,4,4],[152,600,20,4],[16,604,4,4],[152,604,12,4],[152,608,8,4],[152,612,4,4],[656,612,8,4],[656,616,4,4],[636,624,12,76],[16,688,84,12],[148,688,88,8],[152,696,84,4],[16,700,80,4],[156,700,80,4],[336,704,312,32],[328,732,8,8],[436,736,16,4],[464,736,4,4],[480,736,4,4],[496,736,4,4],[584,736,4,4],[596,736,4,4],[636,736,12,152],[16,756,4,8],[240,764,12,108],[236,768,4,104],[324,796,12,20],[232,800,4,32],[336,800,4,16],[252,804,72,12],[340,804,28,12],[352,816,16,220],[16,868,4,16],[596,888,48,56],[592,892,4,52],[644,892,4,52],[368,904,28,132],[396,908,4,124],[228,928,124,20],[448,928,144,16],[400,932,48,8],[20,936,68,8],[404,940,44,4],[344,948,8,4],[348,952,4,8]],"A-201":[[40,0,592,16],[40,16,428,4],[616,16,16,224],[40,20,424,4],[40,24,312,4],[44,28,100,4],[148,28,12,4],[336,28,16,4],[140,32,8,436],[336,32,12,4],[336,36,8,4],[632,36,92,12],[632,48,20,4],[684,48,40,4],[632,52,16,20],[692,52,32,16],[700,68,24,12],[632,72,12,8],[632,80,4,4],[708,80,16,172],[428,220,28,156],[580,220,36,20],[632,220,12,20],[700,220,8,20],[644,224,4,12],[136,260,4,148],[40,268,48,44],[148,292,280,16],[148,308,276,4],[220,312,40,4],[340,312,36,4],[708,312,16,88],[220,316,16,4],[360,316,16,4],[220,320,12,4],[368,320,8,8],[532,320,16,72],[548,344,160,16],[724,356,56,28],[780,360,4,40],[724,384,24,4],[752,384,28,4],[724,388,12,4],[760,388,20,12],[536,392,8,4],[724,392,4,4],[136,412,4,56],[708,424,12,44],[776,424,8,520],[720,428,4,40],[768,428,8,516],[444,436,12,92],[456,440,4,88],[532,448,16,56],[724,448,4,20],[460,452,8,12],[520,452,12,16],[548,452,160,16],[752,452,16,16],[460,464,4,36],[548,468,8,8],[596,468,4,4],[548,476,4,16],[48,480,8,56],[56,484,4,52],[132,484,4,140],[60,488,12,48],[116,488,16,104],[40,492,8,44],[72,492,44,44],[136,492,36,44],[172,508,272,16],[252,524,64,4],[80,536,36,8],[136,536,12,160],[84,544,32,4],[88,548,28,4],[104,552,12,4],[532,552,16,152],[108,556,8,20],[92,560,4,8],[548,560,220,28],[96,564,4,12],[100,568,4,12],[104,572,4,8],[112,576,4,16],[444,588,16,144],[608,588,160,4],[120,592,12,4],[612,592,20,4],[676,592,4,4],[128,596,4,28],[548,688,84,16],[684,688,84,12],[136,696,8,4],[752,700,16,4],[136,704,308,28],[536,704,16,4],[148,732,220,4],[376,732,80,4],[136,736,12,148],[188,736,4,4],[232,736,12,4],[284,736,8,8],[444,736,12,4],[236,740,8,4],[536,764,12,108],[548,792,8,56],[444,796,12,20],[416,804,28,12],[456,804,80,12],[416,816,12,220],[548,848,4,4],[140,884,8,4],[136,892,52,48],[384,904,32,132],[192,928,144,16],[428,928,128,20],[188,932,4,8],[336,932,44,12],[556,936,108,8],[736,936,32,8],[136,940,48,4],[380,940,4,12],[664,940,4,4],[376,944,4,8],[648,944,8,12],[428,948,56,16],[428,964,52,4],[428,968,48,4],[428,972,44,4],[428,976,40,12],[428,988,32,4],[428,992,28,4],[428,996,24,4],[428,1e3,20,8],[428,1008,12,4],[428,1012,4,20],[432,1024,4,8]],"A-206":[[284,0,56,180],[652,0,44,56],[340,4,4,636],[344,8,28,8],[656,56,40,4],[0,120,32,20],[32,124,4,16],[656,124,40,16],[36,128,8,4],[48,128,216,12],[280,128,4,4],[344,128,312,12],[0,140,20,772],[52,140,48,4],[116,140,148,4],[344,140,4,4],[676,140,20,708],[328,180,12,460],[20,216,4,176],[348,252,8,88],[344,256,4,84],[348,340,4,4],[24,356,4,4],[24,376,4,4],[668,400,8,272],[664,404,4,252],[324,484,4,20],[232,488,92,16],[232,504,16,8],[232,512,12,4],[176,588,8,56],[228,588,20,64],[168,592,8,52],[184,592,16,52],[220,592,8,52],[248,592,4,56],[20,596,148,48],[200,596,20,48],[224,644,4,4],[664,660,4,4],[672,672,4,16],[232,716,16,80],[248,720,4,72],[228,744,4,20],[368,756,52,12],[420,760,4,152],[20,768,20,16],[72,768,160,16],[372,768,48,4],[404,772,16,140],[72,784,32,4],[176,784,56,8],[76,788,28,8],[176,792,8,4],[188,792,44,4],[84,796,20,24],[624,808,52,40],[624,848,44,12],[676,848,8,4],[84,856,16,56],[232,860,16,52],[624,860,36,52],[228,864,4,48],[660,864,4,48],[664,868,8,44],[248,872,4,4],[672,872,4,40],[676,880,8,32],[684,884,4,4],[20,892,64,20],[100,892,128,20],[248,892,16,20],[360,892,44,20],[424,892,200,20],[684,892,12,20]]},size:{"A-102":[875,856],"A-104":[759,1055],"A-107":[731,1050],"A-101":[713,1011],"A-103":[691,972],"A-105":[647,860],"A-106":[665,942],"A-205":[665,921],"A-202":[899,865],"A-207":[730,1114],"A-204":[706,1078],"A-203":[783,1037],"A-201":[786,1037],"A-206":[699,913]}};var Qf=window.CONFIG,De=i=>document.querySelector(i),_s=matchMedia("(pointer:coarse)").matches,Vo=matchMedia("(prefers-reduced-motion:reduce)").matches,Bo={A:{plan:"pA",floors:[3,4,10,11,17,18],area:1103.1,service:151.8,name:"\u0637\u0627\u0628\u0642 \u0646\u0645\u0648\u0630\u062C\u064A \u2014 \u0627\u0644\u0646\u0645\u0637 A"},B:{plan:"pB",floors:[7,8,13,14,21,22,23],area:1103.1,service:151.8,name:"\u0637\u0627\u0628\u0642 \u0646\u0645\u0648\u0630\u062C\u064A \u2014 \u0627\u0644\u0646\u0645\u0637 B"},C:{plan:"pC",floors:[5,9,15,19],area:1060.4,service:151.8,name:"\u0637\u0627\u0628\u0642 \u0646\u0645\u0648\u0630\u062C\u064A \u2014 \u0627\u0644\u0646\u0645\u0637 C"},D:{plan:"pD",floors:[6,12,16,20],area:1060.4,service:151.8,name:"\u0637\u0627\u0628\u0642 \u0646\u0645\u0648\u0630\u062C\u064A \u2014 \u0627\u0644\u0646\u0645\u0637 D"},T:{plan:"p24",floors:[24],area:1134.5,service:125.2,name:"\u0637\u0627\u0628\u0642 \u0627\u0644\u062A\u0631\u0627\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u0633\u0627\u0628\u062D"},P:{plan:"p25",floors:[25],area:1103.1,service:151.8,name:"\u0627\u0644\u0628\u0646\u062A\u0647\u0627\u0648\u0633"}},yi={};for(let i in Bo)for(let t of Bo[i].floors)yi[t]=i;var u6={available:"\u0645\u062A\u0627\u062D",reserved:"\u0645\u062D\u062C\u0648\u0632",sold:"\u0645\u0628\u0627\u0639"},d6=i=>i===1?"\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0648\u0627\u062D\u062F\u0629":i===2?"\u063A\u0631\u0641\u062A\u0627 \u0646\u0648\u0645":i+" \u063A\u0631\u0641 \u0646\u0648\u0645",Vt=(i,t,e,n)=>[i,t,e,n],f6=[{id:"A",beds:2,pos:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u0634\u0645\u0627\u0644\u064A\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",r:[Vt(92,133,283,497)],rooms:["\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0637\u0639\u0627\u0645","\u0645\u0637\u0628\u062E","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0631\u0626\u064A\u0633\u064A\u0629","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0628\u0633\u0631\u064A\u0631\u064A\u0646","\u062D\u0645\u0651\u0627\u0645\u0627\u062A \u0648\u0634\u0631\u0641\u0629"]},{id:"B",beds:1,pos:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0627\u0644\u0634\u0645\u0627\u0644\u064A\u0629",r:[Vt(287,133,480,362)],rooms:["\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0637\u0639\u0627\u0645","\u0645\u0637\u0628\u062E \u0645\u0641\u062A\u0648\u062D","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0631\u0626\u064A\u0633\u064A\u0629","\u062D\u0645\u0651\u0627\u0645 \u0648\u0634\u0631\u0641\u0629"]},{id:"C",beds:1,pos:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0627\u0644\u0634\u0645\u0627\u0644\u064A\u0629",r:[Vt(483,133,680,362)],rooms:["\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0637\u0639\u0627\u0645","\u0645\u0637\u0628\u062E \u0645\u0641\u062A\u0648\u062D","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0631\u0626\u064A\u0633\u064A\u0629","\u062D\u0645\u0651\u0627\u0645 \u0648\u0634\u0631\u0641\u0629"]},{id:"D",beds:2,pos:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u0634\u0645\u0627\u0644\u064A\u0629 \u0627\u0644\u0634\u0631\u0642\u064A\u0629",r:[Vt(683,133,878,497)],rooms:["\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0637\u0639\u0627\u0645","\u0645\u0637\u0628\u062E","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0631\u0626\u064A\u0633\u064A\u0629","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0628\u0633\u0631\u064A\u0631\u064A\u0646","\u062D\u0645\u0651\u0627\u0645\u0627\u062A \u0648\u0634\u0631\u0641\u0629"]},{id:"E",beds:3,pos:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u062C\u0646\u0648\u0628\u064A\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",r:[Vt(92,500,283,866),Vt(283,640,340,866)],rooms:["\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0637\u0639\u0627\u0645","\u0645\u0637\u0628\u062E","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0631\u0626\u064A\u0633\u064A\u0629","\u063A\u0631\u0641\u062A\u0627 \u0646\u0648\u0645 \u0628\u0633\u0631\u064A\u0631\u064A\u0646","\u062D\u0645\u0651\u0627\u0645\u0627\u062A \u0648\u0634\u0631\u0641\u0629"]},{id:"F",beds:2,pos:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0627\u0644\u062C\u0646\u0648\u0628\u064A\u0629",r:[Vt(343,640,627,866)],rooms:["\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0645\u0637\u0628\u062E","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0631\u0626\u064A\u0633\u064A\u0629","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0628\u0633\u0631\u064A\u0631\u064A\u0646","\u062D\u0645\u0651\u0627\u0645\u0627\u062A \u0648\u0634\u0631\u0641\u0629"]},{id:"G",beds:3,pos:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u062C\u0646\u0648\u0628\u064A\u0629 \u0627\u0644\u0634\u0631\u0642\u064A\u0629",r:[Vt(687,500,878,866),Vt(630,640,687,866)],rooms:["\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0637\u0639\u0627\u0645","\u0645\u0637\u0628\u062E","\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0631\u0626\u064A\u0633\u064A\u0629","\u063A\u0631\u0641\u062A\u0627 \u0646\u0648\u0645 \u0628\u0633\u0631\u064A\u0631\u064A\u0646","\u062D\u0645\u0651\u0627\u0645\u0627\u062A \u0648\u0634\u0631\u0641\u0629"]}],su={A:{A:["A-107",198,2,3,3,"1+2"],B:["A-106",103,1,1,1,"1+1"],C:["A-105",99,1,1,1,"1+1"],D:["A-104",182,2,3,2,"1+2"],E:["A-101",203,3,3,2,"3+1"],F:["A-102",150,2,3,1,"1+2"],G:["A-103",219,3,3,3,"3+1"]},B:{A:["A-207",179,2,3,2,"1+2"],B:["A-206",99,1,1,1,"1+1"],C:["A-205",103,1,1,1,"1+1"],D:["A-204",195,2,3,3,"1+2"],E:["A-201",222,3,3,3,"1+3"],F:["A-202",150,2,3,1,"1+2"],G:["A-203",207,3,3,2,"1+3"]}},ru=(i,t)=>{let e=su[i]&&su[i][t];return e&&{code:e[0],area:e[1],beds:e[2],bath:e[3],balc:e[4],sys:e[5]}},p6=i=>i===1?"\u062D\u0645\u0651\u0627\u0645":"\u062D\u0645\u0651\u0627\u0645\u0627\u062A",m6=i=>i===1?"\u0634\u0631\u0641\u0629":"\u0634\u0631\u0641\u0627\u062A",jf={T:[{id:"\u0645\u0633\u0628\u062D",label:"\u0627\u0644\u0645\u0633\u0628\u062D \u0627\u0644\u0634\u0645\u0627\u0644\u064A",r:[Vt(90,90,300,205)]},{id:"\u062D\u062F\u064A\u0642\u0629",label:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0645\u0639\u0644\u0651\u0642\u0629",r:[Vt(352,95,625,240)]},{id:"\u062C\u0644\u0633\u0629",label:"\u062C\u0644\u0633\u0629 \u0627\u0644\u062A\u0631\u0627\u0633",r:[Vt(660,95,890,240)]},{id:"\u0645\u0633\u0628\u062D\u0662",label:"\u0627\u0644\u0645\u0633\u0628\u062D \u0627\u0644\u062C\u0646\u0648\u0628\u064A \u0627\u0644\u0634\u0631\u0642\u064A",r:[Vt(775,690,890,870)]},{id:"\u0635\u0627\u0644\u0629",label:"\u0627\u0644\u0635\u0627\u0644\u0629 \u0648\u0627\u0644\u0645\u0637\u0628\u062E",r:[Vt(390,710,766,858)]},{id:"\u0646\u0648\u0645",label:"\u062C\u0646\u0627\u062D \u0627\u0644\u0646\u0648\u0645 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",r:[Vt(125,710,385,858)]}],P:[{id:"\u0645\u0633\u0628\u062D",label:"\u0627\u0644\u0645\u0633\u0628\u062D \u0627\u0644\u062E\u0627\u0635",r:[Vt(122,235,300,315)]},{id:"\u0645\u0633\u0628\u062D\u0662",label:"\u0627\u0644\u0645\u0633\u0628\u062D \u0627\u0644\u0634\u0631\u0642\u064A",r:[Vt(690,695,765,872)]},{id:"\u062A\u0631\u0627\u0633",label:"\u062D\u062F\u064A\u0642\u0629 \u0648\u062A\u0631\u0627\u0633 \u0639\u0644\u0648\u064A",r:[Vt(345,220,815,355)]},{id:"\u0627\u0633\u062A\u0642\u0628\u0627\u0644",label:"\u0635\u0627\u0644\u0629 \u0627\u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0648\u0627\u0644\u0637\u0639\u0627\u0645",r:[Vt(405,720,668,865)]},{id:"\u0645\u0639\u064A\u0634\u0629",label:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0639\u064A\u0634\u0629",r:[Vt(130,355,272,500)]},{id:"\u0645\u0637\u0628\u062E",label:"\u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u0637\u0639\u0627\u0645",r:[Vt(130,505,275,640)]},{id:"\u0646\u0648\u0645",label:"\u062C\u0646\u0627\u062D \u0627\u0644\u0646\u0648\u0645",r:[Vt(130,645,405,865)]}]},pc=[[205,866,290,903],[383,866,585,918],[678,866,765,903]],Zf={A:[[57,98,205,133],[57,133,92,262],[383,82,475,133],[498,98,585,133],[678,98,765,133],[878,300,912,500],[878,400,930,495],[878,515,912,690],[780,866,912,903],[40,397,92,495],[57,500,92,690],[57,710,92,740],...pc],B:[[205,98,290,133],[385,82,585,133],[678,98,765,133],[780,98,912,133],[878,133,912,262],[55,298,92,495],[40,510,92,605],[57,745,92,903],[92,868,205,903],[878,300,912,495],[878,510,930,605],[878,605,912,690],...pc],C:[[205,98,290,133],[385,82,585,133],[678,98,765,133],[57,398,92,495],[40,508,92,620],[878,398,912,495],[878,510,930,620],...pc],D:[[205,98,290,133],[383,98,475,133],[498,98,585,133],[678,98,765,133],[40,397,92,495],[57,510,92,600],[878,397,930,495],[878,510,912,620],...pc]},Pn=De("#gl"),Vi=De("#stage"),In=new sc({canvas:Pn,antialias:!0,powerPreference:"high-performance"});In.setPixelRatio(Math.min(devicePixelRatio,_s?1.5:2));In.toneMapping=as;In.toneMappingExposure=1.12;In.shadowMap.enabled=!0;In.shadowMap.type=fl;var tp=new mr(In),g6=tp.fromScene(new fc,.04).texture,xi=33/846,Gi=i=>(i-485)*xi,Hi=i=>(i-500)*xi,Ie=3.4,_6=8,Wo=i=>_6+(i-3)*Ie,ou=Wo(25)+Ie,Sr=(i,t,e,n,s,r)=>{let o=new $e(i,t,e);return o.translate(n,s,r),o},Je=(i,t,e,n,s,r)=>Sr((e-i)*xi,r,(n-t)*xi,Gi((i+e)/2),s+r/2,Hi((t+n)/2)),he=i=>new Pi(i),$f=7,et=()=>($f=$f*16807%2147483647)/2147483647;function ep(i){let t=document.createElement("canvas");t.width=512,t.height=64;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,64);for(let s=0;s<16;s++)if(et()<i){let r=s*32,o=.3+et()*.6,a=["255,196,120","255,214,160","255,180,96"][et()*3|0],l=e.createLinearGradient(0,0,0,64);l.addColorStop(0,`rgba(${a},${o})`),l.addColorStop(1,`rgba(${a},${o*.4})`),e.fillStyle=l,e.fillRect(r+2,3,28,58),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(r+2+et()*18,3,4+et()*8,58)}let n=new es(t);return n.colorSpace=Ge,n.wrapS=ji,n}var x6=new I(-.86,.2,-.46).normalize();function np(){return new ne(new is(7000,48,24),new Be({side:We,depthWrite:!1,fog:!1,uniforms:{sd:{value:x6}},vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 sd;varying vec3 v;void main(){float h=v.y;
  vec3 c=mix(vec3(.98,.66,.38),vec3(.70,.68,.70),smoothstep(-.01,.12,h));
  c=mix(c,vec3(.27,.42,.66),smoothstep(.08,.38,h));c=mix(c,vec3(.12,.25,.50),smoothstep(.35,.9,h));
  if(h<0.)c=mix(c,vec3(.16,.14,.11),smoothstep(0.,-.12,h));
  float s=max(dot(v,sd),0.);c+=vec3(.50,.30,.12)*pow(s,10.)+vec3(1.4,1.0,.6)*pow(s,400.);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}))}var ip=new oi;ip.add(np());var Mr=tp.fromScene(ip,.02,1,5e3).texture,_i={white:he({color:15986146,roughness:.7,emissive:1511949}),slab:he({color:14538442,roughness:.75}),dark:he({color:2500650,roughness:.6,metalness:.3}),fin:he({color:4011569,roughness:.5,metalness:.45}),mullion:he({color:2304812,roughness:.35,metalness:.8}),deck:he({color:9070667,roughness:.8}),wood:he({color:10119747,roughness:.6}),green:he({color:4876844,roughness:1,flatShading:!0}),leaf:he({color:7309884,roughness:1,flatShading:!0}),rail:he({color:12576480,roughness:.05,metalness:.6,transparent:!0,opacity:.28,envMap:g6}),water:he({color:4831686,roughness:.08,metalness:.4,envMap:Mr}),lamp:new Mn({color:new Nt(2.6,1.9,1.1)}),shop:he({color:6968384,emissive:16777215,emissiveMap:ep(.97),emissiveIntensity:.8,roughness:.2,metalness:.4,envMap:Mr})};for(let i=0;i<4;i++)_i["glass"+i]=he({color:4160115,roughness:.06,metalness:.92,envMap:Mr,envMapIntensity:1.05,emissive:16777215,emissiveMap:ep(.2),emissiveIntensity:.5});var gi={},Te=(i,t)=>{(gi[i]||(gi[i]=[])).push(t)},br=(i,t,e,n,s)=>{let r=new sr(n,0);r.scale(1,.8+et()*.5,1),r.translate(i,t,e),Te(s||(et()<.5?"green":"leaf"),r)};function sp(i,t,e,n){let s=new js(n*.16,n,7);s.translate(i,t+n/2,e),Te("green",s)}function mc(i,t,e,n,s,r,o,a){let l=(v,_,g,x,E,M,w)=>{let b=Sr(_,g,x,E,M,w);b.rotateY(n),b.translate(t,0,e),Te(v,b)},h=(v,_,g,x,E,M,w)=>{let b=Sr(v,_,g,x,E,M),m=b.attributes.uv,T=et();for(let D=0;D<m.count;D++)m.setX(D,m.getX(D)*v/36+T);b.rotateY(n),b.translate(t,0,e),Te("glass"+w,b)},c=(v,_)=>{let g=Math.cos(n),x=Math.sin(n);return[t+v*g+_*x,e-v*x+_*g]},u=Ie-.36,d=s+.36+u/2;h(i,u,.1,0,d,-.05,(r+o)%4),l("white",i,.34,.34,0,s+Ie-.2,.17),l("white",i+.2,.42,.55,0,s+.18,.18);let f=[["G",.17],["B",.125],["L",.07],["B",.125],["W",.1],["B",.125],["L",.07],["G",.215]];o%2&&(f=f.slice().reverse());let p=-i/2;f.forEach(([v,_],g)=>{let x=_*i,E=p+x/2;if(p+=x,v==="G"){let M=a?.3:.85;h(x-.5,u,M,E,d,M/2,(r+g)%4);let w=Math.max(3,Math.round(x/1.15));for(let b=0;b<=w;b++)l("mullion",.08,u,.08,E-(x-.5)/2+b*(x-.5)/w,d,M+.02);if(l("white",x,.46,M+.35,E,s+.2,(M+.35)/2),l("white",.34,Ie,M+.2,E-x/2+.17,s+Ie/2,(M+.2)/2),l("white",.34,Ie,M+.2,E+x/2-.17,s+Ie/2,(M+.2)/2),!a&&(r*3+o*5+g)%13===0){l("white",x+.5,.5,2.1,E,s+.22,1.05),l("white",x+.5,.75,.18,E,s+.8,2.05);for(let b=0;b<11;b++){let[m,T]=c(E-x/2+(b+.5)*x/11,1.6+et()*.3);br(m,s+1.25+et()*.3,T,.38+et()*.3)}}}else if(v==="B"){l("white",.42,Ie,.75,E-x/2,s+Ie/2,.37),l("white",.42,Ie,.75,E+x/2,s+Ie/2,.37),l("mullion",.07,u,.07,E,d,.06);let M=(r+g+o)%2?-1:1;if(l("white",x*.34,u,.5,E+M*x*.3,d,.25),l("white",x,.62,.42,E,s+.58,.21),!a&&(r+g+o)%2===0&&(l("white",x-.1,.34,1.6,E,s+.22,.8),l("white",x-.1,1.15,.2,E,s+.93,1.52),l("white",.2,1.15,1.4,E-x/2+.15,s+.93,.8),et()<.14))for(let w=0;w<4;w++){let[b,m]=c(E-x/3+w*x/4.5,1);br(b,s+1.5,m,.3+et()*.2)}}else if(v==="L"){l("dark",x,Ie,.14,E,s+Ie/2,.07);let M=Math.max(4,Math.round(x/.32));for(let w=0;w<M;w++)l("fin",.12,Ie,.5,E-x/2+(w+.5)*x/M,s+Ie/2,.3)}else l("white",.6,Ie,.6,E,s+Ie/2,.3),l("white",x,.9,.2,E,s+.6,.1),l("mullion",.07,u,.07,E-x/4,d,.06),l("mullion",.07,u,.07,E+x/4,d,.06)})}function v6(i){let t=yi[i],e=Wo(i),n=Vt(92,133,878,866),s=Vt(84,125,886,874);t==="T"&&(n=Vt(90,255,770,865),s=Vt(85,90,895,895)),t==="P"&&(n=Vt(130,355,668,865),s=Vt(95,220,815,900)),Te("white",Je(...s,e,.36));let r=(n[2]-n[0])*xi,o=(n[3]-n[1])*xi,a=Gi((n[0]+n[2])/2),l=Hi((n[1]+n[3])/2),h=t==="T"||t==="P";if(mc(r,a,l+o/2,0,e,i,0,h),mc(o,a+r/2,l,Math.PI/2,e,i,1,h),mc(r,a,l-o/2,Math.PI,e,i,2,h),mc(o,a-r/2,l,-Math.PI/2,e,i,3,h),h){let[c,u,d,f]=s;for(let v of[Vt(c,u,d,u+2),Vt(c,f-2,d,f),Vt(c,u,c+2,f),Vt(d-2,u,d,f)])Te("rail",Je(...v,e+.36,1.2));for(let v of t==="T"?[Vt(118,110,275,200),Vt(785,700,872,865)]:[Vt(130,240,285,308),Vt(695,700,757,865)])Te("water",Je(...v,e+.36,.12));let p=t==="T"?[Vt(355,105,625,230),Vt(790,270,860,385),Vt(790,500,860,575),Vt(100,860,880,885)]:[Vt(355,240,535,325),Vt(668,360,750,560),Vt(110,872,800,895),Vt(100,330,120,860)];for(let[v,_,g,x]of p)for(let E=0;E<26;E++)br(Gi(v+et()*(g-v)),e+.75,Hi(_+et()*(x-_)),.35+et()*.65);for(let[v,_]of p.slice(0,2))sp(Gi(v+12),e+.36,Hi(_+12),3.2)}}function Uo(i,t,e,n,s){let r=new nr,o=i/2,a=t/2;r.moveTo(-o+e,-a),r.lineTo(o-e,-a),r.quadraticCurveTo(o,-a,o,-a+e),r.lineTo(o,a-e),r.quadraticCurveTo(o,a,o-e,a),r.lineTo(-o+e,a),r.quadraticCurveTo(-o,a,-o,a-e),r.lineTo(-o,-a+e),r.quadraticCurveTo(-o,-a,-o+e,-a);let l=new to(r,{depth:s,bevelEnabled:!1,curveSegments:10});return l.rotateX(-Math.PI/2),l.translate(0,n,0),l}function y6(){Te("shop",Uo(38,36,7,0,3)),Te("white",Uo(43,41,10,3,1.15)),Te("shop",Uo(37,35,7,4.15,2.75)),Te("white",Uo(42,40,10,6.9,1.1));let i=Uo(41.4,39.4,10,8,1.05);Te("rail",i);for(let t=0;t<28;t++){let e=t/28*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=1/Math.max(Math.abs(n),Math.abs(s)),o=n*r*18.6,a=s*r*17.6;Math.abs(o)>16.5&&Math.abs(a)>15.5||(t%3===0?sp(o,8,a,3+et()*1.6):br(o,8.7,a,.7+et()*.7))}for(let t=-16;t<=16;t+=4)for(let e of[-18,18])Te("mullion",Sr(.18,3,.18,t,1.5,e))}function M6(){Te("white",Je(140,365,660,860,ou,.45));let i=Vt(280,390,650,700),t=ou+.45;Te("dark",Je(...i,t,5));for(let e=280;e<=650;e+=13)Te("fin",Je(e,386,e+4,390,t,5.4)),Te("fin",Je(e,700,e+4,704,t,5.4));for(let e=390;e<=700;e+=13)Te("fin",Je(276,e,280,e+4,t,5.4)),Te("fin",Je(650,e,654,e+4,t,5.4));Te("white",Je(270,380,660,710,t+5.4,.35));for(let e=0;e<60;e++){let n=et()<.5;br(Gi(n?150+et()*110:150+et()*490),t+.7,Hi(n?380+et()*460:720+et()*120),.5+et()*.8)}for(let e=0;e<14;e++)br(Gi(300+et()*330),t+6.3,Hi(410+et()*270),.6+et()*.8)}var tn=new oi;tn.fog=new Gr(14267796,3500,9000);tn.add(np());tn.add(new lr(12439794,7232068,1.15));var Mi=new Ni(16761992,3.4);Mi.position.set(-330,230,175);Mi.target.position.set(0,0,120);tn.add(Mi.target);Mi.castShadow=!0;Mi.shadow.mapSize.setScalar(_s?2048:4096);Object.assign(Mi.shadow.camera,{left:-280,right:280,top:230,bottom:-190,near:40,far:900});Mi.shadow.bias=-5e-4;Mi.shadow.normalBias=.35;tn.add(Mi);var rp=new Ni(16770764,1.4);rp.position.set(80,60,160);tn.add(rp);var op=new Ni(14477055,.7);op.position.set(60,60,-160);tn.add(op);var pn=[...[[130,16],[67,46],[9,45],[-49,47],[-109,46],[-168,55]].map(([x,z])=>({x,z,side:1})),...[[81,-14],[25,-28],[-38,-19],[-99,-27],[-160,-16]].map(([x,z])=>({x,z,side:-1}))];(window.CONFIG.towers||[]).forEach((t,i)=>{pn[i]&&t&&(pn[i].x=+t[0],pn[i].z=+t[1])});for(let i=3;i<=25;i++)v6(i);y6();M6();{let i=new le;for(let t in gi){let e=new Ri(pi(gi[t].map(n=>n.index?n.toNonIndexed():n)),_i[t],pn.length);pn.forEach((n,s)=>e.setMatrixAt(s,i.makeTranslation(n.x,0,n.z))),e.castShadow=!["rail","lamp","shop"].includes(t)&&!t.startsWith("glass"),e.receiveShadow=!0,e.frustumCulled=!1,tn.add(e)}gi=null}var ap=[],lp=tn.children.filter(i=>i.isInstancedMesh&&i.count===pn.length);function uu(i){let t=new Nt;lp.forEach(e=>{pn.forEach((n,s)=>e.setColorAt(s,t.setScalar(!i||s===i-1?1:.5))),e.instanceColor.needsUpdate=!0})}uu(0);var gc=pn.map(()=>1),S6=new le,b3=new I;function b6(){let i=!1,t=Le&&pn[Le-1];pn.forEach((e,n)=>{let s=1;if(t&&n!==Le-1){let r=we.position.x-t.x,o=we.position.z-t.z,a=Math.hypot(r,o)||1,l=e.x-t.x,h=e.z-t.z,c=(l*r+h*o)/a,u=Math.abs(l*o-h*r)/a;c>14&&c<a+20&&u<34&&we.position.y<150&&(s=.001)}Math.abs(gc[n]-s)>.002&&(gc[n]+=(s-gc[n])*(Vo?1:.14),i=!0,lp.forEach(r=>{r.setMatrixAt(n,S6.makeScale(1,gc[n],1).setPosition(e.x,0,e.z)),r.instanceMatrix.needsUpdate=!0}))})}pn.forEach((i,t)=>{i.floors={};for(let e=3;e<=25;e++){let n=yi[e],s=n==="P"?Vt(95,220,815,900):n==="T"?Vt(85,90,895,895):Vt(55,100,915,900),r=Je(...s,Wo(e),Ie);r.translate(i.x,0,i.z),r.computeBoundingBox();let o=new ne(r,new Mn({visible:!1}));o.userData={f:e,t:t+1},o.updateMatrixWorld(),i.floors[e]=o,ap.push(o)}});var zo=[-74,2,82,160,330],Fo=[34,292,150,322];{let t=_s?2048:4096,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=t/1200,r=c=>t/2+c*s,o=(c,u,d,f,p)=>{n.fillStyle=p,n.fillRect(r(c),r(u),(d-c)*s,(f-u)*s)};n.beginPath();[[237.8, 364.4], [-203.4, 365.5], [-213.4, 177.2], [-212.5, 9.0], [-201.5, -168.2], [-118.1, -154.7], [-21.2, -127.4], [79.6, -78.0], [180.1, -7.1], [222.8, 57.8], [234.9, 129.2], [227.9, 218.0], [231.5, 294.6]].forEach((q,i)=>n[i?"lineTo":"moveTo"](r(q[0]),r(q[1])));n.closePath();n.fillStyle="#46602f";n.fill();n.strokeStyle="#35383b";n.lineWidth=18*s;n.stroke();n.clip();o(-186,-90,186,340,"#3f5a2a");for(let c=0;c<22e3;c++)n.fillStyle=`rgba(${et()<.5?"95,126,52":"44,68,30"},.3)`,n.fillRect(r(et()*370-185),r(et()*428-89),2+et()*7,2+et()*7);for(let c of zo)o(-182,c-6,182,c+6,"#35383b");for(let c of[-176,176])o(c-6,-80,c+6,336,"#35383b");o(-7,82,7,330,"#35383b"),o(-1,88,1,324,"#4c6a30");for(let c=-180;c<180;c+=9)for(let u of zo)o(c,u,c+4,u+.5,"#e8e2d4");n.strokeStyle="#b7a88e",n.lineWidth=3*s;for(let[c,u,d,f]of[[-165,95,-20,150],[-165,150,-20,95],[-165,170,-20,240],[-20,170,-165,240],[-165,250,-90,320],[-20,250,-90,320],[-90,170,-90,320]])n.beginPath(),n.moveTo(r(c),r(u)),n.lineTo(r(d),r(f)),n.stroke();n.fillStyle="#c9b89c";for(let c of pn)n.beginPath(),n.ellipse(r(c.x),r(c.z),25*s,24*s,0,0,7),n.fill();o(20,170,166,224,"#b4704a"),o(20,226,166,286,"#a98a72");for(let c=28;c<160;c+=14)o(c,247,c+8,253,"#4fb0bd");o(22,90,166,154,"#8f7a66"),o(...Fo,"#3c3e41");for(let c=38;c<148;c+=5)for(let u of[296,312])o(c,u,c+.4,u+8,"#d9d4c8");n.fillStyle="#c9b89c",n.beginPath(),n.arc(r(-85),r(296),22*s,0,7),n.fill(),n.fillStyle="#35383b",n.beginPath(),n.arc(r(-85),r(296),18*s,0,7),n.fill(),n.fillStyle="#3f5a2a",n.beginPath(),n.arc(r(-85),r(296),9*s,0,7),n.fill(),o(-600,356,600,392,"#34373a"),o(-600,-124,600,-100,"#34373a"),o(-600,373,600,375,"#41602f");for(let c=-600;c<600;c+=12)for(let u of[364,383,-112])o(c,u,c+6,u+.7,"#e8e2d4");let a=new es(e);a.colorSpace=Ge,a.anisotropy=In.capabilities.getMaxAnisotropy();let l=new ne(new Cn(1200,1200),he({map:a,alphaTest:.5,roughness:.95}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,tn.add(l);let h=new ne(new Cn(7e3,7e3),he({color:6971474,roughness:1}));h.rotation.x=-Math.PI/2,h.position.y=-6,tn.add(h)}function fn(i,t,e,n){let s=new Ri(i,t,e.length),r=new Oe;return e.forEach(([o,a,l,h,c,u,d],f)=>{r.position.set(o,a,l),r.scale.set(h,c,u),r.rotation.set(0,d||0,0),r.updateMatrix(),s.setMatrixAt(f,r.matrix)}),s.castShadow=!!n,s.frustumCulled=!1,tn.add(s),s}var du=[];{gi={};let i=(c,u,d,f,p,v,_,g)=>{let x=new $e(u,d,f);g&&x.rotateY(g),x.translate(p,v+d/2,_),Te(c,x)},t=(c,u,d,f,p,v,_)=>{let g=new ci(u,u,d,_||32);g.translate(f,p+d/2,v),Te(c,g)},e=(c,u,d,f,p)=>{let v=new is(u,28,14,0,Math.PI*2,0,Math.PI/2);v.translate(d,f,p),Te(c,v)},n=(c,u,d,f)=>du.push([c,u,d,f]);Object.assign(_i,{stone:he({color:14997183,roughness:.8}),win:he({color:2767428,roughness:.15,metalness:.8,envMap:Mr}),court:he({color:3108784,roughness:.8}),clay:he({color:12869690,roughness:.9}),line:he({color:15920868,roughness:.8}),domeGlass:he({color:8373452,roughness:.05,metalness:.95,envMap:Mr,flatShading:!0})});let s=(c,u,d,f,p,v)=>{if(i("stone",d,p,f,c,0,u),i("white",d+1,.7,f+1,c,p,u),v)i("green",d*.6,.3,f*.6,c,p+.7,u);else for(let _=0;_<Math.floor(d/9);_++)i("slab",2.4,.9,2.4,c-d/2+5+_*9,p+.7,u);for(let _=1.2;_<p-1.5;_+=3.4){for(let g=-d/2+2;g<=d/2-2;g+=3.2)for(let x of[-1,1])i("win",1.5,1.9,.15,c+g,_,u+x*(f/2+.02));for(let g=-f/2+2;g<=f/2-2;g+=3.2)for(let x of[-1,1])i("win",.15,1.9,1.5,c+x*(d/2+.02),_,u+g)}n(c-d/2-2,u-f/2-2,c+d/2+2,u+f/2+2)};{for(let f of[Math.PI/2,Math.PI/2+Math.PI*2/3,Math.PI/2-Math.PI*2/3]){let p=Math.cos(f),v=-Math.sin(f),_=f,g=42,x=-85+p*g/2,E=250+v*g/2;i("stone",g,27,15,x,0,E,_),i("white",g+1,1,16.4,x,27,E,_),i("white",g+.6,.6,15.8,x,6,E,_);for(let M=4;M<g-1;M+=3.1)for(let w of[-1,1]){let b=-85+p*M-v*w*7.55,m=250+v*M+p*w*7.55;for(let T=1.4;T<25;T+=3.5)i("win",1.5,2.1,.18,b,T,m,_)}for(let M=1.4;M<25;M+=3.5)for(let w of[-4,0,4])i("win",.18,2.1,1.8,-85+p*(g+.05)-v*w,M,250+v*(g+.05)+p*w,_)}t("stone",13,30,-85,0,250),t("white",13.8,1,-85,30,250),t("stone",9.5,3.5,-85,31,250),e("white",9.5,-85,27+7.5,250),t("white",13,.8,-85,7,264);for(let f=-3;f<=3;f++)t("white",.6,7,-85+f*3.4,0,250+24.5-f*f*.5,10);n(-132,205,-38,285)}for(let[c,u,d]of[[-98,180,11],[-72,168,8],[-74,188,7]])t("stone",d,4.5,c,0,u),t("white",d+.5,.6,c,4.5,u),n(c-d-2,u-d-2,c+d+2,u+d+2);{for(let[c,u]of[[-138,"court"],[-108,"court"],[-78,"clay"]]){i(u,24,.25,36,c,0,122);for(let d of[-9,9])i("line",.3,.05,30,c+d,.25,122);for(let d of[-15,0,15])i("line",18.3,.05,.3,c,.25,122+d);i("mullion",20,1,.15,c,.25,122)}for(let c=0;c<9;c++)i(c%2?"leaf":"wood",30,.2,3,-42,0,106+c*4);s(-125,95,30,11,5),s(-55,95,22,11,5),n(-152,90,-24,146)}{i("white",18,9,18,30,0,112),t("white",7.5,2,30,9,112),e("white",7.5,30,11,112);for(let f of[-6.5,6.5])for(let p of[-6.5,6.5])e("white",2.4,30+f,9,112+p);for(let f=-6;f<=6;f+=3)i("win",1.4,4,.15,30+f,1.5,112+9.05),i("win",1.4,4,.15,30+f,1.5,112-9.05);t("white",1.3,27,42,0,102,12),t("white",2,.6,42,20,102,12);let d=new js(1.5,6,12);d.translate(42,30,102),Te("white",d),n(18,98,46,124)}for(let c of[[62,98,28,10,8],[53,117,10,28,8],[78,135,46,10,8],[96,100,32,11,8],[91,117,11,23,8,1],[128,98,26,10,8],[120,118,10,30,8],[137,135,34,11,8],[152,110,18,16,6,1],[62,145,28,8,6,1]])s(...c);{i("white",128,.9,30,93,0,196),i("water",124,.25,26,93,.9,196),t("stone",16,1.6,93,0,196);let c=new sr(13,2);c.translate(93,3,196),Te("domeGlass",c),t("white",13.4,1.4,93,1.4,196,48),n(26,178,160,214)}for(let c of[233,274])for(let u=0;u<7;u++){let d=u%3===1?22:12;s(31+u*20.5,c,d,13,6)}for(let c=-185;c<=185;c+=7)for(let u of[-89,339])i("white",.6,2.2,.6,c,0,u),i("mullion",7,.15,.1,c+3.5,1.6,u);for(let c=-89;c<=339;c+=7)for(let u of[-186,186])i("white",.6,2.2,.6,u,0,c),i("mullion",.1,.15,7,u,1.6,c+3.5);for(let c in gi){let u=new ne(pi(gi[c].map(d=>d.index?d.toNonIndexed():d)),_i[c]);u.castShadow=c!=="water"&&c!=="line",u.receiveShadow=!0,tn.add(u)}gi=null;let r=[],o=[],a=[];for(let c=40.5;c<148;c+=5)for(let u of[300,316])et()<.72&&(r.push([c,.9,u,2.4,1,5]),o.push([c,1.75,u-.3,2.2,.75,2.6]),a.push(et()));for(let c=0;c<70;c++){let u=zo[et()*5|0]+(et()<.5?-3:3),d=et()*330-165;r.push([d,.9,u,5,1,2.3]),o.push([d-.3,1.75,u,2.6,.75,2.1]),a.push(et())}for(let c=0;c<0;c++){let u=et()*1100-550,d=[360,368,379,388,-118,-106][et()*6|0];r.push([u,.9,d,5,1,2.3]),o.push([u-.3,1.75,d,2.6,.75,2.1]),a.push(et())}let l=fn(new $e(1,1,1),he({color:16777215,roughness:.25,metalness:.6,envMap:Mr}),r,!0),h=new Nt;a.forEach((c,u)=>l.setColorAt(u,h.setHex([15921906,12106946,3816770,9183004,2308702][c*5|0]))),fn(new $e(1,1,1),_i.mullion,o)}var au=[];{let i=(n,s,r,o)=>{tn.add(new ne(Sr(r+2,.8,o+2,n,.4,s),_i.white),new ne(Sr(r,.2,o,n,.85,s),_i.water)),du.push([n-r/2-2,s-o/2-2,n+r/2+2,s+o/2+2])},t=(n,s,r,o,a)=>{for(let l=0;l<o;l++)au.push({x:n+(s-n)*l/(o-1),z:r,h:a*(.55+l*7%5*.13),p:et()*6})};for(let[n,s]of[[-52,28],[52,-26],[-104,-4],[104,-4]]){i(n,s,22,10);for(let r of[-2.5,2.5])t(n-9,n+9,s+r,6,9)}for(let n of[[36,66],[120,150]])t(n[0],n[1],189,9,19),t(n[0],n[1],203,9,19);i(-85,203,46,9),t(-105,-65,203,13,15);let e=new ci(.08,.42,1,6,1,!0);e.translate(0,.5,0),lu=fn(e,new Mn({color:16773856,transparent:!0,opacity:.45,depthWrite:!1}),au.map(n=>[n.x,.9,n.z,1,n.h,1]))}var lu,Jf=(i,t,e)=>!pn.some(n=>Math.abs(i-n.x)<e&&Math.abs(t-n.z)<e)&&!du.some(([n,s,r,o])=>i>n&&i<r&&t>s&&t<o)&&!(i>Fo[0]&&i<Fo[2]&&t>Fo[1]&&t<Fo[3])&&Math.hypot(i+85,t-296)>23,T6=(i,t)=>zo.some(e=>Math.abs(t-e)<8)||Math.abs(Math.abs(i)-176)<8||Math.abs(i)<9&&t>76;{let i=(C,R,N)=>{let U=document.createElement("canvas");U.width=C,U.height=R,N(U.getContext("2d"));let z=new es(U);return z.colorSpace=Ge,z.anisotropy=8,z},t=(C,R,N)=>`hsl(${C},${R}%,${N}%)`,e=(C,R,N,U)=>i(1024,256,z=>{z.lineCap="round";for(let k=0;k<74;k++){let K=k/73,W=40+k*12.6,Z=122*Math.pow(Math.sin(Math.PI*(.1+.84*K)),.7);for(let rt of[-1,1]){let vt=W+Z*.95+et()*16,Ft=128+rt*Z*(.84+et()*.14);z.fillStyle=t(C+et()*16,R+et()*14,N+et()*16),z.beginPath(),z.moveTo(W-6,128),z.quadraticCurveTo(W+Z*.45,128+rt*Z*.42,vt,Ft),z.quadraticCurveTo(W+Z*.38,128+rt*Z*.56,W+6,128),z.fill()}}z.strokeStyle=U,z.lineWidth=7,z.beginPath(),z.moveTo(0,128),z.lineTo(990,128),z.stroke()}),n=e(72,44,27,"#b9a94e"),s=e(28,34,27,"#8a6a40"),r=i(256,256,C=>{for(let R=0;R<330;R++){let N=et()*6.283,U=Math.sqrt(et())*112,z=128+Math.cos(N)*U,k=128+Math.sin(N)*U;C.fillStyle=t(82+et()*30,45+et()*20,19+et()*24),C.save(),C.translate(z,k),C.rotate(et()*6.283),C.beginPath(),C.ellipse(0,0,12,6,0,0,7),C.fill(),C.restore()}}),o=i(128,256,C=>{C.fillStyle="#5a4429",C.fillRect(0,0,128,256);for(let R=0;R<17;R++)for(let N=-1;N<8;N++){let U=N*18+R%2*9,z=R*16;C.fillStyle=t(32+et()*10,32+et()*16,34+et()*24),C.beginPath(),C.moveTo(U,z+8),C.lineTo(U+9,z),C.lineTo(U+18,z+8),C.lineTo(U+9,z+15),C.fill()}});o.wrapS=o.wrapT=ji,o.repeat.set(1,4);let a=(C,R,N,U,z)=>{let k=new Cn(C,R,8,2),K=k.attributes.position;for(let W=0;W<K.count;W++){let Z=K.getX(W)/C+.5,rt=K.getY(W),vt=Z*C,Ft=vt*Math.cos(U),q=vt*Math.sin(U)-z*C*Z*Z,dt=rt*(1-.25*Z);K.setXYZ(W,Ft,q-Math.abs(rt)*.32,dt)}return k.rotateY(N),k},l=C=>{C.computeVertexNormals();let R=C.attributes.position,N=C.attributes.normal,U=new I;for(let z=0;z<R.count;z++)U.fromBufferAttribute(R,z),U.y+=1.7,U.normalize(),N.setXYZ(z,U.x,U.y,U.z);return C},h=[],c=[],u=_s?34:44;for(let C=0;C<u;C++){let R=C/u,N=1.42-R*1.5+et()*.14;h.push(a(4.3+R*.7+et()*.5,1.45,C*2.399+et()*.25,N,.3+R*.3))}for(let C=0;C<9;C++)c.push(a(3.6+et()*.8,1,C*.7+et()*.4,-.55-et()*.3,.3));let d=l(pi(h)),f=l(pi(c)),p=(C,R,N,U,z)=>{let k=[];for(let K=0;K<C;K++){let W=et()*2-1,Z=et()*6.283,rt=.55+et()*.45,vt=Math.sqrt(1-W*W),Ft=Math.cos(Z)*vt*R*rt,q=W*N*rt,dt=Math.sin(Z)*vt*R*rt,Tt=new Cn(z,z);Tt.rotateX(et()*3-1.5),Tt.rotateY(et()*6.283),Tt.translate(Ft,U+q,dt);let Dt=Tt.attributes.normal,ft=new I(Ft/R,q/N+.25,dt/R).normalize();for(let It=0;It<Dt.count;It++)Dt.setXYZ(It,ft.x,ft.y,ft.z);k.push(Tt)}return pi(k)},v=(C,R,N)=>{let U=[new ci(R*.65,R,C,7)];U[0].translate(0,C/2,0);for(let z=0;z<N;z++){let k=new ci(R*.22,R*.45,C*.9,5);k.translate(0,C*.45,0),k.rotateZ(.55+et()*.3),k.rotateY(z*6.283/N+et()),k.translate(0,C*.75,0),U.push(k)}return pi(U)},_=he({map:r,alphaTest:.45,side:un,roughness:.85,emissive:16777215,emissiveMap:r,emissiveIntensity:.1}),g=he({map:n,alphaTest:.35,side:un,roughness:.7,emissive:16777215,emissiveMap:n,emissiveIntensity:.2}),x=he({map:s,alphaTest:.35,side:un,roughness:.9,emissive:16777215,emissiveMap:s,emissiveIntensity:.12}),E=he({color:7033664,roughness:1}),M=he({map:o,roughness:1}),w=new eo([[.5,0],[.38,.04],[.29,.11],[.25,.3],[.22,.65],[.21,.86],[.29,.95],[.26,1]].map(([C,R])=>new j(C,R)),12),b=new is(.65,10,8);b.scale(.7,1.1,.7);let m={palm:[],wide:[],round:[],ball:[],shrub:[],cy:[],fl:[]},T=(C,R)=>m.palm.push([C,R,8.5+et()*3.5,.9+et()*.25,et()*6]),D=(C,R,N,U)=>m[C].push([R,0,N,U,U*(.9+et()*.25),U,et()*6]);for(let C=-165;C<=165;C+=11)for(let R of[-86,346])D(et()<.5?"round":"wide",C+et()*2,R,1);for(let C of zo.slice(1,4))for(let R=-164;R<=164;R+=12)Jf(R,C+9,18)&&Math.abs(R)>9&&T(R,C+9);for(let C=92;C<=320;C+=10)for(let R of[-11,11])T(R,C);for(let C=-70;C<=330;C+=9)for(let R of[-183,183])D("ball",R,C,1);for(let C=0;C<(_s?1500:2600);C++){let R=et()*336-168,N=et()*405-70;if(!Jf(R,N,23)||T6(R,N)||R>20&&N>166&&N<290&&et()<.8)continue;let U=et();U<.13?T(R,N):U<.24?D("wide",R,N,.8+et()*.5):U<.34?D("round",R,N,.8+et()*.45):U<.42?D("ball",R,N,.8+et()*.35):U<.55?m.cy.push([R,2.4,N,1,.9+et()*.7,1]):U<.82?m.shrub.push([R,0,N,.7+et()*.9,.7+et()*.7,.7+et()*.9,et()*6]):m.fl.push([R,.45,N,1,.55,1])}let P=(C,R)=>{let N=new Nt;for(let U=0;U<C.count;U++)C.setColorAt(U,N.setHSL(0,0,R+et()*.3))};fn(w,M,m.palm.map(([C,R,N])=>[C,0,R,1,N,1]),!0),fn(b,M,m.palm.map(([C,R,N,U])=>[C,N,R,U,U,U]),!0),P(fn(d,g,m.palm.map(([C,R,N,U,z])=>[C,N+.2,R,U,U,U,z]),!0),.85),fn(f,x,m.palm.map(([C,R,N,U,z])=>[C,N-.1,R,U,U,U,z]),!0),P(fn(p(18,.95,.45,.3,.7),_,m.palm.map(([C,R,N,U,z])=>[C,0,R,1,1,1,z])),.9);for(let[C,R,N]of[["wide",v(2,.3,5),p(95,3.3,1.9,4,1.7)],["round",v(2.4,.26,3),p(80,2.3,2.5,4.5,1.5)],["ball",v(2.6,.14,0),p(70,1.5,1.45,3.7,1)]])fn(R,E,m[C],!0),P(fn(N,_,m[C],!0),.75);P(fn(p(26,1.2,.8,.65,.95),_,m.shrub,!0),.7),P(fn(p(75,.8,2.7,2.7,.8),_,m.cy.map(([C,R,N,U,z])=>[C,0,N,U,z,U,et()*6]),!0),.55);let B=i(128,128,C=>{for(let R=0;R<90;R++){let N=et()*6.283,U=Math.sqrt(et())*56;C.fillStyle=et()<.35?t(105,40,30):t(300+et()*55,48+et()*25,55+et()*22),C.beginPath(),C.arc(64+Math.cos(N)*U,64+Math.sin(N)*U,6,0,7),C.fill()}});fn(p(14,.8,.4,.35,.65),he({map:B,alphaTest:.45,side:un,roughness:.9}),m.fl.map(([C,R,N])=>[C,0,N,1,1,1,et()*6]))}{let i=[];for(let e=0;e<0;e++){let n=et()*Math.PI*2,s=260+et()*1200,r=Math.cos(n)*s,o=125+Math.sin(n)*s;if(Math.abs(r)<640&&o>-270&&o<500||o>345&&o<405||o>-134&&o<-92)continue;let a=7+et()*13,l=3+et()*et()*14;i.push([r,l/2,o,a,l,7+et()*13])}fn(new $e(1,1,1),he({color:12167315,roughness:1}),i);let t=[];for(let e=-180;e<=180;e+=18)t.push([e,5.4,354,.5,.3,.5],[e,5.4,394,.5,.3,.5]);fn(new $e(1,1,1),_i.lamp,t)}var ms=new An;ms.visible=!1;tn.add(ms);var cp=new ne(new $e(1,1,1),new Mn({color:16762994,transparent:!0,opacity:.24,depthWrite:!1,blending:rs})),E6=new Qs(new tr(new $e(1,1,1)),new ts({color:new Nt(3,2.3,1.3)}));ms.add(cp,E6);function hp(i){if(!i)return null;let t=pn[i.t-1];return i.f?t.floors[i.f].geometry.boundingBox:new Rn(new I(t.x-18,0,t.z-18),new I(t.x+18,ou+6,t.z+18))}function up(i){let t=hp(i);if(ms.visible=!!t,!t)return;let e=t.getSize(new I);t.getCenter(ms.position),ms.scale.set(e.x+.6,e.y,e.z+.6),cp.material.opacity=i.f?.3:.12}var vi=new oi;vi.background=new Nt(1317931);vi.add(new lr(16774114,3814448,.9));var ys=new Ni(16769213,1.1);ys.position.set(-25,40,18);ys.castShadow=!0;ys.shadow.mapSize.set(2048,2048);Object.assign(ys.shadow.camera,{left:-25,right:25,top:25,bottom:-25});ys.shadow.bias=-4e-4;ys.shadow.normalBias=.05;vi.add(ys);var dp=new so,eu={},w6=he({color:12563362,roughness:.85}),A6=new Mn({color:4867133});function fp(i){let t=pi(i,!1),e=t.index.array,n=[],s=[];for(let o=0;o<i.length;o++)for(let a=0;a<36;a++)(a>=12&&a<18?s:n).push(e[o*36+a]);t.setIndex(n.concat(s)),t.clearGroups(),t.addGroup(0,n.length,0),t.addGroup(n.length,s.length,1);let r=new ne(t,[w6,A6]);return r.castShadow=r.receiveShadow=!0,r}var nu={},ds=70;function R6(i){if(nu[i])return nu[i];let[t,e]=tu.size[i],n=new An,s=25/(Math.max(t,e)/ds),r=dp.load("img/u"+i+".webp");r.colorSpace=Ge,r.anisotropy=In.capabilities.getMaxAnisotropy();let o=new ne(new Cn(t/ds,e/ds),he({map:r,transparent:!0,alphaTest:.5,roughness:.9,emissive:16777215,emissiveMap:r,emissiveIntensity:.3}));return o.rotation.x=-Math.PI/2,o.position.y=.005,o.receiveShadow=!0,n.add(o),n.add(fp(tu.walls[i].map(([a,l,h,c])=>new $e(h/ds,.9,c/ds).translate((a+h/2-t/2)/ds,.45,(l+c/2-e/2)/ds)))),n.scale.setScalar(s),nu[i]=n}var mi=null;function vc(i){mi&&vi.remove(mi),mi=i?R6(i):null,mi&&vi.add(mi),fs&&(fs.visible=!mi)}function pp(i){let t=ze.aspect<1,e=mi?i?new I(0,t?110:66,.4):new I(t?0:-7,t?100:52,t?45:31):new I(0,t?135:78,.5);Ss(ze,Ke,e,new I,900)}function C6(i){let t=Bo[i].plan;if(eu[t])return eu[t];let e=new An,n=dp.load("img/"+t+".webp");n.colorSpace=Ge,n.anisotropy=In.capabilities.getMaxAnisotropy();let s=1e3*xi,r=new ne(new Cn(s,s),he({map:n,transparent:!0,alphaTest:.5,roughness:.9,emissive:16777215,emissiveMap:n,emissiveIntensity:.3}));r.rotation.x=-Math.PI/2,r.position.set(Gi(500),.01,Hi(500)),r.receiveShadow=!0,e.add(r),e.add(fp(Yf[t].map(([a,l,h,c])=>Je(a,l,a+h,l+c,0,.85))));let o=new ne(i==="P"?Je(95,222,815,900,-1,.98):Je(86,127,884,872,-1,.98),he({color:7169372,roughness:.9}));if(e.add(o),Zf[i]){let a=Zf[i].map(([l,h,c,u])=>{let d=u<=134,f=h>=866,p=c<=93;return d||f?Je(l,d?h:u-2,c,d?h+2:u,0,1.1):Je(p?l:c-2,h,p?l+2:c,u,0,1.1)});e.add(new ne(pi(a),_i.rail))}return eu[t]=e}var _c=new An;vi.add(_c);function yc(i){if(_c.clear(),!!i)for(let t of i){let e=new ne(Je(...t,.03,.02),new Mn({color:15317106,transparent:!0,opacity:.34,depthWrite:!1}));_c.add(e);let n=new Qs(new tr(Je(...t,.03,1.65)),new ts({color:15978388}));_c.add(n)}}var we=new Qe(30,1,2,15e3),ze=new Qe(30,1,.5,500),ye=new Lo(we,Pn),Ke=new Lo(ze,Pn);for(let i of[ye,Ke])i.enableDamping=!0,i.enablePan=!1,i.enableZoom=!1,i.rotateSpeed=.55;Ke.enableZoom=!0;Ke.minDistance=10;Ke.maxDistance=160;Ke.zoomSpeed=1.1;Ke.minPolarAngle=.05;Ke.maxPolarAngle=1.15;Ke.enabled=!1;var Ee,ie="site",Le=0,Tr=new hc(In),ko=new uc(tn,we),mp=new vr(new j(256,256),.26,.4,1.15);Tr.addPass(ko);Tr.addPass(mp);Tr.addPass(new dc);function fu(){let i=we.aspect,t=i<1,e=t?0:.42,n=t?Math.max(1150,620/i):Math.max(700,1180/i),s=new I(0,t?0:10,105);return{pos:new I(Math.sin(e)*n*.9,n*(t?.62:.43),105+Math.cos(e)*n*.9),target:s,az:e}}function Ec(i){let t=pn[i-1],e=we.aspect,n=e<1?Math.max(290,190/e):265,s=t.side>0?.5:Math.PI-.5;return{pos:new I(t.x+Math.sin(s)*n,e<1?66:58,t.z+Math.cos(s)*n),target:new I(t.x,e<1?36:42,t.z),az:s}}function xs(i){ye.minPolarAngle=i?Le?.75:.25:0,ye.maxPolarAngle=i?Le?1.55:1.47:Math.PI}function pu(){let i=Vi.clientWidth,t=Vi.clientHeight;In.setSize(i,t,!1),Tr.setPixelRatio(In.getPixelRatio()),Tr.setSize(i,t);for(let e of[we,ze])e.aspect=i/t,e.updateProjectionMatrix();ie==="plan"&&(i>900?ze.setViewOffset(i,t,i*.12,0,i,t):ze.setViewOffset(i,t,0,t*.2,i,t)),Ee&&(ie==="site"||ie==="tower")&&!ve&&(Ee=Le?Ec(Le):fu(),we.position.copy(Ee.pos),ye.target.copy(Ee.target),xs(Ee),ye.update())}function P6(){Ee=fu(),we.position.copy(Ee.pos),ye.target.copy(Ee.target),xs(Ee),ye.update()}function mu(i){De(".hero h1").innerHTML=i?`\u0628\u0631\u062C ${i}<br><em>\u0627\u062E\u062A\u0631 \u0637\u0627\u0628\u0642\u0643</em>`:"\u0623\u062D\u062F \u0639\u0634\u0631 \u0628\u0631\u062C\u0627\u064B\u060C<br><em>\u0627\u062E\u062A\u0631 \u0628\u0631\u062C\u0643</em><br>\u062B\u0645 \u0637\u0627\u0628\u0642\u0643.",De(".hero .hint").textContent=(i?"\u0627\u0633\u062D\u0628 \u0644\u0644\u062F\u0648\u0631\u0627\u0646 \u062D\u0648\u0644 \u0627\u0644\u0628\u0631\u062C\u060C \u0648\u0627\u062E\u062A\u0631 \u0627\u0644\u0637\u0627\u0628\u0642":"\u0627\u0633\u062D\u0628 \u0644\u0644\u062F\u0648\u0631\u0627\u0646 360\xB0\u060C \u0648\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0628\u0631\u062C \u0644\u062A\u0642\u062A\u0631\u0628 \u0645\u0646\u0647")+(_s?"":". \u0639\u062C\u0644\u0629 \u0627\u0644\u0645\u0627\u0648\u0633 \u0644\u0644\u062A\u0642\u0631\u064A\u0628")}function Ms(i){ye.autoRotate=i&&!Vo,De("#spin").classList.toggle("on",ye.autoRotate),De("#spin").setAttribute("aria-pressed",ye.autoRotate)}function gu(i){if(ve||!Ee)return;if(ie==="plan"){let r=ze.position.clone().sub(Ke.target);r.setLength(Math.min(160,Math.max(10,r.length()*i))),ze.position.copy(Ke.target).add(r);return}let t=we.position.clone().sub(ye.target),e=Ee.pos.distanceTo(Ee.target),n=t.length(),s=Math.min(e*1.35,Math.max(e*(Le?.34:.22),n*i));return t.setLength(s),we.position.copy(ye.target).add(t),Math.abs(s-n)>.01}Vi.addEventListener("wheel",i=>{if(ie==="zoom"){i.preventDefault();return}if(ie==="plan"||i.target.closest("#panel,#rail,#towers")||!i.ctrlKey&&scrollY>2)return;let t=i.deltaY*(i.deltaMode===1?33:i.deltaMode===2?400:1);if(!t)return;let e=Math.exp(Math.max(-240,Math.min(240,t))*(i.ctrlKey?.01:.0015));(ve||gu(e)||t<0||i.ctrlKey)&&i.preventDefault()},{passive:!1});function _u(i){if(ve||!Ee||ie==="plan")return;Ms(!1);let t=we.position.clone().sub(ye.target).applyAxisAngle(new I(0,1,0),i);we.position.copy(ye.target).add(t)}De("#spin").onclick=()=>Ms(!ye.autoRotate);De("#zin").onclick=()=>gu(.8);De("#zout").onclick=()=>gu(1.25);De("#left").onclick=()=>_u(-Math.PI/4);De("#right").onclick=()=>_u(Math.PI/4);Pn.addEventListener("pointerdown",()=>Ms(!1));ye.autoRotateSpeed=.7;function vs(i,t){ie==="plan"||ie==="zoom"||(Ms(!1),Le=i,ie=i?"tower":"site",uu(i),mu(i),jn(null),Ee=i?Ec(i):fu(),xs(null),document.body.classList.toggle("sitemode",!i),De("#towers").querySelectorAll("button").forEach(e=>e.classList.toggle("on",+e.dataset.t===i)),Ss(we,ye,Ee.pos.clone(),Ee.target.clone(),t||1500,()=>xs(Ee)))}var ve=null,I6=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Ss(i,t,e,n,s,r){ve={c:i,ct:t,p0:i.position.clone(),t0:t.target.clone(),p1:e,t1:n,start:performance.now(),ms:Vo?1:s,done:r}}var Kf=De("#fade"),gp=i=>{Kf.classList.add("on"),setTimeout(()=>{i(),Kf.classList.remove("on")},Vo?0:420)},ps=De("#card"),cu=De("#lead"),hu=De("#panel"),Oo=null,Xo=0,gs=null,_p=i=>Le+"-"+i,iu=i=>Qf.floorStatus[_p(i)]||"",xp=i=>iu(i)?`<span class="badge ${iu(i)}">${u6[iu(i)]}</span>`:"",L6=i=>{let t=yi[i];return t==="T"?"\u062A\u0631\u0627\u0633\u0627\u062A \xB7 \u0645\u0633\u0628\u062D\u0627\u0646 \xB7 \u062D\u062F\u064A\u0642\u0629 \u0645\u0639\u0644\u0651\u0642\u0629":t==="P"?"\u0628\u0646\u062A\u0647\u0627\u0648\u0633 \xB7 \u062A\u0631\u0627\u0633 \u0648\u0645\u0633\u0628\u062D\u0627\u0646":"7 \u0648\u062D\u062F\u0627\u062A \xB7 \u0645\u0646 \u063A\u0631\u0641\u0629 \u0625\u0644\u0649 3 \u063A\u0631\u0641 \u0646\u0648\u0645"},D6=(i,t)=>i===t||i&&t&&i.t===t.t&&i.f===t.f;function jn(i){(ie==="plan"||ie==="zoom")&&(i=null);let t=!D6(i,Oo);Oo=i,up(i),document.querySelectorAll("#rail button").forEach(e=>e.classList.toggle("on",!!i&&+e.dataset.f===i.f)),ps.classList.toggle("show",!!i),cu.classList.toggle("show",!!i),Pn.style.cursor=i?"pointer":"grab",i&&t&&(ps.innerHTML=i.f?`<div class="row"><small>\u0628\u0631\u062C ${i.t} \xB7 \u0627\u0644\u0637\u0627\u0628\u0642</small>${xp(i.f)}</div><b>${i.f}</b><p>${L6(i.f)}</p><div class="area">${Bo[yi[i.f]].area.toLocaleString("en")} <i>\u0645\xB2</i></div><button type="button" data-open="${i.f}">\u0639\u0631\u0636 \u0645\u062E\u0637\u0637 \u0627\u0644\u0637\u0627\u0628\u0642</button>`:`<div class="row"><small>\u0627\u0644\u0628\u0631\u062C</small></div><b>${i.t}</b><p>25 \u0637\u0627\u0628\u0642\u0627\u064B \xB7 \u0648\u062D\u062F\u0627\u062A \u0645\u0646 \u063A\u0631\u0641\u0629 \u0625\u0644\u0649 3 \u063A\u0631\u0641 \u0646\u0648\u0645</p><button type="button" data-tower="${i.t}">\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0628\u0631\u062C</button>`)}var N6=new I;function U6(){if(!Oo||ie==="plan"||ie==="zoom")return;let i=Vi.clientWidth,t=Vi.clientHeight,e=hp(Oo),n=Oo.f?(e.min.y+e.max.y)/2:e.max.y*.7,s=1e9,r=0;for(let o of[e.min.x,e.max.x])for(let a of[e.min.z,e.max.z]){let l=N6.set(o,n,a).project(we),h=(l.x+1)/2*i,c=(1-l.y)/2*t;h<s&&(s=h,r=c)}if(i>760){let o=ps.offsetWidth,a=ps.offsetHeight,l=Math.max(64,s-o-70),h=Math.min(Math.max(90,r-a/2),t-a-80);ps.style.transform=`translate(${l}px,${h}px)`,cu.style.transform=`translate(${l+o}px,${r}px)`,cu.style.width=Math.max(0,s-l-o)+"px"}else ps.style.transform=""}var Mc=new co,Sc=new j;function vp(i){let t=Pn.getBoundingClientRect();Sc.set((i.clientX-t.left)/t.width*2-1,-(i.clientY-t.top)/t.height*2+1),Mc.setFromCamera(Sc,we);let e=Mc.intersectObjects(ap,!1)[0];if(!e)return null;let{t:n,f:s}=e.object.userData;return ie==="tower"&&n===Le?{t:n,f:s}:{t:n,f:0}}var bc=null;Pn.addEventListener("pointerdown",i=>{bc=[i.clientX,i.clientY]});Pn.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&!bc&&!ve&&(ie==="site"||ie==="tower")&&jn(vp(i))});addEventListener("pointerup",i=>{let t=bc;if(bc=null,!t||i.target!==Pn||ve||ie!=="site"&&ie!=="tower"||Math.hypot(i.clientX-t[0],i.clientY-t[1])>7)return;let e=vp(i);if(!e){jn(null);return}if(i.pointerType!=="mouse")return jn(e);e.f?qo(e.f):vs(e.t)});ps.addEventListener("click",i=>{let t=i.target.closest("button");t&&(t.dataset.open?qo(+t.dataset.open):vs(+t.dataset.tower))});var F6=De("#rail");for(let i=25;i>=3;i--){let t=document.createElement("button");t.type="button",t.textContent=i,t.dataset.f=i,t.setAttribute("aria-label","\u0627\u0644\u0637\u0627\u0628\u0642 "+i),t.onmouseenter=t.onfocus=()=>ie==="tower"&&jn({t:Le,f:i}),t.onclick=()=>ie==="plan"?wc(i):_s?jn({t:Le,f:i}):qo(i),F6.appendChild(t)}var O6=De("#towers");for(let i=0;i<=pn.length;i++){let t=document.createElement("button");t.type="button",t.textContent=i||"\u0643\u0644 \u0627\u0644\u0623\u0628\u0631\u0627\u062C",t.dataset.t=i,t.setAttribute("aria-label",i?"\u0628\u0631\u062C "+i:"\u0643\u0644 \u0627\u0644\u0623\u0628\u0631\u0627\u062C"),i||(t.className="all on"),t.onmouseenter=()=>i&&ie==="site"&&!ve&&jn({t:i,f:0}),t.onclick=()=>vs(i),O6.appendChild(t)}function qo(i){if(ve&&ie==="zoom")return;if(ie==="plan")return wc(i);ve=null,Ms(!1),Le||(Le=9,uu(9),mu(9),Ee=Ec(9),document.body.classList.remove("sitemode"),De("#towers").querySelectorAll("button").forEach(r=>r.classList.toggle("on",+r.dataset.t==9))),scrollTo({top:0,behavior:"smooth"}),jn(null),ie="zoom",ye.enabled=!1,xs(null);let t=pn[Le-1],e=Wo(i)+Ie/2,n=Math.atan2(we.position.x-t.x,we.position.z-t.z),s=Vi.clientWidth<760?140:88;up({t:Le,f:i}),Ss(we,ye,new I(t.x+Math.sin(n)*s,e+6,t.z+Math.cos(n)*s),new I(t.x,e,t.z),1300,()=>gp(()=>B6(i)))}function B6(i){ie="plan",document.body.classList.add("planmode"),ms.visible=!1,ko.scene=vi,ko.camera=ze,Ke.enabled=!0,pu(),wc(i,!0);let t=ze.aspect<1,e=new I(0,14,t?150:88),n=new I(t?0:-12,t?112:60,t?70:50);ze.position.copy(e),Ke.target.set(0,0,0),Ss(ze,Ke,n,new I,1300)}var fs=null;function wc(i,t){Xo=i,gs=null;let e=yi[i];vc(null),fs&&vi.remove(fs),fs=C6(e),fs.visible=!0,vi.add(fs),yc(null),document.querySelectorAll("#rail button").forEach(n=>{let s=+n.dataset.f;n.classList.toggle("on",s===i)}),Go()}function Tc(i){return jf[i]||f6}function Go(){let i=Xo,t=yi[i],e=Bo[t],n=!!jf[t],s=gs&&Tc(t).find(u=>u.id===gs),r=s&&ru(t,s.id),o=s?n?s.label:r?"\u0627\u0644\u0634\u0642\u0629 "+r.code:"\u0627\u0644\u0648\u062D\u062F\u0629 "+i+s.id:e.name,a=s&&!n&&(Qf.prices[_p(i)+"-"+(r?r.code:s.id)]||"\u0627\u0644\u0633\u0639\u0631 \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628"),l=s&&`\u0628\u0631\u062C ${Le} \u2014 ${n?"\u0627\u0644\u0637\u0627\u0628\u0642 "+i+" \u2014 "+s.label:r?"\u0627\u0644\u0637\u0627\u0628\u0642 "+i+" \u2014 \u0627\u0644\u0634\u0642\u0629 "+r.code+" ("+r.area+" \u0645\xB2)":"\u0627\u0644\u0648\u062D\u062F\u0629 "+i+s.id}`,h;r?h=`<div class="stats"><div><b>${r.area}</b><span>\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0645\xB2</span></div><div><b>${r.beds}</b><span>${r.beds===1?"\u063A\u0631\u0641\u0629 \u0646\u0648\u0645":"\u063A\u0631\u0641 \u0646\u0648\u0645"}</span></div><div><b>${r.bath}</b><span>${p6(r.bath)}</span></div><div><b>${r.balc}</b><span>${m6(r.balc)}</span></div></div>
    <div class="price">${a}</div><ul><li>\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0648\u0637\u0639\u0627\u0645 \u0648\u0627\u0633\u0639\u0629</li><li>\u0646\u0638\u0627\u0645 \u0627\u0644\u0634\u0642\u0629 <bdi dir="ltr">${r.sys}</bdi></li><li>\u0645\u0648\u0642\u0639\u0647\u0627: ${s.pos}</li></ul>`:s&&!n?h=`<div class="stats"><div><b>${s.beds}</b><span>${s.beds===1?"\u063A\u0631\u0641\u0629 \u0646\u0648\u0645":"\u063A\u0631\u0641 \u0646\u0648\u0645"}</span></div><div class="grow"><b class="txt">${s.pos}</b><span>\u0627\u0644\u0645\u0648\u0642\u0639 \u0641\u064A \u0627\u0644\u0637\u0627\u0628\u0642</span></div></div>
    <div class="price">${a}</div><ul>${s.rooms.map(u=>`<li>${u}</li>`).join("")}</ul>`:h=`<div class="stats"><div class="grow"><b>${e.area.toLocaleString("en")}</b><span>\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0637\u0627\u0628\u0642 \u0645\xB2</span></div><div class="grow"><b>${e.service}</b><span>\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0645\xB2</span></div></div>
    <p>${n?"\u0627\u062E\u062A\u0631 \u0645\u0643\u0627\u0646\u0627\u064B \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0644\u062A\u0642\u062A\u0631\u0628 \u0645\u0646\u0647.":su[t]?"\u0633\u0628\u0639 \u0634\u0642\u0642 \u062D\u0648\u0644 \u0646\u0648\u0627\u0629 \u0627\u0644\u0645\u0635\u0627\u0639\u062F \u0648\u0627\u0644\u0623\u062F\u0631\u0627\u062C. \u0627\u062E\u062A\u0631 \u0634\u0642\u0629 \u0644\u062A\u0631\u0649 \u0645\u062C\u0633\u0651\u0645\u0647\u0627 \u0648\u0645\u0648\u0627\u0635\u0641\u0627\u062A\u0647\u0627.":"\u0633\u0628\u0639 \u0648\u062D\u062F\u0627\u062A \u062D\u0648\u0644 \u0646\u0648\u0627\u0629 \u0641\u064A\u0647\u0627 \u0627\u0644\u0645\u0635\u0627\u0639\u062F \u0648\u0627\u0644\u0623\u062F\u0631\u0627\u062C. \u0627\u062E\u062A\u0631 \u0648\u062D\u062F\u0629 \u0644\u062A\u0631\u0627\u0647\u0627 \u0639\u0644\u0649 \u0627\u0644\u0645\u062E\u0637\u0637."}</p>`;let c=u=>{let d=ru(t,u.id);return`<button type="button" data-u="${u.id}" class="${u.id===gs?"on":""}">${n?u.label:d?`<b dir="ltr">${d.code}</b><span>${d.area} \u0645\xB2</span>`:`<b>${u.id}</b><span>${d6(u.beds)}</span>`}</button>`};hu.innerHTML=`<div class="row"><small>\u0628\u0631\u062C ${Le} \xB7 \u0627\u0644\u0637\u0627\u0628\u0642 ${i}</small>${xp(i)}</div>
  <h2>${o}</h2>${h}
  <div class="units ${n?"wide":""}">${Tc(t).map(c).join("")}</div>
  <div class="acts">${s?`<button type="button" class="solid" data-book="${l}">\u0627\u062D\u062C\u0632 \u0632\u064A\u0627\u0631\u0629</button>`:""}${r?'<button type="button" data-floor>\u0627\u0644\u0637\u0627\u0628\u0642 \u0643\u0627\u0645\u0644\u0627\u064B</button>':""}<button type="button" data-top>\u0645\u0646\u0638\u0631 \u0639\u0644\u0648\u064A</button><button type="button" data-back>\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0628\u0631\u062C</button></div>
  <div class="step"><button type="button" data-f="${i-1}" ${i<=3?"disabled":""}>\u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u062F\u0646\u0649</button><button type="button" data-f="${i+1}" ${i>=25?"disabled":""}>\u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0639\u0644\u0649</button></div>`,hu.scrollTop=0}function xu(i){gs=i;let t=yi[Xo],e=Tc(t).find(h=>h.id===i),n=ru(t,i);if(n){yc(null),vc(n.code),pp(),Go();return}vc(null),yc(e.r);let s=e.r.flatMap(h=>[h[0],h[2]]),r=e.r.flatMap(h=>[h[1],h[3]]),o=new I(Gi((Math.min(...s)+Math.max(...s))/2),0,Hi((Math.min(...r)+Math.max(...r))/2)),a=ze.aspect<1,l=new I(a?0:-6,a?80:52,a?44:36);Ss(ze,Ke,o.clone().add(l),o,900),Go()}hu.addEventListener("click",i=>{let t=i.target.closest("button");if(t){if(t.dataset.u)xu(t.dataset.u);else if(t.dataset.f)wc(+t.dataset.f);else if("back"in t.dataset)Ho();else if("floor"in t.dataset)gs=null,vc(null),Go(),Ss(ze,Ke,new I(ze.aspect<1?0:-12,ze.aspect<1?112:60,ze.aspect<1?70:50),new I,900);else if("top"in t.dataset)mi||(gs=null,yc(null),Go()),pp(!0);else if(t.dataset.book){let e=t.dataset.book;Ho(()=>{De("#interest").value=e,De("#book").scrollIntoView({behavior:"smooth"})},!0)}}});Pn.addEventListener("click",i=>{if(ie!=="plan"||ve||mi||!xc||Math.hypot(i.clientX-xc[0],i.clientY-xc[1])>7)return;let t=Pn.getBoundingClientRect();Sc.set((i.clientX-t.left)/t.width*2-1,-(i.clientY-t.top)/t.height*2+1),Mc.setFromCamera(Sc,ze);let e=Mc.ray.intersectPlane(new cn(new I(0,1,0),0),new I);if(!e)return;let n=e.x/xi+485,s=e.z/xi+500,r=Tc(yi[Xo]).find(o=>o.r.some(a=>n>=a[0]&&n<=a[2]&&s>=a[1]&&s<=a[3]));r&&xu(r.id)});var xc=null;Pn.addEventListener("pointerdown",i=>xc=[i.clientX,i.clientY]);function Ho(i,t){if(ie!=="plan")return;ve=null;let e=()=>{ie="tower",document.body.classList.remove("planmode"),ko.scene=tn,ko.camera=we,Ke.enabled=!1,ze.clearViewOffset(),ye.enabled=!0;let n=pn[Le-1],s=Wo(Xo)+Ie/2;Ee=Ec(Le),xs(null),we.position.copy(Ee.pos).sub(Ee.target).setLength(95).add(new I(n.x,s,n.z)),ye.target.set(n.x,s,n.z),jn(null),Ss(we,ye,Ee.pos.clone(),Ee.target.clone(),t?1:1300,()=>xs(Ee)),typeof i=="function"&&i()};t?e():gp(e)}addEventListener("keydown",i=>{i.key==="Escape"&&(ie==="plan"?Ho():vs(0))});document.querySelectorAll("[data-go]").forEach(i=>i.addEventListener("click",t=>{t.preventDefault();let e=i.dataset.go;if(e==="top"){ie==="plan"?Ho(()=>setTimeout(()=>vs(0),50),!0):vs(0),scrollTo({top:0,behavior:"smooth"});return}let n=()=>e==="pent"?qo(25):document.getElementById(e).scrollIntoView({behavior:"smooth"});ie==="plan"&&e!=="pent"?Ho(n,!0):n()}));var yp=!0;new IntersectionObserver(i=>yp=i[0].isIntersecting).observe(Vi);function Mp(i){if(requestAnimationFrame(Mp),!!yp){if(ie!=="plan"&&!Vo){let t=new Oe;au.forEach((e,n)=>{t.position.set(e.x,.9,e.z),t.scale.set(1,e.h*(.82+.18*Math.sin(i/420+e.p)),1),t.updateMatrix(),lu.setMatrixAt(n,t.matrix)}),lu.instanceMatrix.needsUpdate=!0}if(ve){let t=Math.min(1,(i-ve.start)/ve.ms),e=I6(t);if(ve.c.position.lerpVectors(ve.p0,ve.p1,e),ve.ct.target.lerpVectors(ve.t0,ve.t1,e),ve.c.lookAt(ve.ct.target),t>=1){let n=ve.done;ve=null,n&&n()}}ve||(ie==="plan"?Ke:ie==="zoom"?null:ye)?.update(),mp.enabled=ie!=="plan",ie!=="plan"&&b6(),Tr.render(),U6()}};{const D={"poly":[[237.8,364.4],[-203.4,365.5],[-213.4,177.2],[-212.5,9.0],[-201.5,-168.2],[-118.1,-154.7],[-21.2,-127.4],[79.6,-78.0],[180.1,-7.1],[222.8,57.8],[234.9,129.2],[227.9,218.0],[231.5,294.6]],"layers":[["img/map-far.jpg",[[-2723.8,580.1],[-2665.6,503.2],[-2607.3,426.3],[-2549.1,349.4],[-2490.9,272.6],[-2432.6,195.7],[-2374.4,118.8],[-2316.1,41.9],[-2257.9,-34.9],[-2199.7,-111.8],[-2141.4,-188.7],[-2083.2,-265.5],[-2024.9,-342.4],[-1966.7,-419.3],[-1908.5,-496.2],[-1850.2,-573.0],[-1792.0,-649.9],[-1733.7,-726.8],[-1675.5,-803.7],[-1617.3,-880.5],[-1559.0,-957.4],[-1500.8,-1034.3],[-1442.5,-1111.2],[-1384.3,-1188.0],[-1326.0,-1264.9],[-1267.8,-1341.8],[-1209.6,-1418.7],[-1151.3,-1495.5],[-1093.1,-1572.4],[-1034.8,-1649.3],[-976.6,-1726.2],[-918.4,-1803.0],[-860.1,-1879.9],[-801.9,-1956.8],[-743.6,-2033.6],[-685.4,-2110.5],[-627.2,-2187.4],[-568.9,-2264.3],[-510.7,-2341.1],[-452.4,-2418.0],[-394.2,-2494.9],[-2643.1,644.8],[-2584.9,567.9],[-2526.6,491.1],[-2468.4,414.2],[-2410.1,337.3],[-2351.9,260.4],[-2293.7,183.6],[-2235.4,106.7],[-2177.2,29.8],[-2118.9,-47.1],[-2060.7,-123.9],[-2002.5,-200.8],[-1944.2,-277.7],[-1886.0,-354.6],[-1827.7,-431.4],[-1769.5,-508.3],[-1711.3,-585.2],[-1653.0,-662.1],[-1594.8,-738.9],[-1536.5,-815.8],[-1478.3,-892.7],[-1420.0,-969.5],[-1361.8,-1046.4],[-1303.6,-1123.3],[-1245.3,-1200.2],[-1187.1,-1277.0],[-1128.8,-1353.9],[-1070.6,-1430.8],[-1012.4,-1507.7],[-954.1,-1584.5],[-895.9,-1661.4],[-837.6,-1738.3],[-779.4,-1815.2],[-721.2,-1892.0],[-662.9,-1968.9],[-604.7,-2045.8],[-546.4,-2122.7],[-488.2,-2199.5],[-430.0,-2276.4],[-371.7,-2353.3],[-313.5,-2430.2],[-2562.4,709.5],[-2504.1,632.7],[-2445.9,555.8],[-2387.7,478.9],[-2329.4,402.1],[-2271.2,325.2],[-2212.9,248.3],[-2154.7,171.4],[-2096.5,94.6],[-2038.2,17.7],[-1980.0,-59.2],[-1921.7,-136.1],[-1863.5,-212.9],[-1805.3,-289.8],[-1747.0,-366.7],[-1688.8,-443.6],[-1630.5,-520.4],[-1572.3,-597.3],[-1514.0,-674.2],[-1455.8,-751.1],[-1397.6,-827.9],[-1339.3,-904.8],[-1281.1,-981.7],[-1222.8,-1058.6],[-1164.6,-1135.4],[-1106.4,-1212.3],[-1048.1,-1289.2],[-989.9,-1366.0],[-931.6,-1442.9],[-873.4,-1519.8],[-815.2,-1596.7],[-756.9,-1673.5],[-698.7,-1750.4],[-640.4,-1827.3],[-582.2,-1904.2],[-524.0,-1981.0],[-465.7,-2057.9],[-407.5,-2134.8],[-349.2,-2211.7],[-291.0,-2288.5],[-232.7,-2365.4],[-2481.7,774.3],[-2423.4,697.4],[-2365.2,620.5],[-2306.9,543.7],[-2248.7,466.8],[-2190.5,389.9],[-2132.2,313.0],[-2074.0,236.2],[-2015.7,159.3],[-1957.5,82.4],[-1899.3,5.6],[-1841.0,-71.3],[-1782.8,-148.2],[-1724.5,-225.1],[-1666.3,-301.9],[-1608.1,-378.8],[-1549.8,-455.7],[-1491.6,-532.6],[-1433.3,-609.4],[-1375.1,-686.3],[-1316.8,-763.2],[-1258.6,-840.1],[-1200.4,-916.9],[-1142.1,-993.8],[-1083.9,-1070.7],[-1025.6,-1147.6],[-967.4,-1224.4],[-909.2,-1301.3],[-850.9,-1378.2],[-792.7,-1455.1],[-734.4,-1531.9],[-676.2,-1608.8],[-618.0,-1685.7],[-559.7,-1762.5],[-501.5,-1839.4],[-443.2,-1916.3],[-385.0,-1993.2],[-326.7,-2070.0],[-268.5,-2146.9],[-210.3,-2223.8],[-152.0,-2300.7],[-2400.9,839.0],[-2342.7,762.2],[-2284.5,685.3],[-2226.2,608.4],[-2168.0,531.5],[-2109.7,454.7],[-2051.5,377.8],[-1993.3,300.9],[-1935.0,224.0],[-1876.8,147.2],[-1818.5,70.3],[-1760.3,-6.6],[-1702.1,-83.5],[-1643.8,-160.3],[-1585.6,-237.2],[-1527.3,-314.1],[-1469.1,-391.0],[-1410.8,-467.8],[-1352.6,-544.7],[-1294.4,-621.6],[-1236.1,-698.4],[-1177.9,-775.3],[-1119.6,-852.2],[-1061.4,-929.1],[-1003.2,-1005.9],[-944.9,-1082.8],[-886.7,-1159.7],[-828.4,-1236.6],[-770.2,-1313.4],[-712.0,-1390.3],[-653.7,-1467.2],[-595.5,-1544.1],[-537.2,-1620.9],[-479.0,-1697.8],[-420.8,-1774.7],[-362.5,-1851.6],[-304.3,-1928.4],[-246.0,-2005.3],[-187.8,-2082.2],[-129.5,-2159.1],[-61.8,-2235.9],[-2320.2,903.8],[-2262.0,826.9],[-2203.7,750.0],[-2145.5,673.2],[-2087.3,596.3],[-2029.0,519.4],[-1970.8,442.5],[-1912.5,365.7],[-1854.3,288.8],[-1796.1,211.9],[-1737.8,135.0],[-1679.6,58.2],[-1621.3,-18.7],[-1563.1,-95.6],[-1504.8,-172.5],[-1446.6,-249.3],[-1388.4,-326.2],[-1330.1,-403.1],[-1271.9,-480.0],[-1213.6,-556.8],[-1155.4,-633.7],[-1097.2,-710.6],[-1038.9,-787.5],[-980.7,-864.3],[-922.4,-941.2],[-864.2,-1018.1],[-806.0,-1094.9],[-747.7,-1171.8],[-689.5,-1248.7],[-631.2,-1325.6],[-573.0,-1402.4],[-514.8,-1479.3],[-456.5,-1556.2],[-398.3,-1633.1],[-340.0,-1709.9],[-281.8,-1786.8],[-223.5,-1863.7],[-165.3,-1940.6],[-107.1,-2017.4],[-32.5,-2094.3],[43.2,-2171.2],[-2239.5,968.5],[-2181.3,891.6],[-2123.0,814.8],[-2064.8,737.9],[-2006.5,661.0],[-1948.3,584.1],[-1890.1,507.3],[-1831.8,430.4],[-1773.6,353.5],[-1715.3,276.7],[-1657.1,199.8],[-1598.9,122.9],[-1540.6,46.0],[-1482.4,-30.8],[-1424.1,-107.7],[-1365.9,-184.6],[-1307.6,-261.5],[-1249.4,-338.3],[-1191.2,-415.2],[-1132.9,-492.1],[-1074.7,-569.0],[-1016.4,-645.8],[-958.2,-722.7],[-900.0,-799.6],[-841.7,-876.5],[-783.5,-953.3],[-725.2,-1030.2],[-667.0,-1107.1],[-608.8,-1184.0],[-550.5,-1260.8],[-492.3,-1337.7],[-434.0,-1414.6],[-375.8,-1491.4],[-317.5,-1568.3],[-259.3,-1645.2],[-201.1,-1722.1],[-142.8,-1798.9],[-79.0,-1875.8],[-3.3,-1952.7],[72.5,-2029.6],[148.3,-2106.4],[-2158.8,1033.3],[-2100.5,956.4],[-2042.3,879.5],[-1984.1,802.6],[-1925.8,725.8],[-1867.6,648.9],[-1809.3,572.0],[-1751.1,495.1],[-1692.9,418.3],[-1634.6,341.4],[-1576.4,264.5],[-1518.1,187.6],[-1459.9,110.8],[-1401.6,33.9],[-1343.4,-43.0],[-1285.2,-119.9],[-1226.9,-196.7],[-1168.7,-273.6],[-1110.4,-350.5],[-1052.2,-427.3],[-994.0,-504.2],[-935.7,-581.1],[-877.5,-658.0],[-819.2,-734.8],[-761.0,-811.7],[-702.8,-888.6],[-644.5,-965.5],[-586.3,-1042.3],[-528.0,-1119.2],[-469.8,-1196.1],[-411.6,-1273.0],[-353.3,-1349.8],[-295.1,-1426.7],[-236.8,-1503.6],[-178.6,-1580.5],[-120.3,-1657.3],[-49.8,-1734.2],[26.0,-1811.1],[101.7,-1888.0],[177.5,-1964.8],[235.9,-2041.7],[-2078.1,1098.0],[-2019.8,1021.1],[-1961.6,944.3],[-1903.3,867.4],[-1845.1,790.5],[-1786.9,713.6],[-1728.6,636.8],[-1670.4,559.9],[-1612.1,483.0],[-1553.9,406.1],[-1495.6,329.3],[-1437.4,252.4],[-1379.2,175.5],[-1320.9,98.6],[-1262.7,21.8],[-1204.4,-55.1],[-1146.2,-132.0],[-1088.0,-208.9],[-1029.7,-285.7],[-971.5,-362.6],[-913.2,-439.5],[-855.0,-516.4],[-796.8,-593.2],[-738.5,-670.1],[-680.3,-747.0],[-622.0,-823.8],[-563.8,-900.7],[-505.6,-977.6],[-447.3,-1054.5],[-389.1,-1131.3],[-330.8,-1208.2],[-272.6,-1285.1],[-214.3,-1362.0],[-156.1,-1438.8],[-96.3,-1515.7],[-20.6,-1592.6],[55.2,-1669.5],[131.0,-1746.3],[200.1,-1823.2],[258.3,-1900.1],[316.6,-1977.0],[-1997.3,1162.7],[-1939.1,1085.9],[-1880.9,1009.0],[-1822.6,932.1],[-1764.4,855.2],[-1706.1,778.4],[-1647.9,701.5],[-1589.7,624.6],[-1531.4,547.8],[-1473.2,470.9],[-1414.9,394.0],[-1356.7,317.1],[-1298.4,240.3],[-1240.2,163.4],[-1182.0,86.5],[-1123.7,9.6],[-1065.5,-67.2],[-1007.2,-144.1],[-949.0,-221.0],[-890.8,-297.9],[-832.5,-374.7],[-774.3,-451.6],[-716.0,-528.5],[-657.8,-605.4],[-599.6,-682.2],[-541.3,-759.1],[-483.1,-836.0],[-424.8,-912.9],[-366.6,-989.7],[-308.3,-1066.6],[-250.1,-1143.5],[-191.9,-1220.3],[-133.6,-1297.2],[-67.1,-1374.1],[8.7,-1451.0],[84.5,-1527.8],[160.2,-1604.7],[222.6,-1681.6],[280.8,-1758.5],[339.1,-1835.3],[397.3,-1912.2],[-1916.6,1227.5],[-1858.4,1150.6],[-1800.1,1073.7],[-1741.9,996.9],[-1683.7,920.0],[-1625.4,843.1],[-1567.2,766.2],[-1508.9,689.4],[-1450.7,612.5],[-1392.4,535.6],[-1334.2,458.7],[-1276.0,381.9],[-1217.7,305.0],[-1159.5,228.1],[-1101.2,151.2],[-1043.0,74.4],[-984.8,-2.5],[-926.5,-79.4],[-868.3,-156.2],[-810.0,-233.1],[-751.8,-310.0],[-693.6,-386.9],[-635.3,-463.7],[-577.1,-540.6],[-518.8,-617.5],[-460.6,-694.4],[-402.4,-771.2],[-344.1,-848.1],[-285.9,-925.0],[-227.6,-1001.9],[-169.4,-1078.7],[-111.1,-1155.6],[-37.8,-1232.5],[37.9,-1309.4],[113.7,-1386.2],[186.8,-1463.1],[245.1,-1540.0],[303.3,-1616.9],[361.5,-1693.7],[419.8,-1770.6],[478.0,-1847.5],[-1835.9,1292.2],[-1777.7,1215.4],[-1719.4,1138.5],[-1661.2,1061.6],[-1602.9,984.7],[-1544.7,907.9],[-1486.4,831.0],[-1428.2,754.1],[-1370.0,677.2],[-1311.7,600.4],[-1253.5,523.5],[-1195.2,446.6],[-1137.0,369.7],[-1078.8,292.9],[-1020.5,216.0],[-962.3,139.1],[-904.0,62.2],[-845.8,-14.6],[-787.6,-91.5],[-729.3,-168.4],[-671.1,-245.3],[-612.8,-322.1],[-554.6,-399.0],[-496.4,-475.9],[-438.1,-552.7],[-379.9,-629.6],[-321.6,-706.5],[-263.4,-783.4],[-205.1,-860.2],[-146.9,-937.1],[-84.4,-1014.0],[-8.6,-1090.9],[67.2,-1167.7],[142.9,-1244.6],[209.3,-1321.5],[267.5,-1398.4],[325.8,-1475.2],[384.0,-1552.1],[442.3,-1629.0],[500.5,-1705.9],[558.7,-1782.7],[-1755.2,1357.0],[-1696.9,1280.1],[-1638.7,1203.2],[-1580.5,1126.3],[-1522.2,1049.5],[-1464.0,972.6],[-1405.7,895.7],[-1347.5,818.9],[-1289.2,742.0],[-1231.0,665.1],[-1172.8,588.2],[-1114.5,511.4],[-1056.3,434.5],[-998.0,357.6],[-939.8,280.7],[-881.6,203.9],[-823.3,127.0],[-765.1,50.1],[-706.8,-26.8],[-648.6,-103.6],[-590.4,-180.5],[-532.1,-257.4],[-473.9,-334.3],[-415.6,-411.1],[-357.4,-488.0],[-299.1,-564.9],[-240.9,-641.8],[-182.7,-718.6],[-124.4,-795.5],[-55.1,-872.4],[20.7,-949.2],[96.4,-1026.1],[172.2,-1103.0],[231.8,-1179.9],[290.0,-1256.7],[348.3,-1333.6],[406.5,-1410.5],[464.7,-1487.4],[523.0,-1564.2],[581.2,-1641.1],[639.5,-1718.0],[-1674.5,1421.7],[-1616.2,1344.8],[-1558.0,1268.0],[-1499.7,1191.1],[-1441.5,1114.2],[-1383.2,1037.3],[-1325.0,960.5],[-1266.8,883.6],[-1208.5,806.7],[-1150.3,729.8],[-1092.0,653.0],[-1033.8,576.1],[-975.6,499.2],[-917.3,422.3],[-859.1,345.5],[-800.8,268.6],[-742.6,191.7],[-684.4,114.9],[-626.1,38.0],[-567.9,-38.9],[-509.6,-115.8],[-451.4,-192.6],[-393.2,-269.5],[-334.9,-346.4],[-276.7,-423.3],[-218.4,-500.1],[-160.2,-577.0],[-101.6,-653.9],[-25.9,-730.8],[49.9,-807.6],[125.7,-884.5],[196.0,-961.4],[254.3,-1038.3],[312.5,-1115.1],[370.7,-1192.0],[429.0,-1268.9],[487.2,-1345.8],[545.5,-1422.6],[603.7,-1499.5],[661.9,-1576.4],[720.2,-1653.2],[-1593.7,1486.5],[-1535.5,1409.6],[-1477.2,1332.7],[-1419.0,1255.8],[-1360.8,1179.0],[-1302.5,1102.1],[-1244.3,1025.2],[-1186.0,948.3],[-1127.8,871.5],[-1069.6,794.6],[-1011.3,717.7],[-953.1,640.8],[-894.8,564.0],[-836.6,487.1],[-778.4,410.2],[-720.1,333.3],[-661.9,256.5],[-603.6,179.6],[-545.4,102.7],[-487.2,25.8],[-428.9,-51.0],[-370.7,-127.9],[-312.4,-204.8],[-254.2,-281.6],[-195.9,-358.5],[-137.7,-435.4],[-72.4,-512.3],[3.4,-589.1],[79.2,-666.0],[154.9,-742.9],[218.5,-819.8],[276.7,-896.6],[335.0,-973.5],[393.2,-1050.4],[451.5,-1127.3],[509.7,-1204.1],[567.9,-1281.0],[626.2,-1357.9],[684.4,-1434.8],[742.7,-1511.6],[800.9,-1588.5],[-1513.0,1551.2],[-1454.8,1474.3],[-1396.5,1397.4],[-1338.3,1320.6],[-1280.0,1243.7],[-1221.8,1166.8],[-1163.6,1090.0],[-1105.3,1013.1],[-1047.1,936.2],[-988.8,859.3],[-930.6,782.5],[-872.4,705.6],[-814.1,628.7],[-755.9,551.8],[-697.6,475.0],[-639.4,398.1],[-581.2,321.2],[-522.9,244.3],[-464.7,167.5],[-406.4,90.6],[-348.2,13.7],[-289.9,-63.2],[-231.7,-140.0],[-173.5,-216.9],[-115.2,-293.8],[-43.1,-370.7],[32.6,-447.5],[108.4,-524.4],[182.7,-601.3],[241.0,-678.1],[299.2,-755.0],[357.5,-831.9],[415.7,-908.8],[473.9,-985.6],[532.2,-1062.5],[590.4,-1139.4],[648.7,-1216.3],[706.9,-1293.1],[765.1,-1370.0],[823.4,-1446.9],[881.6,-1523.8],[-1432.3,1615.9],[-1374.0,1539.1],[-1315.8,1462.2],[-1257.6,1385.3],[-1199.3,1308.4],[-1141.1,1231.6],[-1082.8,1154.7],[-1024.6,1077.8],[-966.4,1000.9],[-908.1,924.1],[-849.9,847.2],[-791.6,770.3],[-733.4,693.4],[-675.2,616.6],[-616.9,539.7],[-558.7,462.8],[-500.4,386.0],[-442.2,309.1],[-384.0,232.2],[-325.7,155.3],[-267.5,78.5],[-209.2,1.6],[-151.0,-75.3],[-89.7,-152.2],[-13.9,-229.0],[61.9,-305.9],[137.6,-382.8],[205.2,-459.7],[263.5,-536.5],[321.7,-613.4],[379.9,-690.3],[438.2,-767.2],[496.4,-844.0],[554.7,-920.9],[612.9,-997.8],[671.1,-1074.7],[729.4,-1151.5],[787.6,-1228.4],[845.9,-1305.3],[904.1,-1382.1],[962.3,-1459.0],[-1351.6,1680.7],[-1293.3,1603.8],[-1235.1,1526.9],[-1176.8,1450.1],[-1118.6,1373.2],[-1060.4,1296.3],[-1002.1,1219.4],[-943.9,1142.6],[-885.6,1065.7],[-827.4,988.8],[-769.2,911.9],[-710.9,835.1],[-652.7,758.2],[-594.4,681.3],[-536.2,604.4],[-478.0,527.6],[-419.7,450.7],[-361.5,373.8],[-303.2,296.9],[-245.0,220.1],[-186.7,143.2],[-128.5,66.3],[-60.4,-10.5],[15.4,-87.4],[91.1,-164.3],[166.9,-241.2],[227.7,-318.0],[285.9,-394.9],[344.2,-471.8],[402.4,-548.7],[460.7,-625.5],[518.9,-702.4],[577.1,-779.3],[635.4,-856.2],[693.6,-933.0],[751.9,-1009.9],[810.1,-1086.8],[868.3,-1163.7],[926.6,-1240.5],[984.8,-1317.4],[1043.1,-1394.3],[-1270.8,1745.4],[-1212.6,1668.5],[-1154.4,1591.7],[-1096.1,1514.8],[-1037.9,1437.9],[-979.6,1361.1],[-921.4,1284.2],[-863.2,1207.3],[-804.9,1130.4],[-746.7,1053.6],[-688.4,976.7],[-630.2,899.8],[-572.0,822.9],[-513.7,746.1],[-455.5,669.2],[-397.2,592.3],[-339.0,515.4],[-280.7,438.6],[-222.5,361.7],[-164.3,284.8],[-106.0,207.9],[-39.2,131.1],[41.7,54.2],[120.4,-22.7],[191.9,-99.6],[250.2,-176.4],[308.4,-253.3],[366.7,-330.2],[424.9,-407.0],[483.1,-483.9],[541.4,-560.8],[599.6,-637.7],[657.9,-714.5],[716.1,-791.4],[774.3,-868.3],[832.6,-945.2],[890.8,-1022.0],[949.1,-1098.9],[1007.3,-1175.8],[1065.6,-1252.7],[1123.8,-1329.5],[-1190.1,1810.2],[-1131.9,1733.3],[-1073.6,1656.4],[-1015.4,1579.5],[-957.2,1502.7],[-898.9,1425.8],[-840.7,1348.9],[-782.4,1272.0],[-724.2,1195.2],[-666.0,1118.3],[-607.7,1041.4],[-549.5,964.5],[-491.2,887.7],[-433.0,810.8],[-374.8,733.9],[-316.5,657.1],[-258.3,580.2],[-200.0,503.3],[-141.8,426.4],[-83.5,349.6],[-25.3,272.7],[40.2,195.8],[125.0,118.9],[213.0,42.1],[272.7,-34.8],[330.9,-111.7],[389.1,-188.6],[447.4,-265.4],[505.6,-342.3],[563.9,-419.2],[622.1,-496.1],[680.3,-572.9],[738.6,-649.8],[796.8,-726.7],[855.1,-803.6],[913.3,-880.4],[971.5,-957.3],[1029.8,-1034.2],[1088.0,-1111.0],[1146.3,-1187.9],[1204.5,-1264.8],[-1109.4,1874.9],[-1051.2,1798.0],[-992.9,1721.2],[-934.7,1644.3],[-876.4,1567.4],[-818.2,1490.5],[-760.0,1413.7],[-701.7,1336.8],[-643.5,1259.9],[-585.2,1183.0],[-527.0,1106.2],[-468.8,1029.3],[-410.5,952.4],[-352.3,875.5],[-294.0,798.7],[-235.8,721.8],[-177.5,644.9],[-119.3,568.0],[-61.1,491.2],[-2.8,414.3],[55.4,337.4],[113.7,260.6],[187.6,183.7],[271.8,106.8],[353.4,29.9],[411.6,-46.9],[469.9,-123.8],[528.1,-200.7],[586.3,-277.6],[644.6,-354.4],[702.8,-431.3],[761.1,-508.2],[819.3,-585.1],[877.5,-661.9],[935.8,-738.8],[994.0,-815.7],[1052.3,-892.6],[1110.5,-969.4],[1168.8,-1046.3],[1227.0,-1123.2],[1285.2,-1200.1],[-1028.7,1939.6],[-970.4,1862.8],[-912.2,1785.9],[-854.0,1709.0],[-795.7,1632.2],[-737.5,1555.3],[-679.2,1478.4],[-621.0,1401.5],[-562.8,1324.7],[-504.5,1247.8],[-446.3,1170.9],[-388.0,1094.0],[-329.8,1017.2],[-271.5,940.3],[-213.3,863.4],[-155.1,786.5],[-96.8,709.7],[-38.6,632.8],[19.7,555.9],[77.9,479.0],[136.1,402.2],[194.4,325.3],[252.6,248.4],[330.6,171.5],[414.9,94.7],[492.3,17.8],[550.6,-59.1],[608.8,-135.9],[667.1,-212.8],[725.3,-289.7],[783.5,-366.6],[841.8,-443.4],[900.0,-520.3],[958.3,-597.2],[1016.5,-674.1],[1074.8,-750.9],[1133.0,-827.8],[1191.2,-904.7],[1249.5,-981.6],[1307.7,-1058.4],[1366.0,-1135.3],[-948.0,2004.4],[-889.7,1927.5],[-831.5,1850.6],[-773.2,1773.8],[-715.0,1696.9],[-656.8,1620.0],[-598.5,1543.1],[-540.3,1466.3],[-482.0,1389.4],[-423.8,1312.5],[-365.6,1235.6],[-307.3,1158.8],[-249.1,1081.9],[-190.8,1005.0],[-132.6,928.2],[-74.3,851.3],[-16.1,774.4],[42.1,697.5],[100.4,620.7],[158.6,543.8],[216.9,466.9],[275.1,390.0],[333.3,313.2],[391.6,236.3],[473.7,159.4],[558.0,82.5],[631.3,5.7],[689.5,-71.2],[747.8,-148.1],[806.0,-225.0],[864.3,-301.8],[922.5,-378.7],[980.7,-455.6],[1039.0,-532.5],[1097.2,-609.3],[1155.5,-686.2],[1213.7,-763.1],[1272.0,-839.9],[1330.2,-916.8],[1388.4,-993.7],[1446.7,-1070.6],[-867.2,2069.1],[-809.0,1992.3],[-750.8,1915.4],[-692.5,1838.5],[-634.3,1761.6],[-576.0,1684.8],[-517.8,1607.9],[-459.6,1531.0],[-401.3,1454.1],[-343.1,1377.3],[-284.8,1300.4],[-226.6,1223.5],[-168.3,1146.6],[-110.1,1069.8],[-51.9,992.9],[6.4,916.0],[64.6,839.1],[122.9,762.3],[181.1,685.4],[239.3,608.5],[297.6,531.7],[355.8,454.8],[414.1,377.9],[472.3,301.0],[532.5,224.2],[616.8,147.3],[701.1,70.4],[770.3,-6.5],[828.5,-83.3],[886.7,-160.2],[945.0,-237.1],[1003.2,-314.0],[1061.5,-390.8],[1119.7,-467.7],[1178.0,-544.6],[1236.2,-621.5],[1294.4,-698.3],[1352.7,-775.2],[1410.9,-852.1],[1469.2,-929.0],[1527.4,-1005.8],[-786.5,2133.9],[-728.3,2057.0],[-670.0,1980.1],[-611.8,1903.3],[-553.6,1826.4],[-495.3,1749.5],[-437.1,1672.6],[-378.8,1595.8],[-320.6,1518.9],[-262.3,1442.0],[-204.1,1365.1],[-145.9,1288.3],[-87.6,1211.4],[-29.4,1134.5],[28.9,1057.6],[87.1,980.8],[145.3,903.9],[203.6,827.0],[261.8,750.1],[320.1,673.3],[378.3,596.4],[436.5,519.5],[494.8,442.6],[553.0,365.8],[611.3,288.9],[675.6,212.0],[759.9,135.2],[844.1,58.3],[909.2,-18.6],[967.5,-95.5],[1025.7,-172.3],[1084.0,-249.2],[1142.2,-326.1],[1200.4,-403.0],[1258.7,-479.8],[1316.9,-556.7],[1375.2,-633.6],[1433.4,-710.5],[1491.6,-787.3],[1549.9,-864.2],[1608.1,-941.1],[-705.8,2198.6],[-647.6,2121.7],[-589.3,2044.9],[-531.1,1968.0],[-472.8,1891.1],[-414.6,1814.2],[-356.4,1737.4],[-298.1,1660.5],[-239.9,1583.6],[-181.6,1506.7],[-123.4,1429.9],[-65.1,1353.0],[-6.9,1276.1],[51.3,1199.3],[109.6,1122.4],[167.8,1045.5],[226.1,968.6],[284.3,891.8],[342.5,814.9],[400.8,738.0],[459.0,661.1],[517.3,584.3],[575.5,507.4],[633.7,430.5],[692.0,353.6],[750.2,276.8],[818.7,199.9],[902.9,123.0],[987.2,46.1],[1048.2,-30.7],[1106.4,-107.6],[1164.7,-184.5],[1222.9,-261.4],[1281.2,-338.2],[1339.4,-415.1],[1397.6,-492.0],[1455.9,-568.8],[1514.1,-645.7],[1572.4,-722.6],[1630.6,-799.5],[1688.8,-876.3],[-625.1,2263.4],[-566.8,2186.5],[-508.6,2109.6],[-450.4,2032.7],[-392.1,1955.9],[-333.9,1879.0],[-275.6,1802.1],[-217.4,1725.2],[-159.1,1648.4],[-100.9,1571.5],[-42.7,1494.6],[15.6,1417.7],[73.8,1340.9],[132.1,1264.0],[190.3,1187.1],[248.5,1110.2],[306.8,1033.4],[365.0,956.5],[423.3,879.6],[481.5,802.8],[539.7,725.9],[598.0,649.0],[656.2,572.1],[714.5,495.3],[772.7,418.4],[830.9,341.5],[889.2,264.6],[961.7,187.8],[1046.0,110.9],[1128.9,34.0],[1187.2,-42.9],[1245.4,-119.7],[1303.6,-196.6],[1361.9,-273.5],[1420.1,-350.4],[1478.4,-427.2],[1536.6,-504.1],[1594.8,-581.0],[1653.1,-657.9],[1711.3,-734.7],[1769.6,-811.6],[-544.4,2328.1],[-486.1,2251.2],[-427.9,2174.4],[-369.6,2097.5],[-311.4,2020.6],[-253.1,1943.7],[-194.9,1866.9],[-136.7,1790.0],[-78.4,1713.1],[-20.2,1636.2],[38.1,1559.4],[96.3,1482.5],[154.5,1405.6],[212.8,1328.7],[271.0,1251.9],[329.3,1175.0],[387.5,1098.1],[445.7,1021.2],[504.0,944.4],[562.2,867.5],[620.5,790.6],[678.7,713.7],[736.9,636.9],[795.2,560.0],[853.4,483.1],[911.7,406.3],[969.9,329.4],[1028.2,252.5],[1104.8,175.6],[1189.1,98.8],[1267.9,21.9],[1326.1,-55.0],[1384.4,-131.9],[1442.6,-208.7],[1500.8,-285.6],[1559.1,-362.5],[1617.3,-439.4],[1675.6,-516.2],[1733.8,-593.1],[1792.0,-670.0],[1850.3,-746.9],[-463.6,2392.8],[-405.4,2316.0],[-347.2,2239.1],[-288.9,2162.2],[-230.7,2085.3],[-172.4,2008.5],[-114.2,1931.6],[-55.9,1854.7],[2.3,1777.8],[60.5,1701.0],[118.8,1624.1],[177.0,1547.2],[235.3,1470.4],[293.5,1393.5],[351.7,1316.6],[410.0,1239.7],[468.2,1162.9],[526.5,1086.0],[584.7,1009.1],[642.9,932.2],[701.2,855.4],[759.4,778.5],[817.7,701.6],[875.9,624.7],[934.1,547.9],[992.4,471.0],[1050.6,394.1],[1108.9,317.2],[1167.1,240.4],[1247.9,163.5],[1332.1,86.6],[1406.8,9.7],[1465.1,-67.1],[1523.3,-144.0],[1581.6,-220.9],[1639.8,-297.7],[1698.0,-374.6],[1756.3,-451.5],[1814.5,-528.4],[1872.8,-605.2],[1931.0,-682.1],[-382.9,2457.6],[-324.7,2380.7],[-266.4,2303.8],[-208.2,2227.0],[-149.9,2150.1],[-91.7,2073.2],[-33.5,1996.3],[24.8,1919.5],[83.0,1842.6],[141.3,1765.7],[199.5,1688.8],[257.7,1612.0],[316.0,1535.1],[374.2,1458.2],[432.5,1381.3],[490.7,1304.5],[548.9,1227.6],[607.2,1150.7],[665.4,1073.9],[723.7,997.0],[781.9,920.1],[840.1,843.2],[898.4,766.4],[956.6,689.5],[1014.9,612.6],[1073.1,535.7],[1131.4,458.9],[1189.6,382.0],[1247.8,305.1],[1306.7,228.2],[1390.9,151.4],[1475.2,74.5],[1545.8,-2.4],[1604.0,-79.3],[1662.3,-156.1],[1720.5,-233.0],[1778.8,-309.9],[1837.0,-386.8],[1895.2,-463.6],[1953.5,-540.5],[2011.7,-617.4],[-302.2,2522.3],[-243.9,2445.4],[-185.7,2368.6],[-127.5,2291.7],[-69.2,2214.8],[-11.0,2138.0],[47.3,2061.1],[105.5,1984.2],[163.7,1907.3],[222.0,1830.5],[280.2,1753.6],[338.5,1676.7],[396.7,1599.8],[454.9,1523.0],[513.2,1446.1],[571.4,1369.2],[629.7,1292.3],[687.9,1215.5],[746.1,1138.6],[804.4,1061.7],[862.6,984.8],[920.9,908.0],[979.1,831.1],[1037.4,754.2],[1095.6,677.4],[1153.8,600.5],[1212.1,523.6],[1270.3,446.7],[1328.6,369.9],[1386.8,293.0],[1449.7,216.1],[1534.0,139.2],[1618.3,62.4],[1684.8,-14.5],[1743.0,-91.4],[1801.2,-168.3],[1859.5,-245.1],[1917.7,-322.0],[1976.0,-398.9],[2034.2,-475.8],[2092.4,-552.6],[-221.5,2587.1],[-163.2,2510.2],[-105.0,2433.3],[-46.7,2356.4],[11.5,2279.6],[69.7,2202.7],[128.0,2125.8],[186.2,2048.9],[244.5,1972.1],[302.7,1895.2],[360.9,1818.3],[419.2,1741.5],[477.4,1664.6],[535.7,1587.7],[593.9,1510.8],[652.1,1434.0],[710.4,1357.1],[768.6,1280.2],[826.9,1203.3],[885.1,1126.5],[943.3,1049.6],[1001.6,972.7],[1059.8,895.8],[1118.1,819.0],[1176.3,742.1],[1234.6,665.2],[1292.8,588.3],[1351.0,511.5],[1409.3,434.6],[1467.5,357.7],[1525.8,280.8],[1592.8,204.0],[1677.1,127.1],[1761.3,50.2],[1823.7,-26.6],[1882.0,-103.5],[1940.2,-180.4],[1998.4,-257.3],[2056.7,-334.1],[2114.9,-411.0],[2173.2,-487.9],[-140.7,2651.8],[-82.5,2574.9],[-24.3,2498.1],[34.0,2421.2],[92.2,2344.3],[150.5,2267.4],[208.7,2190.6],[266.9,2113.7],[325.2,2036.8],[383.4,1959.9],[441.7,1883.1],[499.9,1806.2],[558.1,1729.3],[616.4,1652.4],[674.6,1575.6],[732.9,1498.7],[791.1,1421.8],[849.3,1345.0],[907.6,1268.1],[965.8,1191.2],[1024.1,1114.3],[1082.3,1037.5],[1140.6,960.6],[1198.8,883.7],[1257.0,806.8],[1315.3,730.0],[1373.5,653.1],[1431.8,576.2],[1490.0,499.3],[1548.2,422.5],[1606.5,345.6],[1664.7,268.7],[1735.9,191.8],[1820.1,115.0],[1904.4,38.1],[1962.7,-38.8],[2020.9,-115.7],[2079.2,-192.5],[2137.4,-269.4],[2195.6,-346.3],[2253.9,-423.1],[-60.0,2716.5],[-1.8,2639.7],[56.5,2562.8],[114.7,2485.9],[172.9,2409.1],[231.2,2332.2],[289.4,2255.3],[347.7,2178.4],[405.9,2101.6],[464.1,2024.7],[522.4,1947.8],[580.6,1870.9],[638.9,1794.1],[697.1,1717.2],[755.3,1640.3],[813.6,1563.4],[871.8,1486.6],[930.1,1409.7],[988.3,1332.8],[1046.6,1255.9],[1104.8,1179.1],[1163.0,1102.2],[1221.3,1025.3],[1279.5,948.5],[1337.8,871.6],[1396.0,794.7],[1454.2,717.8],[1512.5,641.0],[1570.7,564.1],[1629.0,487.2],[1687.2,410.3],[1745.4,333.5],[1803.7,256.6],[1878.9,179.7],[1963.2,102.8],[2043.4,26.0],[2101.6,-50.9],[2159.9,-127.8],[2218.1,-204.7],[2276.4,-281.5],[2334.6,-358.4],[20.7,2781.3],[78.9,2704.4],[137.2,2627.5],[195.4,2550.7],[253.7,2473.8],[311.9,2396.9],[370.1,2320.0],[428.4,2243.2],[486.6,2166.3],[544.9,2089.4],[603.1,2012.6],[661.3,1935.7],[719.6,1858.8],[777.8,1781.9],[836.1,1705.1],[894.3,1628.2],[952.5,1551.3],[1010.8,1474.4],[1069.0,1397.6],[1127.3,1320.7],[1185.5,1243.8],[1243.8,1166.9],[1302.0,1090.1],[1360.2,1013.2],[1418.5,936.3],[1476.7,859.4],[1535.0,782.6],[1593.2,705.7],[1651.4,628.8],[1709.7,551.9],[1767.9,475.1],[1826.2,398.2],[1884.4,321.3],[1942.6,244.5],[2022.0,167.6],[2106.3,90.7],[2182.4,13.8],[2240.6,-63.0],[2298.9,-139.9],[2357.1,-216.8],[2415.3,-293.7],[101.4,2846.0],[159.7,2769.2],[217.9,2692.3],[276.1,2615.4],[334.4,2538.5],[392.6,2461.7],[450.9,2384.8],[509.1,2307.9],[567.3,2231.0],[625.6,2154.2],[683.8,2077.3],[742.1,2000.4],[800.3,1923.5],[858.5,1846.7],[916.8,1769.8],[975.0,1692.9],[1033.3,1616.1],[1091.5,1539.2],[1149.8,1462.3],[1208.0,1385.4],[1266.2,1308.6],[1324.5,1231.7],[1382.7,1154.8],[1441.0,1077.9],[1499.2,1001.1],[1557.4,924.2],[1615.7,847.3],[1673.9,770.4],[1732.2,693.6],[1790.4,616.7],[1848.6,539.8],[1906.9,462.9],[1965.1,386.1],[2023.4,309.2],[2081.6,232.3],[2165.1,155.4],[2249.4,78.6],[2321.3,1.7],[2379.6,-75.2],[2437.8,-152.0],[2496.1,-228.9],[182.1,2910.8],[240.4,2833.9],[298.6,2757.0],[356.9,2680.2],[415.1,2603.3],[473.3,2526.4],[531.6,2449.5],[589.8,2372.7],[648.1,2295.8],[706.3,2218.9],[764.5,2142.0],[822.8,2065.2],[881.0,1988.3],[939.3,1911.4],[997.5,1834.5],[1055.8,1757.7],[1114.0,1680.8],[1172.2,1603.9],[1230.5,1527.0],[1288.7,1450.2],[1347.0,1373.3],[1405.2,1296.4],[1463.4,1219.6],[1521.7,1142.7],[1579.9,1065.8],[1638.2,988.9],[1696.4,912.1],[1754.6,835.2],[1812.9,758.3],[1871.1,681.4],[1929.4,604.6],[1987.6,527.7],[2045.8,450.8],[2104.1,373.9],[2162.3,297.1],[2223.9,220.2],[2308.2,143.3],[2392.4,66.4],[2460.3,-10.4],[2518.5,-87.3],[2576.8,-164.2],[262.9,2975.5],[321.1,2898.6],[379.3,2821.8],[437.6,2744.9],[495.8,2668.0],[554.1,2591.1],[612.3,2514.3],[670.5,2437.4],[728.8,2360.5],[787.0,2283.7],[845.3,2206.8],[903.5,2129.9],[961.7,2053.0],[1020.0,1976.2],[1078.2,1899.3],[1136.5,1822.4],[1194.7,1745.5],[1253.0,1668.7],[1311.2,1591.8],[1369.4,1514.9],[1427.7,1438.0],[1485.9,1361.2],[1544.2,1284.3],[1602.4,1207.4],[1660.6,1130.5],[1718.9,1053.7],[1777.1,976.8],[1835.4,899.9],[1893.6,823.0],[1951.8,746.2],[2010.1,669.3],[2068.3,592.4],[2126.6,515.6],[2184.8,438.7],[2243.1,361.8],[2301.3,284.9],[2367.0,208.1],[2451.2,131.2],[2535.5,54.3],[2599.3,-22.6],[2657.5,-99.4],[343.6,3040.3],[401.8,2963.4],[460.1,2886.5],[518.3,2809.6],[576.5,2732.8],[634.8,2655.9],[693.0,2579.0],[751.3,2502.1],[809.5,2425.3],[867.7,2348.4],[926.0,2271.5],[984.2,2194.6],[1042.5,2117.8],[1100.7,2040.9],[1159.0,1964.0],[1217.2,1887.2],[1275.4,1810.3],[1333.7,1733.4],[1391.9,1656.5],[1450.2,1579.7],[1508.4,1502.8],[1566.6,1425.9],[1624.9,1349.0],[1683.1,1272.2],[1741.4,1195.3],[1799.6,1118.4],[1857.8,1041.5],[1916.1,964.7],[1974.3,887.8],[2032.6,810.9],[2090.8,734.0],[2149.0,657.2],[2207.3,580.3],[2265.5,503.4],[2323.8,426.5],[2382.0,349.7],[2440.3,272.8],[2510.0,195.9],[2594.3,119.1],[2678.6,42.2],[2738.2,-34.7],[424.3,3105.0],[482.5,3028.1],[540.8,2951.3],[599.0,2874.4],[657.3,2797.5],[715.5,2720.6],[773.7,2643.8],[832.0,2566.9],[890.2,2490.0],[948.5,2413.1],[1006.7,2336.3],[1065.0,2259.4],[1123.2,2182.5],[1181.4,2105.6],[1239.7,2028.8],[1297.9,1951.9],[1356.2,1875.0],[1414.4,1798.1],[1472.6,1721.3],[1530.9,1644.4],[1589.1,1567.5],[1647.4,1490.7],[1705.6,1413.8],[1763.8,1336.9],[1822.1,1260.0],[1880.3,1183.2],[1938.6,1106.3],[1996.8,1029.4],[2055.0,952.5],[2113.3,875.7],[2171.5,798.8],[2229.8,721.9],[2288.0,645.0],[2346.3,568.2],[2404.5,491.3],[2462.7,414.4],[2521.0,337.5],[2579.2,260.7],[2653.1,183.8],[2737.4,106.9],[2818.9,30.0],[505.0,3169.7],[563.3,3092.9],[621.5,3016.0],[679.7,2939.1],[738.0,2862.2],[796.2,2785.4],[854.5,2708.5],[912.7,2631.6],[970.9,2554.8],[1029.2,2477.9],[1087.4,2401.0],[1145.7,2324.1],[1203.9,2247.3],[1262.2,2170.4],[1320.4,2093.5],[1378.6,2016.6],[1436.9,1939.8],[1495.1,1862.9],[1553.4,1786.0],[1611.6,1709.1],[1669.8,1632.3],[1728.1,1555.4],[1786.3,1478.5],[1844.6,1401.6],[1902.8,1324.8],[1961.0,1247.9],[2019.3,1171.0],[2077.5,1094.1],[2135.8,1017.3],[2194.0,940.4],[2252.3,863.5],[2310.5,786.7],[2368.7,709.8],[2427.0,632.9],[2485.2,556.0],[2543.5,479.2],[2601.7,402.3],[2659.9,325.4],[2718.2,248.5],[2796.2,171.7],[2880.4,94.8]],-1.2],["img/map-mid.jpg",[[-2396.5,294.4],[-2353.3,237.4],[-2310.0,180.3],[-2266.8,123.2],[-2223.5,66.1],[-2180.3,9.1],[-2137.1,-48.0],[-2093.8,-105.1],[-2050.6,-162.2],[-2007.3,-219.2],[-1964.1,-276.3],[-1920.9,-333.4],[-1877.6,-390.5],[-1834.4,-447.5],[-1791.1,-504.6],[-1747.9,-561.7],[-1704.7,-618.7],[-1661.4,-675.8],[-1618.2,-732.9],[-1574.9,-790.0],[-1531.7,-847.0],[-1488.5,-904.1],[-1445.2,-961.2],[-1402.0,-1018.3],[-1358.7,-1075.3],[-1315.5,-1132.4],[-1272.3,-1189.5],[-1229.0,-1246.6],[-1185.8,-1303.6],[-1142.5,-1360.7],[-1099.3,-1417.8],[-1056.0,-1474.9],[-1012.8,-1531.9],[-969.6,-1589.0],[-926.3,-1646.1],[-883.1,-1703.2],[-839.8,-1760.2],[-796.6,-1817.3],[-753.4,-1874.4],[-710.1,-1931.5],[-666.9,-1988.5],[-2332.5,345.8],[-2289.2,288.7],[-2246.0,231.6],[-2202.7,174.6],[-2159.5,117.5],[-2116.3,60.4],[-2073.0,3.3],[-2029.8,-53.7],[-1986.5,-110.8],[-1943.3,-167.9],[-1900.1,-224.9],[-1856.8,-282.0],[-1813.6,-339.1],[-1770.3,-396.2],[-1727.1,-453.2],[-1683.9,-510.3],[-1640.6,-567.4],[-1597.4,-624.5],[-1554.1,-681.5],[-1510.9,-738.6],[-1467.7,-795.7],[-1424.4,-852.8],[-1381.2,-909.8],[-1337.9,-966.9],[-1294.7,-1024.0],[-1251.5,-1081.1],[-1208.2,-1138.1],[-1165.0,-1195.2],[-1121.7,-1252.3],[-1078.5,-1309.4],[-1035.3,-1366.4],[-992.0,-1423.5],[-948.8,-1480.6],[-905.5,-1537.7],[-862.3,-1594.7],[-819.1,-1651.8],[-775.8,-1708.9],[-732.6,-1766.0],[-689.3,-1823.0],[-646.1,-1880.1],[-602.9,-1937.2],[-2268.4,397.2],[-2225.2,340.1],[-2182.0,283.0],[-2138.7,225.9],[-2095.5,168.9],[-2052.2,111.8],[-2009.0,54.7],[-1965.8,-2.4],[-1922.5,-59.4],[-1879.3,-116.5],[-1836.0,-173.6],[-1792.8,-230.7],[-1749.5,-287.7],[-1706.3,-344.8],[-1663.1,-401.9],[-1619.8,-459.0],[-1576.6,-516.0],[-1533.3,-573.1],[-1490.1,-630.2],[-1446.9,-687.3],[-1403.6,-744.3],[-1360.4,-801.4],[-1317.1,-858.5],[-1273.9,-915.6],[-1230.7,-972.6],[-1187.4,-1029.7],[-1144.2,-1086.8],[-1100.9,-1143.9],[-1057.7,-1200.9],[-1014.5,-1258.0],[-971.2,-1315.1],[-928.0,-1372.1],[-884.7,-1429.2],[-841.5,-1486.3],[-798.3,-1543.4],[-755.0,-1600.4],[-711.8,-1657.5],[-668.5,-1714.6],[-625.3,-1771.7],[-582.1,-1828.7],[-538.8,-1885.8],[-2204.4,448.5],[-2161.2,391.4],[-2117.9,334.4],[-2074.7,277.3],[-2031.4,220.2],[-1988.2,163.1],[-1945.0,106.1],[-1901.7,49.0],[-1858.5,-8.1],[-1815.2,-65.2],[-1772.0,-122.2],[-1728.8,-179.3],[-1685.5,-236.4],[-1642.3,-293.5],[-1599.0,-350.5],[-1555.8,-407.6],[-1512.6,-464.7],[-1469.3,-521.8],[-1426.1,-578.8],[-1382.8,-635.9],[-1339.6,-693.0],[-1296.4,-750.0],[-1253.1,-807.1],[-1209.9,-864.2],[-1166.6,-921.3],[-1123.4,-978.3],[-1080.2,-1035.4],[-1036.9,-1092.5],[-993.7,-1149.6],[-950.4,-1206.6],[-907.2,-1263.7],[-863.9,-1320.8],[-820.7,-1377.9],[-777.5,-1434.9],[-734.2,-1492.0],[-691.0,-1549.1],[-647.7,-1606.2],[-604.5,-1663.2],[-561.3,-1720.3],[-518.0,-1777.4],[-474.8,-1834.5],[-2140.4,499.9],[-2097.1,442.8],[-2053.9,385.7],[-2010.6,328.6],[-1967.4,271.6],[-1924.2,214.5],[-1880.9,157.4],[-1837.7,100.3],[-1794.4,43.3],[-1751.2,-13.8],[-1708.0,-70.9],[-1664.7,-127.9],[-1621.5,-185.0],[-1578.2,-242.1],[-1535.0,-299.2],[-1491.8,-356.2],[-1448.5,-413.3],[-1405.3,-470.4],[-1362.0,-527.5],[-1318.8,-584.5],[-1275.6,-641.6],[-1232.3,-698.7],[-1189.1,-755.8],[-1145.8,-812.8],[-1102.6,-869.9],[-1059.4,-927.0],[-1016.1,-984.1],[-972.9,-1041.1],[-929.6,-1098.2],[-886.4,-1155.3],[-843.2,-1212.4],[-799.9,-1269.4],[-756.7,-1326.5],[-713.4,-1383.6],[-670.2,-1440.7],[-627.0,-1497.7],[-583.7,-1554.8],[-540.5,-1611.9],[-497.2,-1669.0],[-454.0,-1726.0],[-410.8,-1783.1],[-2076.3,551.2],[-2033.1,494.1],[-1989.9,437.1],[-1946.6,380.0],[-1903.4,322.9],[-1860.1,265.9],[-1816.9,208.8],[-1773.7,151.7],[-1730.4,94.6],[-1687.2,37.6],[-1643.9,-19.5],[-1600.7,-76.6],[-1557.5,-133.7],[-1514.2,-190.7],[-1471.0,-247.8],[-1427.7,-304.9],[-1384.5,-362.0],[-1341.2,-419.0],[-1298.0,-476.1],[-1254.8,-533.2],[-1211.5,-590.3],[-1168.3,-647.3],[-1125.0,-704.4],[-1081.8,-761.5],[-1038.6,-818.6],[-995.3,-875.6],[-952.1,-932.7],[-908.8,-989.8],[-865.6,-1046.9],[-822.4,-1103.9],[-779.1,-1161.0],[-735.9,-1218.1],[-692.6,-1275.2],[-649.4,-1332.2],[-606.2,-1389.3],[-562.9,-1446.4],[-519.7,-1503.4],[-476.4,-1560.5],[-433.2,-1617.6],[-390.0,-1674.7],[-346.7,-1731.7],[-2012.3,602.6],[-1969.1,545.5],[-1925.8,488.4],[-1882.6,431.4],[-1839.3,374.3],[-1796.1,317.2],[-1752.9,260.1],[-1709.6,203.1],[-1666.4,146.0],[-1623.1,88.9],[-1579.9,31.8],[-1536.7,-25.2],[-1493.4,-82.3],[-1450.2,-139.4],[-1406.9,-196.5],[-1363.7,-253.5],[-1320.5,-310.6],[-1277.2,-367.7],[-1234.0,-424.8],[-1190.7,-481.8],[-1147.5,-538.9],[-1104.3,-596.0],[-1061.0,-653.1],[-1017.8,-710.1],[-974.5,-767.2],[-931.3,-824.3],[-888.1,-881.3],[-844.8,-938.4],[-801.6,-995.5],[-758.3,-1052.6],[-715.1,-1109.6],[-671.9,-1166.7],[-628.6,-1223.8],[-585.4,-1280.9],[-542.1,-1337.9],[-498.9,-1395.0],[-455.6,-1452.1],[-412.4,-1509.2],[-369.2,-1566.2],[-325.9,-1623.3],[-282.7,-1680.4],[-1948.3,653.9],[-1905.0,596.9],[-1861.8,539.8],[-1818.5,482.7],[-1775.3,425.6],[-1732.1,368.6],[-1688.8,311.5],[-1645.6,254.4],[-1602.3,197.3],[-1559.1,140.3],[-1515.9,83.2],[-1472.6,26.1],[-1429.4,-31.0],[-1386.1,-88.0],[-1342.9,-145.1],[-1299.7,-202.2],[-1256.4,-259.2],[-1213.2,-316.3],[-1169.9,-373.4],[-1126.7,-430.5],[-1083.5,-487.5],[-1040.2,-544.6],[-997.0,-601.7],[-953.7,-658.8],[-910.5,-715.8],[-867.3,-772.9],[-824.0,-830.0],[-780.8,-887.1],[-737.5,-944.1],[-694.3,-1001.2],[-651.1,-1058.3],[-607.8,-1115.4],[-564.6,-1172.4],[-521.3,-1229.5],[-478.1,-1286.6],[-434.9,-1343.7],[-391.6,-1400.7],[-348.4,-1457.8],[-305.1,-1514.9],[-261.9,-1572.0],[-218.7,-1629.0],[-1884.2,705.3],[-1841.0,648.2],[-1797.8,591.1],[-1754.5,534.1],[-1711.3,477.0],[-1668.0,419.9],[-1624.8,362.9],[-1581.6,305.8],[-1538.3,248.7],[-1495.1,191.6],[-1451.8,134.6],[-1408.6,77.5],[-1365.4,20.4],[-1322.1,-36.7],[-1278.9,-93.7],[-1235.6,-150.8],[-1192.4,-207.9],[-1149.1,-265.0],[-1105.9,-322.0],[-1062.7,-379.1],[-1019.4,-436.2],[-976.2,-493.3],[-932.9,-550.3],[-889.7,-607.4],[-846.5,-664.5],[-803.2,-721.6],[-760.0,-778.6],[-716.7,-835.7],[-673.5,-892.8],[-630.3,-949.9],[-587.0,-1006.9],[-543.8,-1064.0],[-500.5,-1121.1],[-457.3,-1178.2],[-414.1,-1235.2],[-370.8,-1292.3],[-327.6,-1349.4],[-284.3,-1406.4],[-241.1,-1463.5],[-197.9,-1520.6],[-154.6,-1577.7],[-1820.2,756.7],[-1777.0,699.6],[-1733.7,642.5],[-1690.5,585.4],[-1647.2,528.4],[-1604.0,471.3],[-1560.8,414.2],[-1517.5,357.1],[-1474.3,300.1],[-1431.0,243.0],[-1387.8,185.9],[-1344.6,128.8],[-1301.3,71.8],[-1258.1,14.7],[-1214.8,-42.4],[-1171.6,-99.5],[-1128.4,-156.5],[-1085.1,-213.6],[-1041.9,-270.7],[-998.6,-327.8],[-955.4,-384.8],[-912.2,-441.9],[-868.9,-499.0],[-825.7,-556.1],[-782.4,-613.1],[-739.2,-670.2],[-696.0,-727.3],[-652.7,-784.3],[-609.5,-841.4],[-566.2,-898.5],[-523.0,-955.6],[-479.8,-1012.6],[-436.5,-1069.7],[-393.3,-1126.8],[-350.0,-1183.9],[-306.8,-1240.9],[-263.5,-1298.0],[-220.3,-1355.1],[-177.1,-1412.2],[-133.8,-1469.2],[-86.9,-1526.3],[-1756.2,808.0],[-1712.9,750.9],[-1669.7,693.9],[-1626.4,636.8],[-1583.2,579.7],[-1540.0,522.6],[-1496.7,465.6],[-1453.5,408.5],[-1410.2,351.4],[-1367.0,294.3],[-1323.8,237.3],[-1280.5,180.2],[-1237.3,123.1],[-1194.0,66.0],[-1150.8,9.0],[-1107.6,-48.1],[-1064.3,-105.2],[-1021.1,-162.3],[-977.8,-219.3],[-934.6,-276.4],[-891.4,-333.5],[-848.1,-390.5],[-804.9,-447.6],[-761.6,-504.7],[-718.4,-561.8],[-675.2,-618.8],[-631.9,-675.9],[-588.7,-733.0],[-545.4,-790.1],[-502.2,-847.1],[-459.0,-904.2],[-415.7,-961.3],[-372.5,-1018.4],[-329.2,-1075.4],[-286.0,-1132.5],[-242.8,-1189.6],[-199.5,-1246.7],[-156.3,-1303.7],[-113.0,-1360.8],[-59.8,-1417.9],[-3.6,-1475.0],[-1692.1,859.4],[-1648.9,802.3],[-1605.7,745.2],[-1562.4,688.1],[-1519.2,631.1],[-1475.9,574.0],[-1432.7,516.9],[-1389.5,459.8],[-1346.2,402.8],[-1303.0,345.7],[-1259.7,288.6],[-1216.5,231.6],[-1173.3,174.5],[-1130.0,117.4],[-1086.8,60.3],[-1043.5,3.3],[-1000.3,-53.8],[-957.0,-110.9],[-913.8,-168.0],[-870.6,-225.0],[-827.3,-282.1],[-784.1,-339.2],[-740.8,-396.3],[-697.6,-453.3],[-654.4,-510.4],[-611.1,-567.5],[-567.9,-624.6],[-524.6,-681.6],[-481.4,-738.7],[-438.2,-795.8],[-394.9,-852.9],[-351.7,-909.9],[-308.4,-967.0],[-265.2,-1024.1],[-222.0,-1081.2],[-178.7,-1138.2],[-135.5,-1195.3],[-89.0,-1252.4],[-32.8,-1309.5],[23.5,-1366.5],[79.8,-1423.6],[-1628.1,910.7],[-1584.9,853.7],[-1541.6,796.6],[-1498.4,739.5],[-1455.1,682.4],[-1411.9,625.4],[-1368.7,568.3],[-1325.4,511.2],[-1282.2,454.1],[-1238.9,397.1],[-1195.7,340.0],[-1152.5,282.9],[-1109.2,225.8],[-1066.0,168.8],[-1022.7,111.7],[-979.5,54.6],[-936.3,-2.5],[-893.0,-59.5],[-849.8,-116.6],[-806.5,-173.7],[-763.3,-230.8],[-720.1,-287.8],[-676.8,-344.9],[-633.6,-402.0],[-590.3,-459.1],[-547.1,-516.1],[-503.9,-573.2],[-460.6,-630.3],[-417.4,-687.4],[-374.1,-744.4],[-330.9,-801.5],[-287.7,-858.6],[-244.4,-915.6],[-201.2,-972.7],[-157.9,-1029.8],[-114.7,-1086.9],[-62.0,-1143.9],[-5.7,-1201.0],[50.5,-1258.1],[106.8,-1315.2],[163.1,-1372.2],[-1564.1,962.1],[-1520.8,905.0],[-1477.6,847.9],[-1434.3,790.9],[-1391.1,733.8],[-1347.9,676.7],[-1304.6,619.6],[-1261.4,562.6],[-1218.1,505.5],[-1174.9,448.4],[-1131.7,391.3],[-1088.4,334.3],[-1045.2,277.2],[-1001.9,220.1],[-958.7,163.0],[-915.5,106.0],[-872.2,48.9],[-829.0,-8.2],[-785.7,-65.3],[-742.5,-122.3],[-699.3,-179.4],[-656.0,-236.5],[-612.8,-293.5],[-569.5,-350.6],[-526.3,-407.7],[-483.1,-464.8],[-439.8,-521.8],[-396.6,-578.9],[-353.3,-636.0],[-310.1,-693.1],[-266.9,-750.1],[-223.6,-807.2],[-180.4,-864.3],[-137.1,-921.4],[-91.2,-978.4],[-34.9,-1035.5],[21.3,-1092.6],[77.6,-1149.7],[133.9,-1206.7],[187.3,-1263.8],[230.5,-1320.9],[-1500.0,1013.4],[-1456.8,956.4],[-1413.6,899.3],[-1370.3,842.2],[-1327.1,785.1],[-1283.8,728.1],[-1240.6,671.0],[-1197.4,613.9],[-1154.1,556.8],[-1110.9,499.8],[-1067.6,442.7],[-1024.4,385.6],[-981.2,328.6],[-937.9,271.5],[-894.7,214.4],[-851.4,157.3],[-808.2,100.3],[-765.0,43.2],[-721.7,-13.9],[-678.5,-71.0],[-635.2,-128.0],[-592.0,-185.1],[-548.7,-242.2],[-505.5,-299.3],[-462.3,-356.3],[-419.0,-413.4],[-375.8,-470.5],[-332.5,-527.6],[-289.3,-584.6],[-246.1,-641.7],[-202.8,-698.8],[-159.6,-755.9],[-116.3,-812.9],[-64.1,-870.0],[-7.9,-927.1],[48.4,-984.2],[104.6,-1041.2],[160.9,-1098.3],[208.1,-1155.4],[251.3,-1212.5],[294.6,-1269.5],[-1436.0,1064.8],[-1392.8,1007.7],[-1349.5,950.6],[-1306.3,893.6],[-1263.0,836.5],[-1219.8,779.4],[-1176.6,722.4],[-1133.3,665.3],[-1090.1,608.2],[-1046.8,551.1],[-1003.6,494.1],[-960.4,437.0],[-917.1,379.9],[-873.9,322.8],[-830.6,265.8],[-787.4,208.7],[-744.2,151.6],[-700.9,94.5],[-657.7,37.5],[-614.4,-19.6],[-571.2,-76.7],[-528.0,-133.8],[-484.7,-190.8],[-441.5,-247.9],[-398.2,-305.0],[-355.0,-362.1],[-311.8,-419.1],[-268.5,-476.2],[-225.3,-533.3],[-182.0,-590.4],[-138.8,-647.4],[-93.3,-704.5],[-37.1,-761.6],[19.2,-818.7],[75.4,-875.7],[131.7,-932.8],[185.6,-989.9],[228.9,-1046.9],[272.1,-1104.0],[315.4,-1161.1],[358.6,-1218.2],[-1372.0,1116.2],[-1328.7,1059.1],[-1285.5,1002.0],[-1242.2,944.9],[-1199.0,887.9],[-1155.8,830.8],[-1112.5,773.7],[-1069.3,716.6],[-1026.0,659.6],[-982.8,602.5],[-939.6,545.4],[-896.3,488.3],[-853.1,431.3],[-809.8,374.2],[-766.6,317.1],[-723.4,260.0],[-680.1,203.0],[-636.9,145.9],[-593.6,88.8],[-550.4,31.7],[-507.2,-25.3],[-463.9,-82.4],[-420.7,-139.5],[-377.4,-196.6],[-334.2,-253.6],[-291.0,-310.7],[-247.7,-367.8],[-204.5,-424.8],[-161.2,-481.9],[-118.0,-539.0],[-66.3,-596.1],[-10.0,-653.1],[46.2,-710.2],[102.5,-767.3],[158.7,-824.4],[206.4,-881.4],[249.7,-938.5],[292.9,-995.6],[336.2,-1052.7],[379.4,-1109.7],[422.6,-1166.8],[-1307.9,1167.5],[-1264.7,1110.4],[-1221.5,1053.4],[-1178.2,996.3],[-1135.0,939.2],[-1091.7,882.1],[-1048.5,825.1],[-1005.3,768.0],[-962.0,710.9],[-918.8,653.8],[-875.5,596.8],[-832.3,539.7],[-789.1,482.6],[-745.8,425.5],[-702.6,368.5],[-659.3,311.4],[-616.1,254.3],[-572.9,197.3],[-529.6,140.2],[-486.4,83.1],[-443.1,26.0],[-399.9,-31.0],[-356.6,-88.1],[-313.4,-145.2],[-270.2,-202.3],[-226.9,-259.3],[-183.7,-316.4],[-140.4,-373.5],[-95.5,-430.6],[-39.2,-487.6],[17.0,-544.7],[73.3,-601.8],[129.5,-658.9],[184.0,-715.9],[227.2,-773.0],[270.5,-830.1],[313.7,-887.2],[357.0,-944.2],[400.2,-1001.3],[443.4,-1058.4],[486.7,-1115.5],[-1243.9,1218.9],[-1200.7,1161.8],[-1157.4,1104.7],[-1114.2,1047.6],[-1070.9,990.6],[-1027.7,933.5],[-984.5,876.4],[-941.2,819.4],[-898.0,762.3],[-854.7,705.2],[-811.5,648.1],[-768.3,591.1],[-725.0,534.0],[-681.8,476.9],[-638.5,419.8],[-595.3,362.8],[-552.1,305.7],[-508.8,248.6],[-465.6,191.5],[-422.3,134.5],[-379.1,77.4],[-335.9,20.3],[-292.6,-36.8],[-249.4,-93.8],[-206.1,-150.9],[-162.9,-208.0],[-119.7,-265.1],[-68.4,-322.1],[-12.2,-379.2],[44.1,-436.3],[100.3,-493.4],[156.6,-550.4],[204.8,-607.5],[248.0,-664.6],[291.3,-721.7],[334.5,-778.7],[377.7,-835.8],[421.0,-892.9],[464.2,-949.9],[507.5,-1007.0],[550.7,-1064.1],[-1179.9,1270.2],[-1136.6,1213.2],[-1093.4,1156.1],[-1050.1,1099.0],[-1006.9,1041.9],[-963.7,984.9],[-920.4,927.8],[-877.2,870.7],[-833.9,813.6],[-790.7,756.6],[-747.5,699.5],[-704.2,642.4],[-661.0,585.3],[-617.7,528.3],[-574.5,471.2],[-531.3,414.1],[-488.0,357.0],[-444.8,300.0],[-401.5,242.9],[-358.3,185.8],[-315.1,128.7],[-271.8,71.7],[-228.6,14.6],[-185.3,-42.5],[-142.1,-99.6],[-97.6,-156.6],[-41.4,-213.7],[14.9,-270.8],[71.1,-327.9],[127.4,-384.9],[182.3,-442.0],[225.6,-499.1],[268.8,-556.1],[312.1,-613.2],[355.3,-670.3],[398.5,-727.4],[441.8,-784.4],[485.0,-841.5],[528.3,-898.6],[571.5,-955.7],[614.7,-1012.7],[-1115.8,1321.6],[-1072.6,1264.5],[-1029.4,1207.4],[-986.1,1150.4],[-942.9,1093.3],[-899.6,1036.2],[-856.4,979.1],[-813.2,922.1],[-769.9,865.0],[-726.7,807.9],[-683.4,750.8],[-640.2,693.8],[-597.0,636.7],[-553.7,579.6],[-510.5,522.5],[-467.2,465.5],[-424.0,408.4],[-380.8,351.3],[-337.5,294.2],[-294.3,237.2],[-251.0,180.1],[-207.8,123.0],[-164.6,66.0],[-121.3,8.9],[-70.6,-48.2],[-14.3,-105.3],[41.9,-162.3],[98.2,-219.4],[154.4,-276.5],[203.1,-333.6],[246.4,-390.6],[289.6,-447.7],[332.9,-504.8],[376.1,-561.9],[419.3,-618.9],[462.6,-676.0],[505.8,-733.1],[549.1,-790.2],[592.3,-847.2],[635.5,-904.3],[678.8,-961.4],[-1051.8,1372.9],[-1008.6,1315.9],[-965.3,1258.8],[-922.1,1201.7],[-878.8,1144.6],[-835.6,1087.6],[-792.4,1030.5],[-749.1,973.4],[-705.9,916.3],[-662.6,859.3],[-619.4,802.2],[-576.2,745.1],[-532.9,688.1],[-489.7,631.0],[-446.4,573.9],[-403.2,516.8],[-360.0,459.8],[-316.7,402.7],[-273.5,345.6],[-230.2,288.5],[-187.0,231.5],[-143.8,174.4],[-100.1,117.3],[-45.1,60.2],[12.7,3.2],[69.0,-53.9],[125.2,-111.0],[180.7,-168.1],[223.9,-225.1],[267.2,-282.2],[310.4,-339.3],[353.6,-396.4],[396.9,-453.4],[440.1,-510.5],[483.4,-567.6],[526.6,-624.7],[569.8,-681.7],[613.1,-738.8],[656.3,-795.9],[699.6,-853.0],[742.8,-910.0],[-987.8,1424.3],[-944.5,1367.2],[-901.3,1310.2],[-858.1,1253.1],[-814.8,1196.0],[-771.6,1138.9],[-728.3,1081.9],[-685.1,1024.8],[-641.8,967.7],[-598.6,910.6],[-555.4,853.6],[-512.1,796.5],[-468.9,739.4],[-425.6,682.3],[-382.4,625.3],[-339.2,568.2],[-295.9,511.1],[-252.7,454.0],[-209.4,397.0],[-166.2,339.9],[-123.0,282.8],[-79.6,225.7],[-30.1,168.7],[27.1,111.6],[92.1,54.5],[152.3,-2.6],[201.5,-59.6],[244.7,-116.7],[288.0,-173.8],[331.2,-230.9],[374.4,-287.9],[417.7,-345.0],[460.9,-402.1],[504.2,-459.1],[547.4,-516.2],[590.6,-573.3],[633.9,-630.4],[677.1,-687.4],[720.4,-744.5],[763.6,-801.6],[806.8,-858.7],[-923.7,1475.7],[-880.5,1418.6],[-837.3,1361.5],[-794.0,1304.4],[-750.8,1247.4],[-707.5,1190.3],[-664.3,1133.2],[-621.1,1076.1],[-577.8,1019.1],[-534.6,962.0],[-491.3,904.9],[-448.1,847.8],[-404.9,790.8],[-361.6,733.7],[-318.4,676.6],[-275.1,619.5],[-231.9,562.5],[-188.7,505.4],[-145.4,448.3],[-102.2,391.2],[-58.9,334.2],[-15.7,277.1],[29.6,220.0],[89.1,163.0],[156.1,105.9],[218.6,48.8],[265.5,-8.3],[308.8,-65.3],[352.0,-122.4],[395.2,-179.5],[438.5,-236.6],[481.7,-293.6],[525.0,-350.7],[568.2,-407.8],[611.4,-464.9],[654.7,-521.9],[697.9,-579.0],[741.2,-636.1],[784.4,-693.2],[827.6,-750.2],[870.9,-807.3],[-859.7,1527.0],[-816.5,1469.9],[-773.2,1412.9],[-730.0,1355.8],[-686.7,1298.7],[-643.5,1241.6],[-600.3,1184.6],[-557.0,1127.5],[-513.8,1070.4],[-470.5,1013.3],[-427.3,956.3],[-384.1,899.2],[-340.8,842.1],[-297.6,785.0],[-254.3,728.0],[-211.1,670.9],[-167.9,613.8],[-124.6,556.8],[-81.4,499.7],[-38.1,442.6],[5.1,385.5],[48.3,328.5],[91.6,271.4],[140.1,214.3],[202.7,157.2],[265.3,100.2],[327.8,43.1],[372.8,-14.0],[416.0,-71.1],[459.3,-128.1],[502.5,-185.2],[545.7,-242.3],[589.0,-299.4],[632.2,-356.4],[675.5,-413.5],[718.7,-470.6],[761.9,-527.7],[805.2,-584.7],[848.4,-641.8],[891.7,-698.9],[934.9,-756.0],[-795.7,1578.4],[-752.4,1521.3],[-709.2,1464.2],[-666.0,1407.1],[-622.7,1350.1],[-579.5,1293.0],[-536.2,1235.9],[-493.0,1178.9],[-449.7,1121.8],[-406.5,1064.7],[-363.3,1007.6],[-320.0,950.6],[-276.8,893.5],[-233.5,836.4],[-190.3,779.3],[-147.1,722.3],[-103.8,665.2],[-60.6,608.1],[-17.3,551.0],[25.9,494.0],[69.1,436.9],[112.4,379.8],[155.6,322.7],[198.9,265.7],[249.3,208.6],[311.9,151.5],[374.5,94.4],[436.8,37.4],[480.1,-19.7],[523.3,-76.8],[566.5,-133.9],[609.8,-190.9],[653.0,-248.0],[696.3,-305.1],[739.5,-362.2],[782.7,-419.2],[826.0,-476.3],[869.2,-533.4],[912.5,-590.4],[955.7,-647.5],[998.9,-704.6],[-731.6,1629.7],[-688.4,1572.7],[-645.2,1515.6],[-601.9,1458.5],[-558.7,1401.4],[-515.4,1344.4],[-472.2,1287.3],[-429.0,1230.2],[-385.7,1173.1],[-342.5,1116.1],[-299.2,1059.0],[-256.0,1001.9],[-212.8,944.8],[-169.5,887.8],[-126.3,830.7],[-83.0,773.6],[-39.8,716.5],[3.4,659.5],[46.7,602.4],[89.9,545.3],[133.2,488.2],[176.4,431.2],[219.6,374.1],[262.9,317.0],[306.1,259.9],[358.6,202.9],[421.1,145.8],[483.7,88.7],[544.1,31.7],[587.3,-25.4],[630.6,-82.5],[673.8,-139.6],[717.1,-196.6],[760.3,-253.7],[803.5,-310.8],[846.8,-367.9],[890.0,-424.9],[933.3,-482.0],[976.5,-539.1],[1019.7,-596.2],[1063.0,-653.2],[-667.6,1681.1],[-624.4,1624.0],[-581.1,1566.9],[-537.9,1509.9],[-494.6,1452.8],[-451.4,1395.7],[-408.2,1338.6],[-364.9,1281.6],[-321.7,1224.5],[-278.4,1167.4],[-235.2,1110.3],[-192.0,1053.3],[-148.7,996.2],[-105.5,939.1],[-62.2,882.0],[-19.0,825.0],[24.2,767.9],[67.5,710.8],[110.7,653.8],[154.0,596.7],[197.2,539.6],[240.4,482.5],[283.7,425.5],[326.9,368.4],[370.2,311.3],[413.4,254.2],[467.8,197.2],[530.3,140.1],[592.9,83.0],[651.4,25.9],[694.6,-31.1],[737.8,-88.2],[781.1,-145.3],[824.3,-202.4],[867.6,-259.4],[910.8,-316.5],[954.0,-373.6],[997.3,-430.7],[1040.5,-487.7],[1083.8,-544.8],[1127.0,-601.9],[-603.6,1732.4],[-560.3,1675.4],[-517.1,1618.3],[-473.9,1561.2],[-430.6,1504.1],[-387.4,1447.1],[-344.1,1390.0],[-300.9,1332.9],[-257.7,1275.8],[-214.4,1218.8],[-171.2,1161.7],[-127.9,1104.6],[-84.7,1047.6],[-41.4,990.5],[1.8,933.4],[45.0,876.3],[88.3,819.3],[131.5,762.2],[174.8,705.1],[218.0,648.0],[261.2,591.0],[304.5,533.9],[347.7,476.8],[391.0,419.7],[434.2,362.7],[477.4,305.6],[520.7,248.5],[577.0,191.4],[639.5,134.4],[702.1,77.3],[758.6,20.2],[801.9,-36.9],[845.1,-93.9],[888.4,-151.0],[931.6,-208.1],[974.8,-265.2],[1018.1,-322.2],[1061.3,-379.3],[1104.6,-436.4],[1147.8,-493.5],[1191.0,-550.5],[-539.5,1783.8],[-496.3,1726.7],[-453.1,1669.7],[-409.8,1612.6],[-366.6,1555.5],[-323.3,1498.4],[-280.1,1441.4],[-236.9,1384.3],[-193.6,1327.2],[-150.4,1270.1],[-107.1,1213.1],[-63.9,1156.0],[-20.7,1098.9],[22.6,1041.8],[65.8,984.8],[109.1,927.7],[152.3,870.6],[195.5,813.5],[238.8,756.5],[282.0,699.4],[325.3,642.3],[368.5,585.2],[411.7,528.2],[455.0,471.1],[498.2,414.0],[541.5,356.9],[584.7,299.9],[627.9,242.8],[686.2,185.7],[748.7,128.6],[811.3,71.6],[865.9,14.5],[909.2,-42.6],[952.4,-99.6],[995.6,-156.7],[1038.9,-213.8],[1082.1,-270.9],[1125.4,-327.9],[1168.6,-385.0],[1211.8,-442.1],[1255.1,-499.2],[-475.5,1835.2],[-432.3,1778.1],[-389.0,1721.0],[-345.8,1663.9],[-302.5,1606.9],[-259.3,1549.8],[-216.1,1492.7],[-172.8,1435.6],[-129.6,1378.6],[-86.3,1321.5],[-43.1,1264.4],[0.1,1207.3],[43.4,1150.3],[86.6,1093.2],[129.9,1036.1],[173.1,979.0],[216.3,922.0],[259.6,864.9],[302.8,807.8],[346.1,750.7],[389.3,693.7],[432.5,636.6],[475.8,579.5],[519.0,522.5],[562.3,465.4],[605.5,408.3],[648.7,351.2],[692.0,294.2],[735.2,237.1],[795.4,180.0],[858.0,122.9],[920.5,65.9],[973.2,8.8],[1016.4,-48.3],[1059.7,-105.4],[1102.9,-162.4],[1146.1,-219.5],[1189.4,-276.6],[1232.6,-333.7],[1275.9,-390.7],[1319.1,-447.8],[-411.5,1886.5],[-368.2,1829.4],[-325.0,1772.4],[-281.8,1715.3],[-238.5,1658.2],[-195.3,1601.1],[-152.0,1544.1],[-108.8,1487.0],[-65.6,1429.9],[-22.3,1372.8],[20.9,1315.8],[64.2,1258.7],[107.4,1201.6],[150.7,1144.6],[193.9,1087.5],[237.1,1030.4],[280.4,973.3],[323.6,916.3],[366.9,859.2],[410.1,802.1],[453.3,745.0],[496.6,688.0],[539.8,630.9],[583.1,573.8],[626.3,516.7],[669.5,459.7],[712.8,402.6],[756.0,345.5],[799.3,288.4],[842.5,231.4],[904.6,174.3],[967.2,117.2],[1029.7,60.1],[1080.5,3.1],[1123.7,-54.0],[1166.9,-111.1],[1210.2,-168.2],[1253.4,-225.2],[1296.7,-282.3],[1339.9,-339.4],[1383.1,-396.5],[-347.4,1937.9],[-304.2,1880.8],[-261.0,1823.7],[-217.7,1766.7],[-174.5,1709.6],[-131.2,1652.5],[-88.0,1595.4],[-44.8,1538.4],[-1.5,1481.3],[41.7,1424.2],[85.0,1367.1],[128.2,1310.1],[171.4,1253.0],[214.7,1195.9],[257.9,1138.8],[301.2,1081.8],[344.4,1024.7],[387.6,967.6],[430.9,910.5],[474.1,853.5],[517.4,796.4],[560.6,739.3],[603.8,682.2],[647.1,625.2],[690.3,568.1],[733.6,511.0],[776.8,453.9],[820.0,396.9],[863.3,339.8],[906.5,282.7],[951.2,225.6],[1013.8,168.6],[1076.4,111.5],[1138.9,54.4],[1187.7,-2.6],[1231.0,-59.7],[1274.2,-116.8],[1317.5,-173.9],[1360.7,-230.9],[1403.9,-288.0],[1447.2,-345.1],[-283.4,1989.2],[-240.2,1932.2],[-196.9,1875.1],[-153.7,1818.0],[-110.4,1760.9],[-67.2,1703.9],[-24.0,1646.8],[19.3,1589.7],[62.5,1532.6],[105.8,1475.6],[149.0,1418.5],[192.2,1361.4],[235.5,1304.3],[278.7,1247.3],[322.0,1190.2],[365.2,1133.1],[408.4,1076.0],[451.7,1019.0],[494.9,961.9],[538.2,904.8],[581.4,847.7],[624.6,790.7],[667.9,733.6],[711.1,676.5],[754.4,619.4],[797.6,562.4],[840.8,505.3],[884.1,448.2],[927.3,391.2],[970.6,334.1],[1013.8,277.0],[1060.5,219.9],[1123.0,162.9],[1185.6,105.8],[1248.1,48.7],[1295.0,-8.4],[1338.2,-65.4],[1381.5,-122.5],[1424.7,-179.6],[1468.0,-236.7],[1511.2,-293.7],[-219.4,2040.6],[-176.1,1983.5],[-132.9,1926.4],[-89.7,1869.4],[-46.4,1812.3],[-3.2,1755.2],[40.1,1698.1],[83.3,1641.1],[126.5,1584.0],[169.8,1526.9],[213.0,1469.8],[256.3,1412.8],[299.5,1355.7],[342.7,1298.6],[386.0,1241.5],[429.2,1184.5],[472.5,1127.4],[515.7,1070.3],[559.0,1013.3],[602.2,956.2],[645.4,899.1],[688.7,842.0],[731.9,785.0],[775.2,727.9],[818.4,670.8],[861.6,613.7],[904.9,556.7],[948.1,499.6],[991.4,442.5],[1034.6,385.4],[1077.8,328.4],[1121.1,271.3],[1169.7,214.2],[1232.2,157.1],[1294.8,100.1],[1357.3,43.0],[1402.3,-14.1],[1445.5,-71.2],[1488.8,-128.2],[1532.0,-185.3],[1575.2,-242.4],[-155.3,2091.9],[-112.1,2034.9],[-68.9,1977.8],[-25.6,1920.7],[17.6,1863.6],[60.9,1806.6],[104.1,1749.5],[147.3,1692.4],[190.6,1635.4],[233.8,1578.3],[277.1,1521.2],[320.3,1464.1],[363.5,1407.1],[406.8,1350.0],[450.0,1292.9],[493.3,1235.8],[536.5,1178.8],[579.7,1121.7],[623.0,1064.6],[666.2,1007.5],[709.5,950.5],[752.7,893.4],[795.9,836.3],[839.2,779.2],[882.4,722.2],[925.7,665.1],[968.9,608.0],[1012.1,550.9],[1055.4,493.9],[1098.6,436.8],[1141.9,379.7],[1185.1,322.6],[1228.3,265.6],[1278.9,208.5],[1341.4,151.4],[1404.0,94.3],[1466.3,37.3],[1509.6,-19.8],[1552.8,-76.9],[1596.0,-133.9],[1639.3,-191.0],[-91.3,2143.3],[-48.1,2086.2],[-4.8,2029.2],[38.4,1972.1],[81.7,1915.0],[124.9,1857.9],[168.1,1800.9],[211.4,1743.8],[254.6,1686.7],[297.9,1629.6],[341.1,1572.6],[384.3,1515.5],[427.6,1458.4],[470.8,1401.3],[514.1,1344.3],[557.3,1287.2],[600.5,1230.1],[643.8,1173.0],[687.0,1116.0],[730.3,1058.9],[773.5,1001.8],[816.7,944.7],[860.0,887.7],[903.2,830.6],[946.5,773.5],[989.7,716.4],[1032.9,659.4],[1076.2,602.3],[1119.4,545.2],[1162.7,488.2],[1205.9,431.1],[1249.1,374.0],[1292.4,316.9],[1335.6,259.9],[1388.1,202.8],[1450.6,145.7],[1513.2,88.6],[1573.6,31.6],[1616.8,-25.5],[1660.1,-82.6],[1703.3,-139.7],[-27.3,2194.7],[16.0,2137.6],[59.2,2080.5],[102.4,2023.4],[145.7,1966.4],[188.9,1909.3],[232.2,1852.2],[275.4,1795.1],[318.6,1738.1],[361.9,1681.0],[405.1,1623.9],[448.4,1566.8],[491.6,1509.8],[534.8,1452.7],[578.1,1395.6],[621.3,1338.5],[664.6,1281.5],[707.8,1224.4],[751.1,1167.3],[794.3,1110.3],[837.5,1053.2],[880.8,996.1],[924.0,939.0],[967.3,882.0],[1010.5,824.9],[1053.7,767.8],[1097.0,710.7],[1140.2,653.7],[1183.5,596.6],[1226.7,539.5],[1269.9,482.4],[1313.2,425.4],[1356.4,368.3],[1399.7,311.2],[1442.9,254.1],[1497.3,197.1],[1559.8,140.0],[1622.4,82.9],[1680.9,25.8],[1724.1,-31.2],[1767.3,-88.3],[36.8,2246.0],[80.0,2188.9],[123.2,2131.9],[166.5,2074.8],[209.7,2017.7],[253.0,1960.6],[296.2,1903.6],[339.4,1846.5],[382.7,1789.4],[425.9,1732.3],[469.2,1675.3],[512.4,1618.2],[555.6,1561.1],[598.9,1504.1],[642.1,1447.0],[685.4,1389.9],[728.6,1332.8],[771.8,1275.8],[815.1,1218.7],[858.3,1161.6],[901.6,1104.5],[944.8,1047.5],[988.0,990.4],[1031.3,933.3],[1074.5,876.2],[1117.8,819.2],[1161.0,762.1],[1204.2,705.0],[1247.5,647.9],[1290.7,590.9],[1334.0,533.8],[1377.2,476.7],[1420.4,419.6],[1463.7,362.6],[1506.9,305.5],[1550.2,248.4],[1606.5,191.3],[1669.1,134.3],[1731.6,77.2],[1788.1,20.1],[1831.4,-37.0],[100.8,2297.4],[144.0,2240.3],[187.3,2183.2],[230.5,2126.2],[273.8,2069.1],[317.0,2012.0],[360.2,1954.9],[403.5,1897.9],[446.7,1840.8],[490.0,1783.7],[533.2,1726.6],[576.4,1669.6],[619.7,1612.5],[662.9,1555.4],[706.2,1498.3],[749.4,1441.3],[792.6,1384.2],[835.9,1327.1],[879.1,1270.0],[922.4,1213.0],[965.6,1155.9],[1008.8,1098.8],[1052.1,1041.7],[1095.3,984.7],[1138.6,927.6],[1181.8,870.5],[1225.0,813.4],[1268.3,756.4],[1311.5,699.3],[1354.8,642.2],[1398.0,585.1],[1441.2,528.1],[1484.5,471.0],[1527.7,413.9],[1571.0,356.9],[1614.2,299.8],[1657.4,242.7],[1715.7,185.6],[1778.3,128.6],[1840.8,71.5],[1895.4,14.4],[164.8,2348.7],[208.1,2291.7],[251.3,2234.6],[294.5,2177.5],[337.8,2120.4],[381.0,2063.4],[424.3,2006.3],[467.5,1949.2],[510.7,1892.1],[554.0,1835.1],[597.2,1778.0],[640.5,1720.9],[683.7,1663.8],[726.9,1606.8],[770.2,1549.7],[813.4,1492.6],[856.7,1435.5],[899.9,1378.5],[943.2,1321.4],[986.4,1264.3],[1029.6,1207.2],[1072.9,1150.2],[1116.1,1093.1],[1159.4,1036.0],[1202.6,979.0],[1245.8,921.9],[1289.1,864.8],[1332.3,807.7],[1375.6,750.7],[1418.8,693.6],[1462.0,636.5],[1505.3,579.4],[1548.5,522.4],[1591.8,465.3],[1635.0,408.2],[1678.2,351.1],[1721.5,294.1],[1764.7,237.0],[1824.9,179.9],[1887.5,122.8],[1950.0,65.8]],-0.8],["img/map-near.jpg",[[-542.4,166.8],[-533.4,155.0],[-524.5,143.2],[-515.6,131.4],[-506.6,119.6],[-497.7,107.8],[-488.7,96.0],[-479.8,84.2],[-470.8,72.4],[-461.9,60.6],[-453.0,48.8],[-444.0,37.0],[-435.1,25.2],[-426.1,13.4],[-417.2,1.6],[-408.2,-10.2],[-399.3,-22.0],[-390.4,-33.8],[-381.4,-45.6],[-372.5,-57.4],[-363.5,-69.2],[-354.6,-81.0],[-345.6,-92.8],[-336.7,-104.7],[-327.8,-116.5],[-318.8,-128.3],[-309.9,-140.1],[-300.9,-151.9],[-292.0,-163.7],[-283.0,-175.5],[-274.1,-187.3],[-265.2,-199.1],[-256.2,-210.9],[-247.3,-222.7],[-238.3,-234.5],[-229.4,-246.3],[-220.4,-258.1],[-211.5,-269.9],[-202.6,-281.7],[-193.6,-293.5],[-184.7,-305.3],[-526.5,179.6],[-517.6,167.8],[-508.6,156.0],[-499.7,144.2],[-490.7,132.4],[-481.8,120.6],[-472.8,108.8],[-463.9,97.0],[-454.9,85.2],[-446.0,73.4],[-437.1,61.5],[-428.1,49.7],[-419.2,37.9],[-410.2,26.1],[-401.3,14.3],[-392.3,2.5],[-383.4,-9.3],[-374.5,-21.1],[-365.5,-32.9],[-356.6,-44.7],[-347.6,-56.5],[-338.7,-68.3],[-329.7,-80.1],[-320.8,-91.9],[-311.9,-103.7],[-302.9,-115.5],[-294.0,-127.3],[-285.0,-139.1],[-276.1,-150.9],[-267.1,-162.7],[-258.2,-174.5],[-249.3,-186.3],[-240.3,-198.1],[-231.4,-209.9],[-222.4,-221.8],[-213.5,-233.6],[-204.5,-245.4],[-195.6,-257.2],[-186.7,-269.0],[-177.7,-280.8],[-168.8,-292.6],[-510.6,192.3],[-501.7,180.5],[-492.7,168.7],[-483.8,156.9],[-474.8,145.1],[-465.9,133.3],[-456.9,121.5],[-448.0,109.7],[-439.1,97.9],[-430.1,86.1],[-421.2,74.3],[-412.2,62.5],[-403.3,50.7],[-394.3,38.9],[-385.4,27.1],[-376.5,15.3],[-367.5,3.5],[-358.6,-8.3],[-349.6,-20.1],[-340.7,-31.9],[-331.7,-43.8],[-322.8,-55.6],[-313.9,-67.4],[-304.9,-79.2],[-296.0,-91.0],[-287.0,-102.8],[-278.1,-114.6],[-269.1,-126.4],[-260.2,-138.2],[-251.3,-150.0],[-242.3,-161.8],[-233.4,-173.6],[-224.4,-185.4],[-215.5,-197.2],[-206.5,-209.0],[-197.6,-220.8],[-188.7,-232.6],[-179.7,-244.4],[-170.8,-256.2],[-161.8,-268.0],[-152.9,-279.8],[-494.7,205.1],[-485.8,193.3],[-476.8,181.5],[-467.9,169.7],[-458.9,157.9],[-450.0,146.1],[-441.1,134.3],[-432.1,122.4],[-423.2,110.6],[-414.2,98.8],[-405.3,87.0],[-396.3,75.2],[-387.4,63.4],[-378.5,51.6],[-369.5,39.8],[-360.6,28.0],[-351.6,16.2],[-342.7,4.4],[-333.7,-7.4],[-324.8,-19.2],[-315.9,-31.0],[-306.9,-42.8],[-298.0,-54.6],[-289.0,-66.4],[-280.1,-78.2],[-271.1,-90.0],[-262.2,-101.8],[-253.3,-113.6],[-244.3,-125.4],[-235.4,-137.2],[-226.4,-149.0],[-217.5,-160.9],[-208.5,-172.7],[-199.6,-184.5],[-190.7,-196.3],[-181.7,-208.1],[-172.8,-219.9],[-163.8,-231.7],[-154.9,-243.5],[-145.9,-255.3],[-137.0,-267.1],[-478.8,217.8],[-469.9,206.0],[-460.9,194.2],[-452.0,182.4],[-443.1,170.6],[-434.1,158.8],[-425.2,147.0],[-416.2,135.2],[-407.3,123.4],[-398.3,111.6],[-389.4,99.8],[-380.4,88.0],[-371.5,76.2],[-362.6,64.4],[-353.6,52.6],[-344.7,40.8],[-335.7,29.0],[-326.8,17.2],[-317.8,5.3],[-308.9,-6.5],[-300.0,-18.3],[-291.0,-30.1],[-282.1,-41.9],[-273.1,-53.7],[-264.2,-65.5],[-255.2,-77.3],[-246.3,-89.1],[-237.4,-100.9],[-228.4,-112.7],[-219.5,-124.5],[-210.5,-136.3],[-201.6,-148.1],[-192.6,-159.9],[-183.7,-171.7],[-174.8,-183.5],[-165.8,-195.3],[-156.9,-207.1],[-147.9,-218.9],[-139.0,-230.7],[-130.0,-242.5],[-121.1,-254.3],[-462.9,230.6],[-454.0,218.8],[-445.0,207.0],[-436.1,195.2],[-427.2,183.3],[-418.2,171.5],[-409.3,159.7],[-400.3,147.9],[-391.4,136.1],[-382.4,124.3],[-373.5,112.5],[-364.6,100.7],[-355.6,88.9],[-346.7,77.1],[-337.7,65.3],[-328.8,53.5],[-319.8,41.7],[-310.9,29.9],[-302.0,18.1],[-293.0,6.3],[-284.1,-5.5],[-275.1,-17.3],[-266.2,-29.1],[-257.2,-40.9],[-248.3,-52.7],[-239.4,-64.5],[-230.4,-76.3],[-221.5,-88.1],[-212.5,-99.9],[-203.6,-111.8],[-194.6,-123.6],[-185.7,-135.4],[-176.8,-147.2],[-167.8,-159.0],[-158.9,-170.8],[-149.9,-182.6],[-141.0,-194.4],[-132.0,-206.2],[-123.1,-218.0],[-114.2,-229.8],[-105.2,-241.6],[-447.0,243.3],[-438.1,231.5],[-429.2,219.7],[-420.2,207.9],[-411.3,196.1],[-402.3,184.3],[-393.4,172.5],[-384.4,160.7],[-375.5,148.9],[-366.6,137.1],[-357.6,125.3],[-348.7,113.5],[-339.7,101.7],[-330.8,89.9],[-321.8,78.1],[-312.9,66.2],[-304.0,54.4],[-295.0,42.6],[-286.1,30.8],[-277.1,19.0],[-268.2,7.2],[-259.2,-4.6],[-250.3,-16.4],[-241.4,-28.2],[-232.4,-40.0],[-223.5,-51.8],[-214.5,-63.6],[-205.6,-75.4],[-196.6,-87.2],[-187.7,-99.0],[-178.8,-110.8],[-169.8,-122.6],[-160.9,-134.4],[-151.9,-146.2],[-143.0,-158.0],[-134.0,-169.8],[-125.1,-181.6],[-116.2,-193.4],[-107.2,-205.2],[-96.8,-217.0],[-85.2,-228.9],[-431.2,256.1],[-422.2,244.3],[-413.3,232.4],[-404.3,220.6],[-395.4,208.8],[-386.4,197.0],[-377.5,185.2],[-368.6,173.4],[-359.6,161.6],[-350.7,149.8],[-341.7,138.0],[-332.8,126.2],[-323.8,114.4],[-314.9,102.6],[-305.9,90.8],[-297.0,79.0],[-288.1,67.2],[-279.1,55.4],[-270.2,43.6],[-261.2,31.8],[-252.3,20.0],[-243.3,8.2],[-234.4,-3.6],[-225.5,-15.4],[-216.5,-27.2],[-207.6,-39.0],[-198.6,-50.9],[-189.7,-62.7],[-180.7,-74.5],[-171.8,-86.3],[-162.9,-98.1],[-153.9,-109.9],[-145.0,-121.7],[-136.0,-133.5],[-127.1,-145.3],[-118.1,-157.1],[-109.2,-168.9],[-99.4,-180.7],[-87.8,-192.5],[-76.2,-204.3],[-64.5,-216.1],[-415.3,268.8],[-406.3,257.0],[-397.4,245.2],[-388.4,233.4],[-379.5,221.6],[-370.5,209.8],[-361.6,198.0],[-352.7,186.2],[-343.7,174.4],[-334.8,162.6],[-325.8,150.8],[-316.9,139.0],[-307.9,127.2],[-299.0,115.3],[-290.1,103.5],[-281.1,91.7],[-272.2,79.9],[-263.2,68.1],[-254.3,56.3],[-245.3,44.5],[-236.4,32.7],[-227.5,20.9],[-218.5,9.1],[-209.6,-2.7],[-200.6,-14.5],[-191.7,-26.3],[-182.7,-38.1],[-173.8,-49.9],[-164.9,-61.7],[-155.9,-73.5],[-147.0,-85.3],[-138.0,-97.1],[-129.1,-108.9],[-120.1,-120.7],[-111.2,-132.5],[-102.0,-144.3],[-90.4,-156.1],[-78.8,-168.0],[-67.1,-179.8],[-55.5,-191.6],[-43.9,-203.4],[-399.4,281.5],[-390.4,269.7],[-381.5,257.9],[-372.5,246.1],[-363.6,234.3],[-354.7,222.5],[-345.7,210.7],[-336.8,198.9],[-327.8,187.1],[-318.9,175.3],[-309.9,163.5],[-301.0,151.7],[-292.1,139.9],[-283.1,128.1],[-274.2,116.3],[-265.2,104.5],[-256.3,92.7],[-247.3,80.9],[-238.4,69.1],[-229.5,57.3],[-220.5,45.5],[-211.6,33.7],[-202.6,21.9],[-193.7,10.1],[-184.7,-1.8],[-175.8,-13.6],[-166.9,-25.4],[-157.9,-37.2],[-149.0,-49.0],[-140.0,-60.8],[-131.1,-72.6],[-122.1,-84.4],[-113.2,-96.2],[-104.3,-108.0],[-93.0,-119.8],[-81.4,-131.6],[-69.7,-143.4],[-58.1,-155.2],[-46.5,-167.0],[-34.8,-178.8],[-23.2,-190.6],[-383.5,294.3],[-374.5,282.5],[-365.6,270.7],[-356.7,258.9],[-347.7,247.1],[-338.8,235.3],[-329.8,223.5],[-320.9,211.7],[-311.9,199.9],[-303.0,188.1],[-294.1,176.2],[-285.1,164.4],[-276.2,152.6],[-267.2,140.8],[-258.3,129.0],[-249.3,117.2],[-240.4,105.4],[-231.4,93.6],[-222.5,81.8],[-213.6,70.0],[-204.6,58.2],[-195.7,46.4],[-186.7,34.6],[-177.8,22.8],[-168.8,11.0],[-159.9,-0.8],[-151.0,-12.6],[-142.0,-24.4],[-133.1,-36.2],[-124.1,-48.0],[-115.2,-59.8],[-106.2,-71.6],[-95.6,-83.4],[-84.0,-95.2],[-72.3,-107.0],[-60.7,-118.9],[-49.1,-130.7],[-37.4,-142.5],[-25.8,-154.3],[-14.2,-166.1],[-2.5,-177.9],[-367.6,307.0],[-358.6,295.2],[-349.7,283.4],[-340.8,271.6],[-331.8,259.8],[-322.9,248.0],[-313.9,236.2],[-305.0,224.4],[-296.0,212.6],[-287.1,200.8],[-278.2,189.0],[-269.2,177.2],[-260.3,165.4],[-251.3,153.6],[-242.4,141.8],[-233.4,130.0],[-224.5,118.2],[-215.6,106.4],[-206.6,94.6],[-197.7,82.8],[-188.7,71.0],[-179.8,59.1],[-170.8,47.3],[-161.9,35.5],[-153.0,23.7],[-144.0,11.9],[-135.1,0.1],[-126.1,-11.7],[-117.2,-23.5],[-108.2,-35.3],[-98.2,-47.1],[-86.6,-58.9],[-74.9,-70.7],[-63.3,-82.5],[-51.7,-94.3],[-40.0,-106.1],[-28.4,-117.9],[-16.7,-129.7],[-5.1,-141.5],[6.5,-153.3],[18.2,-165.1],[-351.7,319.8],[-342.8,308.0],[-333.8,296.2],[-324.9,284.4],[-315.9,272.6],[-307.0,260.8],[-298.0,249.0],[-289.1,237.2],[-280.2,225.3],[-271.2,213.5],[-262.3,201.7],[-253.3,189.9],[-244.4,178.1],[-235.4,166.3],[-226.5,154.5],[-217.6,142.7],[-208.6,130.9],[-199.7,119.1],[-190.7,107.3],[-181.8,95.5],[-172.8,83.7],[-163.9,71.9],[-155.0,60.1],[-146.0,48.3],[-137.1,36.5],[-128.1,24.7],[-119.2,12.9],[-110.2,1.1],[-100.8,-10.7],[-89.1,-22.5],[-77.5,-34.3],[-65.9,-46.1],[-54.2,-58.0],[-42.6,-69.8],[-31.0,-81.6],[-19.3,-93.4],[-7.7,-105.2],[3.9,-117.0],[15.6,-128.8],[27.2,-140.6],[38.8,-152.4],[-335.8,332.5],[-326.9,320.7],[-317.9,308.9],[-309.0,297.1],[-300.0,285.3],[-291.1,273.5],[-282.2,261.7],[-273.2,249.9],[-264.3,238.1],[-255.3,226.3],[-246.4,214.5],[-237.4,202.7],[-228.5,190.9],[-219.6,179.1],[-210.6,167.3],[-201.7,155.5],[-192.7,143.7],[-183.8,131.9],[-174.8,120.1],[-165.9,108.2],[-156.9,96.4],[-148.0,84.6],[-139.1,72.8],[-130.1,61.0],[-121.2,49.2],[-112.2,37.4],[-103.3,25.6],[-91.7,13.8],[-80.1,2.0],[-68.5,-9.8],[-56.8,-21.6],[-45.2,-33.4],[-33.6,-45.2],[-21.9,-57.0],[-10.3,-68.8],[1.3,-80.6],[13.0,-92.4],[24.6,-104.2],[36.2,-116.0],[47.9,-127.8],[59.5,-139.6],[-319.9,345.3],[-311.0,333.5],[-302.0,321.7],[-293.1,309.9],[-284.1,298.1],[-275.2,286.2],[-266.3,274.4],[-257.3,262.6],[-248.4,250.8],[-239.4,239.0],[-230.5,227.2],[-221.5,215.4],[-212.6,203.6],[-203.7,191.8],[-194.7,180.0],[-185.8,168.2],[-176.8,156.4],[-167.9,144.6],[-158.9,132.8],[-150.0,121.0],[-141.1,109.2],[-132.1,97.4],[-123.2,85.6],[-114.2,73.8],[-105.3,62.0],[-94.5,50.2],[-82.7,38.4],[-71.1,26.6],[-59.4,14.8],[-47.8,3.0],[-36.2,-8.9],[-24.5,-20.7],[-12.9,-32.5],[-1.3,-44.3],[10.4,-56.1],[22.0,-67.9],[33.6,-79.7],[45.3,-91.5],[56.9,-103.3],[68.5,-115.1],[80.2,-126.9],[-304.0,358.0],[-295.1,346.2],[-286.1,334.4],[-277.2,322.6],[-268.3,310.8],[-259.3,299.0],[-250.4,287.2],[-241.4,275.4],[-232.5,263.6],[-223.5,251.8],[-214.6,240.0],[-205.7,228.2],[-196.7,216.4],[-187.8,204.6],[-178.8,192.8],[-169.9,181.0],[-160.9,169.1],[-152.0,157.3],[-143.1,145.5],[-134.1,133.7],[-125.2,121.9],[-116.2,110.1],[-107.3,98.3],[-97.3,86.5],[-86.1,74.7],[-74.5,62.9],[-62.7,51.1],[-50.5,39.3],[-38.8,27.5],[-27.1,15.7],[-15.5,3.9],[-3.9,-7.9],[7.8,-19.7],[19.4,-31.5],[31.0,-43.3],[42.7,-55.1],[54.3,-66.9],[65.9,-78.7],[77.6,-90.5],[89.2,-102.3],[100.8,-114.2],[-288.1,370.8],[-279.2,359.0],[-270.3,347.2],[-261.3,335.3],[-252.4,323.5],[-243.4,311.7],[-234.5,299.9],[-225.5,288.1],[-216.6,276.3],[-207.7,264.5],[-198.7,252.7],[-189.8,240.9],[-180.8,229.1],[-171.9,217.3],[-162.9,205.5],[-154.0,193.7],[-145.1,181.9],[-136.1,170.1],[-127.2,158.3],[-118.2,146.5],[-109.3,134.7],[-99.9,122.9],[-89.2,111.1],[-78.2,99.3],[-66.9,87.5],[-55.3,75.7],[-43.3,63.9],[-31.0,52.0],[-18.3,40.2],[-6.5,28.4],[5.2,16.6],[16.8,4.8],[28.4,-7.0],[40.1,-18.8],[51.7,-30.6],[63.3,-42.4],[75.0,-54.2],[86.6,-66.0],[98.2,-77.8],[109.9,-89.6],[121.5,-101.4],[-272.2,383.5],[-263.3,371.7],[-254.4,359.9],[-245.4,348.1],[-236.5,336.3],[-227.5,324.5],[-218.6,312.7],[-209.6,300.9],[-200.7,289.1],[-191.8,277.3],[-182.8,265.5],[-173.9,253.7],[-164.9,241.9],[-156.0,230.1],[-147.0,218.2],[-138.1,206.4],[-129.2,194.6],[-120.2,182.8],[-111.3,171.0],[-102.3,159.2],[-92.1,147.4],[-81.7,135.6],[-70.9,123.8],[-59.8,112.0],[-48.4,100.2],[-36.6,88.4],[-24.5,76.6],[-12.1,64.8],[0.7,53.0],[13.8,41.2],[25.8,29.4],[37.5,17.6],[49.1,5.8],[60.7,-6.0],[72.4,-17.8],[84.0,-29.6],[95.7,-41.4],[107.3,-53.2],[118.9,-65.1],[130.6,-76.9],[142.2,-88.7],[-256.4,396.2],[-247.4,384.4],[-238.5,372.6],[-229.5,360.8],[-220.6,349.0],[-211.6,337.2],[-202.7,325.4],[-193.8,313.6],[-184.8,301.8],[-175.9,290.0],[-166.9,278.2],[-158.0,266.4],[-149.0,254.6],[-140.1,242.8],[-131.2,231.0],[-122.2,219.2],[-113.3,207.4],[-104.3,195.6],[-94.8,183.8],[-84.9,172.0],[-74.7,160.2],[-64.1,148.4],[-53.3,136.6],[-42.0,124.8],[-30.5,112.9],[-18.6,101.1],[-6.4,89.3],[6.2,77.5],[19.0,65.7],[32.2,53.9],[45.8,42.1],[58.2,30.3],[69.8,18.5],[81.4,6.7],[93.1,-5.1],[104.7,-16.9],[116.3,-28.7],[128.0,-40.5],[139.6,-52.3],[151.2,-64.1],[162.9,-75.9],[-240.5,409.0],[-231.5,397.2],[-222.6,385.4],[-213.6,373.6],[-204.7,361.8],[-195.8,350.0],[-186.8,338.2],[-177.9,326.4],[-168.9,314.6],[-160.0,302.8],[-151.0,291.0],[-142.1,279.1],[-133.2,267.3],[-124.2,255.5],[-115.3,243.7],[-106.3,231.9],[-97.3,220.1],[-87.9,208.3],[-78.3,196.5],[-68.2,184.7],[-57.9,172.9],[-47.2,161.1],[-36.2,149.3],[-24.9,137.5],[-13.2,125.7],[-1.2,113.9],[11.1,102.1],[23.8,90.3],[36.8,78.5],[50.1,66.7],[63.7,54.9],[77.7,43.1],[90.5,31.3],[102.1,19.5],[113.7,7.7],[125.4,-4.2],[137.0,-16.0],[148.6,-27.8],[160.3,-39.6],[171.9,-51.4],[182.3,-63.2],[-224.6,421.7],[-215.6,409.9],[-206.7,398.1],[-197.7,386.3],[-188.8,374.5],[-179.9,362.7],[-170.9,350.9],[-162.0,339.1],[-153.0,327.3],[-144.1,315.5],[-135.1,303.7],[-126.2,291.9],[-117.3,280.1],[-108.3,268.3],[-99.4,256.5],[-90.4,244.7],[-81.5,232.9],[-72.1,221.1],[-62.3,209.3],[-52.2,197.5],[-41.7,185.7],[-30.9,173.9],[-19.8,162.0],[-8.4,150.2],[3.4,138.4],[15.5,126.6],[28.0,114.8],[40.7,103.0],[53.8,91.2],[67.3,79.4],[81.1,67.6],[95.2,55.8],[109.6,44.0],[122.8,32.2],[134.4,20.4],[146.0,8.6],[157.7,-3.2],[169.3,-15.0],[180.3,-26.8],[189.2,-38.6],[198.1,-50.4],[-208.7,434.5],[-199.7,422.7],[-190.8,410.9],[-181.9,399.1],[-172.9,387.3],[-164.0,375.5],[-155.0,363.7],[-146.1,351.9],[-137.1,340.0],[-128.2,328.2],[-119.3,316.4],[-110.3,304.6],[-101.4,292.8],[-92.4,281.0],[-83.5,269.2],[-74.5,257.4],[-65.6,245.6],[-56.7,233.8],[-47.0,222.0],[-36.8,210.2],[-26.2,198.4],[-15.3,186.6],[-4.1,174.8],[7.5,163.0],[19.4,151.2],[31.6,139.4],[44.2,127.6],[57.1,115.8],[70.3,104.0],[83.9,92.2],[97.7,80.4],[112.0,68.6],[126.5,56.8],[141.4,44.9],[155.1,33.1],[166.7,21.3],[178.3,9.5],[187.2,-2.3],[196.1,-14.1],[205.1,-25.9],[214.0,-37.7],[-192.8,447.2],[-183.9,435.4],[-174.9,423.6],[-166.0,411.8],[-157.0,400.0],[-148.1,388.2],[-139.1,376.4],[-130.2,364.6],[-121.3,352.8],[-112.3,341.0],[-103.4,329.2],[-94.4,317.4],[-85.5,305.6],[-76.5,293.8],[-67.6,282.0],[-58.7,270.2],[-49.7,258.4],[-40.8,246.6],[-31.8,234.8],[-22.0,222.9],[-11.3,211.1],[-0.3,199.3],[11.1,187.5],[22.7,175.7],[34.8,163.9],[47.1,152.1],[59.8,140.3],[72.8,128.5],[86.1,116.7],[99.8,104.9],[113.8,93.1],[128.1,81.3],[142.8,69.5],[157.8,57.7],[173.1,45.9],[185.2,34.1],[194.2,22.3],[203.1,10.5],[212.0,-1.3],[221.0,-13.1],[229.9,-24.9],[-176.9,460.0],[-168.0,448.2],[-159.0,436.4],[-150.1,424.6],[-141.1,412.8],[-132.2,401.0],[-123.2,389.1],[-114.3,377.3],[-105.4,365.5],[-96.4,353.7],[-87.5,341.9],[-78.5,330.1],[-69.6,318.3],[-60.6,306.5],[-51.7,294.7],[-42.8,282.9],[-33.8,271.1],[-24.9,259.3],[-15.9,247.5],[-7.0,235.7],[3.0,223.9],[14.1,212.1],[25.6,200.3],[37.4,188.5],[49.5,176.7],[61.9,164.9],[74.7,153.1],[87.9,141.3],[101.3,129.5],[115.1,117.7],[129.2,105.8],[143.7,94.0],[158.4,82.2],[172.2,70.4],[185.2,58.6],[198.1,46.8],[210.0,35.0],[219.0,23.2],[227.9,11.4],[236.9,-0.4],[245.8,-12.2],[-161.0,472.7],[-152.1,460.9],[-143.1,449.1],[-134.2,437.3],[-125.2,425.5],[-116.3,413.7],[-107.4,401.9],[-98.4,390.1],[-89.5,378.3],[-80.5,366.5],[-71.6,354.7],[-62.6,342.9],[-53.7,331.1],[-44.8,319.3],[-35.8,307.5],[-26.9,295.7],[-17.9,283.9],[-9.0,272.0],[-0.0,260.2],[8.9,248.4],[17.8,236.6],[27.8,224.8],[39.4,213.0],[51.3,201.2],[63.6,189.4],[76.2,177.6],[89.1,165.8],[102.3,154.0],[115.9,142.2],[129.8,130.4],[144.0,118.6],[157.9,106.8],[170.9,95.0],[183.8,83.2],[196.7,71.4],[209.7,59.6],[222.6,47.8],[234.9,36.0],[243.8,24.2],[252.8,12.4],[261.7,0.6],[-145.1,485.5],[-136.2,473.7],[-127.2,461.9],[-118.3,450.0],[-109.4,438.2],[-100.4,426.4],[-91.5,414.6],[-82.5,402.8],[-73.6,391.0],[-64.6,379.2],[-55.7,367.4],[-46.8,355.6],[-37.8,343.8],[-28.9,332.0],[-19.9,320.2],[-11.0,308.4],[-2.0,296.6],[6.9,284.8],[15.8,273.0],[24.8,261.2],[33.7,249.4],[42.7,237.6],[52.6,225.8],[64.7,214.0],[77.0,202.2],[89.7,190.4],[102.7,178.6],[116.1,166.8],[129.8,154.9],[143.6,143.1],[156.6,131.3],[169.5,119.5],[182.4,107.7],[195.4,95.9],[208.3,84.1],[221.3,72.3],[234.2,60.5],[247.1,48.7],[259.7,36.9],[268.7,25.1],[277.6,13.3],[-129.2,498.2],[-120.3,486.4],[-111.3,474.6],[-102.4,462.8],[-93.5,451.0],[-84.5,439.2],[-75.6,427.4],[-66.6,415.6],[-57.7,403.8],[-48.7,392.0],[-39.8,380.2],[-30.9,368.4],[-21.9,356.6],[-13.0,344.8],[-4.0,332.9],[4.9,321.1],[13.9,309.3],[22.8,297.5],[31.7,285.7],[40.7,273.9],[49.6,262.1],[58.6,250.3],[67.5,238.5],[77.4,226.7],[89.9,214.9],[102.7,203.1],[115.8,191.3],[129.3,179.5],[142.3,167.7],[155.2,155.9],[168.1,144.1],[181.1,132.3],[194.0,120.5],[207.0,108.7],[219.9,96.9],[232.8,85.1],[245.8,73.3],[258.7,61.5],[271.7,49.7],[284.5,37.8],[293.5,26.0],[-113.3,511.0],[-104.4,499.1],[-95.5,487.3],[-86.5,475.5],[-77.6,463.7],[-68.6,451.9],[-59.7,440.1],[-50.7,428.3],[-41.8,416.5],[-32.9,404.7],[-23.9,392.9],[-15.0,381.1],[-6.0,369.3],[2.9,357.5],[11.9,345.7],[20.8,333.9],[29.7,322.1],[38.7,310.3],[47.6,298.5],[56.6,286.7],[65.5,274.9],[74.5,263.1],[83.4,251.3],[92.3,239.5],[102.0,227.7],[115.0,215.8],[128.0,204.0],[140.9,192.2],[153.8,180.4],[166.8,168.6],[179.7,156.8],[192.7,145.0],[205.6,133.2],[218.5,121.4],[231.5,109.6],[244.4,97.8],[257.4,86.0],[270.3,74.2],[283.2,62.4],[296.2,50.6],[309.1,38.8],[-97.5,523.7],[-88.5,511.9],[-79.6,500.1],[-70.6,488.3],[-61.7,476.5],[-52.7,464.7],[-43.8,452.9],[-34.9,441.1],[-25.9,429.3],[-17.0,417.5],[-8.0,405.7],[0.9,393.9],[9.9,382.0],[18.8,370.2],[27.7,358.4],[36.7,346.6],[45.6,334.8],[54.6,323.0],[63.5,311.2],[72.5,299.4],[81.4,287.6],[90.3,275.8],[99.3,264.0],[108.2,252.2],[117.2,240.4],[126.6,228.6],[139.5,216.8],[152.5,205.0],[165.4,193.2],[178.4,181.4],[191.3,169.6],[204.2,157.8],[217.2,146.0],[230.1,134.2],[243.0,122.4],[256.0,110.6],[268.9,98.7],[281.9,86.9],[294.8,75.1],[307.7,63.3],[320.7,51.5],[-81.6,536.4],[-72.6,524.6],[-63.7,512.8],[-54.7,501.0],[-45.8,489.2],[-36.8,477.4],[-27.9,465.6],[-19.0,453.8],[-10.0,442.0],[-1.1,430.2],[7.9,418.4],[16.8,406.6],[25.8,394.8],[34.7,383.0],[43.6,371.2],[52.6,359.4],[61.5,347.6],[70.5,335.8],[79.4,324.0],[88.4,312.2],[97.3,300.4],[106.2,288.6],[115.2,276.8],[124.1,264.9],[133.1,253.1],[142.0,241.3],[151.1,229.5],[164.1,217.7],[177.0,205.9],[189.9,194.1],[202.9,182.3],[215.8,170.5],[228.7,158.7],[241.7,146.9],[254.6,135.1],[267.6,123.3],[280.5,111.5],[293.4,99.7],[306.4,87.9],[319.3,76.1],[332.3,64.3],[-65.7,549.2],[-56.7,537.4],[-47.8,525.6],[-38.8,513.8],[-29.9,502.0],[-21.0,490.2],[-12.0,478.4],[-3.1,466.6],[5.9,454.8],[14.8,442.9],[23.8,431.1],[32.7,419.3],[41.6,407.5],[50.6,395.7],[59.5,383.9],[68.5,372.1],[77.4,360.3],[86.4,348.5],[95.3,336.7],[104.2,324.9],[113.2,313.1],[122.1,301.3],[131.1,289.5],[140.0,277.7],[149.0,265.9],[157.9,254.1],[166.8,242.3],[175.8,230.5],[188.6,218.7],[201.5,206.9],[214.4,195.1],[227.4,183.3],[240.3,171.5],[253.3,159.7],[266.2,147.8],[279.1,136.0],[292.1,124.2],[305.0,112.4],[318.0,100.6],[330.9,88.8],[343.8,77.0],[-49.8,561.9],[-40.8,550.1],[-31.9,538.3],[-23.0,526.5],[-14.0,514.7],[-5.1,502.9],[3.9,491.1],[12.8,479.3],[21.8,467.5],[30.7,455.7],[39.6,443.9],[48.6,432.1],[57.5,420.3],[66.5,408.5],[75.4,396.7],[84.4,384.9],[93.3,373.1],[102.2,361.3],[111.2,349.5],[120.1,337.7],[129.1,325.8],[138.0,314.0],[147.0,302.2],[155.9,290.4],[164.8,278.6],[173.8,266.8],[182.7,255.0],[191.7,243.2],[200.6,231.4],[213.1,219.6],[226.0,207.8],[239.0,196.0],[251.9,184.2],[264.8,172.4],[277.8,160.6],[290.7,148.8],[303.7,137.0],[316.6,125.2],[329.5,113.4],[342.5,101.6],[355.4,89.8],[-33.9,574.7],[-24.9,562.9],[-16.0,551.1],[-7.1,539.3],[1.9,527.5],[10.8,515.7],[19.8,503.9],[28.7,492.0],[37.7,480.2],[46.6,468.4],[55.5,456.6],[64.5,444.8],[73.4,433.0],[82.4,421.2],[91.3,409.4],[100.3,397.6],[109.2,385.8],[118.1,374.0],[127.1,362.2],[136.0,350.4],[145.0,338.6],[153.9,326.8],[162.9,315.0],[171.8,303.2],[180.7,291.4],[189.7,279.6],[198.6,267.8],[207.6,256.0],[216.5,244.2],[225.5,232.4],[237.6,220.6],[250.5,208.7],[263.5,196.9],[276.4,185.1],[289.4,173.3],[302.3,161.5],[315.2,149.7],[328.2,137.9],[341.1,126.1],[354.0,114.3],[367.0,102.5],[-18.0,587.4],[-9.1,575.6],[-0.1,563.8],[8.8,552.0],[17.8,540.2],[26.7,528.4],[35.7,516.6],[44.6,504.8],[53.5,493.0],[62.5,481.2],[71.4,469.4],[80.4,457.6],[89.3,445.8],[98.3,434.0],[107.2,422.2],[116.1,410.4],[125.1,398.6],[134.0,386.8],[143.0,374.9],[151.9,363.1],[160.9,351.3],[169.8,339.5],[178.7,327.7],[187.7,315.9],[196.6,304.1],[205.6,292.3],[214.5,280.5],[223.5,268.7],[232.4,256.9],[241.3,245.1],[250.3,233.3],[262.1,221.5],[275.0,209.7],[288.0,197.9],[300.9,186.1],[313.9,174.3],[326.8,162.5],[339.7,150.7],[352.7,138.9],[365.6,127.1],[378.6,115.3],[-2.1,600.2],[6.8,588.4],[15.8,576.6],[24.7,564.8],[33.7,552.9],[42.6,541.1],[51.5,529.3],[60.5,517.5],[69.4,505.7],[78.4,493.9],[87.3,482.1],[96.3,470.3],[105.2,458.5],[114.1,446.7],[123.1,434.9],[132.0,423.1],[141.0,411.3],[149.9,399.5],[158.9,387.7],[167.8,375.9],[176.7,364.1],[185.7,352.3],[194.6,340.5],[203.6,328.7],[212.5,316.9],[221.5,305.1],[230.4,293.3],[239.3,281.5],[248.3,269.6],[257.2,257.8],[266.2,246.0],[275.1,234.2],[286.6,222.4],[299.6,210.6],[312.5,198.8],[325.4,187.0],[338.4,175.2],[351.3,163.4],[364.3,151.6],[377.2,139.8],[390.1,128.0],[13.8,612.9],[22.7,601.1],[31.7,589.3],[40.6,577.5],[49.6,565.7],[58.5,553.9],[67.4,542.1],[76.4,530.3],[85.3,518.5],[94.3,506.7],[103.2,494.9],[112.2,483.1],[121.1,471.3],[130.0,459.5],[139.0,447.7],[147.9,435.8],[156.9,424.0],[165.8,412.2],[174.8,400.4],[183.7,388.6],[192.6,376.8],[201.6,365.0],[210.5,353.2],[219.5,341.4],[228.4,329.6],[237.4,317.8],[246.3,306.0],[255.2,294.2],[264.2,282.4],[273.1,270.6],[282.1,258.8],[291.0,247.0],[300.0,235.2],[311.1,223.4],[324.1,211.6],[337.0,199.8],[350.0,188.0],[362.9,176.2],[375.8,164.4],[388.8,152.5],[401.7,140.7],[29.7,625.7],[38.6,613.9],[47.6,602.0],[56.5,590.2],[65.4,578.4],[74.4,566.6],[83.3,554.8],[92.3,543.0],[101.2,531.2],[110.2,519.4],[119.1,507.6],[128.0,495.8],[137.0,484.0],[145.9,472.2],[154.9,460.4],[163.8,448.6],[172.8,436.8],[181.7,425.0],[190.6,413.2],[199.6,401.4],[208.5,389.6],[217.5,377.8],[226.4,366.0],[235.4,354.2],[244.3,342.4],[253.2,330.6],[262.2,318.7],[271.1,306.9],[280.1,295.1],[289.0,283.3],[298.0,271.5],[306.9,259.7],[315.8,247.9],[324.8,236.1],[335.7,224.3],[348.6,212.5],[361.5,200.7],[374.5,188.9],[387.4,177.1],[400.4,165.3],[413.3,153.5],[45.6,638.4],[54.5,626.6],[63.4,614.8],[72.4,603.0],[81.3,591.2],[90.3,579.4],[99.2,567.6],[108.2,555.8],[117.1,544.0],[126.0,532.2],[135.0,520.4],[143.9,508.6],[152.9,496.7],[161.8,484.9],[170.8,473.1],[179.7,461.3],[188.6,449.5],[197.6,437.7],[206.5,425.9],[215.5,414.1],[224.4,402.3],[233.4,390.5],[242.3,378.7],[251.2,366.9],[260.2,355.1],[269.1,343.3],[278.1,331.5],[287.0,319.7],[296.0,307.9],[304.9,296.1],[313.8,284.3],[322.8,272.5],[331.7,260.7],[340.7,248.9],[349.6,237.1],[360.2,225.3],[373.1,213.5],[386.0,201.6],[399.0,189.8],[411.9,178.0],[424.9,166.2],[61.5,651.1],[70.4,639.3],[79.3,627.5],[88.3,615.7],[97.2,603.9],[106.2,592.1],[115.1,580.3],[124.1,568.5],[133.0,556.7],[141.9,544.9],[150.9,533.1],[159.8,521.3],[168.8,509.5],[177.7,497.7],[186.7,485.9],[195.6,474.1],[204.5,462.3],[213.5,450.5],[222.4,438.7],[231.4,426.9],[240.3,415.1],[249.3,403.3],[258.2,391.5],[267.1,379.6],[276.1,367.8],[285.0,356.0],[294.0,344.2],[302.9,332.4],[311.9,320.6],[320.8,308.8],[329.7,297.0],[338.7,285.2],[347.6,273.4],[356.6,261.6],[365.5,249.8],[374.5,238.0],[384.7,226.2],[397.6,214.4],[410.6,202.6],[423.5,190.8],[436.4,179.0],[77.3,663.9],[86.3,652.1],[95.2,640.3],[104.2,628.5],[113.1,616.7],[122.1,604.9],[131.0,593.1],[139.9,581.3],[148.9,569.5],[157.8,557.7],[166.8,545.8],[175.7,534.0],[184.7,522.2],[193.6,510.4],[202.5,498.6],[211.5,486.8],[220.4,475.0],[229.4,463.2],[238.3,451.4],[247.3,439.6],[256.2,427.8],[265.1,416.0],[274.1,404.2],[283.0,392.4],[292.0,380.6],[300.9,368.8],[309.9,357.0],[318.8,345.2],[327.7,333.4],[336.7,321.6],[345.6,309.8],[354.6,298.0],[363.5,286.2],[372.5,274.4],[381.4,262.5],[390.3,250.7],[399.3,238.9],[409.2,227.1],[422.1,215.3],[435.1,203.5],[448.0,191.7],[93.2,676.6],[102.2,664.8],[111.1,653.0],[120.1,641.2],[129.0,629.4],[137.9,617.6],[146.9,605.8],[155.8,594.0],[164.8,582.2],[173.7,570.4],[182.7,558.6],[191.6,546.8],[200.5,535.0],[209.5,523.2],[218.4,511.4],[227.4,499.6],[236.3,487.8],[245.3,476.0],[254.2,464.2],[263.1,452.4],[272.1,440.6],[281.0,428.7],[290.0,416.9],[298.9,405.1],[307.9,393.3],[316.8,381.5],[325.7,369.7],[334.7,357.9],[343.6,346.1],[352.6,334.3],[361.5,322.5],[370.5,310.7],[379.4,298.9],[388.3,287.1],[397.3,275.3],[406.2,263.5],[415.2,251.7],[424.1,239.9],[433.7,228.1],[446.7,216.3],[459.6,204.5]],-0.35]],"trees":[[-517.8,147.0],[-510.9,137.8],[-508.6,130.2],[-499.3,117.9],[-485.7,96.6],[-463.1,71.2],[-459.3,68.3],[-444.8,46.3],[-441.4,41.4],[-437.8,35.5],[-432.3,28.4],[-426.2,26.3],[-422.0,18.6],[-417.0,8.1],[-407.2,1.2],[-381.9,-39.7],[-374.9,-43.1],[-362.4,-58.4],[-361.5,-62.9],[-354.4,-76.5],[-342.7,-85.0],[-329.3,-107.8],[-323.7,-113.1],[-295.7,-148.0],[-288.4,-157.0],[-271.2,-180.0],[-256.5,-199.2],[-255.4,-206.8],[-246.5,-211.9],[-244.1,-218.5],[-243.6,-223.2],[-528.2,171.7],[-517.6,153.9],[-509.8,146.7],[-502.9,140.4],[-498.7,130.7],[-492.9,122.6],[-491.4,117.1],[-463.6,88.2],[-431.5,45.5],[-430.6,38.7],[-426.4,33.0],[-422.9,27.0],[-418.5,22.1],[-411.1,13.7],[-402.9,1.6],[-400.4,-3.2],[-347.3,-69.7],[-315.0,-110.5],[-294.0,-137.4],[-290.5,-144.6],[-273.1,-165.7],[-250.6,-198.0],[-247.9,-202.8],[-238.6,-214.7],[-237.2,-218.0],[-519.0,172.9],[-516.4,164.0],[-512.1,160.9],[-507.2,154.7],[-501.9,151.0],[-499.4,143.7],[-496.2,139.4],[-493.8,134.8],[-484.9,124.0],[-467.8,103.8],[-457.3,91.6],[-422.0,44.9],[-413.9,35.6],[-399.4,12.9],[-345.4,-58.6],[-342.5,-65.5],[-323.1,-85.4],[-319.7,-90.0],[-317.7,-98.1],[-311.5,-104.1],[-307.5,-105.5],[-304.4,-110.5],[-281.7,-143.4],[-267.8,-157.9],[-262.9,-163.2],[-243.5,-191.3],[-241.4,-197.4],[-235.1,-200.2],[-227.5,-209.8],[-513.2,174.7],[-509.4,170.0],[-505.6,166.0],[-502.6,162.0],[-497.0,152.7],[-492.9,148.8],[-480.5,136.4],[-479.5,129.9],[-457.2,100.0],[-412.4,43.8],[-408.4,38.8],[-401.1,30.3],[-399.3,25.2],[-394.2,18.8],[-376.0,-7.5],[-362.2,-24.2],[-352.8,-34.8],[-348.1,-39.9],[-342.6,-50.9],[-338.3,-57.0],[-333.3,-57.4],[-316.9,-80.7],[-313.6,-86.4],[-308.7,-96.6],[-301.5,-102.8],[-297.3,-105.0],[-295.1,-111.7],[-278.4,-132.0],[-276.4,-139.7],[-237.1,-191.3],[-231.2,-195.9],[-220.8,-205.9],[-504.7,180.4],[-501.3,176.3],[-500.0,167.4],[-496.8,166.1],[-491.9,161.8],[-488.8,154.8],[-485.4,148.9],[-478.0,143.9],[-476.9,137.1],[-458.8,118.8],[-456.7,113.5],[-442.4,92.0],[-400.7,39.8],[-382.2,19.5],[-382.2,11.9],[-336.8,-47.6],[-331.1,-47.3],[-316.0,-72.7],[-313.5,-75.6],[-306.9,-80.0],[-302.0,-93.4],[-294.5,-98.6],[-294.7,-102.7],[-285.9,-114.5],[-267.4,-134.4],[-264.2,-136.9],[-225.9,-186.5],[-223.2,-192.1],[-223.3,-197.8],[-500.3,189.0],[-494.8,181.6],[-492.4,176.8],[-491.6,170.6],[-485.5,165.9],[-473.0,149.0],[-469.0,144.4],[-404.4,58.0],[-390.4,36.1],[-377.6,23.6],[-374.3,16.5],[-368.0,14.3],[-333.0,-35.0],[-332.8,-40.0],[-316.1,-61.3],[-310.6,-69.7],[-308.0,-72.6],[-303.4,-78.8],[-300.8,-82.0],[-294.2,-86.3],[-290.1,-94.5],[-285.2,-96.1],[-282.9,-105.2],[-275.8,-108.4],[-262.4,-127.9],[-244.0,-155.5],[-238.1,-160.9],[-218.2,-187.0],[-213.9,-190.6],[-209.2,-195.6],[-499.6,195.4],[-487.8,181.4],[-482.8,175.9],[-480.8,168.3],[-475.9,161.9],[-468.8,159.2],[-461.2,147.9],[-460.2,144.6],[-450.7,133.7],[-422.8,97.3],[-368.8,23.2],[-363.6,17.0],[-358.6,15.0],[-345.7,-3.2],[-330.2,-22.7],[-324.8,-29.4],[-312.6,-49.9],[-303.6,-60.6],[-298.1,-72.4],[-291.3,-76.7],[-286.1,-80.4],[-284.9,-88.0],[-279.1,-94.2],[-273.4,-103.4],[-264.8,-108.8],[-236.6,-152.0],[-232.7,-157.7],[-228.4,-160.5],[-213.0,-182.5],[-208.3,-190.3],[-494.3,199.1],[-475.1,175.2],[-466.6,168.5],[-465.7,161.5],[-452.7,147.6],[-444.3,138.9],[-437.4,128.2],[-338.5,-3.5],[-330.8,-15.7],[-322.4,-24.4],[-304.4,-44.9],[-301.0,-51.5],[-297.9,-58.8],[-291.1,-66.0],[-286.4,-70.8],[-283.0,-79.0],[-276.9,-83.4],[-272.2,-86.4],[-269.9,-95.5],[-264.9,-96.0],[-233.7,-138.6],[-207.1,-177.2],[-200.2,-181.4],[-200.8,-187.3],[-486.4,204.8],[-481.3,203.0],[-478.4,197.0],[-468.4,184.2],[-465.2,179.7],[-462.8,172.6],[-457.1,169.7],[-452.0,163.9],[-447.3,150.7],[-431.3,132.7],[-370.4,51.9],[-329.9,-5.0],[-306.8,-28.9],[-282.2,-66.8],[-275.9,-71.8],[-266.4,-81.4],[-264.1,-87.2],[-237.2,-119.5],[-236.2,-127.7],[-230.2,-130.9],[-229.9,-137.0],[-219.7,-144.2],[-197.8,-176.9],[-191.6,-181.3],[-482.5,210.0],[-477.5,205.5],[-472.7,199.0],[-455.9,178.8],[-450.6,173.5],[-448.9,169.1],[-443.2,164.9],[-370.2,64.7],[-365.1,58.1],[-360.7,52.8],[-284.8,-45.8],[-281.4,-51.0],[-238.5,-111.8],[-232.2,-112.9],[-226.3,-120.3],[-225.5,-122.8],[-218.8,-131.0],[-212.4,-141.5],[-184.9,-178.6],[-473.6,214.8],[-452.8,183.9],[-440.3,173.1],[-410.2,133.9],[-362.8,69.8],[-360.4,62.9],[-357.5,57.8],[-290.1,-31.2],[-282.9,-34.0],[-232.9,-106.1],[-227.2,-110.0],[-224.7,-116.3],[-218.1,-119.1],[-180.0,-172.7],[-468.1,218.3],[-463.7,214.6],[-460.0,208.7],[-456.7,204.4],[-437.7,184.0],[-430.0,174.5],[-354.7,73.8],[-336.7,45.1],[-280.2,-28.4],[-278.4,-32.6],[-272.9,-38.5],[-245.9,-75.2],[-242.1,-78.7],[-227.9,-100.5],[-214.8,-109.9],[-464.2,225.5],[-460.2,219.5],[-454.2,214.2],[-448.3,211.0],[-415.6,167.9],[-337.1,61.5],[-332.5,50.7],[-327.6,48.4],[-294.2,3.4],[-285.4,-10.1],[-279.6,-18.2],[-276.6,-21.1],[-269.3,-25.9],[-219.5,-93.7],[-215.3,-100.5],[-454.4,231.3],[-452.7,226.3],[-445.0,216.2],[-357.6,105.0],[-321.4,51.3],[-237.2,-59.2],[-233.9,-62.4],[-222.6,-74.1],[-220.3,-81.7],[-219.3,-85.2],[-448.7,236.7],[-429.2,211.3],[-354.9,107.6],[-344.6,99.4],[-342.5,90.9],[-328.4,77.6],[-323.9,67.5],[-313.8,54.7],[-310.1,53.0],[-247.8,-31.4],[-235.0,-47.7],[-229.9,-53.5],[-225.4,-57.4],[-220.2,-63.9],[-218.0,-68.4],[-317.3,71.7],[-254.3,-5.7],[-252.6,-13.7],[-248.2,-15.3],[-238.6,-27.2],[-228.1,-41.0],[-221.8,-54.5],[-435.9,247.5],[-414.1,210.8],[-409.3,209.9],[-408.8,203.4],[-369.5,158.7],[-255.5,3.5],[-234.4,-24.4],[-222.4,-39.8],[-219.5,-43.4],[-430.0,244.7],[-421.0,239.6],[-410.8,224.7],[-407.0,217.1],[-401.9,213.5],[-402.2,208.5],[-390.1,197.5],[-363.2,163.0],[-256.1,17.3],[-254.2,13.0],[-242.0,-3.2],[-235.7,-7.1],[-229.9,-19.5],[-219.0,-28.0],[-421.9,251.4],[-417.7,242.5],[-410.3,239.5],[-407.3,234.6],[-405.3,230.2],[-378.2,189.1],[-318.0,111.2],[-256.7,33.8],[-253.7,27.7],[-248.5,25.4],[-248.6,19.0],[-239.2,13.1],[-237.1,10.9],[-233.2,5.0],[-227.0,-10.6],[-409.2,245.4],[-400.9,238.5],[-398.1,235.3],[-396.4,228.7],[-386.2,220.6],[-370.7,195.8],[-366.1,194.1],[-364.9,185.9],[-350.8,171.7],[-252.8,37.1],[-234.1,17.3],[-231.8,15.7],[-225.4,7.2],[-225.4,4.1],[-407.2,260.7],[-402.8,247.8],[-394.1,243.9],[-375.1,211.0],[-359.4,196.2],[-250.5,46.2],[-234.9,28.0],[-229.9,25.3],[-228.2,17.0],[-374.7,230.1],[-367.9,216.0],[-356.1,199.7],[-346.1,190.9],[-324.5,161.3],[-305.7,138.5],[-281.3,107.5],[-273.1,96.9],[-229.8,32.1],[-402.5,275.2],[-399.6,269.9],[-361.9,221.4],[-356.5,218.5],[-342.6,201.2],[-336.5,191.8],[-321.6,167.3],[-317.3,166.0],[-307.1,148.5],[-295.6,131.8],[-247.5,68.6],[-243.3,64.5],[-239.5,58.7],[-232.8,54.8],[-224.2,45.5],[-390.5,272.6],[-386.8,271.7],[-384.1,264.3],[-360.5,239.0],[-323.6,185.7],[-309.9,169.5],[-299.4,154.9],[-294.3,148.7],[-281.7,127.4],[-232.8,68.9],[-228.7,64.5],[-226.6,57.0],[-379.3,273.7],[-375.7,269.2],[-339.7,223.4],[-322.5,194.5],[-313.6,186.9],[-307.7,182.0],[-282.5,143.2],[-267.7,125.3],[-234.9,84.4],[-235.4,80.1],[-361.2,264.9],[-359.1,258.5],[-355.3,252.3],[-351.6,245.0],[-314.1,202.2],[-310.3,194.6],[-304.6,183.7],[-280.9,159.9],[-278.3,152.8],[-272.0,147.2],[-255.7,126.4],[-255.3,120.1],[-251.2,115.2],[-235.7,92.8],[-229.7,91.1],[-344.1,252.9],[-338.4,242.6],[-326.6,230.3],[-320.8,221.4],[-286.7,178.8],[-260.7,140.2],[-252.9,132.9],[-248.5,126.4],[-246.3,121.4],[-240.7,114.4],[-238.0,108.1],[-232.9,102.7],[-227.2,101.5],[-371.9,299.4],[-363.2,293.8],[-355.9,276.8],[-350.9,271.9],[-341.2,265.0],[-334.2,251.5],[-332.0,247.9],[-326.1,239.7],[-306.4,216.3],[-255.0,148.0],[-242.8,129.6],[-238.4,126.3],[-236.2,120.3],[-227.5,111.7],[-223.6,101.8],[-361.1,304.5],[-350.0,289.9],[-347.3,282.7],[-344.3,278.0],[-340.7,271.3],[-331.6,261.5],[-321.9,252.6],[-321.3,247.1],[-294.7,209.0],[-287.5,204.4],[-278.6,192.5],[-255.1,164.1],[-246.6,147.7],[-241.2,139.4],[-235.5,137.7],[-347.4,293.2],[-310.7,243.4],[-286.0,212.8],[-283.0,210.3],[-264.4,189.9],[-261.8,182.1],[-258.9,177.0],[-249.5,165.2],[-240.7,156.0],[-237.9,149.6],[-235.1,146.2],[-329.1,288.2],[-303.3,249.8],[-274.2,213.9],[-269.3,202.7],[-240.1,168.6],[-232.8,157.7],[-328.2,297.5],[-274.6,223.3],[-264.9,208.5],[-248.3,188.4],[-234.2,171.4],[-231.7,167.0],[-338.3,325.1],[-329.0,306.2],[-253.2,207.4],[-237.4,192.6],[-234.8,187.9],[-327.5,324.0],[-283.2,260.5],[-255.1,229.7],[-250.1,219.7],[-242.1,207.4],[-234.6,195.4],[-230.4,192.5],[-223.8,186.0],[-320.6,329.5],[-299.6,298.3],[-273.8,260.5],[-261.6,250.1],[-254.8,239.0],[-240.9,223.9],[-233.2,212.4],[-226.7,203.5],[-320.1,341.0],[-311.7,330.6],[-298.6,307.1],[-289.7,297.2],[-287.0,291.7],[-278.4,286.2],[-278.4,281.9],[-272.1,277.0],[-269.2,269.5],[-264.1,264.5],[-256.9,256.6],[-243.9,240.3],[-238.4,226.6],[-232.4,222.5],[-229.7,217.4],[-226.8,210.6],[-313.1,345.1],[-309.2,333.0],[-299.1,323.0],[-291.4,312.5],[-285.4,307.2],[-284.7,302.8],[-280.7,294.4],[-273.3,290.0],[-271.4,285.7],[-269.8,280.4],[-260.9,276.1],[-248.4,251.7],[-236.4,240.2],[-230.7,233.4],[-224.7,228.0],[-222.7,220.5],[-306.8,350.3],[-306.1,341.2],[-295.3,331.7],[-294.3,328.1],[-284.1,317.3],[-276.2,307.6],[-266.9,297.4],[-265.5,288.4],[-260.6,288.0],[-242.8,265.7],[-242.6,258.4],[-237.2,256.5],[-233.6,250.6],[-228.0,244.0],[-302.5,351.1],[-297.7,349.1],[-293.2,337.4],[-285.9,335.1],[-275.2,314.7],[-271.5,313.6],[-260.4,295.4],[-247.8,280.9],[-241.5,276.6],[-237.1,270.5],[-232.2,264.0],[-226.7,253.9],[-224.9,246.7],[-292.8,350.4],[-287.7,348.3],[-279.7,336.5],[-274.9,332.7],[-263.6,316.4],[-261.5,308.5],[-258.6,304.2],[-255.6,300.3],[-248.5,293.5],[-243.5,290.9],[-230.6,275.0],[-228.0,269.8],[-221.5,256.0],[-284.2,351.6],[-275.1,341.5],[-269.7,335.7],[-242.0,302.7],[-228.8,277.9],[-223.8,274.4],[-221.4,269.2],[-285.5,368.4],[-277.3,357.3],[-272.9,353.0],[-263.7,343.3],[-253.6,323.6],[-250.9,320.8],[-241.4,310.5],[-234.9,305.0],[-230.7,299.2],[-222.3,290.7],[-220.6,283.3],[-280.5,372.3],[-268.0,361.9],[-265.0,359.0],[-261.6,351.1],[-251.4,341.3],[-250.7,336.3],[-248.8,331.0],[-243.8,325.4],[-238.5,322.9],[-232.3,314.3],[-227.7,309.9],[-225.9,304.4],[-222.8,300.1],[-220.2,293.9],[-271.3,378.6],[-258.8,362.8],[-258.5,356.0],[-249.7,346.9],[-244.4,340.7],[-236.9,329.3],[-234.3,324.0],[-226.2,320.8],[-221.7,315.0],[-219.1,312.4],[-217.4,303.3],[-252.8,362.0],[-245.1,356.7],[-236.6,345.7],[-227.4,329.3],[-223.5,322.7],[-219.0,318.3],[-255.0,385.2],[-241.8,366.1],[-240.7,362.5],[-229.8,345.1],[-226.4,340.1],[-215.8,327.6],[-254.9,392.4],[-233.0,366.2],[-231.0,358.8],[-243.9,393.8],[-226.0,372.3],[-225.2,367.3],[-237.6,397.8],[-232.8,393.4],[-220.3,371.1],[-215.6,365.2],[-211.3,376.7],[-202.5,377.0],[-194.7,380.6],[-191.2,377.9],[-185.2,378.8],[-180.1,375.9],[-179.0,383.2],[-174.4,378.7],[-185.9,410.8],[-169.7,384.9],[-162.9,381.2],[-199.2,438.5],[-193.1,432.0],[-191.2,428.4],[-187.3,421.0],[-182.9,413.1],[-179.2,409.1],[-161.4,388.2],[-159.7,383.9],[-178.8,427.3],[-172.9,417.7],[-170.5,410.8],[-153.3,386.8],[-149.7,381.9],[-169.7,426.3],[-165.9,422.9],[-163.1,416.3],[-157.9,411.9],[-144.0,389.2],[-163.8,433.8],[-162.1,426.6],[-148.5,408.7],[-136.5,393.2],[-132.6,386.3],[-156.9,430.9],[-149.6,425.4],[-143.3,420.3],[-141.0,416.1],[-126.9,393.6],[-121.6,390.9],[-127.8,410.2],[-117.9,400.2],[-116.4,394.4],[-162.1,464.6],[-156.6,460.4],[-144.8,448.5],[-134.1,430.0],[-127.1,425.1],[-112.0,398.0],[-104.5,392.7],[-151.1,466.9],[-141.0,455.3],[-133.7,446.3],[-109.5,413.1],[-100.5,399.5],[-93.9,393.5],[-129.0,450.5],[-102.7,411.2],[-100.7,408.1],[-95.7,403.4],[-90.4,399.5],[-85.6,391.9],[-144.5,483.1],[-134.3,465.3],[-124.8,460.6],[-123.8,457.1],[-92.3,414.8],[-86.8,407.6],[-81.7,401.2],[-78.6,399.8],[-75.9,392.8],[-128.1,477.0],[-126.8,471.5],[-81.1,413.2],[-77.1,405.3],[-73.1,403.3],[-70.1,398.0],[-65.4,392.7],[-126.0,486.2],[-124.3,480.0],[-100.0,451.2],[-97.9,443.2],[-92.4,438.3],[-67.6,405.8],[-62.7,403.0],[-60.2,394.8],[-53.3,392.4],[-110.4,480.0],[-95.7,461.6],[-82.2,439.0],[-61.9,413.6],[-55.8,406.6],[-52.5,404.8],[-48.7,397.7],[-42.9,390.4],[-106.5,485.3],[-100.2,475.6],[-93.2,468.9],[-89.7,464.2],[-85.3,461.1],[-84.6,453.3],[-75.8,441.5],[-69.4,436.5],[-58.0,416.7],[-52.6,409.8],[-48.6,407.7],[-41.8,402.4],[-38.5,398.4],[-33.9,392.1],[-99.4,484.6],[-86.0,468.4],[-79.5,465.0],[-77.4,455.9],[-74.2,453.6],[-69.8,449.1],[-47.3,417.2],[-42.2,412.7],[-37.2,403.4],[-32.7,398.9],[-26.9,395.8],[-23.8,390.6]],"paths":[[[263.0,443.8],[246.0,351.3],[225.9,247.9],[238.6,133.3],[270.6,62.1],[289.0,14.0]],[[246.5,365.8],[227.9,218.0],[229.2,93.9],[181.5,-8.9],[83.9,-82.3],[-33.7,-136.5],[-139.1,-166.0],[-225.0,-187.0]],[[-273.9,-209.3],[-164.2,-180.5],[-25.9,-144.4],[95.1,-126.2]],[[221.5,-40.1],[232.6,32.1],[246.7,103.5],[232.2,184.1]]]};const M=(c,r)=>he({color:c,roughness:r||.9,side:2});
{const P=D.poly,IN=(x,z)=>{let k=!1;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]&&(k=!k)}return k},m=new le,v=new I,zero=new le().makeScale(0,0,0);
tn.traverse(o=>{if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);v.setFromMatrixPosition(m);IN(v.x,v.z)||o.setMatrixAt(i,zero)}o.instanceMatrix.needsUpdate=!0}});
const t=[],k=[],cx=17,cz=130;P.forEach((a,i)=>{const b=P[(i+1)%P.length],n=Math.floor(Math.hypot(b[0]-a[0],b[1]-a[1])/11);for(let j=0;j<n;j++){let x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;const l=Math.hypot(cx-x,cz-z);x+=(cx-x)*16/l;z+=(cz-z)*16/l;t.push([x,5,z,3,3.4,3,j]);k.push([x,1.5,z,.6,3,.6])}});
fn(new sr(1,1),he({color:0x4f7a2e,roughness:1,flatShading:!0}),t,!0);fn(new $e(1,1,1),he({color:0x5a4329}),k)}{const b=(l,c)=>fn(new $e(1,1,1),he({color:c,roughness:.8}),l,!0);b([[99,.6,8,100,1.2,92,0],[-45,.6,10,160,1.2,112,0],[-166,.6,20,52,1.2,112,0]],0x6f8a45);fn(new $e(1,1,1),_i.water,[[-44,1.4,12,130,.6,11,0],[20,1.4,18,22,.6,8,0],[-100,1.4,7,26,.6,8,0]])}for(const[src,c,y]of D.layers){const im=new Image;im.onload=()=>{const t=new es(im);t.colorSpace=Ge;t.anisotropy=8;const g=new Cn(1,1,40,40),p=g.attributes.position;c.forEach((q,i)=>p.setXYZ(i,q[0],y,q[1]));g.computeVertexNormals();const m=new ne(g,he({map:t,roughness:1,side:2}));m.receiveShadow=!0;m.frustumCulled=!1;tn.add(m)};im.src=src}
const spline=(P,n)=>{const o=[],g=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++){const t=j/n,f=k=>{const a=g(i-1)[k],b=g(i)[k],c=g(i+1)[k],d=g(i+2)[k];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)};o.push([f(0),f(1)])}o.push(P[P.length-1]);return o};
const ribbon=(S,a,b,ya,yb,mat)=>{const n=S.length-1,g=new Cn(1,1,n,1),p=g.attributes.position;S.forEach((s,i)=>{const u=S[Math.max(0,i-1)],v=S[Math.min(n,i+1)],dx=v[0]-u[0],dz=v[1]-u[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;p.setXYZ(i,s[0]+nx*a,ya(i/n),s[1]+nz*a);p.setXYZ(i+n+1,s[0]+nx*b,yb(i/n),s[1]+nz*b)});g.computeVertexNormals();const m=new ne(g,mat);m.receiveShadow=m.castShadow=!0;m.frustumCulled=!1;tn.add(m)};
const road=M(0x3b3e42),wall=M(0xd8cdb8),mark=M(0xf1ead8),piers=[],cars=[];
[].map((P,i)=>[P,[9,13,8,6][i],[13,12,14,8][i]]).forEach(([P,h,w])=>{const S=spline(P,24),Y=t=>1+(h-1)*Math.min(1,Math.sin(Math.PI*t)*2.2),up=d=>t=>Y(t)+d,W=w/2;
ribbon(S,-W,W,up(0),up(0),road);ribbon(S,-W,W,up(-1.4),up(-1.4),wall);
for(const s of[-W,W]){ribbon(S,s,s,up(-1.4),up(1),wall);ribbon(S,s*.86,s*.86+.4,up(.08),up(.08),mark)}
ribbon(S,-.25,.25,up(.08),up(.08),mark);
S.forEach((s,i)=>{const y=Y(i/(S.length-1)),q=S[Math.min(S.length-1,i+1)],a=Math.atan2(q[0]-s[0],q[1]-s[1]);if(i%9===4&&y>4)piers.push([s[0],(y-1.4)/2,s[1],2.6,y-1.4,2.6,a]);if(i%17===8)cars.push([s[0]+Math.cos(a)*w/4,y+.8,s[1]-Math.sin(a)*w/4,2.1,1.3,4.6,a])})});
fn(new ci(.5,.6,1,10),wall,piers,!0);fn(new $e(1,1,1),M(0xf4f4f2,.3),cars,!0);
const tr=[],tk=[];for(const[x,z]of D.trees){const r=2+et()*2;tr.push([x,r+1,z,r,r*1.1,r,et()*6]);tk.push([x,1,z,.5,2,.5])}
fn(new sr(1,1),he({color:0x3c4a27,roughness:1,flatShading:!0}),tr,!0);fn(new $e(1,1,1),M(0x5a4329),tk)};;{const DT=Hr,bar=document.createElement("div");
bar.dir="rtl";bar.style.cssText="position:absolute;left:66px;top:84px;z-index:20;display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:14px;background:rgba(10,20,18,.72);color:#fff;font:13px system-ui,sans-serif;width:128px";
const B="border:0;border-radius:9px;padding:8px;cursor:pointer;font:inherit;";
bar.innerHTML=`<button type="button" style="${B}background:#d9b46a;color:#14201d">تغيير السماء HDR</button><input type="file" accept=".hdr,image/jpeg,image/png" hidden><label hidden>شدة الإضاءة<input type="range" min="0.2" max="3" step="0.05" value="1" style="width:100%"></label><button type="button" hidden style="${B}background:#fff2;color:#fff">السماء الأصلية</button><small aria-live="polite"></small>`;
De("#stage").appendChild(bar);
const[open,file,lab,back,note]=bar.children,range=lab.firstElementChild;
const lights=[];tn.traverse(o=>{o.isLight&&lights.push([o,o.intensity,o.color.clone(),o.position.clone()])});
let sky,saved=[],tex,base=1;
tn.traverse(o=>{o.material&&o.material.uniforms&&o.material.uniforms.sd&&(sky=o)});
const fog=[tn.fog.near,tn.fog.far];
const half=(()=>{const f=new Float32Array(1),i=new Int32Array(f.buffer);return v=>{f[0]=Math.min(v,65e3);const x=i[0],e=(x>>23&255)-112;return e<=0?0:e>30?31743:e<<10|x>>13&1023}})();
function parseHDR(buf){const d=new Uint8Array(buf);let p=0;const line=()=>{let s="";while(p<d.length&&d[p]!==10)s+=String.fromCharCode(d[p++]);p++;return s};
if(!line().startsWith("#?"))throw Error("ليس ملف HDR");while(p<d.length&&line()!=="");
const m=line().match(/^-Y (\d+) \+X (\d+)/);if(!m)throw Error("صيغة غير مدعومة");const h=+m[1],w=+m[2],step=Math.max(1,Math.ceil(w/2048)),W=Math.floor(w/step),H=Math.floor(h/step),rgb=new Float32Array(W*H*3),row=new Uint8Array(w*4);
for(let y=0;y<h;y++){if(d[p]===2&&d[p+1]===2&&!(d[p+2]&128)){p+=4;for(let c=0;c<4;c++)for(let x=0;x<w;){let n=d[p++];if(n>128){n-=128;const v=d[p++];while(n--)row[4*x+++c]=v}else{if(!n)throw Error("ملف تالف");while(n--)row[4*x+++c]=d[p++]}}}else{row.set(d.subarray(p,p+w*4));p+=w*4}
if(y%step||y/step>=H)continue;for(let x=0;x<W;x++){const k=4*x*step,e=row[k+3],s=e?Math.pow(2,e-136):0;for(let c=0;c<3;c++)rgb[(y/step*W+x)*3+c]=row[k+c]*s}}
return{rgb,W,H}}
function analyse({rgb,W,H}){let sum=0,area=0,peak=0,pi=0;for(let y=0;y<H;y++){const a=Math.cos((.5-(y+.5)/H)*Math.PI);for(let x=0;x<W;x++){const i=(y*W+x)*3,l=.2126*rgb[i]+.7152*rgb[i+1]+.0722*rgb[i+2];sum+=Math.min(l,50)*a;area+=a;if(y<H*.52&&l>peak){peak=l;pi=y*W+x}}}
const avg=sum/area||.01,e=(.5-(Math.floor(pi/W)+.5)/H)*Math.PI,f=((pi%W+.5)/W-.5)*2*Math.PI,c=[0,1,2].map(k=>rgb[pi*3+k]),mx=Math.max(...c)||1;
return{env:Math.min(2.5,Math.max(.08,.28/avg)),sun:Math.min(1.8,Math.max(.1,Math.log10(peak/avg+1)*.6)),color:c.map(v=>.35+.65*v/mx),dir:[Math.cos(e)*Math.cos(f),Math.max(.15,Math.sin(e)),Math.cos(e)*Math.sin(f)]}}
const apply=k=>{tn.environmentIntensity=base*k;tn.backgroundIntensity=base*k};
function use(t,a){tex&&tex.dispose();tex=t;t.mapping=303;t.needsUpdate=!0;tn.background=tn.environment=t;base=a.env;apply(+range.value);sky&&(sky.visible=!1);tn.fog.near=2e4;tn.fog.far=4e4;
if(!saved.length)tn.traverse(o=>{for(const m of[].concat(o.material||[]))m.envMap===Mr&&(saved.push(m),m.envMap=null,m.needsUpdate=!0)});
for(const[l]of lights){if(l===Mi){l.intensity=a.sun;l.color.setRGB(...a.color);l.position.set(...a.dir).setLength(420)}else l.intensity=0}
lab.hidden=back.hidden=!1}
const load=async f=>{if(!f)return;note.textContent="جارٍ التحميل…";await new Promise(r=>setTimeout(r,30));
try{if(/\.hdr$/i.test(f.name)){const i=parseHDR(await f.arrayBuffer()),data=new Uint16Array(i.W*i.H*4);for(let p=0;p<i.W*i.H;p++){for(let c=0;c<3;c++)data[p*4+c]=half(i.rgb[p*3+c]);data[p*4+3]=15360}
const t=new DT(data,i.W,i.H,1023,1016);t.minFilter=t.magFilter=1006;t.flipY=!0;t.generateMipmaps=!1;use(t,analyse(i))}
else{const im=await createImageBitmap(f),cv=document.createElement("canvas");cv.width=Math.min(2048,im.width);cv.height=cv.width/2;const g=cv.getContext("2d");g.drawImage(im,0,0,cv.width,cv.height);const px=g.getImageData(0,0,cv.width,cv.height).data,rgb=new Float32Array(cv.width*cv.height*3);for(let p=0;p<rgb.length/3;p++)for(let c=0;c<3;c++)rgb[p*3+c]=Math.pow(px[p*4+c]/255,2.2);
const t=new es(cv);t.colorSpace=Ge;use(t,analyse({rgb,W:cv.width,H:cv.height}))}note.textContent=f.name}catch(e){note.textContent="تعذّر التحميل: "+e.message}file.value=""};file.onchange=()=>load(file.files[0]);range.value=window.CONFIG.skyIntensity||1;bar.style.display="none";window.CONFIG.sky&&fetch(window.CONFIG.sky).then(r=>r.ok&&r.blob()).then(b=>b&&load(new File([b],"sky.hdr")));
open.onclick=()=>file.click();range.oninput=()=>apply(+range.value);
back.onclick=()=>{note.textContent="";tn.background=tn.environment=null;tn.environmentIntensity=tn.backgroundIntensity=1;sky&&(sky.visible=!0);[tn.fog.near,tn.fog.far]=fog;saved.forEach(m=>{m.envMap=Mr;m.needsUpdate=!0});saved=[];for(const[l,i,c,p]of lights){l.intensity=i;l.color.copy(c);l.position.copy(p)}tex&&tex.dispose();tex=null;range.value=1;lab.hidden=back.hidden=!0;note.textContent=""}}
;;Object.assign(su,{"C":{"A":["A-307",174,2,3,2,"1+2"],"B":["A-306",99,1,1,1,"1+1"],"C":["A-305",103,1,1,1,"1+1"],"D":["A-304",174,2,3,2,"1+2"],"E":["A-301",210,3,3,2,"3+1"],"F":["A-302",150,2,3,1,"1+2"],"G":["A-303",201,3,3,2,"1+3"]},"D":{"A":["A-407",177,2,3,2,"1+2"],"B":["A-406",103,1,1,1,"1+1"],"C":["A-405",99,1,1,1,"1+1"],"D":["A-404",177,2,3,2,"1+2"],"E":["A-401",198,3,3,2,"1+3"],"F":["A-402",150,2,3,1,"1+2"],"G":["A-403",198,3,3,2,"1+3"]}});Object.assign(tu.size,{"A-301":[849,1121],"A-302":[950,914],"A-303":[810,1072],"A-304":[731,1115],"A-305":[665,921],"A-306":[698,914],"A-307":[686,1045],"A-401":[770,1074],"A-402":[875,840],"A-403":[793,1107],"A-404":[799,1140],"A-405":[701,915],"A-406":[682,945],"A-407":[775,1114]});Object.assign(tu.walls,{"A-301":[[46,1,110,31],[158,1,344,23],[509,1,158,15],[669,1,12,256],[681,40,84,13],[767,40,16,217],[464,242,29,161],[627,242,42,15],[681,242,16,15],[757,242,8,14],[767,257,14,12],[147,284,12,94],[47,292,46,46],[160,320,302,14],[766,338,15,66],[578,346,11,79],[590,373,174,15],[782,389,66,15],[766,404,11,27],[831,404,15,27],[764,463,14,42],[831,463,15,143],[482,471,12,100],[578,486,12,58],[495,491,10,11],[564,491,14,14],[590,491,174,14],[778,491,8,14],[812,491,19,14],[47,534,112,44],[159,535,27,43],[187,551,294,12],[141,580,18,95],[578,598,11,165],[592,606,65,12],[659,607,188,32],[481,633,13,128],[832,640,15,379],[592,743,67,14],[740,743,90,14],[659,744,23,13],[148,762,344,29],[578,827,12,41],[481,861,12,18],[450,868,30,11],[494,868,84,11],[579,868,11,72],[450,879,13,98],[147,964,53,52],[417,978,45,141],[464,1005,135,18]],"A-302":[[1,2,278,18],[368,2,581,17],[368,19,8,7],[404,19,14,10],[657,19,12,31],[745,19,15,30],[932,19,16,31],[2,20,17,32],[255,20,17,118],[2,89,17,167],[656,90,13,47],[745,90,15,319],[932,90,16,167],[404,99,14,77],[364,123,40,14],[418,123,101,14],[521,123,37,172],[559,123,97,14],[669,123,19,14],[721,123,24,14],[396,137,8,158],[404,176,12,22],[404,198,11,20],[404,218,10,22],[404,240,9,23],[760,245,9,12],[837,245,94,12],[1,258,19,37],[932,259,17,37],[404,263,8,32],[254,281,19,128],[364,281,32,14],[412,281,19,14],[496,281,24,14],[559,281,8,13],[634,281,111,14],[3,297,17,445],[932,298,15,442],[273,394,275,15],[624,394,35,15],[736,394,9,15],[364,409,15,331],[634,409,14,331],[94,693,53,165],[806,693,53,165],[448,805,55,54]],"A-303":[[332,0,324,22],[723,0,42,30],[158,1,13,244],[657,1,18,29],[678,1,8,8],[171,2,159,13],[61,38,17,207],[80,38,78,12],[142,230,16,15],[171,230,40,15],[337,230,31,155],[78,231,7,13],[63,245,15,12],[660,272,9,89],[721,278,44,44],[370,307,290,11],[62,324,17,62],[245,333,11,72],[79,357,166,14],[0,372,62,14],[1,386,13,25],[67,386,12,24],[2,442,12,138],[67,442,11,40],[338,451,10,94],[245,465,11,54],[80,469,164,13],[258,469,12,13],[16,471,16,11],[328,471,9,11],[632,511,133,43],[348,527,282,11],[245,572,11,158],[182,581,63,11],[2,582,178,30],[338,606,10,123],[2,613,12,361],[14,712,89,12],[156,712,89,12],[338,730,331,27],[245,791,11,109],[338,824,11,19],[257,831,80,12],[349,831,30,12],[366,843,13,93],[616,921,51,53],[367,937,43,133],[235,963,130,15]],"A-304":[[317,2,44,138],[89,97,82,16],[307,100,9,11],[363,101,209,11],[574,102,55,54],[90,113,14,617],[109,232,128,13],[224,245,13,8],[223,310,13,213],[618,311,10,50],[309,333,9,11],[319,333,298,28],[119,362,50,12],[617,362,12,85],[104,363,15,11],[161,412,62,13],[319,430,12,215],[104,457,65,12],[591,541,137,46],[331,557,258,12],[227,584,10,25],[104,588,122,14],[237,588,13,13],[311,588,8,12],[617,588,12,31],[224,665,13,65],[104,686,119,13],[1,714,35,16],[37,714,52,16],[319,715,32,159],[2,730,17,12],[618,740,10,89],[685,782,44,44],[353,783,264,12],[4,821,15,252],[19,860,7,13],[85,861,72,13],[102,874,13,240],[21,1063,81,10],[620,1081,63,7],[685,1082,31,32],[620,1088,16,26],[717,1088,11,26],[281,1090,334,24],[648,1092,10,7],[120,1099,159,13]],"A-305":[[1,54,36,54],[340,55,52,165],[629,168,36,17],[1,171,40,14],[69,176,17,7],[110,176,10,9],[127,176,11,8],[2,185,18,250],[647,185,16,734],[340,222,14,438],[366,239,7,15],[1,436,30,240],[355,517,90,12],[432,529,13,10],[429,613,16,56],[445,622,202,38],[2,678,17,162],[429,733,13,73],[266,772,47,12],[444,783,149,13],[266,784,14,135],[630,784,17,12],[569,796,13,35],[20,824,50,16],[54,840,16,79],[570,865,11,54],[429,874,16,45],[1,901,53,18],[70,901,196,18],[280,901,39,18],[416,901,13,18],[446,901,123,18],[582,901,65,18]],"A-306":[[655,2,42,57],[285,4,57,173],[0,122,33,18],[657,125,40,15],[371,130,14,8],[360,131,11,9],[2,140,16,772],[677,140,19,262],[328,179,14,461],[665,404,32,253],[232,489,96,13],[232,502,12,11],[231,589,17,61],[21,600,208,40],[678,659,18,170],[232,717,16,76],[372,757,48,13],[75,770,157,13],[404,770,16,142],[19,771,18,12],[86,783,14,37],[626,812,51,17],[626,829,16,83],[86,857,13,55],[231,865,16,46],[18,893,68,19],[99,893,132,18],[247,893,14,18],[363,894,41,18],[422,894,203,18],[642,894,55,18]],"A-307":[[348,2,41,111],[391,91,7,13],[526,91,77,13],[150,94,196,10],[101,95,14,48],[119,95,8,34],[127,96,15,7],[590,104,12,579],[127,107,11,8],[352,113,37,17],[97,147,11,15],[464,218,126,11],[464,229,12,8],[464,290,12,200],[96,293,12,18],[110,311,277,27],[97,312,13,26],[389,312,8,10],[530,338,59,12],[97,339,11,80],[477,386,63,11],[377,403,11,201],[529,428,60,11],[2,507,132,42],[136,522,240,11],[466,546,9,25],[97,551,11,29],[388,551,9,11],[453,551,12,11],[476,551,114,11],[466,622,10,61],[478,641,110,14],[602,669,84,15],[359,670,28,150],[669,684,16,11],[97,692,11,87],[2,732,43,42],[108,733,249,13],[541,806,65,13],[662,806,24,12],[669,818,17,188],[580,819,11,225],[591,996,78,10],[19,1016,86,28],[106,1021,319,23],[3,1024,12,20],[428,1029,152,13]],"A-401":[[2,1,105,31],[109,1,329,23],[598,1,11,245],[441,3,157,13],[610,39,80,12],[691,39,16,219],[402,232,27,155],[558,232,40,14],[609,232,16,14],[98,273,12,89],[2,278,42,43],[111,307,289,13],[690,325,16,62],[511,333,11,74],[522,357,168,15],[706,373,63,14],[690,387,12,26],[754,387,14,26],[691,444,11,40],[754,444,14,136],[419,453,12,94],[511,466,12,55],[432,471,9,10],[498,471,13,13],[523,471,167,13],[703,471,8,12],[735,471,18,13],[2,512,97,42],[101,512,9,42],[110,513,25,41],[137,528,281,12],[92,556,18,91],[511,575,11,157],[523,582,64,12],[589,582,179,30],[418,607,13,122],[754,614,15,362],[524,712,87,13],[667,712,86,13],[99,731,330,27],[513,792,10,109],[418,825,11,17],[389,832,27,10],[431,832,80,10],[389,842,12,93],[99,924,50,49],[357,937,43,135],[402,963,130,17]],"A-402":[[340,1,534,16],[1,2,256,15],[340,17,7,7],[372,17,13,9],[605,17,12,28],[687,17,13,28],[858,17,15,28],[2,18,16,29],[235,18,16,108],[2,81,16,155],[604,82,13,44],[687,82,13,294],[858,82,15,154],[372,91,13,77],[335,113,36,13],[386,113,93,13],[480,113,34,158],[515,113,89,13],[618,113,16,13],[665,113,21,13],[372,168,11,21],[372,189,10,24],[372,213,9,23],[700,225,9,11],[771,225,87,11],[372,236,8,35],[1,237,17,34],[859,238,15,34],[234,258,17,118],[335,258,30,13],[380,258,17,13],[457,258,22,13],[584,258,102,13],[515,259,7,11],[3,273,15,410],[858,274,15,407],[252,363,253,13],[575,363,33,13],[678,363,8,13],[335,376,14,305],[584,376,13,305],[87,638,48,152],[743,638,49,152],[411,741,51,49]],"A-403":[[164,1,14,253],[343,1,335,23],[679,1,19,31],[747,1,44,31],[178,2,163,14],[699,2,10,7],[698,25,48,7],[64,40,17,213],[83,40,81,13],[147,238,17,16],[178,238,41,16],[348,238,33,160],[81,240,8,13],[66,253,15,13],[682,281,9,51],[748,286,43,45],[382,318,299,10],[682,333,7,40],[64,335,18,64],[254,344,11,75],[82,369,171,15],[1,385,63,14],[2,399,13,26],[70,399,12,25],[2,457,12,142],[70,459,12,39],[349,467,11,96],[253,481,12,56],[17,485,17,13],[83,485,169,13],[267,485,13,13],[62,486,8,12],[339,487,10,11],[653,528,138,44],[360,545,291,11],[253,592,13,162],[2,601,185,31],[188,601,65,11],[349,627,11,126],[2,634,13,372],[16,736,91,12],[162,736,91,12],[350,754,341,29],[254,817,11,113],[349,851,11,20],[266,859,83,12],[361,859,31,12],[379,871,13,96],[636,952,54,54],[380,968,44,138],[245,995,133,16]],"A-404":[[326,0,46,134],[90,91,86,15],[317,94,7,12],[373,95,216,11],[591,95,56,57],[92,106,14,637],[108,230,135,13],[229,243,14,9],[229,310,13,220],[635,313,13,50],[317,334,9,12],[328,334,307,29],[136,364,37,12],[635,364,13,88],[106,365,30,11],[166,414,61,14],[328,434,12,222],[106,462,67,12],[608,549,142,47],[340,565,266,13],[233,593,10,26],[106,597,126,13],[243,597,14,13],[320,597,8,13],[635,598,13,32],[230,676,13,67],[106,698,123,14],[1,727,22,16],[24,727,12,16],[37,727,52,16],[328,728,32,164],[1,743,17,13],[636,754,11,92],[706,797,44,46],[362,799,273,12],[3,837,15,260],[18,878,8,13],[86,879,74,13],[104,892,14,247],[20,1087,84,10],[638,1106,66,7],[706,1106,44,33],[638,1113,17,26],[288,1115,346,24],[667,1118,10,7],[684,1118,8,7],[656,1123,10,11],[118,1124,169,14]],"A-405":[[1,2,42,53],[359,2,54,174],[1,57,42,82],[663,121,37,18],[73,130,18,7],[93,130,7,7],[136,130,9,8],[116,132,11,7],[3,140,18,262],[682,140,16,772],[359,178,14,462],[386,199,8,12],[1,404,32,253],[374,488,95,13],[455,501,14,11],[452,590,18,59],[470,600,211,39],[4,658,16,171],[452,717,15,76],[281,757,50,13],[468,769,157,14],[281,770,15,142],[664,770,17,13],[600,783,13,37],[22,812,52,17],[58,829,16,83],[600,856,13,56],[452,864,17,48],[1,893,57,19],[75,893,205,19],[296,893,41,19],[439,893,13,19],[470,893,130,19],[614,893,67,19]],"A-406":[[642,55,40,52],[278,57,56,169],[642,109,40,80],[1,172,32,17],[350,180,11,8],[370,180,9,7],[2,189,17,754],[661,189,19,256],[321,228,13,449],[651,447,31,247],[227,530,93,12],[227,542,13,11],[226,628,17,59],[21,639,203,39],[662,696,17,166],[228,752,15,75],[364,791,46,13],[74,804,153,13],[395,804,15,139],[20,805,17,12],[85,817,13,36],[611,845,51,17],[611,862,15,81],[85,889,12,54],[227,896,15,46],[356,923,37,20],[412,923,197,20],[628,923,53,20],[19,924,66,19],[97,924,129,18],[242,924,14,17]],"A-407":[[415,2,44,124],[605,97,81,14],[460,99,9,12],[204,100,208,12],[147,101,35,37],[183,101,10,9],[671,111,15,618],[183,115,7,11],[418,126,39,13],[146,157,12,16],[538,233,133,12],[538,245,13,8],[538,310,13,213],[146,312,12,19],[147,333,310,28],[458,333,9,11],[531,333,7,11],[147,362,11,85],[608,363,63,11],[552,412,67,13],[445,430,12,214],[608,457,63,12],[46,541,141,46],[188,557,257,12],[539,585,12,24],[147,588,11,31],[458,588,9,12],[525,588,14,12],[551,588,120,12],[538,665,13,64],[552,686,119,13],[687,714,51,16],[739,714,35,16],[426,715,30,160],[757,730,17,12],[147,739,12,92],[46,781,45,45],[159,782,9,14],[332,782,17,14],[350,782,7,14],[358,782,22,14],[168,783,164,13],[380,783,44,13],[749,860,25,13],[620,861,70,13],[757,873,17,200],[662,875,11,238],[674,1063,83,11],[46,1084,109,29],[157,1090,340,24],[500,1099,161,14]]});;{const c=window.CONFIG.water||{},m=_i.water,n=(v,d)=>v===void 0?d:+v;
/^#[0-9a-f]{6}$/i.test(c.color||"")&&m.color.set(c.color);m.roughness=n(c.roughness,.08);m.opacity=n(c.opacity,1);m.transparent=m.opacity<1;
const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d"),im=g.createImageData(128,128),k=2*Math.PI/128;
for(let y=0;y<128;y++)for(let x=0;x<128;x++){const i=(y*128+x)*4,dx=Math.cos(k*(3*x+2*y))+.6*Math.cos(k*(5*x-4*y)),dy=Math.cos(k*(3*x+2*y))*.7-.6*Math.cos(k*(5*x-4*y));im.data.set([128+dx*55,128+dy*55,230,255],i)}
g.putImageData(im,0,0);const t=new es(cv);t.wrapS=t.wrapT=1e3;t.repeat.set(3,2);m.normalMap=t;const w=n(c.wave,.4),v=n(c.speed,1);m.normalScale.set(w,w);m.needsUpdate=!0;
const step=ms=>{t.offset.set(ms*3e-5*v,ms*2e-5*v);requestAnimationFrame(step)};requestAnimationFrame(step)};;{const M=window.CONFIG.map||{},mat=c=>he({color:c,roughness:.85,side:2}),box=new $e(1,1,1),piers=[];
const strip=(a,b,w,y1,y2,m)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*w/2,nz=dx/l*w/2,g=new Cn(1,1),p=g.attributes.position;p.setXYZ(0,a[0]+nx,y1,a[1]+nz);p.setXYZ(1,b[0]+nx,y2,b[1]+nz);p.setXYZ(2,a[0]-nx,y1,a[1]-nz);p.setXYZ(3,b[0]-nx,y2,b[1]-nz);g.computeVertexNormals();const o=new ne(g,m);o.receiveShadow=o.castShadow=!0;o.frustumCulled=!1;tn.add(o)};
const road=mat(0x3b3e42),line=mat(0xf1ead8);
const norm=r=>{if(r.pts.every(p=>p[2]!==undefined))return r;if(r.bridge&&r.pts.length===2){const[a,b]=r.pts;r.pts.splice(1,0,[(a[0]+b[0])/2,(a[1]+b[1])/2])}r.pts.forEach((p,i)=>p[2]===undefined&&(p[2]=r.bridge&&i&&i<r.pts.length-1?+r.h||12:0));return r};
const curve=P=>{const o=[],at=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++){const n=Math.max(4,Math.ceil(Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1])/6));for(let j=i?1:0;j<=n;j++){const t=j/n,f=k=>{const a=at(i-1)[k]||0,b=at(i)[k]||0,c=at(i+1)[k]||0,d=at(i+2)[k]||0;return.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)};o.push([f(0),f(1),Math.max(0,f(2)),i])}}return o};
const band=(S,off,w,lift,m)=>{const n=S.length-1,g=new Cn(1,1,n,1),p=g.attributes.position;S.forEach((s,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(n,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l,y=s[2]+.6+lift;p.setXYZ(i,s[0]+nx*(off+w/2),y,s[1]+nz*(off+w/2));p.setXYZ(i+n+1,s[0]+nx*(off-w/2),y,s[1]+nz*(off-w/2))});g.computeVertexNormals();const o=new ne(g,m);o.receiveShadow=o.castShadow=!0;o.frustumCulled=!1;tn.add(o)};
const walk=mat(0xc9c2b4),curb=mat(0xf0ece2),deck=mat(0xd8cdb8),steel=mat(0x2c3338),glow=he({color:0xfff1c4,emissive:0xffd27a,emissiveIntensity:2.2}),pool=he({color:0x000000,emissive:0xffc766,emissiveIntensity:.5,transparent:!0,opacity:.22,depthWrite:!1}),poles=[],arms=[],heads=[],pools=[];
for(const r of(M.hideBridges?[]:[{"bridge":true,"w":13,"pts":[[263.0,443.8,0],[246.0,351.3,9],[225.9,247.9,9],[238.6,133.3,9],[270.6,62.1,9],[289.0,14.0,0]]},{"bridge":true,"w":12,"pts":[[246.5,365.8,0],[227.9,218.0,13],[229.2,93.9,13],[181.5,-8.9,13],[83.9,-82.3,13],[-33.7,-136.5,13],[-139.1,-166.0,13],[-225.0,-187.0,0]]},{"bridge":true,"w":14,"pts":[[-273.9,-209.3,0],[-164.2,-180.5,8],[-25.9,-144.4,8],[95.1,-126.2,0]]},{"bridge":true,"w":8,"pts":[[221.5,-40.1,0],[232.6,32.1,6],[246.7,103.5,6],[232.2,184.1,0]]}]).concat(M.roads||[])){if(r.pts.length<2)continue;const S=curve(norm(r).pts),w=+r.w||12,side=r.walk===!1?0:Math.max(3,w*.28),edge=w/2+side;
band(S,0,w,0,road);band(S,0,.45,.08,line);for(const k of[-1,1]){band(S,k*(w/2-.9),.35,.08,line);side&&(band(S,k*(w/2+side/2),side,.35,walk),band(S,k*(w/2+.25),.5,.5,curb),band(S,k*edge,.35,.45,curb))}
if(r.bridge){band(S,0,2*edge,-1.2,deck);for(const k of[-1,1]){band(S,k*(edge+.3),.6,1.9,steel);band(S,k*(edge+.3),.9,.4,deck)}}
let run=0,next=8,n=0;S.forEach((s,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],ry=Math.atan2(b[0]-a[0],b[1]-a[1]),cx=Math.cos(ry),cz=-Math.sin(ry),y=s[2]+.6;run+=i?Math.hypot(s[0]-a[0],s[1]-a[1]):0;
r.bridge&&i%9===4&&s[2]>4&&piers.push([s[0],s[2]/2,s[1],3,s[2]-1,3,ry]);
if(run<next||r.lamps===!1)return;next+=34;const k=n++%2?1:-1,o=k*(edge-.6),px=s[0]+cx*o,pz=s[1]+cz*o;
poles.push([px,y+5,pz,.45,10,.45,ry]);arms.push([px-cx*k*1.6,y+10,pz-cz*k*1.6,3.4,.28,.28,ry]);heads.push([px-cx*k*3.2,y+9.8,pz-cz*k*3.2,1.5,.5,.9,ry]);pools.push([px-cx*k*3.2,y+.15,pz-cz*k*3.2,5.5,.05,5.5,0])})}
fn(box,steel,poles,!0);fn(box,steel,arms);fn(box,glow,heads);fn(new ci(1,1,1,20),pool,pools);
piers.length&&fn(box,mat(0xd8cdb8),piers,!0);
const lots=[[],[],[]];(M.city||[]).forEach((c,k)=>{let s=k*977+13;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<Math.min(400,+c.n||60);i++){const a=R()*6.283,d=Math.sqrt(R())*(+c.r||80),x=c.x+Math.cos(a)*d,z=c.z+Math.sin(a)*d,h=5+R()*R()*22;x>-215&&x<250&&z>-215&&z<385||lots[i%3].push([x,h/2,z,7+R()*9,h,7+R()*9,R()*.5])}});
[0xd9c8a9,0xeee6d8,0xbfa17c].forEach((c,i)=>lots[i].length&&fn(box,mat(c),lots[i],!0));
const tags=(M.pins||[]).map(p=>{const stem=new ne(box,mat(0xd9b46a));stem.scale.set(1.2,40,1.2);stem.position.set(p.x,20,p.z);tn.add(stem);const e=document.createElement("div");e.textContent="📍 "+p.name;e.dir="rtl";e.style.cssText="position:absolute;z-index:4;transform:translate(-50%,-100%);background:rgba(10,20,18,.85);color:#fff;padding:4px 10px;border-radius:99px;font:13px system-ui;white-space:nowrap;pointer-events:none";De("#stage").appendChild(e);return[e,p]});
const v=new I,tick=()=>{for(const[e,p]of tags){v.set(p.x,42,p.z).project(we);e.style.display=v.z<1?"":"none";e.style.left=(v.x+1)*50+"%";e.style.top=(1-v.y)*50+"%"}requestAnimationFrame(tick)};tags.length&&tick()}
;document.body.classList.add("sitemode");mu(0);pu();P6();Ms(!0);new ResizeObserver(pu).observe(Vi);requestAnimationFrame(Mp);document.body.classList.add("ready");window.__dbg={openFloor:qo,setHover:jn,focusUnit:xu,goView:vs,turn:_u,spin:Ms,look:(i,t)=>{ye.minPolarAngle=0,ye.maxPolarAngle=Math.PI,we.position.set(...i),ye.target.set(...t)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
