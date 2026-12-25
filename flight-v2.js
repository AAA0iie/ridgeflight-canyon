(()=>{var Oh=i=>new Promise(e=>setTimeout(e,i));async function Vs(i,e="auto"){for(let t=0;t<3;t++){let n=new AbortController,s=setTimeout(()=>n.abort(),e==="low"?4e4:15e3);try{let o=await fetch(i,{signal:n.signal,cache:t?"reload":"force-cache",priority:e});if(!o.ok||o.headers.get("content-type")?.includes("text/html"))throw Error("HTTP "+o.status);return await o.blob()}catch{if(t===2)throw Error("\u7F51\u7EDC\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002");await Oh(250*(t+1))}finally{clearTimeout(s)}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kl=0,_a=1,Ol=2;var wa=1,Gl=2,pn=3,Bn=0,Et=1,vt=2,Dn=0,hi=1,Ea=2,ba=3,Ia=4,Vl=5,qn=100,Hl=101,Wl=102,ql=103,Xl=104,Yl=200,Jl=201,Kl=202,Zl=203,ho=204,fo=205,jl=206,$l=207,ec=208,tc=209,nc=210,ic=211,sc=212,oc=213,rc=214,Uo=0,No=1,zo=2,fi=3,Qo=4,ko=5,Oo=6,Go=7,Ca=0,ac=1,lc=2,Pn=0,cc=1,hc=2,fc=3,dc=4,uc=5,pc=6,Ac=7;var Ma=300,_i=301,wi=302,Vo=303,Ho=304,Cs=306,Vt=1e3,Hn=1001,uo=1002,Ut=1003,mc=1004;var Ms=1005;var Pt=1006,Wo=1007;var An=1008,Sa=1008,mn=1009,Ba=1010,Ta=1011,Ji=1012,qo=1013,gn=1014,qt=1015,Ki=1016,Xo=1017,Yo=1018,Zi=1020,Ra=35902,Da=35899,Pa=1021,La=1022,Zt=1023,Hi=1026,ji=1027,Jo=1028,Ko=1029,Ss=1030,Zo=1031;var jo=1033,Bs=33776,Ts=33777,Rs=33778,Ds=33779,$o=35840,er=35841,tr=35842,nr=35843,ir=36196,sr=37492,or=37496,rr=37808,ar=37809,lr=37810,cr=37811,hr=37812,fr=37813,dr=37814,ur=37815,pr=37816,Ar=37817,mr=37818,gr=37819,vr=37820,xr=37821,yr=36492,_r=36494,wr=36495,Er=36283,br=36284,Ir=36285,Cr=36286;var hs=2300,po=2301,co=2302,ma=2400,ga=2401,va=2402;var gc=3200,vc=3201;var xc=0,yc=1,Ln="",Ot="srgb",di="srgb-linear",fs="linear",je="srgb";var ci=7680;var xa=519,_c=512,wc=513,Ec=514,Ps=515,bc=516,Ic=517,Cc=518,Mc=519,Ao=35044,Fa=35048;var Ei="300 es",nn=2e3,ds=2001;var Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xr=Math.PI/180,mo=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Gh(i,e){return(i%e+e)%e}function Yr(i,e,t){return(1-t)*i+t*e}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],u=o[r+0],A=o[r+1],g=o[r+2],_=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=A,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==u||l!==A||f!==g){let p=1-a,h=c*u+l*A+f*g+d*_,b=h>=0?1:-1,m=1-h*h;if(m>Number.EPSILON){let C=Math.sqrt(m),I=Math.atan2(C,h*b);p=Math.sin(p*I)/C,a=Math.sin(a*I)/C}let v=a*b;if(c=c*p+u*v,l=l*p+A*v,f=f*p+g*v,d=d*p+_*v,p===1-a){let C=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=C,l*=C,f*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=o[r],u=o[r+1],A=o[r+2],g=o[r+3];return e[t]=a*g+f*d+c*A-l*u,e[t+1]=c*g+f*u+l*d-a*A,e[t+2]=l*g+f*A+a*u-c*d,e[t+3]=f*g-a*d-c*u-l*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),d=a(o/2),u=c(n/2),A=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=u*f*d+l*A*g,this._y=l*A*d-u*f*g,this._z=l*f*g+u*A*d,this._w=l*f*d-u*A*g;break;case"YXZ":this._x=u*f*d+l*A*g,this._y=l*A*d-u*f*g,this._z=l*f*g-u*A*d,this._w=l*f*d+u*A*g;break;case"ZXY":this._x=u*f*d-l*A*g,this._y=l*A*d+u*f*g,this._z=l*f*g+u*A*d,this._w=l*f*d-u*A*g;break;case"ZYX":this._x=u*f*d-l*A*g,this._y=l*A*d+u*f*g,this._z=l*f*g-u*A*d,this._w=l*f*d+u*A*g;break;case"YZX":this._x=u*f*d+l*A*g,this._y=l*A*d+u*f*g,this._z=l*f*g-u*A*d,this._w=l*f*d-u*A*g;break;case"XZY":this._x=u*f*d-l*A*g,this._y=l*A*d-u*f*g,this._z=l*f*g+u*A*d,this._w=l*f*d+u*A*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=n+a+d;if(u>0){let A=.5/Math.sqrt(u+1);this._w=.25/A,this._x=(f-c)*A,this._y=(o-l)*A,this._z=(r-s)*A}else if(n>a&&n>d){let A=2*Math.sqrt(1+n-a-d);this._w=(f-c)/A,this._x=.25*A,this._y=(s+r)/A,this._z=(o+l)/A}else if(a>d){let A=2*Math.sqrt(1+a-n-d);this._w=(o-l)/A,this._x=(s+r)/A,this._y=.25*A,this._z=(c+f)/A}else{let A=2*Math.sqrt(1+d-n-a);this._w=(r-s)/A,this._x=(o+l)/A,this._y=(c+f)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+r*a+s*l-o*c,this._y=s*f+r*c+o*a-n*l,this._z=o*f+r*l+n*c-s*a,this._w=r*f-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let A=1-t;return this._w=A*r+t*this._w,this._x=A*n+t*this._x,this._y=A*s+t*this._y,this._z=A*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),d=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),f=2*(a*t-o*s),d=2*(o*n-r*t);return this.x=t+c*l+r*d-a*f,this.y=n+c*f+a*l-o*d,this.z=s+c*d+o*f-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jr=new O,_l=new sn,ze=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=o,f[5]=c,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],u=n[2],A=n[5],g=n[8],_=s[0],p=s[3],h=s[6],b=s[1],m=s[4],v=s[7],C=s[2],I=s[5],S=s[8];return o[0]=r*_+a*b+c*C,o[3]=r*p+a*m+c*I,o[6]=r*h+a*v+c*S,o[1]=l*_+f*b+d*C,o[4]=l*p+f*m+d*I,o[7]=l*h+f*v+d*S,o[2]=u*_+A*b+g*C,o[5]=u*p+A*m+g*I,o[8]=u*h+A*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*r*f-t*a*l-n*o*f+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=f*r-a*l,u=a*c-f*o,A=l*o-r*c,g=t*d+n*u+s*A;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-f*n)*_,e[2]=(a*n-s*r)*_,e[3]=u*_,e[4]=(f*t-s*c)*_,e[5]=(s*o-a*t)*_,e[6]=A*_,e[7]=(n*c-l*t)*_,e[8]=(r*t-n*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kr=new ze;function Ua(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sc(){let i=us("canvas");return i.style.display="block",i}var wl={};function Wi(i){i in wl||(wl[i]=!0,console.warn(i))}function Bc(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var El=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===je&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===je&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Wi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Wi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:e,whitePoint:n,transfer:fs,toXYZ:El,fromXYZ:bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:je,toXYZ:El,fromXYZ:bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var qe=Vh();function Sn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ti,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ti===void 0&&(Ti=us("canvas")),Ti.width=e.width,Ti.height=e.height;let s=Ti.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Sn(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sn(t[n]/255)*255):t[n]=Sn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hh=0,qi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Zr(s[r].image)):o.push(Zr(s[r]))}else o=Zr(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function Zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wh=0,jr=new O,Bt=class i extends Tn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,o=Pt,r=An,a=Zt,c=mn,l=i.DEFAULT_ANISOTROPY,f=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Wn(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ma)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Ma;Bt.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],A=c[5],g=c[9],_=c[2],p=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+A+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(l+1)/2,v=(A+1)/2,C=(h+1)/2,I=(f+u)/4,S=(d+_)/4,D=(g+p)/4;return m>v&&m>C?m<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(m),s=I/n,o=S/n):v>C?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=I/s,o=D/s):C<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),n=S/o,s=D/o),this.set(n,s,o,t),this}let b=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-_)/b,this.z=(u-f)/b,this.w=Math.acos((l+A+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},o=new Bt(s);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gt=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,$t):$t.fromBufferAttribute(o,r),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Ws.subVectors(this.max,ss),Ri.subVectors(e.a,ss),Di.subVectors(e.b,ss),Pi.subVectors(e.c,ss),Nn.subVectors(Di,Ri),zn.subVectors(Pi,Di),oi.subVectors(Ri,Pi);let t=[0,-Nn.z,Nn.y,0,-zn.z,zn.y,0,-oi.z,oi.y,Nn.z,0,-Nn.x,zn.z,0,-zn.x,oi.z,0,-oi.x,-Nn.y,Nn.x,0,-zn.y,zn.x,0,-oi.y,oi.x,0];return!$r(t,Ri,Di,Pi,Ws)||(t=[1,0,0,0,1,0,0,0,1],!$r(t,Ri,Di,Pi,Ws))?!1:(qs.crossVectors(Nn,zn),t=[qs.x,qs.y,qs.z],$r(t,Ri,Di,Pi,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},En=[new O,new O,new O,new O,new O,new O,new O,new O],$t=new O,Hs=new fn,Ri=new O,Di=new O,Pi=new O,Nn=new O,zn=new O,oi=new O,ss=new O,Ws=new O,qs=new O,ri=new O;function $r(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ri.fromArray(i,o);let a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=e.dot(ri),l=t.dot(ri),f=n.dot(ri);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var qh=new fn,os=new O,ea=new O,Xn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qh.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ea)),this.expandByPoint(os.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bn=new O,ta=new O,Xs=new O,Qn=new O,na=new O,Ys=new O,ia=new O,yo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ta.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(ta);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Xs),a=Qn.dot(this.direction),c=-Qn.dot(Xs),l=Qn.lengthSq(),f=Math.abs(1-r*r),d,u,A,g;if(f>0)if(d=r*c-a,u=r*a-c,g=o*f,d>=0)if(u>=-g)if(u<=g){let _=1/f;d*=_,u*=_,A=d*(d+r*u+2*a)+u*(r*d+u+2*c)+l}else u=o,d=Math.max(0,-(r*u+a)),A=-d*d+u*(u+2*c)+l;else u=-o,d=Math.max(0,-(r*u+a)),A=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-c),o),A=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-o,-c),o),A=u*(u+2*c)+l):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-c),o),A=-d*d+u*(u+2*c)+l);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),A=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ta).addScaledVector(Xs,u),A}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(o=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(o=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,s,o){na.subVectors(t,e),Ys.subVectors(n,e),ia.crossVectors(na,Ys);let r=this.direction.dot(ia),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Qn.subVectors(this.origin,e);let c=a*this.direction.dot(Ys.crossVectors(Qn,Ys));if(c<0)return null;let l=a*this.direction.dot(na.cross(Qn));if(l<0||c+l>r)return null;let f=-a*Qn.dot(ia);return f<0?null:this.at(f/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,s,o,r,a,c,l,f,d,u,A,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,f,d,u,A,g,_,p)}set(e,t,n,s,o,r,a,c,l,f,d,u,A,g,_,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=A,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Li.setFromMatrixColumn(e,0).length(),o=1/Li.setFromMatrixColumn(e,1).length(),r=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let u=r*f,A=r*d,g=a*f,_=a*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=A+g*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=g+A*l,t[10]=r*c}else if(e.order==="YXZ"){let u=c*f,A=c*d,g=l*f,_=l*d;t[0]=u+_*a,t[4]=g*a-A,t[8]=r*l,t[1]=r*d,t[5]=r*f,t[9]=-a,t[2]=A*a-g,t[6]=_+u*a,t[10]=r*c}else if(e.order==="ZXY"){let u=c*f,A=c*d,g=l*f,_=l*d;t[0]=u-_*a,t[4]=-r*d,t[8]=g+A*a,t[1]=A+g*a,t[5]=r*f,t[9]=_-u*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let u=r*f,A=r*d,g=a*f,_=a*d;t[0]=c*f,t[4]=g*l-A,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=A*l-g,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let u=r*c,A=r*l,g=a*c,_=a*l;t[0]=c*f,t[4]=_-u*d,t[8]=g*d+A,t[1]=d,t[5]=r*f,t[9]=-a*f,t[2]=-l*f,t[6]=A*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=r*c,A=r*l,g=a*c,_=a*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+_,t[5]=r*f,t[9]=A*d-g,t[2]=g*d-A,t[6]=a*f,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xh,e,Yh)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),kn.crossVectors(n,Qt),kn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),kn.crossVectors(n,Qt)),kn.normalize(),Js.crossVectors(Qt,kn),s[0]=kn.x,s[4]=Js.x,s[8]=Qt.x,s[1]=kn.y,s[5]=Js.y,s[9]=Qt.y,s[2]=kn.z,s[6]=Js.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],u=n[9],A=n[13],g=n[2],_=n[6],p=n[10],h=n[14],b=n[3],m=n[7],v=n[11],C=n[15],I=s[0],S=s[4],D=s[8],w=s[12],x=s[1],B=s[5],P=s[9],N=s[13],F=s[2],G=s[6],H=s[10],K=s[14],k=s[3],Z=s[7],j=s[11],oe=s[15];return o[0]=r*I+a*x+c*F+l*k,o[4]=r*S+a*B+c*G+l*Z,o[8]=r*D+a*P+c*H+l*j,o[12]=r*w+a*N+c*K+l*oe,o[1]=f*I+d*x+u*F+A*k,o[5]=f*S+d*B+u*G+A*Z,o[9]=f*D+d*P+u*H+A*j,o[13]=f*w+d*N+u*K+A*oe,o[2]=g*I+_*x+p*F+h*k,o[6]=g*S+_*B+p*G+h*Z,o[10]=g*D+_*P+p*H+h*j,o[14]=g*w+_*N+p*K+h*oe,o[3]=b*I+m*x+v*F+C*k,o[7]=b*S+m*B+v*G+C*Z,o[11]=b*D+m*P+v*H+C*j,o[15]=b*w+m*N+v*K+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],A=e[14],g=e[3],_=e[7],p=e[11],h=e[15];return g*(+o*c*d-s*l*d-o*a*u+n*l*u+s*a*A-n*c*A)+_*(+t*c*A-t*l*u+o*r*u-s*r*A+s*l*f-o*c*f)+p*(+t*l*d-t*a*A-o*r*d+n*r*A+o*a*f-n*l*f)+h*(-s*a*f-t*c*d+t*a*u+s*r*d-n*r*u+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],A=e[11],g=e[12],_=e[13],p=e[14],h=e[15],b=d*p*l-_*u*l+_*c*A-a*p*A-d*c*h+a*u*h,m=g*u*l-f*p*l-g*c*A+r*p*A+f*c*h-r*u*h,v=f*_*l-g*d*l+g*a*A-r*_*A-f*a*h+r*d*h,C=g*d*c-f*_*c-g*a*u+r*_*u+f*a*p-r*d*p,I=t*b+n*m+s*v+o*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/I;return e[0]=b*S,e[1]=(_*u*o-d*p*o-_*s*A+n*p*A+d*s*h-n*u*h)*S,e[2]=(a*p*o-_*c*o+_*s*l-n*p*l-a*s*h+n*c*h)*S,e[3]=(d*c*o-a*u*o-d*s*l+n*u*l+a*s*A-n*c*A)*S,e[4]=m*S,e[5]=(f*p*o-g*u*o+g*s*A-t*p*A-f*s*h+t*u*h)*S,e[6]=(g*c*o-r*p*o-g*s*l+t*p*l+r*s*h-t*c*h)*S,e[7]=(r*u*o-f*c*o+f*s*l-t*u*l-r*s*A+t*c*A)*S,e[8]=v*S,e[9]=(g*d*o-f*_*o-g*n*A+t*_*A+f*n*h-t*d*h)*S,e[10]=(r*_*o-g*a*o+g*n*l-t*_*l-r*n*h+t*a*h)*S,e[11]=(f*a*o-r*d*o-f*n*l+t*d*l+r*n*A-t*a*A)*S,e[12]=C*S,e[13]=(f*_*s-g*d*s+g*n*u-t*_*u-f*n*p+t*d*p)*S,e[14]=(g*a*s-r*_*s-g*n*c+t*_*c+r*n*p-t*a*p)*S,e[15]=(r*d*s-f*a*s+f*n*c-t*d*c-r*n*u+t*a*u)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,f=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*r,0,l*c-s*a,f*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,f=r+r,d=a+a,u=o*l,A=o*f,g=o*d,_=r*f,p=r*d,h=a*d,b=c*l,m=c*f,v=c*d,C=n.x,I=n.y,S=n.z;return s[0]=(1-(_+h))*C,s[1]=(A+v)*C,s[2]=(g-m)*C,s[3]=0,s[4]=(A-v)*I,s[5]=(1-(u+h))*I,s[6]=(p+b)*I,s[7]=0,s[8]=(g+m)*S,s[9]=(p-b)*S,s[10]=(1-(u+_))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=Li.set(s[0],s[1],s[2]).length(),r=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);let l=1/o,f=1/r,d=1/a;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=f,en.elements[5]*=f,en.elements[6]*=f,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,t.setFromRotationMatrix(en),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=nn,c=!1){let l=this.elements,f=2*o/(t-e),d=2*o/(n-s),u=(t+e)/(t-e),A=(n+s)/(n-s),g,_;if(c)g=o/(r-o),_=r*o/(r-o);else if(a===nn)g=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===ds)g=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=A,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=nn,c=!1){let l=this.elements,f=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),A=-(n+s)/(n-s),g,_;if(c)g=1/(r-o),_=r/(r-o);else if(a===nn)g=-2/(r-o),_=-(r+o)/(r-o);else if(a===ds)g=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=A,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Li=new O,en=new rt,Xh=new O(0,0,0),Yh=new O(1,1,1),kn=new O,Js=new O,Qt=new O,Il=new rt,Cl=new sn,dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],A=s[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,A),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,A),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,A),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-He(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,A),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Il.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Il,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jh=0,Ml=new O,Fi=new sn,In=new rt,Ks=new O,rs=new O,Kh=new O,Zh=new sn,Sl=new O(1,0,0),Bl=new O(0,1,0),Tl=new O(0,0,1),Rl={type:"added"},jh={type:"removed"},Ui={type:"childadded",child:null},sa={type:"childremoved",child:null},Kt=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new dn,n=new sn,s=new O(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ze}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return Ml.copy(e).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ks.copy(e):Ks.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(rs,Ks,this.up):In.lookAt(Ks,rs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(In),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jh),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,Kh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,Zh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),f=r(e.images),d=r(e.shapes),u=r(e.skeletons),A=r(e.animations),g=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),A.length>0&&(n.animations=A),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new O(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new O,Cn=new O,oa=new O,Mn=new O,Ni=new O,zi=new O,Dl=new O,ra=new O,aa=new O,la=new O,ca=new tt,ha=new tt,fa=new tt,Vn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){tn.subVectors(s,t),Cn.subVectors(n,t),oa.subVectors(e,t);let r=tn.dot(tn),a=tn.dot(Cn),c=tn.dot(oa),l=Cn.dot(Cn),f=Cn.dot(oa),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;let u=1/d,A=(l*c-a*f)*u,g=(r*f-a*c)*u;return o.set(1-A-g,g,A)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Mn.x),c.addScaledVector(r,Mn.y),c.addScaledVector(a,Mn.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return ca.setScalar(0),ha.setScalar(0),fa.setScalar(0),ca.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ca,o.x),r.addScaledVector(ha,o.y),r.addScaledVector(fa,o.z),r}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),Cn.subVectors(e,t),tn.cross(Cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),tn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;Ni.subVectors(s,n),zi.subVectors(o,n),ra.subVectors(e,n);let c=Ni.dot(ra),l=zi.dot(ra);if(c<=0&&l<=0)return t.copy(n);aa.subVectors(e,s);let f=Ni.dot(aa),d=zi.dot(aa);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return r=c/(c-f),t.copy(n).addScaledVector(Ni,r);la.subVectors(e,o);let A=Ni.dot(la),g=zi.dot(la);if(g>=0&&A<=g)return t.copy(o);let _=A*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(zi,a);let p=f*g-A*d;if(p<=0&&d-f>=0&&A-g>=0)return Dl.subVectors(o,s),a=(d-f)/(d-f+(A-g)),t.copy(s).addScaledVector(Dl,a);let h=1/(p+_+u);return r=_*h,a=u*h,t.copy(n).addScaledVector(Ni,r).addScaledVector(zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Gh(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=da(r,o,e+1/3),this.g=da(r,o,e),this.b=da(r,o,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Tc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return qe.workingToColorSpace(Mt.copy(this),e),Math.round(He(Mt.r*255,0,255))*65536+Math.round(He(Mt.g*255,0,255))*256+Math.round(He(Mt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Mt.copy(this),t);let n=Mt.r,s=Mt.g,o=Mt.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,f=(a+r)/2;if(a===r)c=0,l=0;else{let d=r-a;switch(l=f<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=Ot){qe.workingToColorSpace(Mt.copy(this),e);let t=Mt.r,n=Mt.g,s=Mt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Zs);let n=Yr(On.h,Zs.h,t),s=Yr(On.s,Zs.s,t),o=Yr(On.l,Zs.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new Je;Je.NAMES=Tc;var $h=0,ui=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=hi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=fo,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new O,js=new We,ef=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array),o=et(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ao&&(e.usage=this.usage),e}};var ms=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gs=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},tf=0,Jt=new rt,ua=new Kt,Qi=new O,kt=new fn,as=new fn,_t=new O,wt=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ua(e)?gs:ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ze().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];kt.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];as.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors(kt.min,as.min),kt.expandByPoint(_t),_t.addVectors(kt.max,as.max),kt.expandByPoint(_t)):(kt.expandByPoint(as.min),kt.expandByPoint(as.max))}kt.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)_t.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)_t.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(e,l),_t.add(Qi)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new O,c[D]=new O;let l=new O,f=new O,d=new O,u=new We,A=new We,g=new We,_=new O,p=new O;function h(D,w,x){l.fromBufferAttribute(n,D),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,x),u.fromBufferAttribute(o,D),A.fromBufferAttribute(o,w),g.fromBufferAttribute(o,x),f.sub(l),d.sub(l),A.sub(u),g.sub(u);let B=1/(A.x*g.y-g.x*A.y);isFinite(B)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(d,-A.y).multiplyScalar(B),p.copy(d).multiplyScalar(A.x).addScaledVector(f,-g.x).multiplyScalar(B),a[D].add(_),a[w].add(_),a[x].add(_),c[D].add(p),c[w].add(p),c[x].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,w=b.length;D<w;++D){let x=b[D],B=x.start,P=x.count;for(let N=B,F=B+P;N<F;N+=3)h(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let m=new O,v=new O,C=new O,I=new O;function S(D){C.fromBufferAttribute(s,D),I.copy(C);let w=a[D];m.copy(w),m.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(I,w);let B=v.dot(c[D])<0?-1:1;r.setXYZW(D,m.x,m.y,m.z,B)}for(let D=0,w=b.length;D<w;++D){let x=b[D],B=x.start,P=x.count;for(let N=B,F=B+P;N<F;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,A=n.count;u<A;u++)n.setXYZ(u,0,0,0);let s=new O,o=new O,r=new O,a=new O,c=new O,l=new O,f=new O,d=new O;if(e)for(let u=0,A=e.count;u<A;u+=3){let g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,p),f.subVectors(r,o),d.subVectors(s,o),f.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,A=t.count;u<A;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),f.subVectors(r,o),d.subVectors(s,o),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,d=a.normalized,u=new l.constructor(c.length*f),A=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?A=c[_]*a.data.stride+a.offset:A=c[_]*f;for(let h=0;h<f;h++)u[g++]=l[A++]}return new mt(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let f=0,d=l.length;f<d;f++){let u=l[f],A=e(u,n);c.push(A)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let A=l[d];f.push(A.toJSON(e.data))}f.length>0&&(s[c]=f,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let o=e.morphAttributes;for(let l in o){let f=[],d=o[l];for(let u=0,A=d.length;u<A;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,f=r.length;l<f;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new rt,ai=new yo,$s=new Xn,Ll=new O,eo=new O,to=new O,no=new O,pa=new O,io=new O,Fl=new O,so=new O,Ye=class extends Kt{constructor(e=new wt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){io.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let f=a[c],d=o[c];f!==0&&(pa.fromBufferAttribute(d,e),r?io.addScaledVector(pa,f):io.addScaledVector(pa.sub(t),f))}t.add(io)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(o),ai.copy(e.ray).recast(e.near),!($s.containsPoint(ai.origin)===!1&&(ai.intersectSphere($s,Ll)===null||ai.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Pl.copy(o).invert(),ai.copy(e.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,f=o.attributes.uv1,d=o.attributes.normal,u=o.groups,A=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let p=u[g],h=r[p.materialIndex],b=Math.max(p.start,A.start),m=Math.min(a.count,Math.min(p.start+p.count,A.start+A.count));for(let v=b,C=m;v<C;v+=3){let I=a.getX(v),S=a.getX(v+1),D=a.getX(v+2);s=oo(this,h,e,n,l,f,d,I,S,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,A.start),_=Math.min(a.count,A.start+A.count);for(let p=g,h=_;p<h;p+=3){let b=a.getX(p),m=a.getX(p+1),v=a.getX(p+2);s=oo(this,r,e,n,l,f,d,b,m,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let p=u[g],h=r[p.materialIndex],b=Math.max(p.start,A.start),m=Math.min(c.count,Math.min(p.start+p.count,A.start+A.count));for(let v=b,C=m;v<C;v+=3){let I=v,S=v+1,D=v+2;s=oo(this,h,e,n,l,f,d,I,S,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,A.start),_=Math.min(c.count,A.start+A.count);for(let p=g,h=_;p<h;p+=3){let b=p,m=p+1,v=p+2;s=oo(this,r,e,n,l,f,d,b,m,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function nf(i,e,t,n,s,o,r,a){let c;if(e.side===Et?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Bn,a),c===null)return null;so.copy(a),so.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(so);return l<t.near||l>t.far?null:{distance:l,point:so.clone(),object:i}}function oo(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,eo),i.getVertexPosition(c,to),i.getVertexPosition(l,no);let f=nf(i,e,t,n,eo,to,no,Fl);if(f){let d=new O;Vn.getBarycoord(Fl,eo,to,no,d),s&&(f.uv=Vn.getInterpolatedAttribute(s,a,c,l,d,new We)),o&&(f.uv1=Vn.getInterpolatedAttribute(o,a,c,l,d,new We)),r&&(f.normal=Vn.getInterpolatedAttribute(r,a,c,l,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};Vn.getNormal(eo,to,no,u.normal),f.face=u,f.barycoord=d}return f}var Yn=class i extends wt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],f=[],d=[],u=0,A=0;g("z","y","x",-1,-1,n,t,e,r,o,0),g("z","y","x",1,-1,n,t,-e,r,o,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,o,4),g("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(d,2));function g(_,p,h,b,m,v,C,I,S,D,w){let x=v/S,B=C/D,P=v/2,N=C/2,F=I/2,G=S+1,H=D+1,K=0,k=0,Z=new O;for(let j=0;j<H;j++){let oe=j*B-N;for(let ye=0;ye<G;ye++){let be=ye*x-P;Z[_]=be*b,Z[p]=oe*m,Z[h]=F,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[p]=0,Z[h]=I>0?1:-1,f.push(Z.x,Z.y,Z.z),d.push(ye/S),d.push(1-j/D),K+=1}}for(let j=0;j<D;j++)for(let oe=0;oe<S;oe++){let ye=u+oe+G*j,be=u+oe+G*(j+1),we=u+(oe+1)+G*(j+1),Be=u+(oe+1)+G*j;c.push(ye,be,Be),c.push(be,we,Be),k+=6}a.addGroup(A,k,w),A+=k,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tt(i){let e={};for(let t=0;t<i.length;t++){let n=bi(i[t]);for(let s in n)e[s]=n[s]}return e}function sf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Na(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Rc={clone:bi,merge:Tt},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=sf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pi=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new O,Ul=new We,Nl=new We,St=class extends pi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Ul,Nl),t.subVectors(Nl,Ul)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ki=-90,Oi=1,_o=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(ki,Oi,e,t);s.layers=this.layers,this.add(s);let o=new St(ki,Oi,e,t);o.layers=this.layers,this.add(o);let r=new St(ki,Oi,e,t);r.layers=this.layers,this.add(r);let a=new St(ki,Oi,e,t);a.layers=this.layers,this.add(a);let c=new St(ki,Oi,e,t);c.layers=this.layers,this.add(c);let l=new St(ki,Oi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(d,u,A),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vs=class extends Bt{constructor(e=[],t=_i,n,s,o,r,a,c,l,f){super(e,t,n,s,o,r,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wo=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),o=new ut({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:Dn});o.uniforms.tEquirect.value=t;let r=new Ye(s,o),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Pt),new _o(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},Gt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),h=this._getHandJoint(l,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),A=.02,g=.005;l.inputState.pinching&&u>A+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=A-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(af)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ai=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dt=new O,gi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array),o=et(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Yi=class extends Bt{constructor(e=null,t=1,n=1,s,o,r,a,c,l=Ut,f=Ut,d,u){super(null,r,a,c,l,f,s,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gi=new rt,zl=new rt,ro=[],Ql=new fn,lf=new rt,ls=new Ye,cs=new Xn,xs=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),Ql.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Ql)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),cs.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Gi),zl.multiplyMatrices(n,Gi),ls.matrixWorld=zl,ls.raycast(e,ro);for(let r=0,a=ro.length;r<a;r++){let c=ro[r];c.instanceId=o,c.object=this,t.push(c)}ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(s*this.count),s,this.count,Jo,qt));let o=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=s*e;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Aa=new O,cf=new O,hf=new ze,cn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Aa.subVectors(n,t).cross(cf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hf.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new Xn,ff=new We(.5,.5),ao=new O,ys=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,o=new cn,r=new cn){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let s=this.planes,o=e.elements,r=o[0],a=o[1],c=o[2],l=o[3],f=o[4],d=o[5],u=o[6],A=o[7],g=o[8],_=o[9],p=o[10],h=o[11],b=o[12],m=o[13],v=o[14],C=o[15];if(s[0].setComponents(l-r,A-f,h-g,C-b).normalize(),s[1].setComponents(l+r,A+f,h+g,C+b).normalize(),s[2].setComponents(l+a,A+d,h+_,C+m).normalize(),s[3].setComponents(l-a,A-d,h-_,C-m).normalize(),n)s[4].setComponents(c,u,p,v).normalize(),s[5].setComponents(l-c,A-u,h-p,C-v).normalize();else if(s[4].setComponents(l-c,A-u,h-p,C-v).normalize(),t===nn)s[5].setComponents(l+c,A+u,h+p,C+v).normalize();else if(t===ds)s[5].setComponents(c,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);let t=ff.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ao.x=s.normal.x>0?e.max.x:e.min.x,ao.y=s.normal.y>0?e.max.y:e.min.y,ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rn=class extends Bt{constructor(e,t,n=gn,s,o,r,a=Ut,c=Ut,l,f=Hi,d=1){if(f!==Hi&&f!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,o,r,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_s=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Eo=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],r=[];a(s),l(n),f(),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(o.slice(),3)),this.setAttribute("uv",new At(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let m=new O,v=new O,C=new O;for(let I=0;I<t.length;I+=3)A(t[I+0],m),A(t[I+1],v),A(t[I+2],C),c(m,v,C,b)}function c(b,m,v,C){let I=C+1,S=[];for(let D=0;D<=I;D++){S[D]=[];let w=b.clone().lerp(v,D/I),x=m.clone().lerp(v,D/I),B=I-D;for(let P=0;P<=B;P++)P===0&&D===I?S[D][P]=w:S[D][P]=w.clone().lerp(x,P/B)}for(let D=0;D<I;D++)for(let w=0;w<2*(I-D)-1;w++){let x=Math.floor(w/2);w%2===0?(u(S[D][x+1]),u(S[D+1][x]),u(S[D][x])):(u(S[D][x+1]),u(S[D+1][x+1]),u(S[D+1][x]))}}function l(b){let m=new O;for(let v=0;v<o.length;v+=3)m.x=o[v+0],m.y=o[v+1],m.z=o[v+2],m.normalize().multiplyScalar(b),o[v+0]=m.x,o[v+1]=m.y,o[v+2]=m.z}function f(){let b=new O;for(let m=0;m<o.length;m+=3){b.x=o[m+0],b.y=o[m+1],b.z=o[m+2];let v=p(b)/2/Math.PI+.5,C=h(b)/Math.PI+.5;r.push(v,1-C)}g(),d()}function d(){for(let b=0;b<r.length;b+=6){let m=r[b+0],v=r[b+2],C=r[b+4],I=Math.max(m,v,C),S=Math.min(m,v,C);I>.9&&S<.1&&(m<.2&&(r[b+0]+=1),v<.2&&(r[b+2]+=1),C<.2&&(r[b+4]+=1))}}function u(b){o.push(b.x,b.y,b.z)}function A(b,m){let v=b*3;m.x=e[v+0],m.y=e[v+1],m.z=e[v+2]}function g(){let b=new O,m=new O,v=new O,C=new O,I=new We,S=new We,D=new We;for(let w=0,x=0;w<o.length;w+=9,x+=6){b.set(o[w+0],o[w+1],o[w+2]),m.set(o[w+3],o[w+4],o[w+5]),v.set(o[w+6],o[w+7],o[w+8]),I.set(r[x+0],r[x+1]),S.set(r[x+2],r[x+3]),D.set(r[x+4],r[x+5]),C.copy(b).add(m).add(v).divideScalar(3);let B=p(C);_(I,x+0,b,B),_(S,x+2,m,B),_(D,x+4,v,B)}}function _(b,m,v,C){C<0&&b.x===1&&(r[m]=b.x-1),v.x===0&&v.z===0&&(r[m]=C/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ws=class i extends Eo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ht=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,d=e/a,u=t/c,A=[],g=[],_=[],p=[];for(let h=0;h<f;h++){let b=h*u-r;for(let m=0;m<l;m++){let v=m*d-o;g.push(v,-b,0),_.push(0,0,1),p.push(m/a),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let b=0;b<a;b++){let m=b+l*h,v=b+l*(h+1),C=b+1+l*(h+1),I=b+1+l*h;A.push(m,v,I),A.push(v,C,I)}this.setIndex(A),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Es=class i extends wt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,f=[],d=new O,u=new O,A=[],g=[],_=[],p=[];for(let h=0;h<=n;h++){let b=[],m=h/n,v=0;h===0&&r===0?v=.5/t:h===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let I=C/t;d.x=-e*Math.cos(s+I*o)*Math.sin(r+m*a),d.y=e*Math.cos(r+m*a),d.z=e*Math.sin(s+I*o)*Math.sin(r+m*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(I+v,1-m),b.push(l++)}f.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let m=f[h][b+1],v=f[h][b],C=f[h+1][b],I=f[h+1][b+1];(h!==0||r>0)&&A.push(m,v,I),(h!==n-1||c<Math.PI)&&A.push(v,C,I)}this.setIndex(A),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bo=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ma,endingEnd:ma}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case ga:o=e,a=2*t-n;break;case va:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ga:r=e,c=2*n-t;break;case va:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*f,this._offsetNext=r*f}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,A=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,h=-u*p+2*u*_-u*g,b=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,m=(-1-A)*p+(1.5+A)*_+.5*g,v=A*p-A*_;for(let C=0;C!==a;++C)o[C]=h*r[f+C]+b*r[l+C]+m*r[c+C]+v*r[d+C];return o}},Mo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),d=1-f;for(let u=0;u!==a;++u)o[u]=r[l+u]*d+r[c+u]*f;return o}},So=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&df(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,u=d-n,A=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[A+g]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let d=a*n,u=r*n;for(let A=0;A!==n;++A)t[u+A]=t[d+A]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=po;var Jn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=hs;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="color";var To=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="number";var Ro=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)sn.slerpFlat(o,0,r,l-a,r,l,c);return o}},bs=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=hs;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,o===!1&&s.onStart!==void 0&&s.onStart(f,r,a),o=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let A=l[d],g=l[d+1];if(A.global&&(A.lastIndex=0),A.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dc=new Po,Lo=class{constructor(e){this.manager=e!==void 0?e:Dc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn=class extends pi{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Is=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fo=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var za="\\[\\]\\.:\\/",uf=new RegExp("["+za+"]","g"),Qa="[^"+za+"]",pf="[^"+za.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",Qa),mf=/(WCOD+)?/.source.replace("WCOD",pf),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qa),vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qa),xf=new RegExp("^"+Af+mf+gf+vf+"$"),yf=["material","materials","bones","map"],ya=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uf,"")}static parseTrackName(e){let t=xf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);yf.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=ya;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var om=new Float32Array(1);function ka(i,e,t,n){let s=_f(n);switch(t){case Pa:return i*e;case Jo:return i*e/s.components*s.byteLength;case Ko:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case Zo:return i*e*2/s.components*s.byteLength;case La:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case jo:return i*e*4/s.components*s.byteLength;case Bs:case Ts:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rs:case Ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case er:case nr:return Math.max(i,16)*Math.max(e,8)/4;case $o:case tr:return Math.max(i,8)*Math.max(e,8)/2;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ar:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ur:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ar:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yr:case _r:case wr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Er:case br:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ir:case Cr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _f(i){switch(i){case mn:case Ba:return{byteLength:1,components:1};case Ji:case Ta:case Ki:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case gn:case qo:case qt:return{byteLength:4,components:1};case Ra:case Da:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nh(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Ef(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let A;if(l instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)A=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?A=i.HALF_FLOAT:A=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)A=i.SHORT;else if(l instanceof Uint32Array)A=i.UNSIGNED_INT;else if(l instanceof Int32Array)A=i.INT;else if(l instanceof Int8Array)A=i.BYTE;else if(l instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:A,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,f);else{d.sort((A,g)=>A.start-g.start);let u=0;for(let A=1;A<d.length;A++){let g=d[u],_=d[A];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let A=0,g=d.length;A<g;A++){let _=d[A];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,md=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,wd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ed=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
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
#endif`,kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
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
#endif`,Xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,su=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ou=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,lu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,cu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,fu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,du=`#ifdef USE_SKINNING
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
#endif`,uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Au=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gu=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vu=`#ifdef USE_TRANSMISSION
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
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bu=`uniform sampler2D t2D;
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
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Su=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bu=`#include <common>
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
}`,Tu=`#if DEPTH_PACKING == 3200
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
}`,Ru=`#define DISTANCE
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
}`,Du=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fu=`uniform float scale;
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
}`,Uu=`uniform vec3 diffuse;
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
}`,Nu=`#include <common>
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
}`,zu=`uniform vec3 diffuse;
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
}`,Qu=`#define LAMBERT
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
}`,ku=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ou=`#define MATCAP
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
}`,Gu=`#define MATCAP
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
}`,Vu=`#define NORMAL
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
}`,Hu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wu=`#define PHONG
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
}`,qu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xu=`#define STANDARD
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
}`,Yu=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ju=`#define TOON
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
}`,Ku=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zu=`uniform float size;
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
}`,ju=`uniform vec3 diffuse;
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
}`,$u=`#include <common>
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
}`,ep=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tp=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:bf,alphahash_pars_fragment:If,alphamap_fragment:Cf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:Bf,aomap_fragment:Tf,aomap_pars_fragment:Rf,batching_pars_vertex:Df,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Ff,bsdfs:Uf,iridescence_fragment:Nf,bumpmap_pars_fragment:zf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Gf,color_fragment:Vf,color_pars_fragment:Hf,color_pars_vertex:Wf,color_vertex:qf,common:Xf,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:Zf,emissivemap_fragment:jf,emissivemap_pars_fragment:$f,colorspace_fragment:ed,colorspace_pars_fragment:td,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:sd,envmap_pars_vertex:od,envmap_physical_pars_fragment:md,envmap_vertex:rd,fog_vertex:ad,fog_pars_vertex:ld,fog_fragment:cd,fog_pars_fragment:hd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:dd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:pd,lights_pars_begin:Ad,lights_toon_fragment:gd,lights_toon_pars_fragment:vd,lights_phong_fragment:xd,lights_phong_pars_fragment:yd,lights_physical_fragment:_d,lights_physical_pars_fragment:wd,lights_fragment_begin:Ed,lights_fragment_maps:bd,lights_fragment_end:Id,logdepthbuf_fragment:Cd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:Bd,map_fragment:Td,map_pars_fragment:Rd,map_particle_fragment:Dd,map_particle_pars_fragment:Pd,metalnessmap_fragment:Ld,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Ud,morphcolor_vertex:Nd,morphnormal_vertex:zd,morphtarget_pars_vertex:Qd,morphtarget_vertex:kd,normal_fragment_begin:Od,normal_fragment_maps:Gd,normal_pars_fragment:Vd,normal_pars_vertex:Hd,normal_vertex:Wd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:Xd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Kd,opaque_fragment:Zd,packing:jd,premultiplied_alpha_fragment:$d,project_vertex:eu,dithering_fragment:tu,dithering_pars_fragment:nu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:su,shadowmap_pars_fragment:ou,shadowmap_pars_vertex:ru,shadowmap_vertex:au,shadowmask_pars_fragment:lu,skinbase_vertex:cu,skinning_pars_vertex:hu,skinning_vertex:fu,skinnormal_vertex:du,specularmap_fragment:uu,specularmap_pars_fragment:pu,tonemapping_fragment:Au,tonemapping_pars_fragment:mu,transmission_fragment:gu,transmission_pars_fragment:vu,uv_pars_fragment:xu,uv_pars_vertex:yu,uv_vertex:_u,worldpos_vertex:wu,background_vert:Eu,background_frag:bu,backgroundCube_vert:Iu,backgroundCube_frag:Cu,cube_vert:Mu,cube_frag:Su,depth_vert:Bu,depth_frag:Tu,distanceRGBA_vert:Ru,distanceRGBA_frag:Du,equirect_vert:Pu,equirect_frag:Lu,linedashed_vert:Fu,linedashed_frag:Uu,meshbasic_vert:Nu,meshbasic_frag:zu,meshlambert_vert:Qu,meshlambert_frag:ku,meshmatcap_vert:Ou,meshmatcap_frag:Gu,meshnormal_vert:Vu,meshnormal_frag:Hu,meshphong_vert:Wu,meshphong_frag:qu,meshphysical_vert:Xu,meshphysical_frag:Yu,meshtoon_vert:Ju,meshtoon_frag:Ku,points_vert:Zu,points_frag:ju,shadow_vert:$u,shadow_frag:ep,sprite_vert:tp,sprite_frag:np},he={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},vn={basic:{uniforms:Tt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Tt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Je(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Tt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Tt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Tt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Je(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Tt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Tt([he.points,he.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Tt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Tt([he.common,he.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Tt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Tt([he.sprite,he.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Tt([he.common,he.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Tt([he.lights,he.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};vn.physical={uniforms:Tt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Mr={r:0,b:0,g:0},Ii=new dn,ip=new rt;function sp(i,e,t,n,s,o,r){let a=new Je(0),c=o===!0?0:1,l,f,d=null,u=0,A=null;function g(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function _(m){let v=!1,C=g(m);C===null?h(a,c):C&&C.isColor&&(h(C,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(m,v){let C=g(v);C&&(C.isCubeTexture||C.mapping===Cs)?(f===void 0&&(f=new Ye(new Yn(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:bi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,S,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ii.copy(v.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),f.material.uniforms.envMap.value=C,f.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(Ii)),f.material.toneMapped=qe.getTransfer(C.colorSpace)!==je,(d!==C||u!==C.version||A!==i.toneMapping)&&(f.material.needsUpdate=!0,d=C,u=C.version,A=i.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ye(new Ht(2,2),new ut({name:"BackgroundMaterial",uniforms:bi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qe.getTransfer(C.colorSpace)!==je,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,d=C,u=C.version,A=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function h(m,v){m.getRGB(Mr,Na(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,v,r)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,v=1){a.set(m),c=v,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,h(a,c)},render:_,addToRenderList:p,dispose:b}}function op(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),o=s,r=!1;function a(x,B,P,N,F){let G=!1,H=d(N,P,B);o!==H&&(o=H,l(o.object)),G=A(x,N,P,F),G&&g(x,N,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,v(x,B,P,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function f(x){return i.deleteVertexArray(x)}function d(x,B,P){let N=P.wireframe===!0,F=n[x.id];F===void 0&&(F={},n[x.id]=F);let G=F[B.id];G===void 0&&(G={},F[B.id]=G);let H=G[N];return H===void 0&&(H=u(c()),G[N]=H),H}function u(x){let B=[],P=[],N=[];for(let F=0;F<t;F++)B[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:N,object:x,attributes:{},index:null}}function A(x,B,P,N){let F=o.attributes,G=B.attributes,H=0,K=P.getAttributes();for(let k in K)if(K[k].location>=0){let j=F[k],oe=G[k];if(oe===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),j===void 0||j.attribute!==oe||oe&&j.data!==oe.data)return!0;H++}return o.attributesNum!==H||o.index!==N}function g(x,B,P,N){let F={},G=B.attributes,H=0,K=P.getAttributes();for(let k in K)if(K[k].location>=0){let j=G[k];j===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(j=x.instanceColor));let oe={};oe.attribute=j,j&&j.data&&(oe.data=j.data),F[k]=oe,H++}o.attributes=F,o.attributesNum=H,o.index=N}function _(){let x=o.newAttributes;for(let B=0,P=x.length;B<P;B++)x[B]=0}function p(x){h(x,0)}function h(x,B){let P=o.newAttributes,N=o.enabledAttributes,F=o.attributeDivisors;P[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),F[x]!==B&&(i.vertexAttribDivisor(x,B),F[x]=B)}function b(){let x=o.newAttributes,B=o.enabledAttributes;for(let P=0,N=B.length;P<N;P++)B[P]!==x[P]&&(i.disableVertexAttribArray(P),B[P]=0)}function m(x,B,P,N,F,G,H){H===!0?i.vertexAttribIPointer(x,B,P,F,G):i.vertexAttribPointer(x,B,P,N,F,G)}function v(x,B,P,N){_();let F=N.attributes,G=P.getAttributes(),H=B.defaultAttributeValues;for(let K in G){let k=G[K];if(k.location>=0){let Z=F[K];if(Z===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor)),Z!==void 0){let j=Z.normalized,oe=Z.itemSize,ye=e.get(Z);if(ye===void 0)continue;let be=ye.buffer,we=ye.type,Be=ye.bytesPerElement,W=we===i.INT||we===i.UNSIGNED_INT||Z.gpuType===qo;if(Z.isInterleavedBufferAttribute){let J=Z.data,se=J.stride,pe=Z.offset;if(J.isInstancedInterleavedBuffer){for(let ae=0;ae<k.locationSize;ae++)h(k.location+ae,J.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ae=0;ae<k.locationSize;ae++)p(k.location+ae);i.bindBuffer(i.ARRAY_BUFFER,be);for(let ae=0;ae<k.locationSize;ae++)m(k.location+ae,oe/k.locationSize,we,j,se*Be,(pe+oe/k.locationSize*ae)*Be,W)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)h(k.location+J,Z.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<k.locationSize;J++)p(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,be);for(let J=0;J<k.locationSize;J++)m(k.location+J,oe/k.locationSize,we,j,oe*Be,oe/k.locationSize*J*Be,W)}}else if(H!==void 0){let j=H[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}b()}function C(){D();for(let x in n){let B=n[x];for(let P in B){let N=B[P];for(let F in N)f(N[F].object),delete N[F];delete B[P]}delete n[x]}}function I(x){if(n[x.id]===void 0)return;let B=n[x.id];for(let P in B){let N=B[P];for(let F in N)f(N[F].object),delete N[F];delete B[P]}delete n[x.id]}function S(x){for(let B in n){let P=n[B];if(P[x.id]===void 0)continue;let N=P[x.id];for(let F in N)f(N[F].object),delete N[F];delete P[x.id]}}function D(){w(),r=!0,o!==s&&(o=s,l(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function rp(i,e,t){let n;function s(l){n=l}function o(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function r(l,f,d){d!==0&&(i.drawArraysInstanced(n,l,f,d),t.update(f,n,d))}function a(l,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let A=0;for(let g=0;g<d;g++)A+=f[g];t.update(A,n,1)}function c(l,f,d,u){if(d===0)return;let A=e.get("WEBGL_multi_draw");if(A===null)for(let g=0;g<l.length;g++)r(l[g],f[g],u[g]);else{A.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=f[_]*u[_];t.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ap(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(S){return!(S!==Zt&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let D=S===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==mn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==qt&&!D)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),A=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:A,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:b,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:C,maxSamples:I}}function lp(i){let e=this,t=null,n=0,s=!1,o=!1,r=new cn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let A=d.length!==0||u||n!==0||s;return s=u,n=d.length,A},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,A){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||o&&!p)o?f(null):l();else{let b=o?0:n,m=b*4,v=h.clippingState||null;c.value=v,v=f(g,u,m,A);for(let C=0;C!==m;++C)v[C]=t[C];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,A,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let h=A+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<h)&&(p=new Float32Array(h));for(let m=0,v=A;m!==_;++m,v+=4)r.copy(d[m]).applyMatrix4(b,a),r.normal.toArray(p,v),p[v+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function cp(i){let e=new WeakMap;function t(r,a){return a===Vo?r.mapping=_i:a===Ho&&(r.mapping=wi),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===Vo||a===Ho)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new wo(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var es=4,Pc=[.125,.215,.35,.446,.526,.582],Si=20,Oa=new Zn,Lc=new Je,Ga=null,Va=0,Ha=0,Wa=!1,Mi=(1+Math.sqrt(5))/2,$i=1/Mi,Fc=[new O(-Mi,$i,0),new O(Mi,$i,0),new O(-$i,0,Mi),new O($i,0,Mi),new O(0,Mi,-$i),new O(0,Mi,$i),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],hp=new O,Tr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,o={}){let{size:r=256,position:a=hp}=o;Ga=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,Va,Ha),this._renderer.xr.enabled=Wa,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_i||e.mapping===wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Ki,format:Zt,colorSpace:di,depthBuffer:!1},s=Uc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fp(o)),this._blurMaterial=dp(o,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Oa)}_sceneToCubeUV(e,t,n,s,o){let c=new St(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,A=d.toneMapping;d.getClearColor(Lc),d.toneMapping=Pn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let _=new un({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),p=new Ye(new Yn,_),h=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,h=!0):(_.color.copy(Lc),h=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(c.up.set(0,l[m],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+f[m],o.y,o.z)):v===1?(c.up.set(0,0,l[m]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+f[m],o.z)):(c.up.set(0,l[m],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+f[m]));let C=this._cubeSize;Sr(s,v*C,m>2?C:0,C,C),d.setRenderTarget(s),h&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=A,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_i||e.mapping===wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nc());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new Ye(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;Sr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Oa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Fc[(s-o-1)%Fc.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Ye(this._lodPlanes[s],l),u=l.uniforms,A=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*A):2*Math.PI/(2*Si-1),_=o/g,p=isFinite(o)?1+Math.floor(f*_):Si;p>Si&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Si}`);let h=[],b=0;for(let S=0;S<Si;++S){let D=S/_,w=Math.exp(-D*D/2);h.push(w),S===0?b+=w:S<p&&(b+=2*w)}for(let S=0;S<h.length;S++)h[S]=h[S]/b;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=h,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:m}=this;u.dTheta.value=g,u.mipInt.value=m-n;let v=this._sizeLods[s],C=3*v*(s>m-es?s-m+es:0),I=4*(this._cubeSize-v);Sr(t,C,I,3*v,2*v),c.setRenderTarget(t),c.render(d,Oa)}};function fp(i){let e=[],t=[],n=[],s=i,o=i-es+1+Pc.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-es?c=Pc[r-i+es-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,d=1+l,u=[f,f,d,f,d,d,f,f,d,d,f,d],A=6,g=6,_=3,p=2,h=1,b=new Float32Array(_*g*A),m=new Float32Array(p*g*A),v=new Float32Array(h*g*A);for(let I=0;I<A;I++){let S=I%3*2/3-1,D=I>2?0:-1,w=[S,D,0,S+2/3,D,0,S+2/3,D+1,0,S,D,0,S+2/3,D+1,0,S,D+1,0];b.set(w,_*g*I),m.set(u,p*g*I);let x=[I,I,I,I,I,I];v.set(x,h*g*I)}let C=new wt;C.setAttribute("position",new mt(b,_)),C.setAttribute("uv",new mt(m,p)),C.setAttribute("faceIndex",new mt(v,h)),e.push(C),s>es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uc(i,e,t){let n=new gt(i,e,t);return n.texture.mapping=Cs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dp(i,e,t){let n=new Float32Array(Si),s=new O(0,1,0);return new ut({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Nc(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function zc(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function tl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function up(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vo||c===Ho,f=c===_i||c===wi;if(l||f){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Tr(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let A=a.image;return l&&A&&A.height>0||f&&A&&s(A)?(t===null&&(t=new Tr(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function pp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ap(i,e,t,n){let s={},o=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];let A=o.get(u);A&&(e.remove(A),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let A in u)e.update(u[A],i.ARRAY_BUFFER)}function l(d){let u=[],A=d.index,g=d.attributes.position,_=0;if(A!==null){let b=A.array;_=A.version;for(let m=0,v=b.length;m<v;m+=3){let C=b[m+0],I=b[m+1],S=b[m+2];u.push(C,I,I,S,S,C)}}else if(g!==void 0){let b=g.array;_=g.version;for(let m=0,v=b.length/3-1;m<v;m+=3){let C=m+0,I=m+1,S=m+2;u.push(C,I,I,S,S,C)}}else return;let p=new(Ua(u)?gs:ms)(u,1);p.version=_;let h=o.get(d);h&&e.remove(h),o.set(d,p)}function f(d){let u=o.get(d);if(u){let A=d.index;A!==null&&u.version<A.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function mp(i,e,t){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,A){i.drawElements(n,A,o,u*r),t.update(A,n,1)}function l(u,A,g){g!==0&&(i.drawElementsInstanced(n,A,o,u*r,g),t.update(A,n,g))}function f(u,A,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,o,u,0,g);let p=0;for(let h=0;h<g;h++)p+=A[h];t.update(p,n,1)}function d(u,A,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)l(u[h]/r,A[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(n,A,0,o,u,0,_,0,g);let h=0;for(let b=0;b<g;b++)h+=A[b]*_[b];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function gp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vp(i,e,t){let n=new WeakMap,s=new tt;function o(r,a,c){let l=r.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==d){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let A=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],m=0;A===!0&&(m=1),g===!0&&(m=2),_===!0&&(m=3);let v=a.attributes.position.count*m,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*C*4*d),S=new ps(I,v,C,d);S.type=qt,S.needsUpdate=!0;let D=m*4;for(let x=0;x<d;x++){let B=p[x],P=h[x],N=b[x],F=v*C*4*x;for(let G=0;G<B.count;G++){let H=G*D;A===!0&&(s.fromBufferAttribute(B,G),I[F+H+0]=s.x,I[F+H+1]=s.y,I[F+H+2]=s.z,I[F+H+3]=0),g===!0&&(s.fromBufferAttribute(P,G),I[F+H+4]=s.x,I[F+H+5]=s.y,I[F+H+6]=s.z,I[F+H+7]=0),_===!0&&(s.fromBufferAttribute(N,G),I[F+H+8]=s.x,I[F+H+9]=s.y,I[F+H+10]=s.z,I[F+H+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new We(v,C)},n.set(a,u),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let A=0;for(let _=0;_<l.length;_++)A+=l[_];let g=a.morphTargetsRelative?1:1-A;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function xp(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}var ih=new Bt,Qc=new Rn(1,1),sh=new ps,oh=new xo,rh=new vs,kc=[],Oc=[],Gc=new Float32Array(16),Vc=new Float32Array(9),Hc=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=kc[s];if(o===void 0&&(o=new Float32Array(s),kc[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dr(i,e){let t=Oc[e];t===void 0&&(t=new Int32Array(e),Oc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _p(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function bp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),yt(t,n)}}function Ip(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Vc.set(n),i.uniformMatrix3fv(this.addr,!1,Vc),yt(t,n)}}function Cp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),yt(t,n)}}function Mp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function Bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function Rp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Fp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Qc.compareFunction=Ps,o=Qc):o=ih,t.setTexture2D(e||o,s)}function Up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||oh,s)}function Np(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rh,s)}function zp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sh,s)}function Qp(i){switch(i){case 5126:return yp;case 35664:return _p;case 35665:return wp;case 35666:return Ep;case 35674:return bp;case 35675:return Ip;case 35676:return Cp;case 5124:case 35670:return Mp;case 35667:case 35671:return Sp;case 35668:case 35672:return Bp;case 35669:case 35673:return Tp;case 5125:return Rp;case 36294:return Dp;case 36295:return Pp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return zp}}function kp(i,e){i.uniform1fv(this.addr,e)}function Op(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Gp(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function Vp(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function Hp(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wp(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qp(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xp(i,e){i.uniform1iv(this.addr,e)}function Yp(i,e){i.uniform2iv(this.addr,e)}function Jp(i,e){i.uniform3iv(this.addr,e)}function Kp(i,e){i.uniform4iv(this.addr,e)}function Zp(i,e){i.uniform1uiv(this.addr,e)}function jp(i,e){i.uniform2uiv(this.addr,e)}function $p(i,e){i.uniform3uiv(this.addr,e)}function eA(i,e){i.uniform4uiv(this.addr,e)}function tA(i,e,t){let n=this.cache,s=e.length,o=Dr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||ih,o[r])}function nA(i,e,t){let n=this.cache,s=e.length,o=Dr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||oh,o[r])}function iA(i,e,t){let n=this.cache,s=e.length,o=Dr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||rh,o[r])}function sA(i,e,t){let n=this.cache,s=e.length,o=Dr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||sh,o[r])}function oA(i){switch(i){case 5126:return kp;case 35664:return Op;case 35665:return Gp;case 35666:return Vp;case 35674:return Hp;case 35675:return Wp;case 35676:return qp;case 5124:case 35670:return Xp;case 35667:case 35671:return Yp;case 35668:case 35672:return Jp;case 35669:case 35673:return Kp;case 5125:return Zp;case 36294:return jp;case 36295:return $p;case 36296:return eA;case 35678:case 36198:case 36298:case 36306:case 35682:return tA;case 35679:case 36299:case 36307:return nA;case 35680:case 36300:case 36308:case 36293:return iA;case 36289:case 36303:case 36311:case 36292:return sA}}var Xa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qp(t.type)}},Ya=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oA(t.type)}},Ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function Wc(i,e){i.seq.push(e),i.map[e.id]=e}function rA(i,e,t){let n=i.name,s=n.length;for(qa.lastIndex=0;;){let o=qa.exec(n),r=qa.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Wc(t,l===void 0?new Xa(a,i,e):new Ya(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ja(a),Wc(t,d)),t=d}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);rA(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function qc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var aA=37297,lA=0;function cA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Xc=new ze;function hA(i){qe._getMatrix(Xc,qe.workingColorSpace,i);let e=`mat3( ${Xc.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case fs:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+cA(i.getShaderSource(e),a)}else return o}function fA(i,e){let t=hA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dA(i,e){let t;switch(e){case cc:t="Linear";break;case hc:t="Reinhard";break;case fc:t="Cineon";break;case dc:t="ACESFilmic";break;case pc:t="AgX";break;case Ac:t="Neutral";break;case uc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Br=new O;function uA(){qe.getLuminanceCoefficients(Br);let i=Br.x.toFixed(4),e=Br.y.toFixed(4),t=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function AA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Ls(i){return i!==""}function Jc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(i){return i.replace(gA,xA)}var vA=new Map;function xA(i,e){let t=Oe[e];if(t===void 0){let n=vA.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ka(t)}var yA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(yA,_A)}function _A(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function jc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wA(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pn&&(e="SHADOWMAP_TYPE_VSM"),e}function EA(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _i:case wi:e="ENVMAP_TYPE_CUBE";break;case Cs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bA(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wi&&(e="ENVMAP_MODE_REFRACTION"),e}function IA(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ca:e="ENVMAP_BLENDING_MULTIPLY";break;case ac:e="ENVMAP_BLENDING_MIX";break;case lc:e="ENVMAP_BLENDING_ADD";break}return e}function CA(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function MA(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=wA(t),l=EA(t),f=bA(t),d=IA(t),u=CA(t),A=pA(t),g=AA(o),_=s.createProgram(),p,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),h.length>0&&(h+=`
`)):(p=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),h=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Pn?dA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,fA("linearToOutputTexel",t.outputColorSpace),uA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),r=Ka(r),r=Jc(r,t),r=Kc(r,t),a=Ka(a),a=Jc(a,t),a=Kc(a,t),r=Zc(r),a=Zc(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Ei?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ei?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let m=b+p+r,v=b+h+a,C=qc(s,s.VERTEX_SHADER,m),I=qc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,I),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(B){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(C)||"",F=s.getShaderInfoLog(I)||"",G=P.trim(),H=N.trim(),K=F.trim(),k=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,I);else{let j=Yc(s,C,"vertex"),oe=Yc(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+G+`
`+j+`
`+oe)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||K==="")&&(Z=!1);Z&&(B.diagnostics={runnable:k,programLog:G,vertexShader:{log:H,prefix:p},fragmentShader:{log:K,prefix:h}})}s.deleteShader(C),s.deleteShader(I),D=new ts(s,_),w=mA(s,_)}let D;this.getUniforms=function(){return D===void 0&&S(this),D};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,aA)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=I,this}var SA=0,Za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ja(e),t.set(e,n)),n}},ja=class{constructor(e){this.id=SA++,this.code=e,this.usedTimes=0}};function BA(i,e,t,n,s,o,r){let a=new As,c=new Za,l=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,A=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,x,B,P,N){let F=P.fog,G=N.geometry,H=w.isMeshStandardMaterial?P.environment:null,K=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),k=K&&K.mapping===Cs?K.image.height:null,Z=g[w.type];w.precision!==null&&(A=s.getMaxPrecision(w.precision),A!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",A,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=j!==void 0?j.length:0,ye=0;G.morphAttributes.position!==void 0&&(ye=1),G.morphAttributes.normal!==void 0&&(ye=2),G.morphAttributes.color!==void 0&&(ye=3);let be,we,Be,W;if(Z){let Ke=vn[Z];be=Ke.vertexShader,we=Ke.fragmentShader}else be=w.vertexShader,we=w.fragmentShader,c.update(w),Be=c.getVertexShaderID(w),W=c.getFragmentShaderID(w);let J=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),pe=N.isInstancedMesh===!0,ae=N.isBatchedMesh===!0,ge=!!w.map,ke=!!w.matcap,T=!!K,Ge=!!w.aoMap,De=!!w.lightMap,Me=!!w.bumpMap,ve=!!w.normalMap,Ze=!!w.displacementMap,_e=!!w.emissiveMap,Ue=!!w.metalnessMap,dt=!!w.roughnessMap,at=w.anisotropy>0,M=w.clearcoat>0,y=w.dispersion>0,R=w.iridescence>0,Q=w.sheen>0,Y=w.transmission>0,V=at&&!!w.anisotropyMap,le=M&&!!w.clearcoatMap,ee=M&&!!w.clearcoatNormalMap,Ae=M&&!!w.clearcoatRoughnessMap,me=R&&!!w.iridescenceMap,ne=R&&!!w.iridescenceThicknessMap,ue=Q&&!!w.sheenColorMap,Le=Q&&!!w.sheenRoughnessMap,Se=!!w.specularMap,fe=!!w.specularColorMap,Qe=!!w.specularIntensityMap,L=Y&&!!w.transmissionMap,re=Y&&!!w.thicknessMap,ce=!!w.gradientMap,Ee=!!w.alphaMap,te=w.alphaTest>0,$=!!w.alphaHash,Ce=!!w.extensions,Ne=Pn;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let it={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:we,defines:w.defines,customVertexShaderID:Be,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:A,batching:ae,batchingColor:ae&&N._colorsTexture!==null,instancing:pe,instancingColor:pe&&N.instanceColor!==null,instancingMorph:pe&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:di,alphaToCoverage:!!w.alphaToCoverage,map:ge,matcap:ke,envMap:T,envMapMode:T&&K.mapping,envMapCubeUVHeight:k,aoMap:Ge,lightMap:De,bumpMap:Me,normalMap:ve,displacementMap:u&&Ze,emissiveMap:_e,normalMapObjectSpace:ve&&w.normalMapType===yc,normalMapTangentSpace:ve&&w.normalMapType===xc,metalnessMap:Ue,roughnessMap:dt,anisotropy:at,anisotropyMap:V,clearcoat:M,clearcoatMap:le,clearcoatNormalMap:ee,clearcoatRoughnessMap:Ae,dispersion:y,iridescence:R,iridescenceMap:me,iridescenceThicknessMap:ne,sheen:Q,sheenColorMap:ue,sheenRoughnessMap:Le,specularMap:Se,specularColorMap:fe,specularIntensityMap:Qe,transmission:Y,transmissionMap:L,thicknessMap:re,gradientMap:ce,opaque:w.transparent===!1&&w.blending===hi&&w.alphaToCoverage===!1,alphaMap:Ee,alphaTest:te,alphaHash:$,combine:w.combine,mapUv:ge&&_(w.map.channel),aoMapUv:Ge&&_(w.aoMap.channel),lightMapUv:De&&_(w.lightMap.channel),bumpMapUv:Me&&_(w.bumpMap.channel),normalMapUv:ve&&_(w.normalMap.channel),displacementMapUv:Ze&&_(w.displacementMap.channel),emissiveMapUv:_e&&_(w.emissiveMap.channel),metalnessMapUv:Ue&&_(w.metalnessMap.channel),roughnessMapUv:dt&&_(w.roughnessMap.channel),anisotropyMapUv:V&&_(w.anisotropyMap.channel),clearcoatMapUv:le&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(w.sheenRoughnessMap.channel),specularMapUv:Se&&_(w.specularMap.channel),specularColorMapUv:fe&&_(w.specularColorMap.channel),specularIntensityMapUv:Qe&&_(w.specularIntensityMap.channel),transmissionMapUv:L&&_(w.transmissionMap.channel),thicknessMapUv:re&&_(w.thicknessMap.channel),alphaMapUv:Ee&&_(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ve||at),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(ge||Ee),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ye,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ge&&w.map.isVideoTexture===!0&&qe.getTransfer(w.map.colorSpace)===je,decodeVideoTextureEmissive:_e&&w.emissiveMap.isVideoTexture===!0&&qe.getTransfer(w.emissiveMap.colorSpace)===je,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vt,flipSided:w.side===Et,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ce&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&w.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function h(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let B in w.defines)x.push(B),x.push(w.defines[B]);return w.isRawShaderMaterial===!1&&(b(x,w),m(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function b(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function m(w,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let x=g[w.type],B;if(x){let P=vn[x];B=Rc.clone(P.uniforms)}else B=w.uniforms;return B}function C(w,x){let B;for(let P=0,N=f.length;P<N;P++){let F=f[P];if(F.cacheKey===x){B=F,++B.usedTimes;break}}return B===void 0&&(B=new MA(i,x,w,o),f.push(B)),B}function I(w){if(--w.usedTimes===0){let x=f.indexOf(w);f[x]=f[f.length-1],f.pop(),w.destroy()}}function S(w){c.remove(w)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:v,acquireProgram:C,releaseProgram:I,releaseShaderCache:S,programs:f,dispose:D}}function TA(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function RA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $c(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eh(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(d,u,A,g,_,p){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:u,material:A,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[e]=h):(h.id=d.id,h.object=d,h.geometry=u,h.material=A,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=p),e++,h}function a(d,u,A,g,_,p){let h=r(d,u,A,g,_,p);A.transmission>0?n.push(h):A.transparent===!0?s.push(h):t.push(h)}function c(d,u,A,g,_,p){let h=r(d,u,A,g,_,p);A.transmission>0?n.unshift(h):A.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,u){t.length>1&&t.sort(d||RA),n.length>1&&n.sort(u||$c),s.length>1&&s.sort(u||$c)}function f(){for(let d=e,u=i.length;d<u;d++){let A=i[d];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:f,sort:l}}function DA(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new eh,i.set(n,[r])):s>=o.length?(r=new eh,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function PA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Je};break;case"SpotLight":t={position:new O,direction:new O,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function LA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var FA=0;function UA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function NA(i){let e=new PA,t=LA(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,o=new rt,r=new rt;function a(l){let f=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let A=0,g=0,_=0,p=0,h=0,b=0,m=0,v=0,C=0,I=0,S=0;l.sort(UA);for(let w=0,x=l.length;w<x;w++){let B=l[w],P=B.color,N=B.intensity,F=B.distance,G=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=P.r*N,d+=P.g*N,u+=P.b*N;else if(B.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(B.sh.coefficients[H],N);S++}else if(B.isDirectionalLight){let H=e.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let K=B.shadow,k=t.get(B);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[A]=k,n.directionalShadowMap[A]=G,n.directionalShadowMatrix[A]=B.shadow.matrix,b++}n.directional[A]=H,A++}else if(B.isSpotLight){let H=e.get(B);H.position.setFromMatrixPosition(B.matrixWorld),H.color.copy(P).multiplyScalar(N),H.distance=F,H.coneCos=Math.cos(B.angle),H.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),H.decay=B.decay,n.spot[_]=H;let K=B.shadow;if(B.map&&(n.spotLightMap[C]=B.map,C++,K.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[_]=K.matrix,B.castShadow){let k=t.get(B);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=G,v++}_++}else if(B.isRectAreaLight){let H=e.get(B);H.color.copy(P).multiplyScalar(N),H.halfWidth.set(B.width*.5,0,0),H.halfHeight.set(0,B.height*.5,0),n.rectArea[p]=H,p++}else if(B.isPointLight){let H=e.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),H.distance=B.distance,H.decay=B.decay,B.castShadow){let K=B.shadow,k=t.get(B);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=B.shadow.matrix,m++}n.point[g]=H,g++}else if(B.isHemisphereLight){let H=e.get(B);H.skyColor.copy(B.color).multiplyScalar(N),H.groundColor.copy(B.groundColor).multiplyScalar(N),n.hemi[h]=H,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==A||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==p||D.hemiLength!==h||D.numDirectionalShadows!==b||D.numPointShadows!==m||D.numSpotShadows!==v||D.numSpotMaps!==C||D.numLightProbes!==S)&&(n.directional.length=A,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=v+C-I,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=S,D.directionalLength=A,D.pointLength=g,D.spotLength=_,D.rectAreaLength=p,D.hemiLength=h,D.numDirectionalShadows=b,D.numPointShadows=m,D.numSpotShadows=v,D.numSpotMaps=C,D.numLightProbes=S,n.version=FA++)}function c(l,f){let d=0,u=0,A=0,g=0,_=0,p=f.matrixWorldInverse;for(let h=0,b=l.length;h<b;h++){let m=l[h];if(m.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(m.isSpotLight){let v=n.spot[A];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),A++}else if(m.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(p),r.identity(),o.copy(m.matrixWorld),o.premultiply(p),r.extractRotation(o),v.halfWidth.set(m.width*.5,0,0),v.halfHeight.set(0,m.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(m.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(p),u++}else if(m.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(m.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function th(i){let e=new NA(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function o(f){t.push(f)}function r(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function zA(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new th(i),e.set(s,[a])):o>=r.length?(a=new th(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var QA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function OA(i,e,t){let n=new ys,s=new We,o=new We,r=new tt,a=new bo({depthPacking:vc}),c=new Io,l={},f=t.maxTextureSize,d={[Bn]:Et,[Et]:Bn,[vt]:vt},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:QA,fragmentShader:kA}),A=u.clone();A.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let h=this.type;this.render=function(I,S,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let w=i.getRenderTarget(),x=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Dn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=h!==pn&&this.type===pn,F=h===pn&&this.type!==pn;for(let G=0,H=I.length;G<H;G++){let K=I[G],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();if(s.multiply(Z),o.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/Z.x),s.x=o.x*Z.x,k.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/Z.y),s.y=o.y*Z.y,k.mapSize.y=o.y)),k.map===null||N===!0||F===!0){let oe=this.type!==pn?{minFilter:Ut,magFilter:Ut}:{};k.map!==null&&k.map.dispose(),k.map=new gt(s.x,s.y,oe),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let j=k.getViewportCount();for(let oe=0;oe<j;oe++){let ye=k.getViewport(oe);r.set(o.x*ye.x,o.y*ye.y,o.x*ye.z,o.y*ye.w),P.viewport(r),k.updateMatrices(K,oe),n=k.getFrustum(),v(S,D,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===pn&&b(k,D),k.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(w,x,B)};function b(I,S){let D=e.update(_);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,A.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,A.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new gt(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(S,null,D,u,_,null),A.uniforms.shadow_pass.value=I.mapPass.texture,A.uniforms.resolution.value=I.mapSize,A.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(S,null,D,A,_,null)}function m(I,S,D,w){let x=null,B=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)x=B;else if(x=D.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=x.uuid,N=S.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let G=F[N];G===void 0&&(G=x.clone(),F[N]=G,S.addEventListener("dispose",C)),x=G}if(x.visible=S.visible,x.wireframe=S.wireframe,w===pn?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:d[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let P=i.properties.get(x);P.light=D}return x}function v(I,S,D,w,x){if(I.visible===!1)return;if(I.layers.test(S.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&x===pn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);let N=e.update(I),F=I.material;if(Array.isArray(F)){let G=N.groups;for(let H=0,K=G.length;H<K;H++){let k=G[H],Z=F[k.materialIndex];if(Z&&Z.visible){let j=m(I,Z,w,x);I.onBeforeShadow(i,I,S,D,N,j,k),i.renderBufferDirect(D,null,N,j,I,k),I.onAfterShadow(i,I,S,D,N,j,k)}}}else if(F.visible){let G=m(I,F,w,x);I.onBeforeShadow(i,I,S,D,N,G,null),i.renderBufferDirect(D,null,N,G,I,null),I.onAfterShadow(i,I,S,D,N,G,null)}}let P=I.children;for(let N=0,F=P.length;N<F;N++)v(P[N],S,D,w,x)}function C(I){I.target.removeEventListener("dispose",C);for(let D in l){let w=l[D],x=I.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var GA={[Uo]:No,[zo]:Oo,[Qo]:Go,[fi]:ko,[No]:Uo,[Oo]:zo,[Go]:Qo,[ko]:fi};function VA(i,e){function t(){let L=!1,re=new tt,ce=null,Ee=new tt(0,0,0,0);return{setMask:function(te){ce!==te&&!L&&(i.colorMask(te,te,te,te),ce=te)},setLocked:function(te){L=te},setClear:function(te,$,Ce,Ne,it){it===!0&&(te*=Ne,$*=Ne,Ce*=Ne),re.set(te,$,Ce,Ne),Ee.equals(re)===!1&&(i.clearColor(te,$,Ce,Ne),Ee.copy(re))},reset:function(){L=!1,ce=null,Ee.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,ce=null,Ee=null,te=null;return{setReversed:function($){if(re!==$){let Ce=e.get("EXT_clip_control");$?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),re=$;let Ne=te;te=null,this.setClear(Ne)}},getReversed:function(){return re},setTest:function($){$?J(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function($){ce!==$&&!L&&(i.depthMask($),ce=$)},setFunc:function($){if(re&&($=GA[$]),Ee!==$){switch($){case Uo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case fi:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=$}},setLocked:function($){L=$},setClear:function($){te!==$&&(re&&($=1-$),i.clearDepth($),te=$)},reset:function(){L=!1,ce=null,Ee=null,te=null,re=!1}}}function s(){let L=!1,re=null,ce=null,Ee=null,te=null,$=null,Ce=null,Ne=null,it=null;return{setTest:function(Ke){L||(Ke?J(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Ke){re!==Ke&&!L&&(i.stencilMask(Ke),re=Ke)},setFunc:function(Ke,wn,ln){(ce!==Ke||Ee!==wn||te!==ln)&&(i.stencilFunc(Ke,wn,ln),ce=Ke,Ee=wn,te=ln)},setOp:function(Ke,wn,ln){($!==Ke||Ce!==wn||Ne!==ln)&&(i.stencilOp(Ke,wn,ln),$=Ke,Ce=wn,Ne=ln)},setLocked:function(Ke){L=Ke},setClear:function(Ke){it!==Ke&&(i.clearStencil(Ke),it=Ke)},reset:function(){L=!1,re=null,ce=null,Ee=null,te=null,$=null,Ce=null,Ne=null,it=null}}}let o=new t,r=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},d={},u=new WeakMap,A=[],g=null,_=!1,p=null,h=null,b=null,m=null,v=null,C=null,I=null,S=new Je(0,0,0),D=0,w=!1,x=null,B=null,P=null,N=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=K>=2);let Z=null,j={},oe=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),be=new tt().fromArray(oe),we=new tt().fromArray(ye);function Be(L,re,ce,Ee){let te=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ce;Ce++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(re+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return $}let W={};W[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(i.DEPTH_TEST),r.setFunc(fi),Me(!1),ve(_a),J(i.CULL_FACE),Ge(Dn);function J(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function se(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function pe(L,re){return d[L]!==re?(i.bindFramebuffer(L,re),d[L]=re,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ae(L,re){let ce=A,Ee=!1;if(L){ce=u.get(re),ce===void 0&&(ce=[],u.set(re,ce));let te=L.textures;if(ce.length!==te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Ce=te.length;$<Ce;$++)ce[$]=i.COLOR_ATTACHMENT0+$;ce.length=te.length,Ee=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ce)}function ge(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let ke={[qn]:i.FUNC_ADD,[Hl]:i.FUNC_SUBTRACT,[Wl]:i.FUNC_REVERSE_SUBTRACT};ke[ql]=i.MIN,ke[Xl]=i.MAX;let T={[Yl]:i.ZERO,[Jl]:i.ONE,[Kl]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[nc]:i.SRC_ALPHA_SATURATE,[ec]:i.DST_COLOR,[jl]:i.DST_ALPHA,[Zl]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[tc]:i.ONE_MINUS_DST_COLOR,[$l]:i.ONE_MINUS_DST_ALPHA,[ic]:i.CONSTANT_COLOR,[sc]:i.ONE_MINUS_CONSTANT_COLOR,[oc]:i.CONSTANT_ALPHA,[rc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(L,re,ce,Ee,te,$,Ce,Ne,it,Ke){if(L===Dn){_===!0&&(se(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),L!==Vl){if(L!==p||Ke!==w){if((h!==qn||v!==qn)&&(i.blendEquation(i.FUNC_ADD),h=qn,v=qn),Ke)switch(L){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case ba:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ia:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ba:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ia:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,m=null,C=null,I=null,S.set(0,0,0),D=0,p=L,w=Ke}return}te=te||re,$=$||ce,Ce=Ce||Ee,(re!==h||te!==v)&&(i.blendEquationSeparate(ke[re],ke[te]),h=re,v=te),(ce!==b||Ee!==m||$!==C||Ce!==I)&&(i.blendFuncSeparate(T[ce],T[Ee],T[$],T[Ce]),b=ce,m=Ee,C=$,I=Ce),(Ne.equals(S)===!1||it!==D)&&(i.blendColor(Ne.r,Ne.g,Ne.b,it),S.copy(Ne),D=it),p=L,w=!1}function De(L,re){L.side===vt?se(i.CULL_FACE):J(i.CULL_FACE);let ce=L.side===Et;re&&(ce=!ce),Me(ce),L.blending===hi&&L.transparent===!1?Ge(Dn):Ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),o.setMask(L.colorWrite);let Ee=L.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(L){x!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),x=L)}function ve(L){L!==kl?(J(i.CULL_FACE),L!==B&&(L===_a?i.cullFace(i.BACK):L===Ol?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),B=L}function Ze(L){L!==P&&(H&&i.lineWidth(L),P=L)}function _e(L,re,ce){L?(J(i.POLYGON_OFFSET_FILL),(N!==re||F!==ce)&&(i.polygonOffset(re,ce),N=re,F=ce)):se(i.POLYGON_OFFSET_FILL)}function Ue(L){L?J(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function dt(L){L===void 0&&(L=i.TEXTURE0+G-1),Z!==L&&(i.activeTexture(L),Z=L)}function at(L,re,ce){ce===void 0&&(Z===null?ce=i.TEXTURE0+G-1:ce=Z);let Ee=j[ce];Ee===void 0&&(Ee={type:void 0,texture:void 0},j[ce]=Ee),(Ee.type!==L||Ee.texture!==re)&&(Z!==ce&&(i.activeTexture(ce),Z=ce),i.bindTexture(L,re||W[L]),Ee.type=L,Ee.texture=re)}function M(){let L=j[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(L){be.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),be.copy(L))}function Le(L){we.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),we.copy(L))}function Se(L,re){let ce=l.get(re);ce===void 0&&(ce=new WeakMap,l.set(re,ce));let Ee=ce.get(L);Ee===void 0&&(Ee=i.getUniformBlockIndex(re,L.name),ce.set(L,Ee))}function fe(L,re){let Ee=l.get(re).get(L);c.get(re)!==Ee&&(i.uniformBlockBinding(re,Ee,L.__bindingPointIndex),c.set(re,Ee))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Z=null,j={},d={},u=new WeakMap,A=[],g=null,_=!1,p=null,h=null,b=null,m=null,v=null,C=null,I=null,S=new Je(0,0,0),D=0,w=!1,x=null,B=null,P=null,N=null,F=null,be.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:se,bindFramebuffer:pe,drawBuffers:ae,useProgram:ge,setBlending:Ge,setMaterial:De,setFlipSided:Me,setCullFace:ve,setLineWidth:Ze,setPolygonOffset:_e,setScissorTest:Ue,activeTexture:dt,bindTexture:at,unbindTexture:M,compressedTexImage2D:y,compressedTexImage3D:R,texImage2D:me,texImage3D:ne,updateUBOMapping:Se,uniformBlockBinding:fe,texStorage2D:ee,texStorage3D:Ae,texSubImage2D:Q,texSubImage3D:Y,compressedTexSubImage2D:V,compressedTexSubImage3D:le,scissor:ue,viewport:Le,reset:Qe}}function HA(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,f=new WeakMap,d,u=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,y){return A?new OffscreenCanvas(M,y):us("canvas")}function _(M,y,R){let Q=1,Y=at(M);if((Y.width>R||Y.height>R)&&(Q=R/Math.max(Y.width,Y.height)),Q<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let V=Math.floor(Q*Y.width),le=Math.floor(Q*Y.height);d===void 0&&(d=g(V,le));let ee=y?g(V,le):d;return ee.width=V,ee.height=le,ee.getContext("2d").drawImage(M,0,0,V,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+V+"x"+le+")."),ee}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),M;return M}function p(M){return M.generateMipmaps}function h(M){i.generateMipmap(M)}function b(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(M,y,R,Q,Y=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let V=y;if(y===i.RED&&(R===i.FLOAT&&(V=i.R32F),R===i.HALF_FLOAT&&(V=i.R16F),R===i.UNSIGNED_BYTE&&(V=i.R8)),y===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.R8UI),R===i.UNSIGNED_SHORT&&(V=i.R16UI),R===i.UNSIGNED_INT&&(V=i.R32UI),R===i.BYTE&&(V=i.R8I),R===i.SHORT&&(V=i.R16I),R===i.INT&&(V=i.R32I)),y===i.RG&&(R===i.FLOAT&&(V=i.RG32F),R===i.HALF_FLOAT&&(V=i.RG16F),R===i.UNSIGNED_BYTE&&(V=i.RG8)),y===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.RG8UI),R===i.UNSIGNED_SHORT&&(V=i.RG16UI),R===i.UNSIGNED_INT&&(V=i.RG32UI),R===i.BYTE&&(V=i.RG8I),R===i.SHORT&&(V=i.RG16I),R===i.INT&&(V=i.RG32I)),y===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.RGB8UI),R===i.UNSIGNED_SHORT&&(V=i.RGB16UI),R===i.UNSIGNED_INT&&(V=i.RGB32UI),R===i.BYTE&&(V=i.RGB8I),R===i.SHORT&&(V=i.RGB16I),R===i.INT&&(V=i.RGB32I)),y===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),R===i.UNSIGNED_INT&&(V=i.RGBA32UI),R===i.BYTE&&(V=i.RGBA8I),R===i.SHORT&&(V=i.RGBA16I),R===i.INT&&(V=i.RGBA32I)),y===i.RGB&&(R===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),y===i.RGBA){let le=Y?fs:qe.getTransfer(Q);R===i.FLOAT&&(V=i.RGBA32F),R===i.HALF_FLOAT&&(V=i.RGBA16F),R===i.UNSIGNED_BYTE&&(V=le===je?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function v(M,y){let R;return M?y===null||y===gn||y===Zi?R=i.DEPTH24_STENCIL8:y===qt?R=i.DEPTH32F_STENCIL8:y===Ji&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gn||y===Zi?R=i.DEPTH_COMPONENT24:y===qt?R=i.DEPTH_COMPONENT32F:y===Ji&&(R=i.DEPTH_COMPONENT16),R}function C(M,y){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ut&&M.minFilter!==Pt?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function I(M){let y=M.target;y.removeEventListener("dispose",I),D(y),y.isVideoTexture&&f.delete(y)}function S(M){let y=M.target;y.removeEventListener("dispose",S),x(y)}function D(M){let y=n.get(M);if(y.__webglInit===void 0)return;let R=M.source,Q=u.get(R);if(Q){let Y=Q[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&w(M),Object.keys(Q).length===0&&u.delete(R)}n.remove(M)}function w(M){let y=n.get(M);i.deleteTexture(y.__webglTexture);let R=M.source,Q=u.get(R);delete Q[y.__cacheKey],r.memory.textures--}function x(M){let y=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let Y=0;Y<y.__webglFramebuffer[Q].length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Q][Y]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let R=M.textures;for(let Q=0,Y=R.length;Q<Y;Q++){let V=n.get(R[Q]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),r.memory.textures--),n.remove(R[Q])}n.remove(M)}let B=0;function P(){B=0}function N(){let M=B;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),B+=1,M}function F(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function G(M,y){let R=n.get(M);if(M.isVideoTexture&&Ue(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&R.__version!==M.version){let Q=M.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(R,M,y);return}}else M.isExternalTexture&&(R.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+y)}function H(M,y){let R=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){W(R,M,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+y)}function K(M,y){let R=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){W(R,M,y);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+y)}function k(M,y){let R=n.get(M);if(M.version>0&&R.__version!==M.version){J(R,M,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+y)}let Z={[Vt]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},j={[Ut]:i.NEAREST,[mc]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},oe={[_c]:i.NEVER,[Mc]:i.ALWAYS,[wc]:i.LESS,[Ps]:i.LEQUAL,[Ec]:i.EQUAL,[Cc]:i.GEQUAL,[bc]:i.GREATER,[Ic]:i.NOTEQUAL};function ye(M,y){if(y.type===qt&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Pt||y.magFilter===Wo||y.magFilter===Ms||y.magFilter===An||y.minFilter===Pt||y.minFilter===Wo||y.minFilter===Ms||y.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,Z[y.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Z[y.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Z[y.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,j[y.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,j[y.minFilter]),y.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ut||y.minFilter!==Ms&&y.minFilter!==An||y.type===qt&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function be(M,y){let R=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",I));let Q=y.source,Y=u.get(Q);Y===void 0&&(Y={},u.set(Q,Y));let V=F(y);if(V!==M.__cacheKey){Y[V]===void 0&&(Y[V]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,R=!0),Y[V].usedTimes++;let le=Y[M.__cacheKey];le!==void 0&&(Y[M.__cacheKey].usedTimes--,le.usedTimes===0&&w(y)),M.__cacheKey=V,M.__webglTexture=Y[V].texture}return R}function we(M,y,R){return Math.floor(Math.floor(M/R)/y)}function Be(M,y,R,Q){let V=M.updateRanges;if(V.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,R,Q,y.data);else{V.sort((ne,ue)=>ne.start-ue.start);let le=0;for(let ne=1;ne<V.length;ne++){let ue=V[le],Le=V[ne],Se=ue.start+ue.count,fe=we(Le.start,y.width,4),Qe=we(ue.start,y.width,4);Le.start<=Se+1&&fe===Qe&&we(Le.start+Le.count-1,y.width,4)===fe?ue.count=Math.max(ue.count,Le.start+Le.count-ue.start):(++le,V[le]=Le)}V.length=le+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ne=0,ue=V.length;ne<ue;ne++){let Le=V[ne],Se=Math.floor(Le.start/4),fe=Math.ceil(Le.count/4),Qe=Se%y.width,L=Math.floor(Se/y.width),re=fe,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Qe,L,re,ce,R,Q,y.data)}M.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function W(M,y,R){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let Y=be(M,y),V=y.source;t.bindTexture(Q,M.__webglTexture,i.TEXTURE0+R);let le=n.get(V);if(V.version!==le.__version||Y===!0){t.activeTexture(i.TEXTURE0+R);let ee=qe.getPrimaries(qe.workingColorSpace),Ae=y.colorSpace===Ln?null:qe.getPrimaries(y.colorSpace),me=y.colorSpace===Ln||ee===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ne=_(y.image,!1,s.maxTextureSize);ne=dt(y,ne);let ue=o.convert(y.format,y.colorSpace),Le=o.convert(y.type),Se=m(y.internalFormat,ue,Le,y.colorSpace,y.isVideoTexture);ye(Q,y);let fe,Qe=y.mipmaps,L=y.isVideoTexture!==!0,re=le.__version===void 0||Y===!0,ce=V.dataReady,Ee=C(y,ne);if(y.isDepthTexture)Se=v(y.format===ji,y.type),re&&(L?t.texStorage2D(i.TEXTURE_2D,1,Se,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Se,ne.width,ne.height,0,ue,Le,null));else if(y.isDataTexture)if(Qe.length>0){L&&re&&t.texStorage2D(i.TEXTURE_2D,Ee,Se,Qe[0].width,Qe[0].height);for(let te=0,$=Qe.length;te<$;te++)fe=Qe[te],L?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,Le,fe.data):t.texImage2D(i.TEXTURE_2D,te,Se,fe.width,fe.height,0,ue,Le,fe.data);y.generateMipmaps=!1}else L?(re&&t.texStorage2D(i.TEXTURE_2D,Ee,Se,ne.width,ne.height),ce&&Be(y,ne,ue,Le)):t.texImage2D(i.TEXTURE_2D,0,Se,ne.width,ne.height,0,ue,Le,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Se,Qe[0].width,Qe[0].height,ne.depth);for(let te=0,$=Qe.length;te<$;te++)if(fe=Qe[te],y.format!==Zt)if(ue!==null)if(L){if(ce)if(y.layerUpdates.size>0){let Ce=ka(fe.width,fe.height,y.format,y.type);for(let Ne of y.layerUpdates){let it=fe.data.subarray(Ne*Ce/fe.data.BYTES_PER_ELEMENT,(Ne+1)*Ce/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ne,fe.width,fe.height,1,ue,it)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,ne.depth,ue,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Se,fe.width,fe.height,ne.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,ne.depth,ue,Le,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Se,fe.width,fe.height,ne.depth,0,ue,Le,fe.data)}else{L&&re&&t.texStorage2D(i.TEXTURE_2D,Ee,Se,Qe[0].width,Qe[0].height);for(let te=0,$=Qe.length;te<$;te++)fe=Qe[te],y.format!==Zt?ue!==null?L?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Se,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,Le,fe.data):t.texImage2D(i.TEXTURE_2D,te,Se,fe.width,fe.height,0,ue,Le,fe.data)}else if(y.isDataArrayTexture)if(L){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Se,ne.width,ne.height,ne.depth),ce)if(y.layerUpdates.size>0){let te=ka(ne.width,ne.height,y.format,y.type);for(let $ of y.layerUpdates){let Ce=ne.data.subarray($*te/ne.data.BYTES_PER_ELEMENT,($+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ne.width,ne.height,1,ue,Le,Ce)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,Le,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,ne.width,ne.height,ne.depth,0,ue,Le,ne.data);else if(y.isData3DTexture)L?(re&&t.texStorage3D(i.TEXTURE_3D,Ee,Se,ne.width,ne.height,ne.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,Le,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Se,ne.width,ne.height,ne.depth,0,ue,Le,ne.data);else if(y.isFramebufferTexture){if(re)if(L)t.texStorage2D(i.TEXTURE_2D,Ee,Se,ne.width,ne.height);else{let te=ne.width,$=ne.height;for(let Ce=0;Ce<Ee;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Se,te,$,0,ue,Le,null),te>>=1,$>>=1}}else if(Qe.length>0){if(L&&re){let te=at(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Se,te.width,te.height)}for(let te=0,$=Qe.length;te<$;te++)fe=Qe[te],L?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue,Le,fe):t.texImage2D(i.TEXTURE_2D,te,Se,ue,Le,fe);y.generateMipmaps=!1}else if(L){if(re){let te=at(ne);t.texStorage2D(i.TEXTURE_2D,Ee,Se,te.width,te.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Le,ne)}else t.texImage2D(i.TEXTURE_2D,0,Se,ue,Le,ne);p(y)&&h(Q),le.__version=V.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function J(M,y,R){if(y.image.length!==6)return;let Q=be(M,y),Y=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+R);let V=n.get(Y);if(Y.version!==V.__version||Q===!0){t.activeTexture(i.TEXTURE0+R);let le=qe.getPrimaries(qe.workingColorSpace),ee=y.colorSpace===Ln?null:qe.getPrimaries(y.colorSpace),Ae=y.colorSpace===Ln||le===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let me=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!me&&!ne?ue[$]=_(y.image[$],!0,s.maxCubemapSize):ue[$]=ne?y.image[$].image:y.image[$],ue[$]=dt(y,ue[$]);let Le=ue[0],Se=o.convert(y.format,y.colorSpace),fe=o.convert(y.type),Qe=m(y.internalFormat,Se,fe,y.colorSpace),L=y.isVideoTexture!==!0,re=V.__version===void 0||Q===!0,ce=Y.dataReady,Ee=C(y,Le);ye(i.TEXTURE_CUBE_MAP,y);let te;if(me){L&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Qe,Le.width,Le.height);for(let $=0;$<6;$++){te=ue[$].mipmaps;for(let Ce=0;Ce<te.length;Ce++){let Ne=te[Ce];y.format!==Zt?Se!==null?L?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce,0,0,Ne.width,Ne.height,Se,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce,Qe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce,0,0,Ne.width,Ne.height,Se,fe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce,Qe,Ne.width,Ne.height,0,Se,fe,Ne.data)}}}else{if(te=y.mipmaps,L&&re){te.length>0&&Ee++;let $=at(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Qe,$.width,$.height)}for(let $=0;$<6;$++)if(ne){L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,Se,fe,ue[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Qe,ue[$].width,ue[$].height,0,Se,fe,ue[$].data);for(let Ce=0;Ce<te.length;Ce++){let it=te[Ce].image[$].image;L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce+1,0,0,it.width,it.height,Se,fe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce+1,Qe,it.width,it.height,0,Se,fe,it.data)}}else{L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se,fe,ue[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Qe,Se,fe,ue[$]);for(let Ce=0;Ce<te.length;Ce++){let Ne=te[Ce];L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce+1,0,0,Se,fe,Ne.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce+1,Qe,Se,fe,Ne.image[$])}}}p(y)&&h(i.TEXTURE_CUBE_MAP),V.__version=Y.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function se(M,y,R,Q,Y,V){let le=o.convert(R.format,R.colorSpace),ee=o.convert(R.type),Ae=m(R.internalFormat,le,ee,R.colorSpace),me=n.get(y),ne=n.get(R);if(ne.__renderTarget=y,!me.__hasExternalTextures){let ue=Math.max(1,y.width>>V),Le=Math.max(1,y.height>>V);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,V,Ae,ue,Le,y.depth,0,le,ee,null):t.texImage2D(Y,V,Ae,ue,Le,0,le,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),_e(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,ne.__webglTexture,0,Ze(y)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,ne.__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(M,y,R){if(i.bindRenderbuffer(i.RENDERBUFFER,M),y.depthBuffer){let Q=y.depthTexture,Y=Q&&Q.isDepthTexture?Q.type:null,V=v(y.stencilBuffer,Y),le=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=Ze(y);_e(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,V,y.width,y.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,V,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,V,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,M)}else{let Q=y.textures;for(let Y=0;Y<Q.length;Y++){let V=Q[Y],le=o.convert(V.format,V.colorSpace),ee=o.convert(V.type),Ae=m(V.internalFormat,le,ee,V.colorSpace),me=Ze(y);R&&_e(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ae,y.width,y.height):_e(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G(y.depthTexture,0);let Y=Q.__webglTexture,V=Ze(y);if(y.depthTexture.format===Hi)_e(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(y.depthTexture.format===ji)_e(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function ge(M){let y=n.get(M),R=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let Q=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",Y)};Q.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=Q}if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let Q=M.texture.mipmaps;Q&&Q.length>0?ae(y.__webglFramebuffer[0],M):ae(y.__webglFramebuffer,M)}else if(R){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),pe(y.__webglDepthbuffer[Q],M,!1);else{let Y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,V)}}else{let Q=M.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),pe(y.__webglDepthbuffer,M,!1);else{let Y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,V)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(M,y,R){let Q=n.get(M);y!==void 0&&se(Q.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&ge(M)}function T(M){let y=M.texture,R=n.get(M),Q=n.get(y);M.addEventListener("dispose",S);let Y=M.textures,V=M.isWebGLCubeRenderTarget===!0,le=Y.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,r.memory.textures++),V){R.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(y.mipmaps&&y.mipmaps.length>0){R.__webglFramebuffer[ee]=[];for(let Ae=0;Ae<y.mipmaps.length;Ae++)R.__webglFramebuffer[ee][Ae]=i.createFramebuffer()}else R.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){R.__webglFramebuffer=[];for(let ee=0;ee<y.mipmaps.length;ee++)R.__webglFramebuffer[ee]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(le)for(let ee=0,Ae=Y.length;ee<Ae;ee++){let me=n.get(Y[ee]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),r.memory.textures++)}if(M.samples>0&&_e(M)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let ee=0;ee<Y.length;ee++){let Ae=Y[ee];R.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[ee]);let me=o.convert(Ae.format,Ae.colorSpace),ne=o.convert(Ae.type),ue=m(Ae.internalFormat,me,ne,Ae.colorSpace,M.isXRRenderTarget===!0),Le=Ze(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ue,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,R.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(R.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ye(i.TEXTURE_CUBE_MAP,y);for(let ee=0;ee<6;ee++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)se(R.__webglFramebuffer[ee][Ae],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ae);else se(R.__webglFramebuffer[ee],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(y)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let ee=0,Ae=Y.length;ee<Ae;ee++){let me=Y[ee],ne=n.get(me),ue=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ue=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),ye(ue,me),se(R.__webglFramebuffer,M,me,i.COLOR_ATTACHMENT0+ee,ue,0),p(me)&&h(ue)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ee=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,Q.__webglTexture),ye(ee,y),y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)se(R.__webglFramebuffer[Ae],M,y,i.COLOR_ATTACHMENT0,ee,Ae);else se(R.__webglFramebuffer,M,y,i.COLOR_ATTACHMENT0,ee,0);p(y)&&h(ee),t.unbindTexture()}M.depthBuffer&&ge(M)}function Ge(M){let y=M.textures;for(let R=0,Q=y.length;R<Q;R++){let Y=y[R];if(p(Y)){let V=b(M),le=n.get(Y).__webglTexture;t.bindTexture(V,le),h(V),t.unbindTexture()}}}let De=[],Me=[];function ve(M){if(M.samples>0){if(_e(M)===!1){let y=M.textures,R=M.width,Q=M.height,Y=i.COLOR_BUFFER_BIT,V=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(M),ee=y.length>1;if(ee)for(let me=0;me<y.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let Ae=M.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let me=0;me<y.length;me++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[me]);let ne=n.get(y[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,R,Q,0,0,R,Q,Y,i.NEAREST),c===!0&&(De.length=0,Me.length=0,De.push(i.COLOR_ATTACHMENT0+me),M.depthBuffer&&M.resolveDepthBuffer===!1&&(De.push(V),Me.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<y.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,le.__webglColorRenderbuffer[me]);let ne=n.get(y[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ze(M){return Math.min(s.maxSamples,M.samples)}function _e(M){let y=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ue(M){let y=r.render.frame;f.get(M)!==y&&(f.set(M,y),M.update())}function dt(M,y){let R=M.colorSpace,Q=M.format,Y=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||R!==di&&R!==Ln&&(qe.getTransfer(R)===je?(Q!==Zt||Y!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),y}function at(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=ke,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=se,this.useMultisampledRTT=_e}function WA(i,e){function t(n,s=Ln){let o,r=qe.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ra)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Da)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ba)return i.BYTE;if(n===Ta)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===qt)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===Pa)return i.ALPHA;if(n===La)return i.RGB;if(n===Zt)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===Bs||n===Ts||n===Rs||n===Ds)if(r===je)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Bs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ts)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Bs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ts)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===er||n===tr||n===nr)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===$o)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===er)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ir||n===sr||n===or)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ir||n===sr)return r===je?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===or)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rr||n===ar||n===lr||n===cr||n===hr||n===fr||n===dr||n===ur||n===pr||n===Ar||n===mr||n===gr||n===vr||n===xr)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===rr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ar)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ur)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ar)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xr)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yr||n===_r||n===wr)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===yr)return r===je?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_r)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Er||n===br||n===Ir||n===Cr)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Er)return o.COMPRESSED_RED_RGTC1_EXT;if(n===br)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ir)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XA=`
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

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:qA,fragmentShader:XA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends Tn{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,f=null,d=null,u=null,A=null,g=null,_=typeof XRWebGLBinding<"u",p=new $a,h={},b=t.getContextAttributes(),m=null,v=null,C=[],I=[],S=new We,D=null,w=new St;w.viewport=new tt;let x=new St;x.viewport=new tt;let B=[w,x],P=new Fo,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=C[W];return J===void 0&&(J=new Xi,C[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=C[W];return J===void 0&&(J=new Xi,C[W]=J),J.getGripSpace()},this.getHand=function(W){let J=C[W];return J===void 0&&(J=new Xi,C[W]=J),J.getHandSpace()};function G(W){let J=I.indexOf(W.inputSource);if(J===-1)return;let se=C[J];se!==void 0&&(se.update(W.inputSource,W.frame,l||r),se.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let W=0;W<C.length;W++){let J=I[W];J!==null&&(I[W]=null,C[W].disconnect(J))}N=null,F=null,p.reset();for(let W in h)delete h[W];e.setRenderTarget(m),A=null,u=null,d=null,s=null,v=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:A},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,pe=null,ae=null;b.depth&&(ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?ji:Hi,pe=b.stencil?Zi:gn);let ge={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new gt(u.textureWidth,u.textureHeight,{format:Zt,type:mn,depthTexture:new Rn(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};A=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),v=new gt(A.framebufferWidth,A.framebufferHeight,{format:Zt,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(W){for(let J=0;J<W.removed.length;J++){let se=W.removed[J],pe=I.indexOf(se);pe>=0&&(I[pe]=null,C[pe].disconnect(se))}for(let J=0;J<W.added.length;J++){let se=W.added[J],pe=I.indexOf(se);if(pe===-1){for(let ge=0;ge<C.length;ge++)if(ge>=I.length){I.push(se),pe=ge;break}else if(I[ge]===null){I[ge]=se,pe=ge;break}if(pe===-1)break}let ae=C[pe];ae&&ae.connect(se)}}let k=new O,Z=new O;function j(W,J,se){k.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(se.matrixWorld);let pe=k.distanceTo(Z),ae=J.projectionMatrix.elements,ge=se.projectionMatrix.elements,ke=ae[14]/(ae[10]-1),T=ae[14]/(ae[10]+1),Ge=(ae[9]+1)/ae[5],De=(ae[9]-1)/ae[5],Me=(ae[8]-1)/ae[0],ve=(ge[8]+1)/ge[0],Ze=ke*Me,_e=ke*ve,Ue=pe/(-Me+ve),dt=Ue*-Me;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(dt),W.translateZ(Ue),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ae[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let at=ke+Ue,M=T+Ue,y=Ze-dt,R=_e+(pe-dt),Q=Ge*T/M*at,Y=De*T/M*at;W.projectionMatrix.makePerspective(y,R,Q,Y,at,M),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function oe(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,se=W.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(se=p.depthFar)),P.near=x.near=w.near=J,P.far=x.far=w.far=se,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=W.layers.mask|6,w.layers.mask=P.layers.mask&3,x.layers.mask=P.layers.mask&5;let pe=W.parent,ae=P.cameras;oe(P,pe);for(let ge=0;ge<ae.length;ge++)oe(ae[ge],pe);ae.length===2?j(P,w,x):P.projectionMatrix.copy(w.projectionMatrix),ye(W,P,pe)};function ye(W,J,se){se===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=mo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&A===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(W){return h[W]};let be=null;function we(W,J){if(f=J.getViewerPose(l||r),g=J,f!==null){let se=f.views;A!==null&&(e.setRenderTargetFramebuffer(v,A.framebuffer),e.setRenderTarget(v));let pe=!1;se.length!==P.cameras.length&&(P.cameras.length=0,pe=!0);for(let T=0;T<se.length;T++){let Ge=se[T],De=null;if(A!==null)De=A.getViewport(Ge);else{let ve=d.getViewSubImage(u,Ge);De=ve.viewport,T===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let Me=B[T];Me===void 0&&(Me=new St,Me.layers.enable(T),Me.viewport=new tt,B[T]=Me),Me.matrix.fromArray(Ge.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ge.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(De.x,De.y,De.width,De.height),T===0&&(P.matrix.copy(Me.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),pe===!0&&P.cameras.push(Me)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let T=d.getDepthInformation(se[0]);T&&T.isValid&&T.texture&&p.init(T,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let T=0;T<se.length;T++){let Ge=se[T].camera;if(Ge){let De=h[Ge];De||(De=new _s,h[Ge]=De);let Me=d.getCameraImage(Ge);De.sourceTexture=Me}}}}for(let se=0;se<C.length;se++){let pe=I[se],ae=C[se];pe!==null&&ae!==void 0&&ae.update(pe,J,l||r)}be&&be(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Be=new nh;Be.setAnimationLoop(we),this.setAnimationLoop=function(W){be=W},this.dispose=function(){}}},Ci=new dn,YA=new rt;function JA(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Na(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,b,m,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(p,h):h.isMeshToonMaterial?(o(p,h),d(p,h)):h.isMeshPhongMaterial?(o(p,h),f(p,h)):h.isMeshStandardMaterial?(o(p,h),u(p,h),h.isMeshPhysicalMaterial&&A(p,h,v)):h.isMeshMatcapMaterial?(o(p,h),g(p,h)):h.isMeshDepthMaterial?o(p,h):h.isMeshDistanceMaterial?(o(p,h),_(p,h)):h.isMeshNormalMaterial?o(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?c(p,h,b,m):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Et&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Et&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let b=e.get(h),m=b.envMap,v=b.envMapRotation;m&&(p.envMap.value=m,Ci.copy(v),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),p.envMapRotation.value.setFromMatrix4(YA.makeRotationFromEuler(Ci)),p.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,b,m){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*b,p.scale.value=m*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function A(p,h,b){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Et&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){let b=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function KA(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,m){let v=m.program;n.uniformBlockBinding(b,v)}function l(b,m){let v=s[b.id];v===void 0&&(g(b),v=f(b),s[b.id]=v,b.addEventListener("dispose",p));let C=m.program;n.updateUBOMapping(b,C);let I=e.render.frame;o[b.id]!==I&&(u(b),o[b.id]=I)}function f(b){let m=d();b.__bindingPointIndex=m;let v=i.createBuffer(),C=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,v),v}function d(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let m=s[b.id],v=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let I=0,S=v.length;I<S;I++){let D=Array.isArray(v[I])?v[I]:[v[I]];for(let w=0,x=D.length;w<x;w++){let B=D[w];if(A(B,I,w,C)===!0){let P=B.__offset,N=Array.isArray(B.value)?B.value:[B.value],F=0;for(let G=0;G<N.length;G++){let H=N[G],K=_(H);typeof H=="number"||typeof H=="boolean"?(B.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,P+F,B.__data)):H.isMatrix3?(B.__data[0]=H.elements[0],B.__data[1]=H.elements[1],B.__data[2]=H.elements[2],B.__data[3]=0,B.__data[4]=H.elements[3],B.__data[5]=H.elements[4],B.__data[6]=H.elements[5],B.__data[7]=0,B.__data[8]=H.elements[6],B.__data[9]=H.elements[7],B.__data[10]=H.elements[8],B.__data[11]=0):(H.toArray(B.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(b,m,v,C){let I=b.value,S=m+"_"+v;if(C[S]===void 0)return typeof I=="number"||typeof I=="boolean"?C[S]=I:C[S]=I.clone(),!0;{let D=C[S];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return C[S]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function g(b){let m=b.uniforms,v=0,C=16;for(let S=0,D=m.length;S<D;S++){let w=Array.isArray(m[S])?m[S]:[m[S]];for(let x=0,B=w.length;x<B;x++){let P=w[x],N=Array.isArray(P.value)?P.value:[P.value];for(let F=0,G=N.length;F<G;F++){let H=N[F],K=_(H),k=v%C,Z=k%K.boundary,j=k+Z;v+=Z,j!==0&&C-j<K.storage&&(v+=C-j),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=K.storage}}}let I=v%C;return I>0&&(v+=C-I),b.__size=v,b.__cache={},this}function _(b){let m={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(m.boundary=4,m.storage=4):b.isVector2?(m.boundary=8,m.storage=8):b.isVector3||b.isColor?(m.boundary=16,m.storage=12):b.isVector4?(m.boundary=16,m.storage=16):b.isMatrix3?(m.boundary=48,m.storage=48):b.isMatrix4?(m.boundary=64,m.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),m}function p(b){let m=b.target;m.removeEventListener("dispose",p);let v=r.indexOf(m.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[m.id]),delete s[m.id],delete o[m.id]}function h(){for(let b in s)i.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:c,update:l,dispose:h}}var Rr=class{constructor(e={}){let{canvas:t=Sc(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=r;let g=new Uint32Array(4),_=new Int32Array(4),p=null,h=null,b=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=Ot;let I=0,S=0,D=null,w=-1,x=null,B=new tt,P=new tt,N=null,F=new Je(0),G=0,H=t.width,K=t.height,k=1,Z=null,j=null,oe=new tt(0,0,H,K),ye=new tt(0,0,H,K),be=!1,we=new ys,Be=!1,W=!1,J=new rt,se=new O,pe=new tt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function ke(){return D===null?k:1}let T=n;function Ge(E,U){return t.getContext(E,U)}try{let E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",te,!1),T===null){let U="webgl2";if(T=Ge(U,E),T===null)throw Ge(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let De,Me,ve,Ze,_e,Ue,dt,at,M,y,R,Q,Y,V,le,ee,Ae,me,ne,ue,Le,Se,fe,Qe;function L(){De=new pp(T),De.init(),Se=new WA(T,De),Me=new ap(T,De,e,Se),ve=new VA(T,De),Me.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),Ze=new gp(T),_e=new TA,Ue=new HA(T,De,ve,_e,Me,Se,Ze),dt=new cp(v),at=new up(v),M=new Ef(T),fe=new op(T,M),y=new Ap(T,M,Ze,fe),R=new xp(T,y,M,Ze),ne=new vp(T,Me,Ue),ee=new lp(_e),Q=new BA(v,dt,at,De,Me,fe,ee),Y=new JA(v,_e),V=new DA,le=new zA(De),me=new sp(v,dt,at,ve,R,A,c),Ae=new OA(v,R,Me),Qe=new KA(T,Ze,Me,ve),ue=new rp(T,De,Ze),Le=new mp(T,De,Ze),Ze.programs=Q.programs,v.capabilities=Me,v.extensions=De,v.properties=_e,v.renderLists=V,v.shadowMap=Ae,v.state=ve,v.info=Ze}L();let re=new el(v,T);this.xr=re,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=De.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=De.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(H,K,!1))},this.getSize=function(E){return E.set(H,K)},this.setSize=function(E,U,q=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,K=U,t.width=Math.floor(E*k),t.height=Math.floor(U*k),q===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(H*k,K*k).floor()},this.setDrawingBufferSize=function(E,U,q){H=E,K=U,k=q,t.width=Math.floor(E*q),t.height=Math.floor(U*q),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(B)},this.getViewport=function(E){return E.copy(oe)},this.setViewport=function(E,U,q,X){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,U,q,X),ve.viewport(B.copy(oe).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(ye)},this.setScissor=function(E,U,q,X){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,U,q,X),ve.scissor(P.copy(ye).multiplyScalar(k).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(E){ve.setScissorTest(be=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,q=!0){let X=0;if(E){let z=!1;if(D!==null){let ie=D.texture.format;z=ie===jo||ie===Zo||ie===Ko}if(z){let ie=D.texture.type,de=ie===mn||ie===gn||ie===Ji||ie===Zi||ie===Xo||ie===Yo,Ie=me.getClearColor(),xe=me.getClearAlpha(),Pe=Ie.r,Fe=Ie.g,Te=Ie.b;de?(g[0]=Pe,g[1]=Fe,g[2]=Te,g[3]=xe,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Pe,_[1]=Fe,_[2]=Te,_[3]=xe,T.clearBufferiv(T.COLOR,0,_))}else X|=T.COLOR_BUFFER_BIT}U&&(X|=T.DEPTH_BUFFER_BIT),q&&(X|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",te,!1),me.dispose(),V.dispose(),le.dispose(),_e.dispose(),dt.dispose(),at.dispose(),R.dispose(),fe.dispose(),Qe.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",ln),re.removeEventListener("sessionend",Al),ii.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=Ze.autoReset,U=Ae.enabled,q=Ae.autoUpdate,X=Ae.needsUpdate,z=Ae.type;L(),Ze.autoReset=E,Ae.enabled=U,Ae.autoUpdate=q,Ae.needsUpdate=X,Ae.type=z}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){let U=E.target;U.removeEventListener("dispose",$),Ce(U)}function Ce(E){Ne(E),_e.remove(E)}function Ne(E){let U=_e.get(E).programs;U!==void 0&&(U.forEach(function(q){Q.releaseProgram(q)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,X,z,ie){U===null&&(U=ae);let de=z.isMesh&&z.matrixWorld.determinant()<0,Ie=Fh(E,U,q,X,z);ve.setMaterial(X,de);let xe=q.index,Pe=1;if(X.wireframe===!0){if(xe=y.getWireframeAttribute(q),xe===void 0)return;Pe=2}let Fe=q.drawRange,Te=q.attributes.position,Ve=Fe.start*Pe,$e=(Fe.start+Fe.count)*Pe;ie!==null&&(Ve=Math.max(Ve,ie.start*Pe),$e=Math.min($e,(ie.start+ie.count)*Pe)),xe!==null?(Ve=Math.max(Ve,0),$e=Math.min($e,xe.count)):Te!=null&&(Ve=Math.max(Ve,0),$e=Math.min($e,Te.count));let ft=$e-Ve;if(ft<0||ft===1/0)return;fe.setup(z,X,Ie,q,xe);let st,nt=ue;if(xe!==null&&(st=M.get(xe),nt=Le,nt.setIndex(st)),z.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*ke()),nt.setMode(T.LINES)):nt.setMode(T.TRIANGLES);else if(z.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),ve.setLineWidth(Re*ke()),z.isLineSegments?nt.setMode(T.LINES):z.isLineLoop?nt.setMode(T.LINE_LOOP):nt.setMode(T.LINE_STRIP)}else z.isPoints?nt.setMode(T.POINTS):z.isSprite&&nt.setMode(T.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))nt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Re=z._multiDrawStarts,lt=z._multiDrawCounts,Xe=z._multiDrawCount,Nt=xe?M.get(xe).bytesPerElement:1,Bi=_e.get(X).currentProgram.getUniforms();for(let zt=0;zt<Xe;zt++)Bi.setValue(T,"_gl_DrawID",zt),nt.render(Re[zt]/Nt,lt[zt])}else if(z.isInstancedMesh)nt.renderInstances(Ve,ft,z.count);else if(q.isInstancedBufferGeometry){let Re=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,lt=Math.min(q.instanceCount,Re);nt.renderInstances(Ve,ft,lt)}else nt.render(Ve,ft)};function it(E,U,q){E.transparent===!0&&E.side===vt&&E.forceSinglePass===!1?(E.side=Et,E.needsUpdate=!0,Gs(E,U,q),E.side=Bn,E.needsUpdate=!0,Gs(E,U,q),E.side=vt):Gs(E,U,q)}this.compile=function(E,U,q=null){q===null&&(q=E),h=le.get(q),h.init(U),m.push(h),q.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),E!==q&&E.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();let X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ie=z.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let Ie=ie[de];it(Ie,q,z),X.add(Ie)}else it(ie,q,z),X.add(ie)}),h=m.pop(),X},this.compileAsync=function(E,U,q=null){let X=this.compile(E,U,q);return new Promise(z=>{function ie(){if(X.forEach(function(de){_e.get(de).currentProgram.isReady()&&X.delete(de)}),X.size===0){z(E);return}setTimeout(ie,10)}De.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Ke=null;function wn(E){Ke&&Ke(E)}function ln(){ii.stop()}function Al(){ii.start()}let ii=new nh;ii.setAnimationLoop(wn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(E){Ke=E,re.setAnimationLoop(E),E===null?ii.stop():ii.start()},re.addEventListener("sessionstart",ln),re.addEventListener("sessionend",Al),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,U,D),h=le.get(E,m.length),h.init(U),m.push(h),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),we.setFromProjectionMatrix(J,nn,U.reversedDepth),W=this.localClippingEnabled,Be=ee.init(this.clippingPlanes,W),p=V.get(E,b.length),p.init(),b.push(p),re.enabled===!0&&re.isPresenting===!0){let ie=v.xr.getDepthSensingMesh();ie!==null&&Wr(ie,U,-1/0,v.sortObjects)}Wr(E,U,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Z,j),ge=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ge&&me.addToRenderList(p,E),this.info.render.frame++,Be===!0&&ee.beginShadows();let q=h.state.shadowsArray;Ae.render(q,E,U),Be===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=p.opaque,z=p.transmissive;if(h.setupLights(),U.isArrayCamera){let ie=U.cameras;if(z.length>0)for(let de=0,Ie=ie.length;de<Ie;de++){let xe=ie[de];gl(X,z,E,xe)}ge&&me.render(E);for(let de=0,Ie=ie.length;de<Ie;de++){let xe=ie[de];ml(p,E,xe,xe.viewport)}}else z.length>0&&gl(X,z,E,U),ge&&me.render(E),ml(p,E,U);D!==null&&S===0&&(Ue.updateMultisampleRenderTarget(D),Ue.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,U),fe.resetDefaultState(),w=-1,x=null,m.pop(),m.length>0?(h=m[m.length-1],Be===!0&&ee.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Wr(E,U,q,X){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||we.intersectsSprite(E)){X&&pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);let de=R.update(E),Ie=E.material;Ie.visible&&p.push(E,de,Ie,q,pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||we.intersectsObject(E))){let de=R.update(E),Ie=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pe.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),pe.copy(de.boundingSphere.center)),pe.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(Ie)){let xe=de.groups;for(let Pe=0,Fe=xe.length;Pe<Fe;Pe++){let Te=xe[Pe],Ve=Ie[Te.materialIndex];Ve&&Ve.visible&&p.push(E,de,Ve,q,pe.z,Te)}}else Ie.visible&&p.push(E,de,Ie,q,pe.z,null)}}let ie=E.children;for(let de=0,Ie=ie.length;de<Ie;de++)Wr(ie[de],U,q,X)}function ml(E,U,q,X){let z=E.opaque,ie=E.transmissive,de=E.transparent;h.setupLightsView(q),Be===!0&&ee.setGlobalState(v.clippingPlanes,q),X&&ve.viewport(B.copy(X)),z.length>0&&Os(z,U,q),ie.length>0&&Os(ie,U,q),de.length>0&&Os(de,U,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function gl(E,U,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[X.id]===void 0&&(h.state.transmissionRenderTarget[X.id]=new gt(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?Ki:mn,minFilter:An,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ie=h.state.transmissionRenderTarget[X.id],de=X.viewport||B;ie.setSize(de.z*v.transmissionResolutionScale,de.w*v.transmissionResolutionScale);let Ie=v.getRenderTarget(),xe=v.getActiveCubeFace(),Pe=v.getActiveMipmapLevel();v.setRenderTarget(ie),v.getClearColor(F),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),ge&&me.render(q);let Fe=v.toneMapping;v.toneMapping=Pn;let Te=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),h.setupLightsView(X),Be===!0&&ee.setGlobalState(v.clippingPlanes,X),Os(E,q,X),Ue.updateMultisampleRenderTarget(ie),Ue.updateRenderTargetMipmap(ie),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let $e=0,ft=U.length;$e<ft;$e++){let st=U[$e],nt=st.object,Re=st.geometry,lt=st.material,Xe=st.group;if(lt.side===vt&&nt.layers.test(X.layers)){let Nt=lt.side;lt.side=Et,lt.needsUpdate=!0,vl(nt,q,X,Re,lt,Xe),lt.side=Nt,lt.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ue.updateMultisampleRenderTarget(ie),Ue.updateRenderTargetMipmap(ie))}v.setRenderTarget(Ie,xe,Pe),v.setClearColor(F,G),Te!==void 0&&(X.viewport=Te),v.toneMapping=Fe}function Os(E,U,q){let X=U.isScene===!0?U.overrideMaterial:null;for(let z=0,ie=E.length;z<ie;z++){let de=E[z],Ie=de.object,xe=de.geometry,Pe=de.group,Fe=de.material;Fe.allowOverride===!0&&X!==null&&(Fe=X),Ie.layers.test(q.layers)&&vl(Ie,U,q,xe,Fe,Pe)}}function vl(E,U,q,X,z,ie){E.onBeforeRender(v,U,q,X,z,ie),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,U,q,X,E,ie),z.transparent===!0&&z.side===vt&&z.forceSinglePass===!1?(z.side=Et,z.needsUpdate=!0,v.renderBufferDirect(q,U,X,z,E,ie),z.side=Bn,z.needsUpdate=!0,v.renderBufferDirect(q,U,X,z,E,ie),z.side=vt):v.renderBufferDirect(q,U,X,z,E,ie),E.onAfterRender(v,U,q,X,z,ie)}function Gs(E,U,q){U.isScene!==!0&&(U=ae);let X=_e.get(E),z=h.state.lights,ie=h.state.shadowsArray,de=z.state.version,Ie=Q.getParameters(E,z.state,ie,U,q),xe=Q.getProgramCacheKey(Ie),Pe=X.programs;X.environment=E.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(E.isMeshStandardMaterial?at:dt).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",$),Pe=new Map,X.programs=Pe);let Fe=Pe.get(xe);if(Fe!==void 0){if(X.currentProgram===Fe&&X.lightsStateVersion===de)return yl(E,Ie),Fe}else Ie.uniforms=Q.getUniforms(E),E.onBeforeCompile(Ie,v),Fe=Q.acquireProgram(Ie,xe),Pe.set(xe,Fe),X.uniforms=Ie.uniforms;let Te=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=ee.uniform),yl(E,Ie),X.needsLights=Nh(E),X.lightsStateVersion=de,X.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.lightProbe.value=z.state.probe,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.directionalShadowMap.value=z.state.directionalShadowMap,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotShadowMap.value=z.state.spotShadowMap,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMap.value=z.state.pointShadowMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Fe,X.uniformsList=null,Fe}function xl(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=ts.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function yl(E,U){let q=_e.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Fh(E,U,q,X,z){U.isScene!==!0&&(U=ae),Ue.resetTextureUnits();let ie=U.fog,de=X.isMeshStandardMaterial?U.environment:null,Ie=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:di,xe=(X.isMeshStandardMaterial?at:dt).get(X.envMap||de),Pe=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Fe=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Te=!!q.morphAttributes.position,Ve=!!q.morphAttributes.normal,$e=!!q.morphAttributes.color,ft=Pn;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ft=v.toneMapping);let st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nt=st!==void 0?st.length:0,Re=_e.get(X),lt=h.state.lights;if(Be===!0&&(W===!0||E!==x)){let Rt=E===x&&X.id===w;ee.setState(X,E,Rt)}let Xe=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==lt.state.version||Re.outputColorSpace!==Ie||z.isBatchedMesh&&Re.batching===!1||!z.isBatchedMesh&&Re.batching===!0||z.isBatchedMesh&&Re.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Re.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Re.instancing===!1||!z.isInstancedMesh&&Re.instancing===!0||z.isSkinnedMesh&&Re.skinning===!1||!z.isSkinnedMesh&&Re.skinning===!0||z.isInstancedMesh&&Re.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Re.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Re.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Re.instancingMorph===!1&&z.morphTexture!==null||Re.envMap!==xe||X.fog===!0&&Re.fog!==ie||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ee.numPlanes||Re.numIntersection!==ee.numIntersection)||Re.vertexAlphas!==Pe||Re.vertexTangents!==Fe||Re.morphTargets!==Te||Re.morphNormals!==Ve||Re.morphColors!==$e||Re.toneMapping!==ft||Re.morphTargetsCount!==nt)&&(Xe=!0):(Xe=!0,Re.__version=X.version);let Nt=Re.currentProgram;Xe===!0&&(Nt=Gs(X,U,z));let Bi=!1,zt=!1,is=!1,ct=Nt.getUniforms(),Xt=Re.uniforms;if(ve.useProgram(Nt.program)&&(Bi=!0,zt=!0,is=!0),X.id!==w&&(w=X.id,zt=!0),Bi||x!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ct.setValue(T,"projectionMatrix",E.projectionMatrix),ct.setValue(T,"viewMatrix",E.matrixWorldInverse);let Ft=ct.map.cameraPosition;Ft!==void 0&&Ft.setValue(T,se.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&ct.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ct.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,zt=!0,is=!0)}if(z.isSkinnedMesh){ct.setOptional(T,z,"bindMatrix"),ct.setOptional(T,z,"bindMatrixInverse");let Rt=z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ct.setValue(T,"boneTexture",Rt.boneTexture,Ue))}z.isBatchedMesh&&(ct.setOptional(T,z,"batchingTexture"),ct.setValue(T,"batchingTexture",z._matricesTexture,Ue),ct.setOptional(T,z,"batchingIdTexture"),ct.setValue(T,"batchingIdTexture",z._indirectTexture,Ue),ct.setOptional(T,z,"batchingColorTexture"),z._colorsTexture!==null&&ct.setValue(T,"batchingColorTexture",z._colorsTexture,Ue));let Yt=q.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&ne.update(z,q,Nt),(zt||Re.receiveShadow!==z.receiveShadow)&&(Re.receiveShadow=z.receiveShadow,ct.setValue(T,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Xt.envMap.value=xe,Xt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(Xt.envMapIntensity.value=U.environmentIntensity),zt&&(ct.setValue(T,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&Uh(Xt,is),ie&&X.fog===!0&&Y.refreshFogUniforms(Xt,ie),Y.refreshMaterialUniforms(Xt,X,k,K,h.state.transmissionRenderTarget[E.id]),ts.upload(T,xl(Re),Xt,Ue)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ts.upload(T,xl(Re),Xt,Ue),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ct.setValue(T,"center",z.center),ct.setValue(T,"modelViewMatrix",z.modelViewMatrix),ct.setValue(T,"normalMatrix",z.normalMatrix),ct.setValue(T,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Rt=X.uniformsGroups;for(let Ft=0,qr=Rt.length;Ft<qr;Ft++){let si=Rt[Ft];Qe.update(si,Nt),Qe.bind(si,Nt)}}return Nt}function Uh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Nh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,U,q){let X=_e.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),_e.get(E.texture).__webglTexture=U,_e.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let q=_e.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0};let zh=T.createFramebuffer();this.setRenderTarget=function(E,U=0,q=0){D=E,I=U,S=q;let X=!0,z=null,ie=!1,de=!1;if(E){let xe=_e.get(E);if(xe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(T.FRAMEBUFFER,null),X=!1;else if(xe.__webglFramebuffer===void 0)Ue.setupRenderTarget(E);else if(xe.__hasExternalTextures)Ue.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Te=E.depthTexture;if(xe.__boundDepthTexture!==Te){if(Te!==null&&_e.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(de=!0);let Fe=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?z=Fe[U][q]:z=Fe[U],ie=!0):E.samples>0&&Ue.useMultisampledRTT(E)===!1?z=_e.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[q]:z=Fe,B.copy(E.viewport),P.copy(E.scissor),N=E.scissorTest}else B.copy(oe).multiplyScalar(k).floor(),P.copy(ye).multiplyScalar(k).floor(),N=be;if(q!==0&&(z=zh),ve.bindFramebuffer(T.FRAMEBUFFER,z)&&X&&ve.drawBuffers(E,z),ve.viewport(B),ve.scissor(P),ve.setScissorTest(N),ie){let xe=_e.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,q)}else if(de){let xe=U;for(let Pe=0;Pe<E.textures.length;Pe++){let Fe=_e.get(E.textures[Pe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Pe,Fe.__webglTexture,q,xe)}}else if(E!==null&&q!==0){let xe=_e.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,xe.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(E,U,q,X,z,ie,de,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){ve.bindFramebuffer(T.FRAMEBUFFER,xe);try{let Pe=E.textures[Ie],Fe=Pe.format,Te=Pe.type;if(!Me.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-X&&q>=0&&q<=E.height-z&&(E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ie),T.readPixels(U,q,X,z,Se.convert(Fe),Se.convert(Te),ie))}finally{let Pe=D!==null?_e.get(D).__webglFramebuffer:null;ve.bindFramebuffer(T.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,X,z,ie,de,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe)if(U>=0&&U<=E.width-X&&q>=0&&q<=E.height-z){ve.bindFramebuffer(T.FRAMEBUFFER,xe);let Pe=E.textures[Ie],Fe=Pe.format,Te=Pe.type;if(!Me.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ve),T.bufferData(T.PIXEL_PACK_BUFFER,ie.byteLength,T.STREAM_READ),E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ie),T.readPixels(U,q,X,z,Se.convert(Fe),Se.convert(Te),0);let $e=D!==null?_e.get(D).__webglFramebuffer:null;ve.bindFramebuffer(T.FRAMEBUFFER,$e);let ft=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Bc(T,ft,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ve),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ie),T.deleteBuffer(Ve),T.deleteSync(ft),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,q=0){let X=Math.pow(2,-q),z=Math.floor(E.image.width*X),ie=Math.floor(E.image.height*X),de=U!==null?U.x:0,Ie=U!==null?U.y:0;Ue.setTexture2D(E,0),T.copyTexSubImage2D(T.TEXTURE_2D,q,0,0,de,Ie,z,ie),ve.unbindTexture()};let Qh=T.createFramebuffer(),kh=T.createFramebuffer();this.copyTextureToTexture=function(E,U,q=null,X=null,z=0,ie=null){ie===null&&(z!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0):ie=0);let de,Ie,xe,Pe,Fe,Te,Ve,$e,ft,st=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(q!==null)de=q.max.x-q.min.x,Ie=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,Pe=q.min.x,Fe=q.min.y,Te=q.isBox3?q.min.z:0;else{let Yt=Math.pow(2,-z);de=Math.floor(st.width*Yt),Ie=Math.floor(st.height*Yt),E.isDataArrayTexture?xe=st.depth:E.isData3DTexture?xe=Math.floor(st.depth*Yt):xe=1,Pe=0,Fe=0,Te=0}X!==null?(Ve=X.x,$e=X.y,ft=X.z):(Ve=0,$e=0,ft=0);let nt=Se.convert(U.format),Re=Se.convert(U.type),lt;U.isData3DTexture?(Ue.setTexture3D(U,0),lt=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ue.setTexture2DArray(U,0),lt=T.TEXTURE_2D_ARRAY):(Ue.setTexture2D(U,0),lt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);let Xe=T.getParameter(T.UNPACK_ROW_LENGTH),Nt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Bi=T.getParameter(T.UNPACK_SKIP_PIXELS),zt=T.getParameter(T.UNPACK_SKIP_ROWS),is=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,st.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,st.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Pe),T.pixelStorei(T.UNPACK_SKIP_ROWS,Fe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Te);let ct=E.isDataArrayTexture||E.isData3DTexture,Xt=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let Yt=_e.get(E),Rt=_e.get(U),Ft=_e.get(Yt.__renderTarget),qr=_e.get(Rt.__renderTarget);ve.bindFramebuffer(T.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ve.bindFramebuffer(T.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let si=0;si<xe;si++)ct&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,z,Te+si),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,ie,ft+si)),T.blitFramebuffer(Pe,Fe,de,Ie,Ve,$e,de,Ie,T.DEPTH_BUFFER_BIT,T.NEAREST);ve.bindFramebuffer(T.READ_FRAMEBUFFER,null),ve.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||_e.has(E)){let Yt=_e.get(E),Rt=_e.get(U);ve.bindFramebuffer(T.READ_FRAMEBUFFER,Qh),ve.bindFramebuffer(T.DRAW_FRAMEBUFFER,kh);for(let Ft=0;Ft<xe;Ft++)ct?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Yt.__webglTexture,z,Te+Ft):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Yt.__webglTexture,z),Xt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.__webglTexture,ie,ft+Ft):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,ie),z!==0?T.blitFramebuffer(Pe,Fe,de,Ie,Ve,$e,de,Ie,T.COLOR_BUFFER_BIT,T.NEAREST):Xt?T.copyTexSubImage3D(lt,ie,Ve,$e,ft+Ft,Pe,Fe,de,Ie):T.copyTexSubImage2D(lt,ie,Ve,$e,Pe,Fe,de,Ie);ve.bindFramebuffer(T.READ_FRAMEBUFFER,null),ve.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Xt?E.isDataTexture||E.isData3DTexture?T.texSubImage3D(lt,ie,Ve,$e,ft,de,Ie,xe,nt,Re,st.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(lt,ie,Ve,$e,ft,de,Ie,xe,nt,st.data):T.texSubImage3D(lt,ie,Ve,$e,ft,de,Ie,xe,nt,Re,st):E.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ie,Ve,$e,de,Ie,nt,Re,st.data):E.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ie,Ve,$e,st.width,st.height,nt,st.data):T.texSubImage2D(T.TEXTURE_2D,ie,Ve,$e,de,Ie,nt,Re,st);T.pixelStorei(T.UNPACK_ROW_LENGTH,Xe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Nt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Bi),T.pixelStorei(T.UNPACK_SKIP_ROWS,zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,is),ie===0&&U.generateMipmaps&&T.generateMipmap(lt),ve.unbindTexture()},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&Ue.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ue.setTextureCube(E,0):E.isData3DTexture?Ue.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ue.setTexture2DArray(E,0):Ue.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){I=0,S=0,D=null,ve.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var nl,Fn,sl,il={env:{emscripten_notify_memory_growth:function(i){sl=new Uint8Array(Fn.exports.memory.buffer)}}},Pr=class{init(){return nl||(nl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+ah).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,il)).then(this._init):WebAssembly.instantiate(Buffer.from(ah,"base64"),il).then(this._init),nl)}_init(e){Fn=e.instance,il.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Fn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,s=Fn.exports.malloc(n);sl.set(e,s),t=t||Number(Fn.exports.ZSTD_findDecompressedSize(s,n));let o=Fn.exports.malloc(t),r=Fn.exports.ZSTD_decompress(o,t,s,n),a=sl.slice(o,o+r);return Fn.exports.free(s),Fn.exports.free(o),a}},ah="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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";var ol=new Pr,ZA=i=>String.fromCharCode(...i.subarray(0,8)),$n=(i,e)=>new DataView(i.buffer,i.byteOffset+e,4).getUint32(0,!0);function lh(i){if(ZA(i)!=="WFPACK01")return i.slice();let e=$n(i,8),t=$n(i,12),n=new Uint8Array(e),s=16+12*t,o=0;for(let r=0;r<t;r++){let a=$n(i,16+12*r),c=$n(i,20+12*r),l=$n(i,24+12*r),f=ol.decode(i.subarray(s,s+l),a);if(f.length!==a)throw Error("\u8D44\u6E90\u89E3\u538B\u4E0D\u5B8C\u6574");if(!c)n.set(f,o);else{let d=new Uint32Array(n.buffer,o,a/4),u=a/4/c;for(let A=0;A<c;A++){let g=0;for(let _=0;_<u;_++){let p=A*4*u+_,h=f[p]|f[p+u]<<8|f[p+2*u]<<16|f[p+3*u]<<24;g=g+(h>>>1^-(h&1))>>>0,d[_*c+A]=g}}}o+=a,s+=l}if(o!==e||s!==i.length)throw Error("\u8D44\u6E90\u957F\u5EA6\u6821\u9A8C\u5931\u8D25");return n}function ch(i,e,t,n,s,o){let r=new Gt;i.add(r);let a=new Ht(2,2),c={value:0};function l(p,h,b){let m=new ut({transparent:!0,side:vt,depthWrite:!1,forceSinglePass:!0,uniforms:{clock:c,strength:{value:1},focus:{value:0}},vertexShader:`varying vec2 st;
    void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;uniform float clock,strength,focus;
    void main(){
     vec2 b=abs(st);
     vec3 gold=vec3(1.,.73,.20),mint=vec3(.18,.94,1.);
     vec3 ink=mix(mint,gold,focus);
     float alpha=1.;
     ${b}
     if(alpha<.008)discard;
     gl_FragColor=vec4(ink,alpha*strength);
    }`}),v=new Ye(a,m);return v.scale.set(p,h,1),r.add(v),v}let f=Array.from({length:13},()=>l(2.15,2.15,`
  float d=abs(st.y-.21+.72*b.x);
  alpha=(1.-smoothstep(.055,.15,d))*(1.-smoothstep(.44,.62,b.x));`)),d=e.map(p=>{let h=l(p.radius*1.2,p.radius*1.2,`
   float d=abs(length(st)-.83333);
   float aa=min(.084,max(fwidth(d),.006));
   float edge=1.-smoothstep(.012,.012+aa,d);
   float tick=smoothstep(.91,.98,cos(atan(st.y,st.x)*12.));
   alpha=.83*edge+.34*exp(-28.*d)+.4*tick*(1.-smoothstep(.023,.064,d));
   ink=mix(ink,vec3(1.),.34*edge+.21*tick);
   if(focus>.5)alpha+=.14*exp(-22.*abs(length(st)-.69-.13*fract(clock))); `);if(s(h,p.s,p.x,p.h),h.rotation.y=-o(p.s),t===4)for(let b of[-1,1]){let m=l(33,86,`
     vec2 cell=st*vec2(40.,117.);
     vec2 grid=abs(fract((cell.x+vec2(-cell.y,cell.y))/10.)-.5);
     float glow=exp(-min(grid.x,grid.y)*33.);
     float stripe=step(.946,b.x)*step(.48,fract(cell.y*.124+clock*.86));
     ink=mix(vec3(1.,.049,.017),gold,stripe);
     alpha=.19+.56*glow+.2*stripe;`);h.add(m),m.position.x=b*(33+p.radius)/h.scale.x,m.scale.divide(h.scale)}return h}),u=l(49,2.8,`
   float square=mod(floor((st.x+1.)*32.)+floor((st.y+1.)*2.),2.);
   ink=b.y>.9?gold:mix(vec3(.035,.054,.078),vec3(1.),square);`);for(let p of[-49,49]){let h=l(1.1,98,"ink=mix(gold,vec3(1.,.93,.59),1.-smoothstep(.12,.55,b.x));");u.add(h),h.position.x=p/49,h.scale.divide(u.scale)}function A(p,h){if(p.visible=h>.002,!!p.visible){p.material.uniforms.strength.value=h;for(let b of p.children)b.material.uniforms.strength.value=h}}let g=p=>Math.max(0,Math.min(1,p));function _(p){let h=p.s,b=e[p.index];c.value=p.t,d.forEach((m,v)=>{let C=e[v].s-h;A(m,g((530-C)/235)*g(C/9)*(p.index===v?1:.47)),m.material.uniforms.focus.value=+(v===p.index)});for(let[m,v]of f.entries()){let C=(Math.floor(h/24)+1+m)*24,I=C-h;if(A(v,b&&C<b.s-6?g((I-8)/19)*g((315-I)/165)*(.67+.33*Math.cos(I*.071-p.t*4)):0),!v.visible)continue;let S=I/(b.s-h);s(v,C,p.x+(b.x-p.x)*S,p.h+(b.h-p.h)*S),v.rotation.y=-o(C)}A(u,g((645-n+h)/185)),u.visible&&s(u,n,0,p.h+7)}return{group:r,update:_}}var[hh,fh,Lr,dh,Fr,rl,uh]=[`precision highp float;
precision highp int;
struct Params {vec4 cam,fly,pose,body,motion,passInfo,nav,mode,course,light,kit,atlas,joints,response;};
uniform Params m;
uniform float pilotId;
float saturate(float x){return clamp(x,0.,1.);}
float path(float z,vec4 r){return r.x*sin(r.y*z)+r.z*(sin(r.w*z+.72)-sin(.72));}

vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the wf_fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}
// Orthographic light-space depth, with the centre snapped to whole texels.
// The reflected camera samples the same surface visibility as the main pass.
vec3 keyDirection(float site){
 return normalize(vec3(-.55,1.,.55));
}
vec3 sunPoint(vec3 p,vec3 anchor,float site){
 vec3 light=keyDirection(site);
 vec3 right=normalize(vec3(light.y,-light.x,0.));
 vec3 up=cross(light,right);
 vec2 axis=vec2(dot(p,right),dot(p,up));
 vec2 origin=round(vec2(dot(anchor,right),dot(anchor,up))*4.)*.25;
 return vec3((axis-origin)/256.,.5-dot(light,p-anchor)/1500.);
}
out vec3 wp; out vec4 paint; out float flag; out vec2 treeUV;

in vec3 position,stance;
in vec4 tint,root;
in float kind;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
struct Vertex {vec4 pos,col;};
void main(){
 Vertex v=Vertex(vec4(position,kind),tint);
 vec2 canopy=vec2(0.);
 vec3 p=position;
 if(v.pos.w== -2. && v.col.w==33.){
  vec2 pivot=v.col.xy;
  p.xy=spin(p.xy-pivot,.47*m.pose.w)+pivot;
  v.col=vec4(mix(vec3(.86,.89,.85),vec3(.89,.14,.045),v.col.z),0.);
 }
 if(v.pos.w== -2. && v.col.w==42.){
  // Use the city ray/box reflection pass for the landmark curtain walls.
  v.pos.w=0.;v.col.w=-7.;
 }
 if(v.pos.w== -2. && v.col.w>=43. && v.col.w<47.){
  float palette=floor(v.col.w)-43.;
  float trail=fract(v.col.w)/.875;
  float phase=fract(.297*m.pose.w+.231*palette+.007*p.z+step(0.,p.x)*.17);
  float age=max(.004,phase-.17*(1.-trail));
  vec3 velocity=v.col.xyz;
  p+=velocity*(1.-exp(-2.4*age));
  p.y-=age*age*22.;
  vec3 tint=palette==0.?vec3(1.,.56,.14):palette==1.?vec3(.99,.213,.204):palette==2.?vec3(.26,.75,.98):vec3(1.,.81,.46);
  float spark=.7+.3*cos(velocity.x*16.+age*66.);
  float fade=(1.-smoothstep(.48,1.,phase))*(.13+trail*trail)*spark;
  v.col=vec4(mix(tint,vec3(1.,.88,.62),trail*trail*.59)*fade*2.48,47.);
 }
 if(v.pos.w== -7.){
  vec4 base=root;
  float r=fract(base.z*.77253+base.x*.342);
  p.xz=spin(p.xz,6.283*r);
  p.y*=.46+.51*fract(r*57.791);
  p.zy=spin(p.zy,.34*sin(base.x));
  p=base.xyz+base.w*p*(1.-smoothstep(257.+22.*r,320.,base.z-m.cam.z));
  v.col.w=r;
 }else if(v.pos.w== -6.){
  vec4 rootLocal=root;
  float a=fract(rootLocal.x*5.3+rootLocal.z*.719)*6.283;
  p.xz=spin(p.xz,a);
  float gust=sin(rootLocal.x*.36+rootLocal.z*.62-m.pose.w*2.7)+.31*sin(m.pose.w*5.+a);
  p.x+=v.col.w*v.col.w*(.09+.14*gust);
  p.y*=1.-smoothstep(64.,98.,distance(rootLocal.xyz,m.cam.xyz));
  p=rootLocal.xyz+p*rootLocal.w;
  v.col.rgb*=mix(vec3(.22,.35,.25),vec3(1.28,1.19,1.16),v.col.w);
  v.col.rgb*=.7+.51*rootLocal.w;
  v.col.w=500.;v.pos.w=1.;
 }else if(v.pos.w== -5.){
  if(v.col.w==6.)p.xz=spin(p.xz,m.pose.w*31.4);
  if(v.col.w==7.)p.zy=spin(p.zy-vec2(-9.13,1.60),-m.pose.w*88.)+vec2(-9.13,1.60);
 }else if(v.pos.w== -3. || v.pos.w== -8. || v.pos.w== -9.){
  vec4 tree=root;
  float seed=fract(tree.x*.739+tree.z*.114);
  // Both meshes of an instance share its colour and local snow line.
  canopy=vec2(seed,saturate(p.y));
  {
   // Taper each species before the instance cutoff in Wildlife.swift.
   float reach=v.pos.w== -9.?185.:(v.pos.w== -8.?385.:710.);
   if(m.passInfo.x==1.)reach=min(reach,425.);
   if(m.passInfo.x==2.)reach=min(reach,340.);
   tree.w*=1.-smoothstep((.76+.09*seed)*reach,reach,tree.z-m.cam.z);
   v.pos.w= -3.;
  }
  if(m.mode.x!=3.){
   p.xz*=.76+.54*fract(seed*41.67);
   p.y*=.71+.38*fract(seed*23.33);
   p.x+=p.y*p.y*.082*(seed-.5);
   v.col.rgb*=mix(vec3(.54,.69,.77),vec3(1.27,.91,.81),seed);
  }
  p.xz=spin(p.xz,seed*6.28318);
  p.x+=p.y*p.y*.016*sin(m.pose.w*1.7+tree.z*.3+seed);
  p=tree.xyz+p*tree.w;
  v.col.rgb*=.76+.52*seed;
 }else if(v.pos.w>2.5){
  // Bind-space blend weights keep the webbing attached to the limbs.
  canopy=vec2(p.x+.26*p.y,p.z-.52*p.y);
  if(pilotId==1. && m.kit.x>0.){
   vec3 suit=m.kit.x==1.?vec3(.04,.82,.69):vec3(.64,.22,1.);
   if(v.col.w==0. && v.col.r>v.col.b*1.6 && v.col.r>.38)v.col.rgb=suit*.75;
  }
  // Coordinates on the race bib before posing, in pilot-local space.
  if(v.col.w==4.)v.col.xy=vec2(p.x/.105+.5,(p.z-.298)/.053+.5);
  float side=sign(p.x),u=abs(p.x),z=p.z,t=m.pose.w;
  // The lens and shell rotate about one centre. Carry a wf_smooth normal
  // independent of absolute valley coordinates and depth wf_precision.
  bool shell=v.col.w==3. || v.col.w==5.;
  vec3 domeCenter=vec3(0.,.018,.728);
  vec3 domeNormal=(p-domeCenter)/vec3(.142*.142,.159*.159,.176*.176);
  if(shell){
   vec3 axis=normalize(domeNormal);
   vec3 hub=posePilot(domeCenter,vec3(-1.),t,m.body,m.motion,m.joints,m.response);
   v.col.xyz=normalize(posePilot(domeCenter+.025*axis,vec3(-1.),t,m.body,m.motion,m.joints,m.response)-hub);
  }
  p=posePilot(p,v.col.w==1.?v.col.xyz:vec3(-1.),t,m.body,m.motion,m.joints,m.response);
  if(pilotId==1.)p.x*=suitSpan(u,m.kit.x);
  if(m.nav.w>0.){
   float neck=smoothstep(.58,.76,z);
   float breath=.012*sin(2.13*t)+.005*sin(3.43*t);
   float arm=smoothstep(.20,.51,u)*(1.-smoothstep(.23,1.02,-z));
   float leg=smoothstep(.15,.86,-z)*(1.-arm);
   float u=m.mode.w;
   float stand=1.-smoothstep(.017+.055*arm,.30+.18*arm+.052*leg,u);
   vec3 rest=stance;
   float bend=m.nav.x;
   rest.y-=.20*bend*exp(-pow(abs(rest.z+.60)*6.,2.));
   rest.z-=.178*bend*smoothstep(-1.01,-.27,rest.z);
   rest.y-=.20*bend*smoothstep(-.25,.7,rest.z);
   rest.x+=.024*sin(t*1.9+pilotId*1.4)*smoothstep(-.5,.6,rest.z);
   rest.y-=.065*bend*smoothstep(-.22,.4,rest.z);
   rest.x+=side*.033*sin(3.*t+pilotId)*smoothstep(.23,.42,abs(rest.x));
   rest.y+=breath*smoothstep(-.38,.49,rest.z);
   rest.xy=spin(rest.xy,neck*(.18*sin(t*1.3)-.16));
   p=mix(p,rest,stand);
   if(shell){
    domeNormal.xy=spin(domeNormal.xy,.18*sin(t*1.3)-.16);
    v.col.xyz=mix(v.col.xyz,normalize(domeNormal),stand);
   }
  }
  // Three applies the pilot rotation in modelMatrix. Transform the
  // wf_smooth visor normal in the same space, accounting for the Z flip.
  if(shell){
   vec3 n=mat3(modelMatrix)*vec3(v.col.xy,-v.col.z);
   v.col.xyz=vec3(n.xy,-n.z);
  }
 }
 if(v.pos.w==0. && m.atlas.z==3.){
  // Break up broad snow ledges outside the playable corridor.
  float side=p.x-path(p.z,m.course);
  float exposure=smoothstep(71.,138.,abs(side));
  float relief=sin(.083*p.z+.091*p.y)+.72*cos(.154*p.z-.042*p.y)+.53*sin(.21*p.x+.31*p.z);
  p.x+=exposure*relief*2.38;
  p.y+=exposure*(3.73*relief+5.1*sin(.037*p.z+.04*p.x));
 }
 if(v.pos.w==1. && v.col.w>=500.)p.x+=.092*(v.col.w-500.)*sin(m.pose.w*3.4+p.z*.7);
 if(v.pos.w==2.){
  float t=m.pose.w;
  p.x+=sign(v.col.g)*min(94.,m.mode.y*1.8)*abs(v.col.g)/max(1.,abs(v.col.g)+v.col.r);
  p.y+=m.mode.y;
  float swell=m.mode.x==4.?.32:m.mode.x==3.?.18:.064;
  p.y+=swell*(sin(.52*p.z+.15*p.x-2.34*t)+.53*sin(.71*p.x-.34*p.z+t*2.75));
  p.y+=.085*sin(p.z*1.58-t*4.1+sin(p.x*.48))+.044*sin(p.x*1.9+p.z*2.3-t*5.8);
 }

 vec3 point=(modelMatrix*vec4(p.xy,-p.z,1.)).xyz;
 p=vec3(point.xy,-point.z);
 wp=p;paint=v.col;flag=v.pos.w;treeUV=canopy;
 if(m.passInfo.x==2.){
  vec3 proj=sunPoint(p,m.light.xyz,m.atlas.y);
  if(v.pos.w==2. || (v.pos.w==1. && v.col.w>=500.))proj.z=2.;
  gl_Position=vec4(proj.xy,2.*proj.z-1.,1.);
 }else{
  if(m.passInfo.x==1.){
   vec3 plane=vec3(0.,1.,.105);
   p-=2.*(dot(p,plane)+94.-m.mode.y)*plane/dot(plane,plane);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(p.xy,-p.z,1.);
 }
}
`,`precision highp float;
precision highp int;
struct Params {vec4 cam,fly,pose,body,motion,passInfo,nav,mode,course,light,kit,atlas,joints,response;};
uniform Params m;
uniform float pilotId;
float saturate(float x){return clamp(x,0.,1.);}
float path(float z,vec4 r){return r.x*sin(r.y*z)+r.z*(sin(r.w*z+.72)-sin(.72));}

vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the wf_fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}
// Orthographic light-space depth, with the centre snapped to whole texels.
// The reflected camera samples the same surface visibility as the main pass.
vec3 keyDirection(float site){
 return normalize(vec3(-.55,1.,.55));
}
vec3 sunPoint(vec3 p,vec3 anchor,float site){
 vec3 light=keyDirection(site);
 vec3 right=normalize(vec3(light.y,-light.x,0.));
 vec3 up=cross(light,right);
 vec2 axis=vec2(dot(p,right),dot(p,up));
 vec2 origin=round(vec2(dot(anchor,right),dot(anchor,up))*4.)*.25;
 return vec3((axis-origin)/256.,.5-dot(light,p-anchor)/1500.);
}
out vec3 wp; out vec4 paint; out float flag; out vec2 treeUV;

in vec3 position;
uniform mat4 viewMatrix,projectionMatrix;
void main(){
 vec3 ray=transpose(mat3(viewMatrix))*vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
 ray.z=-ray.z;
 wp=m.passInfo.x>0.?reflect(ray,normalize(vec3(0.,1.,.105))):ray;
 paint=vec4(0.);flag=-1.;treeUV=vec2(0.);
 gl_Position=vec4(position.xy,1.,1.);
}
`,`precision highp float;
precision highp int;
struct Params {vec4 cam,fly,pose,body,motion,passInfo,nav,mode,course,light,kit,atlas,joints,response;};
uniform Params m;
uniform float pilotId;
float saturate(float x){return clamp(x,0.,1.);}
float path(float z,vec4 r){return r.x*sin(r.y*z)+r.z*(sin(r.w*z+.72)-sin(.72));}

vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the wf_fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}
// Orthographic light-space depth, with the centre snapped to whole texels.
// The reflected camera samples the same surface visibility as the main pass.
vec3 keyDirection(float site){
 return normalize(vec3(-.55,1.,.55));
}
vec3 sunPoint(vec3 p,vec3 anchor,float site){
 vec3 light=keyDirection(site);
 vec3 right=normalize(vec3(light.y,-light.x,0.));
 vec3 up=cross(light,right);
 vec2 axis=vec2(dot(p,right),dot(p,up));
 vec2 origin=round(vec2(dot(anchor,right),dot(anchor,up))*4.)*.25;
 return vec3((axis-origin)/256.,.5-dot(light,p-anchor)/1500.);
}
in vec3 wp; in vec4 paint; in float flag; in vec2 treeUV;

uniform sampler2D cliff,stone,mirror;
uniform highp sampler2DShadow shadows;
uniform vec4 surface[41];
out vec4 pixel;
struct SurfacePoint{vec3 p;vec4 color;float type;vec2 canopy;vec4 pos;};
float lightVisibility(vec3 p,vec3 anchor,float site){
 vec3 q=sunPoint(p,anchor,site);
 float border=max(abs(q.x),abs(q.y));
 if(border>=1.)return 1.;
 float light=0.;
 for(int i=0;i<4;i++){
  vec2 offset=vec2(i&1,i>>1)-.5;
  light+=.25*texture(shadows,vec3(.5+.5*q.xy+offset/1650.,q.z-.00012));
 }
 return mix(light,1.,smoothstep(.73,1.,border));
}
float wf_hash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float wf_noise(vec2 p){
 vec2 q=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(wf_hash(q),wf_hash(q+vec2(1,0)),t.x),mix(wf_hash(q+vec2(0,1)),wf_hash(q+1.),t.x),t.y);
}
float fb(vec2 p){
 return wf_noise(p)*.47+wf_noise(p*2.12)*.27+wf_noise(p*4.37)*.143+wf_noise(p*8.55)*.077+wf_noise(p*17.19)*.04;
}
vec2 wrap(vec2 a){return 1.-abs(fract(a*.5)*2.-1.);}
vec3 storm(vec3 c,vec2 uv,float t){
 float tick=mod(t,8.5);
 float flash=exp(-22.*tick)+.6*exp(-52.*abs(tick-.21));
 vec2 a=vec2(uv.x+.23*uv.y,uv.y-t*1280.)*vec2(.38,.028);
 float drop=wf_hash(floor(a));
 float streak=(1.-smoothstep(.01,.29,abs(fract(a.x)-.5)))*(1.-smoothstep(.05,.48,abs(fract(a.y)-.5)));
 return c*(1.+.56*flash)+vec3(.67,.81,.96)*(.22*streak*smoothstep(.89,1.,drop)+.18*flash);
}

vec4 shade(SurfacePoint o){
 vec3 p=o.p;
 vec3 sun=keyDirection(m.atlas.y);
 vec3 v=o.type== -1.?normalize(p):normalize(p-m.cam.xyz);
 float glow=pow(saturate(dot(v,sun)),12.);
 float region=m.atlas.x,site=m.atlas.y;
 float season=m.atlas.z,hour=m.atlas.w;
 bool night=hour>=19. || hour<6.;
 bool polar=m.mode.x==5. && night && season==3.;
 bool sunset=!night && (hour<=7. || hour>=16.);
 bool foggy=region==2. || hour==8.;
 vec3 lowSun=normalize(vec3(hour<12.?-.28:.24,.082+.059*min(abs(hour-6.),abs(hour-18.)),.98));
 if(o.type== -1.){
  if(polar){
   // Curtains sweep across the horizon. Use the reflected view ray over water.
   vec2 skyUV=vec2(atan(v.x,v.z),v.y);
   vec2 grid=skyUV*193.;
   float star=step(.988,wf_hash(floor(grid)))*(1.-smoothstep(.045,.21,length(fract(grid)-.5)));
   vec3 c=mix(vec3(.17,.28,.48),vec3(.016,.027,.103),smoothstep(-.18,.39,v.y));
   for(int i=0;i<3;i++){
    float x=skyUV.x*4.+float(i)*1.8+.074*m.pose.w;
    float h=skyUV.y+.021-.08*float(i)-.074*sin(1.7*x)-.034*sin(x*4.6);
    float curtain=smoothstep(-.03,.011,h)*exp(-9.*max(h,0.))*(.38+.9*wf_noise(vec2(x*16.,m.pose.w*.19)));
    float energy=m.nav.w>0.?1.:(float(i)<m.mode.w ? 1.34:.37);
    c+=energy*curtain*mix(vec3(.043,.71,.51),vec3(.46,.12,.87),smoothstep(.023,.19,h));
   }
   return vec4(c+star*.86,1);
  }
  if(!night && !sunset && m.mode.x!=4. && m.mode.x!=2.){
   float aureole=pow(saturate(dot(v,normalize(vec3(-.58,.31,1.)))),9.);
   vec3 sky=mix(vec3(.79,.86,.9),vec3(.118,.312,.49),smoothstep(-.08,.64,v.y));
   float cloud=fb(v.xz*3.2/max(.04,v.y+.14)+m.pose.w*.003);
   sky=mix(sky,vec3(.94,.926,.91),smoothstep(.44,.72,cloud)*.67);
   if(m.mode.x==3.)sky*=vec3(.89,1.03,1.12);
   if(season==3.)sky=mix(sky,vec3(.86,.91,.97),.18);
   return vec4(sky+vec3(.51,.28,.12)*aureole,1);
  }
  vec2 a=v.xz/max(v.y+.065,.035);
  float cloud=smoothstep(.42,.68,fb(a*2.4+m.pose.w*.003))*smoothstep(.006,.23,v.y);
  vec3 c=mix(vec3(.87,.93,.97),vec3(.155,.46,.77),saturate(v.y*1.65));
  if(night){
   vec2 uv=vec2(atan(v.x,v.z),asin(clamp(v.y,-1.,1.)));
   vec2 grid=uv*236.;
   float stars=smoothstep(.968,1.,wf_hash(floor(grid)))*(1.-smoothstep(.045,.24,length(fract(grid)-.5)));
   vec3 dusk=mix(vec3(.055,.07,.164),vec3(.23,.39,.54),exp(-abs(v.y)*5.8));
   float moon=length(uv-vec2(.34,.297));
   dusk+=vec3(.78,.86,1.)*(.68*(1.-smoothstep(.033,.034,moon))+.4*exp(-11.*moon));
   dusk+=vec3(.88,.88,1.)*stars;
   dusk=mix(dusk,vec3(.144,.18,.31),cloud*.49);
   return vec4(m.mode.x==4.?storm(dusk,o.pos.xy,m.mode.z):dusk,1);
  }
  if(sunset){
   vec3 dusk=mix(vec3(.26,.375,.63),vec3(1.,.67,.395),exp(-abs(v.y)*4.9));
   float sunArc=length(v-lowSun);
   dusk+=vec3(1.,.71,.39)*(.66*exp(-sunArc*8.)+1.-smoothstep(.043,.044,sunArc));
   return vec4(mix(dusk,vec3(1.,.82,.72),.61*cloud),1);
  }
  if(foggy && m.mode.x!=4.)return vec4(mix(vec3(.7,.83,.844),vec3(.31,.51,.66),saturate(v.y*1.5))+.14*cloud,1);
  if(m.mode.x==4.){
   vec3 dusk=mix(vec3(.085,.118,.182),vec3(.46,.56,.63),saturate(cloud*.52+.61-v.y));
   dusk+=vec3(.48,.205,.08)*exp(-abs(v.y+.05)*6.)*(1.-cloud*.52);
   return vec4(season==3.?dusk:storm(dusk,o.pos.xy,m.mode.z),1);
  }
  if(m.mode.x==2. && season!=3.)c=mix(vec3(1.,.69,.45),vec3(.32,.47,.64),saturate(v.y*2.4));
  if(m.mode.x==3.)c=mix(vec3(.67,.91,.95),vec3(.035,.46,.79),saturate(v.y*1.8));
  c=mix(c,vec3(.98,.984,1),cloud)+glow*.21;
  float horizon=.021+fb(vec2(atan(v.x,v.z)*4.,.04))*0.18;
  c=mix(c,vec3(.63,.75,.815),.71*(1.-smoothstep(horizon-.018,horizon,v.y)));
  return vec4(c,1);
 }

 float dist=distance(m.cam.xyz,p);
 vec3 normal=normalize(cross(dFdy(p),dFdx(p)));
 if(o.type==3. && (o.color.w==3. || o.color.w==5.))normal=normalize(o.color.xyz);
 if(dot(normal,v)>0.)normal=-normal;
 vec3 c=o.color.xyz;
 float h=p.y+p.z*.105;
 if(m.passInfo.x>0. && (h < -94.+m.mode.y || o.type==2.))discard;
 float diff=saturate(dot(normal,sun));
 float lit=lightVisibility(p+normal*.115,m.light.xyz,site);
 vec3 sunTint;
 float sunlight;
 {
  float breaks=smoothstep(.25,.68,fb((p.xz-p.y*vec2(-.55,.55))*.026));
  sunTint=mix(vec3(.705,.767,.806),vec3(1.39,1.19,.90),lit*(.67+.33*breaks));
  if(site!=13.){
   vec3 fill=night?vec3(.36,.52,.75):sunset?vec3(.617,.59,.66):vec3(.66,.745,.84);
   vec3 key=night?vec3(.69,.79,.99):sunset?vec3(1.44,1.047,.72):vec3(1.28,1.154,1.02);
   if(season==3. && !night)key*=vec3(.96,.98,1.01);
   if(m.mode.x==4. && !night)key=mix(key,vec3(.926,.99,1.08),.59);
   sunTint=mix(fill,key,lit*(.63+.37*breaks));
  }
  sunlight=.3+.7*lit;
 }
 if(o.type== -7.){
  vec2 strata=vec2(p.z+.35*p.x,p.y+.26*p.x);
  float erosion=fb(strata*3.2+p.x*.57);
  float coarse=fb(strata*1.11+.38*erosion);
  vec3 mineral=texture(stone,vec2(.014,.265)+wrap(strata*.14+erosion*.023)*vec2(.197,.245)).rgb;
  float fissure=1.-smoothstep(.004,.06,abs(coarse-.39));
  float moss=smoothstep(.59,.94,.48*normal.y+.62*coarse+.32*erosion);
  float wet=smoothstep(-94.07,-93.32,h);
  c=mix(mineral*vec3(.83,.81,.74)*(.66+erosion-.27*fissure),vec3(.255,.292,.083)*(.42+erosion),moss*wet);
  c*=(.56+.73*diff)*(.65+.39*o.color.w)*(.41+.59*wet);
  c+=.15*pow(saturate(dot(reflect(v,normal),sun)),8.)*(1.-wet);
 }else if(o.type== -4.){
  float rim=pow(1.-saturate(-dot(v,normal)),3.);
  c=c*(.53+.64*diff)+.14*rim+.048*wf_noise(p.xz*103.+p.y);
  if(polar)c*=vec3(.64,.84,1.);
  return vec4(mix(c*sunTint,polar?vec3(.094,.19,.28):vec3(.56,.67,.73),smoothstep(35.,360.,dist)*.76),1);
 }else if(o.type== -3.){
  float needles=wf_noise(p.xz*8.+p.y*1.73);
  float foliage=smoothstep(.15,.88,wf_noise(p.xz*1.36+p.y*.61));
  {
   bool broad=o.color.w>3.5;
   float edge=abs(o.color.w-(broad?5.:2.));
   float coverage=smoothstep(155.,355.,dist);
   if(o.color.w>.5 && edge>.22 && edge>1.15-.57*needles-.28*foliage+.34*coverage)discard;
   float back=pow(saturate(dot(v,sun)),3.);
   float amber=dist>210.?wf_noise(p.xz*.024):fb(p.xz*.024+wf_noise(p.xy*.11)*.115);
   if(broad)c*=mix(vec3(.53,.82,.49),vec3(1.29,1.22,.60),amber);
   c*=(.43+.72*diff+.21*needles+.21*foliage);
   if(o.color.w>.5)c+=vec3(.62,.46,.075)*(.1+.85*back)*(.27+.73*foliage)*lit*(broad?1.32:.83);
   float leafLight=smoothstep(.265,.73,amber+.15*wf_noise(.35*p.xy));
   c*=mix(vec3(.61,.93,.78),vec3(1.78,1.71,1.14),leafLight);
   c+=vec3(.162,.134,.025)*leafLight*lit*foliage;
   c*=.63+.37*smoothstep(-94.,-86.,h);
  }
  float seed=o.canopy.x, crown=o.canopy.y;
  float wf_patch=wf_noise(p.xz*.057+site);
  float upper=smoothstep(.14,.94,crown);
  // Keep trunks visible under snow and between the changing leaves.
  if(o.color.w>.5){
   bool broad=o.color.w>3.5;
   float shade=.38+.29*diff+.16*foliage+.14*needles+.16*upper;
   if(season==0.){
    vec3 leaf=mix(vec3(.147,.374,.107),vec3(.61,.806,.208),saturate(.36*seed+.43*upper+.21*wf_patch));
    c=mix(c,leaf*shade,broad?.78:.44);
    if(broad){
     float blossom=smoothstep(.54,.75,.54*seed+.46*wf_patch)*smoothstep(.28,.70,.44*upper+.36*foliage+.2*needles);
     c=mix(c,mix(vec3(.94,.49,.57),vec3(1.,.913,.868),foliage)*shade,blossom);
    }
   }else if(season==1. && site!=13.){
    c=mix(c*vec3(.86,1.06,.95),vec3(.085,.36,.145)*shade,broad?.22:.29);
   }else if(season==2.){
    float gold=smoothstep(.26,.72,.49*seed+.43*wf_patch+.13*upper+.09*foliage-(broad?.11:0.));
    vec3 pigment=mix(vec3(.85,.125,.042),vec3(1.,.746,.103),gold);
    pigment.g+=.073*needles;
    c=pigment*shade*(.67+.33*saturate(o.color.g*3.3));
    c+=vec3(.22,.112,.014)*lit*pow(saturate(dot(v,sun)),3.)*foliage;
    if(night)c*=vec3(1.33,1.1,.89);
   }else if(season==3.){
    // Two-sided leaf cards flip with the camera. Use inclination, not facing.
    float load=.28*abs(normal.y)+.26*upper+.24*foliage+.14*needles+.08*wf_patch;
    float snow=.55+.45*smoothstep(.21,.59,load);
    vec3 frost=mix(vec3(.57,.695,.82),vec3(.99,1.,1.),smoothstep(.12,.75,load));
    c=mix(vec3(.078,.146,.16),frost*(.69+.21*diff+.13*needles+.07*upper),snow);
   }
  }else if(season==3.){
   c=mix(c,vec3(.66,.77,.86)*(.7+.3*diff),smoothstep(.42,.87,normal.y)*foliage);
  }
 }else if(o.type== -2.){
  vec2 st=vec2(p.x+p.z,p.y+.35*p.z);
  float grain=wf_noise(st*53.);
  float wear=fb(st*vec2(1.8,.23));
  float facing=saturate(-dot(normal,v));
  float shine=pow(saturate(dot(reflect(v,normal),sun)),43.);
  c*=.50+.52*diff+.056*grain+.14*wear;
  c+=.13*pow(1.-facing,4.)+.37*shine;
  if(o.color.w==34. || o.color.w==38.){
   // Running bond follows the exposed wall, with a shallow recessed joint.
   vec2 wall=vec2(abs(normal.x)>.66?p.z:p.x,p.y);
   vec2 uv=wall/vec2(1.21,.55);
   uv.x+=.5*floor(uv.y);
   vec2 g=.5-abs(fract(uv)-.5);
   float edge=min(g.x*2.,g.y);
   float stoneTone=wf_hash(floor(uv)+floor(p.zx*.037));
   float weather=fb(wall*vec2(.7,.18)+wear*.12);
   float chips=fb(wall*3.7);
   float seam=smoothstep(.009,.052,edge+.014*(chips-.5));
   float lime=o.color.w==38.?1.:0.;
   float mottling=.71+.22*weather+.21*chips+.069*grain;
   c=o.color.rgb*(.57+.59*diff)*mottling*(1.+(.31-.23*lime)*(stoneTone-.5));
   c*=mix(.51+.39*lime,1.,seam)+(.136-.11*lime)*exp(-abs(edge-.057)*88.);
   c+=.073*shine;
   c*=1.-.25*smoothstep(.61,.87,weather)*(1.-smoothstep(-92.,-51.,h));
  }
  if(o.color.w==35.){
   vec2 wood=st*vec2(18.,1.11);
   float fibre=wf_noise(wood+4.*wear);
   float edge=pow(1.-facing,4.);
   c=o.color.rgb*(.55+.66*diff)*(.69+.29*fibre+.23*wear)+.10*edge+.13*shine;
  }
  if(o.color.w==36.){
   vec2 uv=vec2((abs(normal.x)>abs(normal.z)?p.z:p.x)*3.67,p.y*4.6);
   float ridge=.5+.5*cos(6.283*uv.x);
   float lip=smoothstep(.03,.17,fract(uv.y));
   c=o.color.rgb*(.48+.68*diff)*(.69+.43*ridge+.15*grain)*(.56+.44*lip);
   c+=vec3(.38,.47,.49)*(.18+.74*ridge)*(.22*pow(1.-facing,3.)+.43*shine);
   c+=.055*ridge*smoothstep(.77,.99,fract(uv.y));
   if(season==3.)c=mix(c,vec3(.84,.91,.99)*(.74+.24*diff),smoothstep(.18,.78,normal.y+.21*wear-.13*ridge));
  }
  if(o.color.w==37.){
   c=o.color.rgb*(.43+.62*diff+.26*wear)+vec3(.97,.77,.48)*(.28*pow(1.-facing,3.)+shine);
  }
  if(o.color.w==39.){
   c=o.color.rgb*(.66+.24*diff+.16*facing+.034*grain+.14*wear);
  }
  if(o.color.w==40.){
   vec2 uv=vec2(p.x*.88+p.z*.57,p.y);
   float cloud=fb(uv*vec2(.53,.117));
   float veins=fb(uv*vec2(.71,.39)+cloud);
   float seam=1.-smoothstep(.004,.024,abs(veins-.53));
   float flow=fb(uv*vec2(3.22,.161)+veins*.63);
   float frost=smoothstep(.47,.79,.56*flow+.32*cloud+.28*normal.y+.16*veins);
   vec3 body=mix(vec3(.085,.31,.422),o.color.rgb,.23+.45*cloud+.18*flow);
   float rim=pow(1.-facing,2.4);
   c=mix(body,vec3(.88,.955,1.),frost)*(.65+.45*diff+.14*grain);
   c+=vec3(.61,.86,1.)*(.42*rim+.68*shine+.27*seam*flow+.22*pow(flow,4.));
  }
  if(o.color.w==48.){
   float drift=smoothstep(.08,.64,normal.y+.56*wear);
   vec3 rock=texture(stone,vec2(.01,.25)+wrap(st*.071)*vec2(.19,.24)).rgb;
   c=mix(rock*vec3(.47,.68,.79),o.color.rgb*(.97+.13*grain),drift)*(.57+.59*diff);
  }
  if(o.color.w==41.){
   vec2 mesh=abs(fract(st*8.)-.5);
   c*=.82+.18*smoothstep(.04,.19,min(mesh.x,mesh.y))+.07*grain;
  }
  if(o.color.w==47.){
   if(max(o.color.x,max(o.color.y,o.color.z))<.16)discard;
   c=o.color.xyz;
  }
  if(o.color.w==3.){ // galvanized steel and riveted panels
   vec2 panel=abs(fract(st/vec2(1.82,2.42))-.5);
   c*=.69+.31*smoothstep(.004,.029,.5-max(panel.x,panel.y));
   c+=vec3(.12,.15,.18)*smoothstep(.36,.85,wear);
  }
  if(o.color.w==4.){ // laminated glass
   vec3 refl=reflect(v,normal);
   float clouds=fb(refl.xz*3.2+vec2(refl.y*1.2,m.pose.w*.006));
   float horizon=smoothstep(-.06,.2,refl.y-.17*clouds);
   vec3 glass=mix(vec3(.047,.088,.103),vec3(.33,.53,.68)+.22*clouds,horizon);
   c=mix(c*.71,glass,.41+.53*pow(1.-facing,2.));
   c+=.43*pow(saturate(dot(refl,sun)),53.);
   if(m.mode.x==4.){
    vec2 pane=vec2(abs(normal.x)>.55?p.z:p.x,p.y)/vec2(3.66,4.);
    vec2 grid=abs(fract(pane)-.5);
    float mask=1.-smoothstep(.39,.46,max(grid.x,grid.y));
    c=mix(c*.21,mix(c,vec3(.99,.61,.24),step(.78,wf_hash(floor(pane)))),mask);
   }
  }
  if(o.color.w==5. || o.color.w==32.){ // tensioned textile
   float stitch=smoothstep(.46,.497,abs(fract(p.y*1.81)-.5));
   c*=.86+.11*wear+.09*grain-.14*stitch;
   c+=vec3(.19,.10,.038)*pow(saturate(dot(v,sun)),2.);
   c+=.08*pow(saturate(dot(v,sun)),3.);
  }
  if(o.color.w==32.){
   float sunThrough=pow(saturate(dot(v,sun)),3.);
   float folds=wf_noise(vec2((p.x+p.z)*3.6,p.y*.63));
   c*=.78+.28*folds+.12*grain;
   c+=o.color.rgb*(.35*sunThrough+.11*(1.-facing));
   c+=vec3(.27,.077,.018)*(.58+.42*sin(m.pose.w*2.+p.z*.018))*(1.-diff);
  }
  if(o.color.w==0.){
   c*=.91+.11*wear+.07*grain;
   c+=vec3(.055,.067,.078)*pow(1.-facing,3.);
  }
  if(polar)c*=vec3(.43,.66,.86);
  if(o.color.w==1.)c=o.color.rgb*(1.12+.08*sin(m.pose.w*3.));
  if(o.color.w==11.){
   float runner=pow(saturate(cos((p.z+72.)*1.28-12.*m.pose.w)),4.);
   c=mix(vec3(.19,.31,.41),vec3(.84,.95,1.),.18+.59*runner+.32*m.kit.w);
  }
  if(o.color.w>=12. && o.color.w<=14.){
   c=m.kit.z>=.999?vec3(.26,1.,.7):m.kit.z*3.>=o.color.w-12.?vec3(1.,.39,.09):vec3(.13,.15,.16);
  }
  if(o.color.w==15.)c=vec3(1.,.68,.18)*(.93+.22*sin(22.*m.pose.w+p.y*4.));
  if(o.color.w==20.){
   vec2 basalt=vec2(.17*(p.x+p.z),p.y*.05);
   float rock=fb(basalt)+.17*wf_noise(basalt*21.);
   c=vec3(.245,.235,.25)*(.38+rock)*(.76+.7*diff);
   if(site==20.)c+=vec3(.95,.171,.012)*pow(saturate(rock),9.);
  }
  if(o.color.w==21.){
   float petal=wf_noise(st*7.)*.48+wear*.52;
   if(petal<.32 && grain<.6)discard;
   c=o.color.rgb*(.37+.76*petal+.26*diff)+.076*grain;
  }
  if(o.color.w==22. || o.color.w==25. || o.color.w==27.){
   // Cedar siding, wet end-grain on the piles and decking laid across the joists.
   bool upright=o.color.w==25.,boards=o.color.w==27.;
   vec2 uv=upright?vec2(p.y,p.x+p.z):(boards?vec2(p.z,p.x):vec2(p.x+p.z,p.y));
   float plank=uv.y*(boards?3.7:3.22);
   float variation=wf_hash(vec2(floor(plank),floor(site)));
   float lines=abs(fract(plank)-.5);
   float groove=smoothstep(.39,.49,lines)*(1.-smoothstep(.36,.95,fwidth(plank)));
   float fibre=fb(uv*vec2(.73,12.6)+variation*3.);
   float rings=sin(uv.y*93.+6.2*wf_noise(uv*vec2(.47,4.1))+3.8*fibre);
   c=o.color.rgb*(.68+.2*variation+.32*fibre+.073*rings+.13*grain);
   c*=(.63+.51*diff+.13*normal.y)*(1.-.52*groove);
   c*=.52+.48*smoothstep(-94.1,-91.7,h);
   if(season==3. && boards)c=mix(c,vec3(.72,.79,.85),.64*saturate(normal.y)*wear);
  }
  if(o.color.w==23.){
   float seam=abs(fract(p.z/.59)-.5);
   float rib=smoothstep(.408,.484,seam)*(1.-smoothstep(.23,.75,fwidth(p.z)));
   float fade=fb(p.xz*vec2(.35,4.5));
   c=o.color.rgb*(.72+.25*fade+.16*grain)*(.66+.49*diff+.19*normal.y);
   c+=vec3(.37,.45,.49)*(rib*.34+.12*shine+.10*pow(1.-facing,2.));
   if(season==3.)c=mix(c,vec3(.97,.985,1.),.45*fade);
  }
  if(o.color.w==24. || o.color.w==26.){
   vec3 reflectionDir=reflect(v,normal);
   vec2 horizon=vec2(reflectionDir.x+reflectionDir.z*.2,reflectionDir.y);
   float treeline=smoothstep(-.035,.014,horizon.y-.33*fb(horizon*vec2(15.,3.)));
   vec3 glass=mix(vec3(.063,.138,.15),vec3(.53,.73,.82),treeline);
   float fresnel=.18+.64*pow(1.-facing,3.);
   float curtain=.75+.25*wf_noise(vec2((p.x+p.z)*5.3,p.y*.25));
   vec3 room=o.color.w==26.?vec3(1.,.65,.34)*curtain*(sunset||season==3.?1.42:1.13):vec3(.055,.11,.13);
   c=mix(room,glass,fresnel+.18)+.21*shine;
  }
  if(o.color.w>=22. && o.color.w<=31.){
   if(o.color.w==31.)c=vec3(1.6,.921,.31);
   if(o.color.w==22. || o.color.w==25. || o.color.w==27.){
    float rain=fb(vec2((p.x+p.z)*2.31,p.y*.22));
    c*=.88+.47*rain+.28*grain;
    c=mix(c,vec3(.162,.148,.123),.31*smoothstep(.53,.77,rain));
   }
   if(o.color.w==27. || o.color.w==22.){
    float occ=0.;
    for(int i=0;i<int(surface[0].w);i++){
     vec4 block=surface[25+i];
     vec2 a=abs(p.xz-block.xy)-block.zw;
     float gap=max(a.x,a.y);
     occ=max(occ,1.-smoothstep(.01,2.,gap));
    }
    if(o.color.w==27.)c*=1.-occ*.57;
   }
   if(o.color.w==23. && season!=3.){
    float rib=floor(p.z/.59);
    float oxide=fb(vec2(p.x*.62,p.z*3.1)+.8*wear);
    float seam=wf_hash(vec2(rib,site));
    float tin=pow(1.-facing,2.);
    c=mix(c,vec3(.46,.218,.089),smoothstep(.52,.71,.52*oxide+.43*seam)*.71);
    c=c*(.65+.32*wear+.38*seam)+vec3(.33,.38,.42)*(.56*smoothstep(.38,.86,oxide)+.28*tin);
   }
   if(o.color.w==24. || o.color.w==26.){
    vec2 q=vec2(p.x+p.z,p.y);
    vec2 offset=vec2(v.x+v.z,v.y)*1.6;
    float drapes=fb((q+offset)*vec2(2.14,.48));
    float bulbs=pow(saturate(1.-length(fract((q+offset)*vec2(.37,.42))-.5)*2.),7.);
    float silhouette=smoothstep(.39,.56,drapes);
    vec3 interior=vec3(.89,.42,.123)*(.11+.58*silhouette+bulbs*2.);
    c=mix(c*.69,interior,o.color.w==24.?.17:.69);
   }
  }
  if(o.color.w==28.){
   float joint=1.-smoothstep(.018,.047,abs(fract(p.y*.42)-.5));
   c*=.83+.23*wear+.23*diff+.39*joint;
  }
  if(o.color.w==29.)c*=.58+.25*grain+.67*diff+.23*facing;
  if(o.color.w==30.){
   float stripe=smoothstep(.33,.49,abs(fract(p.y*2.)-.5));
   float flame=.92+.045*sin(p.z+5.*m.pose.w);
   c=o.color.rgb*flame*(.69+.68*facing-.24*stripe)+.34*pow(facing,4.);
  }
  if(o.color.w==19.){
   float froth=fb(vec2((p.x+p.z)*.78,(p.y+m.pose.w*27.)*.097));
   float jets=wf_noise(vec2((p.x+p.z)*3.96,.24*p.y+m.pose.w*6.2));
   if(jets+.62*froth<.43)discard;
   c=mix(vec3(.22,.396,.45),vec3(.95,.99,1.),smoothstep(.12,.94,froth*.72+jets*.44));
  }
  if(o.color.w==17.){
   vec2 strata=vec2(p.x+.72*p.z,p.y+.25*p.x);
   vec3 mineral=texture(stone,vec2(.01,.25)+wrap(strata*.084)*vec2(.19,.24)).rgb;
   float split=smoothstep(.22,.64,fb(strata*vec2(.38,1.79)));
   c=(m.mode.x==2.?vec3(.53,.28,.16):vec3(.38,.36,.32))*(.27+1.29*mineral)*(.53+.62*split)*(.6+.93*diff);
  }
  if(o.color.w==2.){
   float yaw=atan(path(-67.,m.course)-path(-77.,m.course),10.);
   vec2 deck=spin(vec2(p.z+72.,p.x-path(-72.,m.course)),-yaw);
   vec2 g=fract(deck*vec2(28.,18.))-.5;
   vec2 knurl=abs(fract(spin(deck,.7854)*31.)-.5);
   float grip=1.-smoothstep(.04,.14,min(knurl.x,knurl.y));
   c*=.88+.18*grain+.15*grip*(1.-smoothstep(3.,8.,dist));
   c+=.055*pow(saturate(dot(normal,normalize(sun-v))),10.)*(.5+wear);
   c*=.81+.25*smoothstep(.09,.26,length(g));
   float lane=round(deck.y/2.5);
   vec2 local=deck-vec2(0,lane*2.5);
   if(m.mode.w<.16 && (lane==0. || lane==1. || (m.mode.x==2. && abs(lane)<=5.))){
    float shadow=length((local-vec2(.14,-.24))*vec2(1.4,.89));
    float contact=length(vec2(local.x,abs(local.y)-.2));
    c*=.33+.67*smoothstep(.12,.87,shadow);
    c*=.29+.71*smoothstep(.09,.24,contact);
   }
  }
 }else if(o.type<.5 && o.color.w>6.){
  vec2 uv=p.xz*vec2(1.7,1.52)+p.y*.5;
  float n=fb(uv*1.7),rock=fb(uv*18.);
  vec3 tx=texture(stone,vec2(.025,.275)+wrap(uv*.17+n*.055)*vec2(.175,.19)).rgb;
  vec3 tint=mix(vec3(.17,.185,.155),vec3(.59,.53,.44),smoothstep(.23,.74,n));
  vec3 light=normalize(vec3(-.92,1.,.24));
  c=tint*(.36+tx*1.43)*(.61+rock*.77)*(.52+.72*saturate(dot(normal,light)));
  vec2 a=p.xz-m.fly.xz;
  vec2 l=vec2(dot(a,vec2(.757,-.653)),dot(a,vec2(.653,.757)));
  float contact=length(vec2((abs(l.x)-.205)*1.28,(l.y-.04)*.83));
  float shadow=0.;
  for(int j=0;j<12;j++){
   float b=float(j)/11.;
   float r=.17+.18*sin(b*3.14);
   vec2 delta=a+light.xz*(m.fly.y-24.82+mix(-1.13,.80,b));
   shadow=max(shadow,1.-smoothstep(r*.5,r+.18,length(delta)));
  }
  c*=1.-.49*shadow;
  c*=.26+.74*smoothstep(.06,.23,contact);
  return vec4(c,1);
 }else if(o.type<.5 && m.mode.x==4.){
  vec2 wall=vec2(abs(normal.x)>.6?p.z:p.x,p.y);
  vec2 grid=wall/(o.color.w< -8.5?vec2(2.6,5.3):o.color.w< -7.5?vec2(5.,3.8):vec2(3.8,4.25));
  vec2 pane=abs(fract(grid)-.5);
  float glass=(1.-smoothstep(.409,.45,pane.x))*(1.-smoothstep(.31,.35,pane.y));
  float rng=wf_hash(floor(grid)+o.color.w);
  float dirt=fb(wall*vec2(.13,.025));
  vec3 panel=mix(vec3(.079,.12,.17),vec3(.43,.49,.51),dirt)*(.62+.57*diff);
  panel*=o.color.w< -8.5?vec3(.76,.9,.99):o.color.w< -7.5?vec3(.72,.66,.58):vec3(1);
  vec3 ray=reflect(v,normal);
  ray.xz+=.008*vec2(rng-.5,dirt-.5);
  vec3 reflectedSky=mix(vec3(.68,.52,.41),vec3(.15,.245,.345),smoothstep(-.13,.42,ray.y));
  reflectedSky+=.17*(fb(ray.xz*4.7+vec2(m.pose.w*.025,1.))-.48);
  vec3 reflectSky=mix(vec3(.055,.13,.185),reflectedSky,smoothstep(-.27,.01,ray.y));
  if(dist<345. && glass>.035 && o.color.w< -6.){
   float nearest=410.;
   vec3 inv=1./(ray+.000001);
   vec3 hit=vec3(0.);
   float axis=0.;
   for(int k=0;k<int(surface[0].y);k++){
    vec3 a=(surface[9+2*k].xyz-p)*inv,b=(surface[10+2*k].xyz-p)*inv;
    vec3 lo=min(a,b),hi=max(a,b);
    float near=max(lo.x,max(lo.y,lo.z)),far=min(hi.x,min(hi.y,hi.z));
    if(near>.35 && near<nearest && near<far){
     nearest=near; hit=p+near*ray; axis=lo.x>lo.z?hit.z:hit.x;
    }
   }
   if(nearest<410.){
    vec2 block=vec2(axis/3.6,hit.y/4.3);
    vec2 g=abs(fract(block)-.5);
    float mask=(1.-smoothstep(.34,.45,max(g.x,g.y)));
    vec3 windows=mix(vec3(.094,.16,.237),vec3(.88,.57,.26),step(.924,wf_hash(floor(block))));
    reflectSky=mix(reflectSky,mix(vec3(.205,.264,.328),windows,mask),.87*(1.-smoothstep(255.,345.,dist))*(1.-smoothstep(200.,410.,nearest)));
   }
  }
  reflectSky*=.69+.54*pow(1.-saturate(dot(-v,normal)),2.)+.14*rng;
  reflectSky+=.19*pow(saturate(dot(ray,sun)),22.);
  float wet=wf_noise(vec2(wall.x*7.,wall.y*.12+m.pose.w*.93));
  reflectSky+=.064*smoothstep(.81,.96,wet);
  vec2 frame=abs(fract(grid*vec2(2.,1.))-.5);
  float slats=.55+.45*smoothstep(.28,.48,fract(grid.y*14.));
  float alive=step(.85,rng)*smoothstep(.39,.6,dirt);
  vec2 interior=fract(grid+vec2(dot(v.xz,vec2(.14,.23)),v.y*.32));
  float ceiling=smoothstep(.51,.84,interior.y);
  float blind=smoothstep(.14,.23,fract(interior.y*13.));
  float room=.59+.19*ceiling+.13*blind+.13*wf_hash(floor(grid)*.751);
  room*=.71+.29*smoothstep(.04,.11,abs(interior.x-.57));
  vec3 furnishing=mix(vec3(1.,.616,.285),vec3(.97,.868,.646),wf_hash(floor(grid)*.457));
  c=mix(panel,mix(reflectSky,furnishing*room+.15*reflectSky,alive),glass*step(o.color.w,-6.)*(1.-abs(normal.y)));
  if(o.color.w< -6.){
   c*=1.-glass*(.32*(1.-smoothstep(.009,.04,.5-frame.x))+.21*step(.63,rng)*(1.-slats));
   c+=vec3(.14,.17,.19)*smoothstep(.463,.48,pane.y);
   c*=.72+.28*smoothstep(.014,.064,abs(pane.y-.38));
  }
  if(o.color.w== -3.)c=vec3(1.,.285,.063)*(.77+.15*cos(m.pose.w*3.));
  if(o.color.w> -3.)c=vec3(1,.15,.033)*(.66+.34*cos(m.pose.w*6.));
  c+=vec3(.042,.077,.089)*exp(-.06*abs(h+94.-m.mode.y));
 }else if(o.type<.5){
  vec3 grain=vec3(p.z*.46,p.y*.121,p.x*.42);
  float ridge=fb(grain.xy)+.5*fb(grain.zy);
  vec3 dpdx=dFdx(p),dpdy=dFdy(p);
  vec3 a1=cross(dpdy,normal),b1=cross(normal,dpdx);
  float det=dot(dpdx,a1);
  vec3 bump=sign(det)*(dFdx(ridge)*a1+dFdy(ridge)*b1)/max(abs(det),.000001);
  normal=normalize(normal-min(1.,80./dist)*1.7*bump);
  diff=saturate(dot(normal,sun));
  vec2 uv=vec2(p.z+.21*p.x,p.y);
  vec2 uvB=vec2(p.x+.09*p.z,p.y);
  vec3 weight=pow(abs(normal),vec3(3));weight/=max(.01,weight.x+weight.y+weight.z);
  float n=fb(uv*.071),r=fb(uv*vec2(.16,.023));
  vec2 warp=vec2(n*.085,r*.082);
  vec2 uv1=wrap(uv*vec2(.018,-.012)+warp);
  vec2 uv2=wrap(vec2(uv.x-.28*uv.y,-uv.y)*.033+warp);
  vec2 uv3=wrap(vec2(uv.x+.13*uv.y,-uv.y)*.008+.2*warp);
  vec3 a=texture(cliff,vec2(.141,.269)+uv1*vec2(.188,.296)).rgb;
  vec3 b=texture(stone,vec2(.009,.275)+uv2*vec2(.199,.221)).rgb;
  vec3 d=texture(stone,vec2(.013,.223)+uv3*vec2(.202,.315)).rgb;
  vec3 alternate=texture(stone,vec2(.021,.224)+wrap(uvB*vec2(.017,-.012)+.3*warp)*vec2(.2,.31)).rgb;
  vec3 cap=texture(stone,vec2(.018,.25)+wrap(p.xz*.023+warp)*vec2(.19,.28)).rgb;
  vec3 tex=mix(a*1.26,d,.21+.56*n)*weight.x+cap*weight.y+alternate*weight.z;
  tex*=.28+1.07*b;
  tex*=.73+.42*fb(uv*1.89)+.19*wf_noise(uv*9.36);
  float fracture=fb(vec2(uv.x*.24,uv.y*.022)+n*.8);
  tex*=.64+.65*smoothstep(.21,.65,fracture)+.14*(r-.5);
  float seam=smoothstep(.20,.45,fb(uv*vec2(.032,.23)+r*.23));
  float ao=.44+.39*seam+.45*r;
  float bed=h+.73*sin(p.x*.27+p.z*.07)+2.2*n;
  float strat=abs(fract(bed*.218)-.5);
  float fissure=1.-smoothstep(.012,.062+fwidth(bed)*.16,strat);
  float streak=fb(vec2((p.x+p.z)*1.83,p.y*.051));
  c=tex*ao*c.r*1.77;
  float crack=1.-smoothstep(.009,.057,abs(fract(.064*uv.x+.009*p.y+.42*r+.21*n)-.5));
  c*=1.-crack*.41*smoothstep(.2,.72,streak)*(1.-smoothstep(48.,210.,dist));
  c*=1.-fissure*(.08+.31*streak)*(1.-smoothstep(84.,270.,dist));
  c*=mix(vec3(.73,.77,.8),vec3(1.12,1.09,1.),smoothstep(.22,.71,streak));
  c+=vec3(.055,.06,.062)*pow(saturate(dot(reflect(v,normal),sun)),10.);
  c*=mix(vec3(.65,.81,.98),vec3(1.32,1.26,1.18),sunlight)*(.62+diff*.68)*(.81+.25*ridge);
  float moss=smoothstep(.54,.83,r*.43+n*.57+normal.y*.28);
  vec3 cover=mix(vec3(.064,.13,.056),vec3(.35,.45,.124),n)*(.55+.76*diff)*(.59+.41*sunlight);
  if(season==0.)cover*=vec3(1.25,1.21,.91);
  if(season==2.)cover=mix(cover,cover.g*vec3(1.27,.83,.28),.76);
  if(season==3.)cover=cover.g*vec3(.69,.82,.87);
  c=mix(c,cover,moss*.85);


  if(m.mode.x==2. && season!=3. && season!=0.){
    float layer=sin(bed*.62+n*3.6)*.042+sin(h*.135+r)*.066;
    c=mix(c,vec3(.78,.276,.111)*(.57+.62*diff+layer)*(.72+.41*sunlight),.31);
    c*=vec3(1.08,.81,.64)+layer;
  }
  if(m.mode.x==3.)c=mix(c,cover,smoothstep(.23,.75,normal.y+n*.51));
  c*=mix(vec3(.38,.55,.62),vec3(1),smoothstep(-94.,-90.,h));
  c=c/(.84+.42*c);
 }else if(o.type<1.5){
  float low=fb(p.xz*.071),stems=fb(vec2(1.3*p.x+p.y,p.z)*3.4);
  float high=wf_noise(p.xz*vec2(29.,8.)+sin(p.y*13.));
  float wf_patch=fb(p.xz*.018+low*.72);
  vec3 meadow=mix(vec3(.061,.135,.036),vec3(.345,.477,.133),smoothstep(.23,.8,.35*low+.65*wf_patch));
  meadow=mix(meadow,vec3(.53,.43,.183),.44*smoothstep(.53,.78,wf_patch*.66+stems*.34));
  float bare=smoothstep(.21,.56,1.-abs(normal.y)+low*.28);
  meadow=mix(meadow,vec3(.268,.264,.164)*(.64+stems),bare*.34);
  float wind=sin(p.z*.67+p.x*.38-m.pose.w*2.7);
  meadow*=.91+.18*wf_noise(vec2(p.x*14.+wind*.34,p.z*3.1));
  if(m.mode.x==2. && season!=3. && season!=0.)meadow=mix(meadow,vec3(.58,.29,.135),.83);
  vec3 sand=m.mode.x==3.?vec3(.91,.81,.58):vec3(.36,.31,.245);
  c=mix(sand,meadow,smoothstep(1.,6.,o.color.w+low*5.-2.5));
  c*=(.41+.74*diff)*(.78+.35*sunlight)*(.44+.84*stems+.26*high);
  c*=.66+.34*smoothstep(-94.,-91.,h);
  if(m.mode.x!=2. && m.mode.x!=3.){
   float damp=smoothstep(-94.,-87.,h);
   vec3 soil=mix(vec3(.095,.083,.064),vec3(.244,.231,.154),wf_patch);
   c=mix(soil,c*vec3(.74,.64,.61),damp*smoothstep(.13,.66,wf_patch));
   c*=.38+.57*stems+.41*low;
  }else{
   float wet=1.-smoothstep(-94.,-90.,h);
   c*=1.-.41*wet;
   c+=vec3(.095,.092,.073)*wet*pow(saturate(dot(reflect(v,normal),sun)),12.);
   c*=.73+.42*stems+.16*low;
  }
  if(polar)c=vec3(.47,.79,.98)*(.51+.46*diff);
  if(o.color.w>499.)c=o.color.rgb*(.61+.36*sunlight+.24*saturate(dot(v,sun)));

 }else if(o.type<2.5){
  float time=m.pose.w,shore=max(0.,o.color.r);
  float speed=m.mode.x==4.?6.2:m.mode.x==0.?4.7:m.mode.x==2.?3.53:1.29;
  vec2 flow=vec2(o.color.g+.56*sin(p.z*.074-time*.87),p.z-time*speed);
  float wake=0.,bow=0.;
  for(int k=1;k<=int(surface[0].x);k++){
   vec4 craft=surface[k];
   vec2 local=spin(p.zx-craft.yx,-craft.z)/abs(craft.w);
   float aft=-local.x,side=abs(local.y);
   float ring=length(local*vec2(.19,.47));
   bow=max(bow,(1.-smoothstep(.02,.39,abs(ring-1.)))*.78);
   if(craft.w>0. && aft>1. && aft<48.){
    float edge=abs(side-(1.37+.23*aft+.27*sin(aft*1.7-time*4.)));
    float spray=exp(-edge*edge*1.25)+.91*exp(-side*side*.16-aft*.061);
    wake=max(wake,spray*(1.-smoothstep(9.,48.,aft)));
   }
  }
  float dockDistance=1000.;
  for(int k=0;k<int(surface[0].z);k++){
   vec4 pier=surface[9+k];
   vec2 gap=abs(p.xz-pier.xy)-pier.zw;
   dockDistance=min(dockDistance,max(gap.x,gap.y));
  }
  float rapid=fb(vec2(flow.x*.31,flow.y*.16));
  vec2 ripple=vec2(wf_noise(flow*vec2(1.6,2.1)+rapid*2.),wf_noise(flow*vec2(.75,3.1)-time*.65))-.5;
  vec2 slope=ripple*.23+vec2(sin(flow.x*1.4+rapid*5.),cos(flow.y*1.25+rapid*4.))*.052;
  float chop=fb(p.xz*.052+vec2(.02,-.17)*time);
  vec2 wave=vec2(sin(dot(p.xz,vec2(.19,.58))+chop*6.-time*2.04),sin(dot(p.xz,vec2(-.65,.24))+chop*4.3-time*2.46));
  slope*=mix(.84,.25,smoothstep(28.,238.,dist));
  slope+=wave*vec2(.034,.043)*(.41+chop);
  float lanes=fb(vec2(flow.x*.7,flow.y*.077)+rapid*.42);
  slope+=vec2(lanes-.5,rapid-.5)*(.14+.26*wake);
  {
   vec2 windUV=vec2(p.x*.78+p.z*.15,p.z*3.35-time*.71);
   float swash=wf_noise(windUV+chop*1.3);
   float rough=m.mode.x==1.?.46:m.mode.x==3.?.64:m.mode.x==4.?.92:.78;
   slope=slope*(rough+.35*wake)+vec2(ripple.x*.013,(swash-.5)*.052);
  }
  vec3 wn=normalize(vec3(slope.x,1,.105+slope.y));
  float fres=.042+.855*pow(1.-saturate(dot(-v,wn)),4.);
  vec2 uv=o.pos.xy/m.passInfo.yz;
  vec3 reflected=texture(mirror,clamp(uv+slope*vec2(.068,-.103),.002,.998)).rgb;
  if(m.passInfo.x<0.)reflected=mix(vec3(.12,.24,.19),vec3(.61,.78,.86),saturate(.45+wn.z));
  vec3 water=mix(vec3(.19,.43,.365),vec3(.015,.15,.165),smoothstep(0.,8.,shore+rapid*2.));
  if(m.mode.x==3.)water=mix(vec3(.21,.9,.78),vec3(.017,.47,.58),smoothstep(0.,72.,shore+rapid*12.));
  if(polar)water=vec3(.027,.17,.26);
  if(m.mode.x==1.){
   vec3 deep=season==3.?vec3(.018,.192,.267):vec3(.013,.227,.237);
   vec3 shallows=season==1.?vec3(.122,.585,.531):vec3(.158,.50,.52);
   water=mix(shallows,deep,smoothstep(1.,38.,shore+chop*9.));
  }
  if(m.mode.x==4.)water=vec3(.054,.168,.21);
  water*=.61+.56*sunlight+.24*rapid;
  float sparkle=.36*pow(saturate(dot(reflect(v,wn),sun)),160.);
  float froth=(1.-smoothstep(0.,3.,shore))*smoothstep(.32,.65,rapid+ripple.x*.32);
  float breakLine=shore-.87-.48*wave.x-.33*wave.y;
  froth+=exp(-abs(breakLine)*1.36)*smoothstep(.29,.73,rapid)*.83;
  froth+=smoothstep(.71,.87,rapid+.18*ripple.y)*.47;
  water=mix(water*(m.mode.x==1.?vec3(1.1,1.05,.97):vec3(1.44,1.33,1.09)),water,smoothstep(0.,9.,shore));
  if(m.mode.x==3.)water+=vec3(.11,.24,.18)*exp(-shore*.058);
  float glint=pow(saturate(dot(reflect(v,wn),sun)),52.);
  water+=vec3(1.,.89,.68)*glint*.21*lit;
  float dock=1.-smoothstep(-.85,4.5,dockDistance);
  float glassy=(m.mode.x==1.? .19:0.)+.13*dock;
  c=mix(water,reflected,clamp(fres+.14+glassy,.0,.95))+sparkle*1.9;
  if(m.mode.x==1.){
   float capillary=wf_noise(vec2(flow.x*1.67,flow.y*6.7+wave.x*1.4+rapid*7.));
   c*=.953+.095*capillary;
   c+=vec3(.67,.86,.89)*smoothstep(.79,.96,capillary+.09*ripple.x)*(.13+.17*lit);
  }
  float churn=wf_noise(vec2(flow.x*1.43,flow.y*.48)+ripple*4.);
  froth+=smoothstep(.64,.81,lanes)*churn*.53;
  froth+=(wake+bow)*(.42+.87*churn);
  c=mix(c,vec3(.83,.94,.95),saturate(froth));
  {
   float scatter=smoothstep(2.,34.,shore+9.*chop+4.*ripple.x);
   vec3 jade=mix(vec3(.049,.419,.252),vec3(.008,.175,.173),scatter);
   if(site!=13.){
    vec3 deep=season==3.?vec3(.012,.155,.205):vec3(.011,.164,.159);
    vec3 shoal=season==3.?vec3(.146,.377,.428):vec3(.09,.386,.251);
    if(m.mode.x==3.){deep=vec3(.009,.235,.316);shoal=vec3(.117,.659,.551);}
    if(m.mode.x==4.){deep=vec3(.036,.097,.122);shoal=vec3(.102,.192,.23);}
    if(m.mode.x==2.){deep=vec3(.116,.144,.132);shoal=vec3(.367,.293,.172);}
    float depth=smoothstep(.6,m.mode.x==2.?7.:m.mode.x==0.?14.:43.,shore+3.6*(rapid-.5)+wave.y);
    jade=mix(shoal,deep,depth);
    jade+=vec3(.034,.081,.066)*pow(1.-abs(2.*lanes-1.),8.)*(1.-depth);
   }
   vec3 floorTint=jade*(.58+.26*lit+.24*chop+.29*rapid);
   float fr=.23+.64*pow(1.-saturate(-dot(v,wn)),2.8);
   vec3 clearWater=mix(floorTint,reflected*vec3(.86,.94,.87),fr);
   c=mix(c,clearWater,site==13.?1.:m.mode.x==4.?.49:.81);
   c=mix(c,vec3(.81,.93,.96),saturate(froth*(site==13.?0.:.78)+.34*wake*churn));
   float rim=pow(saturate(dot(reflect(v,wn),normalize(vec3(-.55,.24,.96)))),33.);
   c+=vec3(1.,.78,.46)*rim*pow(ripple.x+.5,6.)*lit;
   c+=vec3(.46,.61,.49)*smoothstep(.72,.99,rapid+.37*ripple.x)*.08;
  }
  c*=1.-.57*dock;
  c+=vec3(.21,.34,.31)*smoothstep(.62,.9,rapid+ripple.y*.56)*exp(-abs(dockDistance-.45)*1.4);
 }else{
  vec3 L=sun;
  vec3 R=reflect(v,normal);
  float facing=saturate(-dot(v,normal));
  float rim=pow(1.-facing,3.);
  float mat=o.color.w;
  bool dome=mat==3. || mat==5.;
  bool textile=mat==1. || mat>=6.;
  vec2 weave=textile?o.color.xy:o.canopy;
  float micro=1.-smoothstep(.002,.009,length(fwidth(weave)));
  float cloth=wf_noise(weave*245.);
  vec3 dye=m.kit.x==1.?vec3(.049,.58,.54):m.kit.x==2.?vec3(.49,.338,.685):vec3(.84,.293,.086);
  if(pilotId>1.5){
   dye=pilotId<2.5?vec3(.045,.61,.79):pilotId<3.5?vec3(.88,.27,.052):vec3(.69,.79,.12);
   if(pilotId>4.)dye=.40+.33*cos(vec3(.0,2.09,4.18)+pilotId*2.38);
  }
  vec3 ink=vec3(.078,.10,.13),graphite=vec3(.14,.166,.19);
  vec3 pearl=vec3(.66,.697,.712);
  if(textile){
   float u=weave.x,w=weave.y;
   float aa=clamp(length(fwidth(weave))*.47,.001,.07);
   float seam;
   if(mat==1.){
    bool tail=o.color.z>.5;
    float cells=w*(tail?4.:7.);
    float visible=1.-smoothstep(.14,.55,fwidth(cells));
    float rib=abs(fract(cells+.5)-.5);
    float hem=min(1.-u,1.-w);
    if(!tail)hem=min(hem,w);
    float cut=tail?u-.14*w:u+.19*w+.066*sin(3.14*w);
    float join=tail?.572:.71;
    c=mix(pearl,dye,smoothstep(join-aa,join+aa,cut));
    c=mix(c,ink,smoothstep(join+.13-aa,join+.13+aa,cut));
    c=mix(c,graphite,1.-smoothstep(.04-aa,.04+aa,hem));
    c*=1.-visible*(.21*exp(-48.*rib)+.12*exp(-10.*rib));
    c*=.93+.07*cos(6.283*cells)*visible;
    c*=1.-.28*smoothstep(.68,.995,w)-.34*(1.-smoothstep(.02,.23,u));
    seam=min(abs(hem-.026),abs(cut-join));
   }else if(mat==6. || mat==7.){
    bool arm=mat==6.;
    float side=abs(w-.5)*2.;
    float cut=arm?.36+.39*u+.08*cos(5.*u):.75-.15*u;
    float edge=side-cut;
    float elbow=exp(-pow(abs(u-.49)*10.,2.));
    float pleat=sin(142.*u+2.1*cos(w*6.28)+1.2*sin(63.*u+18.*w));
    float trim=arm?.61+.23*side:.72-.22*side;
    float tint=smoothstep(trim-aa,trim+aa,u);
    if(arm)tint=1.-tint;
    c=mix(ink,mix(graphite,dye,tint),smoothstep(-aa,aa,edge));
    c=mix(c,dye,.74*(1.-smoothstep(.012-aa,.012+aa,abs(edge+.07))));
    c=mix(c,ink,smoothstep(.895-aa,.895+aa,u));
    float tape=arm?.26+.15*side:.33-.15*side;
    float piping=1.-smoothstep(.006-aa,.006+aa,abs(u-tape));
    c=mix(c,pearl,.79*piping*smoothstep(.52,.68,side));
    c=mix(c,graphite,.44*(1.-smoothstep(.025-aa,.025+aa,abs(u-tape+.043)))*smoothstep(.4,.72,side));
    // Inset reinforcement and a woven ID tab, aligned to the arm.
    if(arm){
     float yoke=.16+.11*(1.-side);
     c=mix(graphite,c,smoothstep(yoke-aa,yoke+aa,u));
     float tab=max(abs(u-.336)-.046,abs(w-.885)-.064);
     c=mix(c,ink,1.-smoothstep(-aa,aa,tab));
     float tag=max(abs(u-.324)-.017,abs(w-.885)-.048);
     c=mix(c,pearl,.75*(1.-smoothstep(-aa,aa,tag)));
    }
    c*=.77+.23*smoothstep(.02,.18,u);
    c*=1.+pleat*elbow*.061;
    seam=min(abs(edge),abs(u-.884));
   }else if(mat==8.){
    float offset=min(w,1.-w);
    float flap=abs(u-.47-offset*.84);
    c=mix(vec3(.115,.134,.151),vec3(.235,.254,.273),smoothstep(.004,.065,flap));
    c*=.74+.26*smoothstep(.0,.24,u);
    c*=.78+.22*(1.-smoothstep(.10,.24,offset));
    seam=min(flap,abs(offset-.136));
    c*=1.-.3*exp(-56.*seam);
   }else{
    c=mix(ink,dye,.61*smoothstep(.39,.76,u));
    c*=.63+.37*smoothstep(.075,.22,min(w,1.-w));
    seam=abs(u-.42);
   }
   float stitch=1.-smoothstep(.001,.004+aa,seam);
   c*=1.-.28*stitch*(1.-smoothstep(.005,.029,aa));
   c+=.05*step(.46,fract(weave.y*95.))*micro*stitch;
  }
  if(dome)c=vec3(.275,.308,.335);
  float smoothMat=mat==2. || dome?1.:0.;
  vec3 skyFill=mix(vec3(.47,.51,.55),vec3(.75,.84,.97),normal.y*.5+.5);
  float ndl=saturate(dot(normal,L));
  vec3 spec=pow(saturate(dot(R,L)),mix(17.,62.,smoothMat))*vec3(1,.87,.67);
  vec3 env=mix(vec3(.09,.134,.148),vec3(.68,.805,.925),smoothstep(.03,.32,R.y));
  if(o.color.w==4.){
   // Two stencilled digits on the backpack. Analytic segments stay legible at takeoff.
   vec2 q=o.color.xy;
   int id=int(pilotId);
   int number=q.x<.5?id/10:id%10;
   const int codes[10]=int[10](63,6,91,79,102,109,125,7,127,111);
   vec2 digit=vec2(fract(q.x*2.),q.y);
   vec2 d=abs(digit-.5);
   float ink=0.;
   if(d.x<.32 && d.y<.41){
    int seg=digit.y>.79?0:digit.y<.21?3:d.y<.058?6:digit.x<.5?(digit.y>.5?5:4):(digit.y>.5?1:2);
    if((codes[number] & (1<<seg))!=0 && (d.x>.19 || d.y>.29 || d.y<.058))ink=1.;
   }
   c=mix(vec3(.046,.07,.095),vec3(.89,.922,.91),ink*(1.-smoothstep(5.,13.,dist)));

  }
  if(pilotId==1. && m.kit.y>0.)c+=.34*vec3(.3,.8,1.)*rim;
  c*=skyFill*.76+vec3(.78,.70,.59)*ndl;
  // Sky and ground bounce preserve folds in backlight.
  c+=vec3(.076,.092,.106)*(.31+.69*(1.-ndl))*(.36+.64*facing);
  c+=vec3(.16,.18,.20)*rim*(1.-ndl);
  float fabric=1.-smoothMat;

  vec2 ripstop=abs(fract(weave*72.)-.5);
  c*=1.+((cloth-.5)*.16-.067*exp(-16.*min(ripstop.x,ripstop.y)))*fabric*micro;
  c+=fabric*pow(1.-saturate(-dot(v,normal)),3.)*vec3(.064,.078,.092);
  c+=fabric*vec3(.047,.039,.028)*smoothstep(.25,.7,ndl);
  c+=spec*(.035+.23*smoothMat)+rim*env*(.135+.24*smoothMat);
  c+=env*(.023+.052*smoothMat);
  if(o.color.w==3.){
   // Curved, coated face shield. Reflect the sky and a dark, broken
   // ridgeline with a narrow band of warm light at the horizon.
   float ridge=R.y-.11-.16*(wf_noise(R.xz*3.6)-.5);
   vec3 high=night?vec3(.10,.26,.45):vec3(.19,.364,.453);
   vec3 horizon=sunset?vec3(.97,.42,.17):vec3(.72,.89,.97);
   vec3 lens=mix(vec3(.045,.087,.112),high,smoothstep(-.03,.044,ridge));
   lens+=horizon*.47*exp(-abs(ridge-.018)*8.);
   lens+=vec3(.16,.27,.28)*smoothstep(.46,.95,R.y);
   c=lens*(.72+.28*rim)+.33*env*rim+.8*spec;
   c+=vec3(.022,.055,.066)*smoothstep(-.84,-.14,ridge);
   c+=.32*pow(saturate(dot(R,lowSun)),98.)*horizon;
  }
  if(o.color.w==1.)c*=.91+.14*smoothstep(-.2,.84,normal.y);
  return vec4(c*mix(sunTint,vec3(1.),.25),1);
 }
 if(site==6. && o.type==0.)c*=vec3(1.41,.83,.67);
 if(site==14. && o.type==0.)c=dot(c,vec3(.33))*vec3(.55,.67,.76);
 if(site==17. && o.type==0.)c=mix(c,vec3(.72,.88,1.),saturate(.4+normal.y*.65));
 if(site==20. && o.type==0.)c*=vec3(1.1,.78,.65);
 if(o.type==1.){
  if(season==0.)c*=vec3(1.18,1.27,.93);
  if(season==1. && site!=13.)c*=vec3(.89,1.04,1.03);
  if(season==2.){
   float litter=wf_noise(p.xz*1.8)*.48+wf_noise(p.xz*.137)*.52;
   vec3 dry=mix(vec3(.94,.41,.132),vec3(1.36,1.03,.39),litter);
   c=mix(c,dry*(.82*c.g+.26*c.r),.88*smoothstep(-94.,-91.,h));
  }
 }
 if(season==3. && (o.type==0. || o.type==1. || o.type== -7.)){
  float field=fb(p.xz*.036+.022*p.y);
  float powder=wf_noise(.41*p.xz+.17*p.y);
  float up=saturate(normal.y);
  float drift=smoothstep(.48,.91,.71*up+.49*field+.17*powder+.00074*h);
  if(o.type==1.)drift=max(o.color.w>499.?.72:.83,drift);
  if(o.type==0. && m.mode.x!=4.)c=mix(c,vec3(.44,.51,.56)*(.59+.41*diff),.22);
  drift*=smoothstep(-94.+m.mode.y,-93.34+m.mode.y,h);
  if(m.mode.x==4.)drift*=smoothstep(.22,.81,up);
  vec3 snow=mix(vec3(.636,.748,.857),vec3(.98,.992,1.),.46*field+.28*powder+.26*up);
  c=mix(c*vec3(.85,.94,1.08),snow*(.71+.31*diff),drift);
 }
 if(site==13. && o.type==2.)sunTint=vec3(.96,1.,.98);
 if(o.type== -2. && o.color.w==26.)c*=mix(sunTint,vec3(1.),.87);
 else if(o.type==2. && m.mode.x==1.){
  // Sky reflection remains visible even on the shadowed side of a lake.
  c*=mix(sunTint,vec3(.82,.9,.98),.54);
 }else if(o.type!= -2. || (o.color.w!=1. && o.color.w!=30. && o.color.w!=31. && o.color.w!=39. && o.color.w!=47.))c*=sunTint;
 if(site==20. && o.type==2.){
  float molten=fb(vec2(p.x*.43,(p.z-m.pose.w*4.)*.097));
  c=mix(vec3(.12,.046,.039),vec3(1.,.37,.035),smoothstep(.28,.7,molten));
 }
 if(site==20. && o.type==0.)c+=vec3(.95,.2,.035)*exp(-max(0.,h+94.)*.03);
 if(site==21. && o.type==2.)c+=vec3(.0,.68,.91)*smoothstep(.62,.87,fb(p.xz*.36+m.pose.w*.26));
 float f=1.-exp(-dist*(.00149+.00079*glow+.00036*saturate(-h/120.)));
 vec3 air=mix(vec3(.485,.611,.722),vec3(.965,.908,.81),glow*.77);
 if(m.mode.x==2. && season!=3. && season!=0.)air=vec3(.96,.71,.53);
 if(m.mode.x==3.)air=vec3(.61,.83,.88);
 if(m.mode.x==4.){air=vec3(.375,.46,.536);f=1.-exp(-dist*.0036);}
 if(polar){
  air=vec3(.088,.177,.294);
  if(o.type!= -2. && !night)c*=vec3(.29,.55,.73);
  glow=0.;
 }
 if(sunset)air=mix(vec3(.84,.535,.379),vec3(1.,.83,.59),pow(saturate(dot(v,lowSun)),7.));
 if(foggy){
  float mist=exp(-abs(h+17.+25.*sin(p.z*.014)+26.*(wf_noise(p.xz*.008)-.5))*.017);
  f=1.-exp(-dist*(.0021+.0023*mist)*mix(.29,1.,smoothstep(40.,280.,dist)));
  air=mix(vec3(.516,.68,.73),vec3(.87,.94,.93),mist*.66);
 }
 if(night){air=vec3(.124,.178,.289);glow=0.;}
 {
  float sunSide=pow(saturate(dot(v,normalize(vec3(-.53,.24,.91)))),7.);
  if(sunset)sunSide=pow(saturate(dot(v,lowSun)),6.);
  if(night)sunSide=0.;
  float ridgeFog=exp(-abs(h-44.*sin(p.z*.011)-26.*wf_noise(p.xz*.008))*.024);
  float optical=max(dist-68.,0.)*(.00143+.00151*ridgeFog);
  vec3 haze=mix(vec3(.447,.58,.65),vec3(1.,.842,.691),.74*sunSide);
  if(site!=13.){
   float thickness=night?.93:foggy?1.21:m.mode.x==3.?.86:1.;
   if(m.mode.x==4.)thickness=1.58;
   optical*=thickness;
   haze=mix(haze,air,night?1.:sunset?.92:m.mode.x==2.?.76:.61);
   if(night)haze*=vec3(.71,.82,.96);
  }
  optical*=1.+.37*smoothstep(140.,380.,dist);
  float shaft=fb(vec2(v.x+v.y*.6+.011*sin(v.x*34.),.42)*19.);
  c+=vec3(.18,.113,.053)*shaft*shaft*sunSide*smoothstep(81.,264.,dist);
  c=mix(c,haze,1.-exp(-optical));
  c+=vec3(1.,.69,.35)*sunSide*.094*smoothstep(60.,389.,dist);
  c=mix(c,haze,smoothstep(1100.,1550.,dist));
  c=(c-.19)*1.095+.19;
  c+=vec3(.012,.023,.034)*exp(-max(c,vec3(0.))*6.);
  c=c/(1.+.33*max(c-.58,0.));
  if(season==3. && !night && m.mode.x==4.)c*=vec3(.83,.93,1.03);
  else if(m.mode.x==4. && !sunset)c=storm(c*vec3(.81,.89,.98),o.pos.xy,m.mode.z);
  return vec4(c,1);
 }

}


void main(){
 pixel=shade(SurfacePoint(wp,paint,flag,treeUV,gl_FragCoord));
}
`,`precision highp float;
precision highp int;
struct Params {vec4 cam,fly,pose,body,motion,passInfo,nav,mode,course,light,kit,atlas,joints,response;};
uniform Params m;
uniform float pilotId;
float saturate(float x){return clamp(x,0.,1.);}
float path(float z,vec4 r){return r.x*sin(r.y*z)+r.z*(sin(r.w*z+.72)-sin(.72));}

vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the wf_fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}
// Orthographic light-space depth, with the centre snapped to whole texels.
// The reflected camera samples the same surface visibility as the main pass.
vec3 keyDirection(float site){
 return normalize(vec3(-.55,1.,.55));
}
vec3 sunPoint(vec3 p,vec3 anchor,float site){
 vec3 light=keyDirection(site);
 vec3 right=normalize(vec3(light.y,-light.x,0.));
 vec3 up=cross(light,right);
 vec2 axis=vec2(dot(p,right),dot(p,up));
 vec2 origin=round(vec2(dot(anchor,right),dot(anchor,up))*4.)*.25;
 return vec3((axis-origin)/256.,.5-dot(light,p-anchor)/1500.);
}
out vec3 wp; out vec4 paint; out float flag; out vec2 treeUV;

in vec3 position,stance;
in vec4 tint,root;
in float kind;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
struct Vertex {vec4 pos,col;};
void main(){
 Vertex v=Vertex(vec4(position,kind),tint);
 vec2 canopy=vec2(0.);
 vec3 p=position;
 if(v.pos.w==0. && m.atlas.z==3.){
  // Break up broad snow ledges outside the playable corridor.
  float side=p.x-path(p.z,m.course);
  float exposure=smoothstep(71.,138.,abs(side));
  float relief=sin(.083*p.z+.091*p.y)+.72*cos(.154*p.z-.042*p.y)+.53*sin(.21*p.x+.31*p.z);
  p.x+=exposure*relief*2.38;
  p.y+=exposure*(3.73*relief+5.1*sin(.037*p.z+.04*p.x));
 }
 if(v.pos.w==1. && v.col.w>=500.)p.x+=.092*(v.col.w-500.)*sin(m.pose.w*3.4+p.z*.7);
 if(v.pos.w==2.){
  float t=m.pose.w;
  p.x+=sign(v.col.g)*min(94.,m.mode.y*1.8)*abs(v.col.g)/max(1.,abs(v.col.g)+v.col.r);
  p.y+=m.mode.y;
  float swell=m.mode.x==4.?.32:m.mode.x==3.?.18:.064;
  p.y+=swell*(sin(.52*p.z+.15*p.x-2.34*t)+.53*sin(.71*p.x-.34*p.z+t*2.75));
  p.y+=.085*sin(p.z*1.58-t*4.1+sin(p.x*.48))+.044*sin(p.x*1.9+p.z*2.3-t*5.8);
 }

 vec3 point=(modelMatrix*vec4(p.xy,-p.z,1.)).xyz;
 p=vec3(point.xy,-point.z);
 wp=p;paint=v.col;flag=v.pos.w;treeUV=canopy;
 if(m.passInfo.x==2.){
  vec3 proj=sunPoint(p,m.light.xyz,m.atlas.y);
  if(v.pos.w==2. || (v.pos.w==1. && v.col.w>=500.))proj.z=2.;
  gl_Position=vec4(proj.xy,2.*proj.z-1.,1.);
 }else{
  if(m.passInfo.x==1.){
   vec3 plane=vec3(0.,1.,.105);
   p-=2.*(dot(p,plane)+94.-m.mode.y)*plane/dot(plane,plane);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(p.xy,-p.z,1.);
 }
}
`,`precision highp float;
precision highp int;
struct Params {vec4 cam,fly,pose,body,motion,passInfo,nav,mode,course,light,kit,atlas,joints,response;};
uniform Params m;
uniform float pilotId;
float saturate(float x){return clamp(x,0.,1.);}
float path(float z,vec4 r){return r.x*sin(r.y*z)+r.z*(sin(r.w*z+.72)-sin(.72));}

vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the wf_fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}
// Orthographic light-space depth, with the centre snapped to whole texels.
// The reflected camera samples the same surface visibility as the main pass.
vec3 keyDirection(float site){
 return normalize(vec3(-.55,1.,.55));
}
vec3 sunPoint(vec3 p,vec3 anchor,float site){
 vec3 light=keyDirection(site);
 vec3 right=normalize(vec3(light.y,-light.x,0.));
 vec3 up=cross(light,right);
 vec2 axis=vec2(dot(p,right),dot(p,up));
 vec2 origin=round(vec2(dot(anchor,right),dot(anchor,up))*4.)*.25;
 return vec3((axis-origin)/256.,.5-dot(light,p-anchor)/1500.);
}
in vec3 wp; in vec4 paint; in float flag; in vec2 treeUV;

uniform sampler2D cliff,stone,mirror;
uniform highp sampler2DShadow shadows;
uniform vec4 surface[41];
out vec4 pixel;
struct SurfacePoint{vec3 p;vec4 color;float type;vec2 canopy;vec4 pos;};
float lightVisibility(vec3 p,vec3 anchor,float site){
 vec3 q=sunPoint(p,anchor,site);
 float border=max(abs(q.x),abs(q.y));
 if(border>=1.)return 1.;
 float light=0.;
 for(int i=0;i<4;i++){
  vec2 offset=vec2(i&1,i>>1)-.5;
  light+=.25*texture(shadows,vec3(.5+.5*q.xy+offset/1650.,q.z-.00012));
 }
 return mix(light,1.,smoothstep(.73,1.,border));
}
float wf_hash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float wf_noise(vec2 p){
 vec2 q=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(wf_hash(q),wf_hash(q+vec2(1,0)),t.x),mix(wf_hash(q+vec2(0,1)),wf_hash(q+1.),t.x),t.y);
}
float fb(vec2 p){
 return wf_noise(p)*.47+wf_noise(p*2.12)*.27+wf_noise(p*4.37)*.143+wf_noise(p*8.55)*.077+wf_noise(p*17.19)*.04;
}
vec2 wrap(vec2 a){return 1.-abs(fract(a*.5)*2.-1.);}
vec3 storm(vec3 c,vec2 uv,float t){
 float tick=mod(t,8.5);
 float flash=exp(-22.*tick)+.6*exp(-52.*abs(tick-.21));
 vec2 a=vec2(uv.x+.23*uv.y,uv.y-t*1280.)*vec2(.38,.028);
 float drop=wf_hash(floor(a));
 float streak=(1.-smoothstep(.01,.29,abs(fract(a.x)-.5)))*(1.-smoothstep(.05,.48,abs(fract(a.y)-.5)));
 return c*(1.+.56*flash)+vec3(.67,.81,.96)*(.22*streak*smoothstep(.89,1.,drop)+.18*flash);
}

vec4 shade(SurfacePoint o){
 vec3 p=o.p;
 vec3 sun=keyDirection(m.atlas.y);
 vec3 v=o.type== -1.?normalize(p):normalize(p-m.cam.xyz);
 float glow=pow(saturate(dot(v,sun)),12.);
 float region=m.atlas.x,site=m.atlas.y;
 float season=m.atlas.z,hour=m.atlas.w;
 bool night=hour>=19. || hour<6.;
 bool polar=m.mode.x==5. && night && season==3.;
 bool sunset=!night && (hour<=7. || hour>=16.);
 bool foggy=region==2. || hour==8.;
 vec3 lowSun=normalize(vec3(hour<12.?-.28:.24,.082+.059*min(abs(hour-6.),abs(hour-18.)),.98));
 float dist=distance(m.cam.xyz,p);
 vec3 normal=normalize(cross(dFdy(p),dFdx(p)));
 if(o.type==3. && (o.color.w==3. || o.color.w==5.))normal=normalize(o.color.xyz);
 if(dot(normal,v)>0.)normal=-normal;
 vec3 c=o.color.xyz;
 float h=p.y+p.z*.105;

 float diff=saturate(dot(normal,sun));
 float lit=lightVisibility(p+normal*.115,m.light.xyz,site);
 vec3 sunTint;
 float sunlight;
 {
  float breaks=smoothstep(.25,.68,fb((p.xz-p.y*vec2(-.55,.55))*.026));
  sunTint=mix(vec3(.705,.767,.806),vec3(1.39,1.19,.90),lit*(.67+.33*breaks));
  if(site!=13.){
   vec3 fill=night?vec3(.36,.52,.75):sunset?vec3(.617,.59,.66):vec3(.66,.745,.84);
   vec3 key=night?vec3(.69,.79,.99):sunset?vec3(1.44,1.047,.72):vec3(1.28,1.154,1.02);
   if(season==3. && !night)key*=vec3(.96,.98,1.01);
   if(m.mode.x==4. && !night)key=mix(key,vec3(.926,.99,1.08),.59);
   sunTint=mix(fill,key,lit*(.63+.37*breaks));
  }
  sunlight=.3+.7*lit;
 }
 if(o.type<.5 && o.color.w>6.){
  vec2 uv=p.xz*vec2(1.7,1.52)+p.y*.5;
  float n=fb(uv*1.7),rock=fb(uv*18.);
  vec3 tx=texture(stone,vec2(.025,.275)+wrap(uv*.17+n*.055)*vec2(.175,.19)).rgb;
  vec3 tint=mix(vec3(.17,.185,.155),vec3(.59,.53,.44),smoothstep(.23,.74,n));
  vec3 light=normalize(vec3(-.92,1.,.24));
  c=tint*(.36+tx*1.43)*(.61+rock*.77)*(.52+.72*saturate(dot(normal,light)));
  vec2 a=p.xz-m.fly.xz;
  vec2 l=vec2(dot(a,vec2(.757,-.653)),dot(a,vec2(.653,.757)));
  float contact=length(vec2((abs(l.x)-.205)*1.28,(l.y-.04)*.83));
  float shadow=0.;
  for(int j=0;j<12;j++){
   float b=float(j)/11.;
   float r=.17+.18*sin(b*3.14);
   vec2 delta=a+light.xz*(m.fly.y-24.82+mix(-1.13,.80,b));
   shadow=max(shadow,1.-smoothstep(r*.5,r+.18,length(delta)));
  }
  c*=1.-.49*shadow;
  c*=.26+.74*smoothstep(.06,.23,contact);
  return vec4(c,1);
 }else if(o.type<.5 && m.mode.x==4.){
  vec2 wall=vec2(abs(normal.x)>.6?p.z:p.x,p.y);
  vec2 grid=wall/(o.color.w< -8.5?vec2(2.6,5.3):o.color.w< -7.5?vec2(5.,3.8):vec2(3.8,4.25));
  vec2 pane=abs(fract(grid)-.5);
  float glass=(1.-smoothstep(.409,.45,pane.x))*(1.-smoothstep(.31,.35,pane.y));
  float rng=wf_hash(floor(grid)+o.color.w);
  float dirt=fb(wall*vec2(.13,.025));
  vec3 panel=mix(vec3(.079,.12,.17),vec3(.43,.49,.51),dirt)*(.62+.57*diff);
  panel*=o.color.w< -8.5?vec3(.76,.9,.99):o.color.w< -7.5?vec3(.72,.66,.58):vec3(1);
  vec3 ray=reflect(v,normal);
  ray.xz+=.008*vec2(rng-.5,dirt-.5);
  vec3 reflectedSky=mix(vec3(.68,.52,.41),vec3(.15,.245,.345),smoothstep(-.13,.42,ray.y));
  reflectedSky+=.17*(fb(ray.xz*4.7+vec2(m.pose.w*.025,1.))-.48);
  vec3 reflectSky=mix(vec3(.055,.13,.185),reflectedSky,smoothstep(-.27,.01,ray.y));
  if(dist<345. && glass>.035 && o.color.w< -6.){
   float nearest=410.;
   vec3 inv=1./(ray+.000001);
   vec3 hit=vec3(0.);
   float axis=0.;
   for(int k=0;k<int(surface[0].y);k++){
    vec3 a=(surface[9+2*k].xyz-p)*inv,b=(surface[10+2*k].xyz-p)*inv;
    vec3 lo=min(a,b),hi=max(a,b);
    float near=max(lo.x,max(lo.y,lo.z)),far=min(hi.x,min(hi.y,hi.z));
    if(near>.35 && near<nearest && near<far){
     nearest=near; hit=p+near*ray; axis=lo.x>lo.z?hit.z:hit.x;
    }
   }
   if(nearest<410.){
    vec2 block=vec2(axis/3.6,hit.y/4.3);
    vec2 g=abs(fract(block)-.5);
    float mask=(1.-smoothstep(.34,.45,max(g.x,g.y)));
    vec3 windows=mix(vec3(.094,.16,.237),vec3(.88,.57,.26),step(.924,wf_hash(floor(block))));
    reflectSky=mix(reflectSky,mix(vec3(.205,.264,.328),windows,mask),.87*(1.-smoothstep(255.,345.,dist))*(1.-smoothstep(200.,410.,nearest)));
   }
  }
  reflectSky*=.69+.54*pow(1.-saturate(dot(-v,normal)),2.)+.14*rng;
  reflectSky+=.19*pow(saturate(dot(ray,sun)),22.);
  float wet=wf_noise(vec2(wall.x*7.,wall.y*.12+m.pose.w*.93));
  reflectSky+=.064*smoothstep(.81,.96,wet);
  vec2 frame=abs(fract(grid*vec2(2.,1.))-.5);
  float slats=.55+.45*smoothstep(.28,.48,fract(grid.y*14.));
  float alive=step(.85,rng)*smoothstep(.39,.6,dirt);
  vec2 interior=fract(grid+vec2(dot(v.xz,vec2(.14,.23)),v.y*.32));
  float ceiling=smoothstep(.51,.84,interior.y);
  float blind=smoothstep(.14,.23,fract(interior.y*13.));
  float room=.59+.19*ceiling+.13*blind+.13*wf_hash(floor(grid)*.751);
  room*=.71+.29*smoothstep(.04,.11,abs(interior.x-.57));
  vec3 furnishing=mix(vec3(1.,.616,.285),vec3(.97,.868,.646),wf_hash(floor(grid)*.457));
  c=mix(panel,mix(reflectSky,furnishing*room+.15*reflectSky,alive),glass*step(o.color.w,-6.)*(1.-abs(normal.y)));
  if(o.color.w< -6.){
   c*=1.-glass*(.32*(1.-smoothstep(.009,.04,.5-frame.x))+.21*step(.63,rng)*(1.-slats));
   c+=vec3(.14,.17,.19)*smoothstep(.463,.48,pane.y);
   c*=.72+.28*smoothstep(.014,.064,abs(pane.y-.38));
  }
  if(o.color.w== -3.)c=vec3(1.,.285,.063)*(.77+.15*cos(m.pose.w*3.));
  if(o.color.w> -3.)c=vec3(1,.15,.033)*(.66+.34*cos(m.pose.w*6.));
  c+=vec3(.042,.077,.089)*exp(-.06*abs(h+94.-m.mode.y));
 }else if(o.type<.5){
  vec3 grain=vec3(p.z*.46,p.y*.121,p.x*.42);
  float ridge=fb(grain.xy)+.5*fb(grain.zy);
  vec3 dpdx=dFdx(p),dpdy=dFdy(p);
  vec3 a1=cross(dpdy,normal),b1=cross(normal,dpdx);
  float det=dot(dpdx,a1);
  vec3 bump=sign(det)*(dFdx(ridge)*a1+dFdy(ridge)*b1)/max(abs(det),.000001);
  normal=normalize(normal-min(1.,80./dist)*1.7*bump);
  diff=saturate(dot(normal,sun));
  vec2 uv=vec2(p.z+.21*p.x,p.y);
  vec2 uvB=vec2(p.x+.09*p.z,p.y);
  vec3 weight=pow(abs(normal),vec3(3));weight/=max(.01,weight.x+weight.y+weight.z);
  float n=fb(uv*.071),r=fb(uv*vec2(.16,.023));
  vec2 warp=vec2(n*.085,r*.082);
  vec2 uv1=wrap(uv*vec2(.018,-.012)+warp);
  vec2 uv2=wrap(vec2(uv.x-.28*uv.y,-uv.y)*.033+warp);
  vec2 uv3=wrap(vec2(uv.x+.13*uv.y,-uv.y)*.008+.2*warp);
  vec3 a=texture(cliff,vec2(.141,.269)+uv1*vec2(.188,.296)).rgb;
  vec3 b=texture(stone,vec2(.009,.275)+uv2*vec2(.199,.221)).rgb;
  vec3 d=texture(stone,vec2(.013,.223)+uv3*vec2(.202,.315)).rgb;
  vec3 alternate=texture(stone,vec2(.021,.224)+wrap(uvB*vec2(.017,-.012)+.3*warp)*vec2(.2,.31)).rgb;
  vec3 cap=texture(stone,vec2(.018,.25)+wrap(p.xz*.023+warp)*vec2(.19,.28)).rgb;
  vec3 tex=mix(a*1.26,d,.21+.56*n)*weight.x+cap*weight.y+alternate*weight.z;
  tex*=.28+1.07*b;
  tex*=.73+.42*fb(uv*1.89)+.19*wf_noise(uv*9.36);
  float fracture=fb(vec2(uv.x*.24,uv.y*.022)+n*.8);
  tex*=.64+.65*smoothstep(.21,.65,fracture)+.14*(r-.5);
  float seam=smoothstep(.20,.45,fb(uv*vec2(.032,.23)+r*.23));
  float ao=.44+.39*seam+.45*r;
  float bed=h+.73*sin(p.x*.27+p.z*.07)+2.2*n;
  float strat=abs(fract(bed*.218)-.5);
  float fissure=1.-smoothstep(.012,.062+fwidth(bed)*.16,strat);
  float streak=fb(vec2((p.x+p.z)*1.83,p.y*.051));
  c=tex*ao*c.r*1.77;
  float crack=1.-smoothstep(.009,.057,abs(fract(.064*uv.x+.009*p.y+.42*r+.21*n)-.5));
  c*=1.-crack*.41*smoothstep(.2,.72,streak)*(1.-smoothstep(48.,210.,dist));
  c*=1.-fissure*(.08+.31*streak)*(1.-smoothstep(84.,270.,dist));
  c*=mix(vec3(.73,.77,.8),vec3(1.12,1.09,1.),smoothstep(.22,.71,streak));
  c+=vec3(.055,.06,.062)*pow(saturate(dot(reflect(v,normal),sun)),10.);
  c*=mix(vec3(.65,.81,.98),vec3(1.32,1.26,1.18),sunlight)*(.62+diff*.68)*(.81+.25*ridge);
  float moss=smoothstep(.54,.83,r*.43+n*.57+normal.y*.28);
  vec3 cover=mix(vec3(.064,.13,.056),vec3(.35,.45,.124),n)*(.55+.76*diff)*(.59+.41*sunlight);
  if(season==0.)cover*=vec3(1.25,1.21,.91);
  if(season==2.)cover=mix(cover,cover.g*vec3(1.27,.83,.28),.76);
  if(season==3.)cover=cover.g*vec3(.69,.82,.87);
  c=mix(c,cover,moss*.85);


  if(m.mode.x==2. && season!=3. && season!=0.){
    float layer=sin(bed*.62+n*3.6)*.042+sin(h*.135+r)*.066;
    c=mix(c,vec3(.78,.276,.111)*(.57+.62*diff+layer)*(.72+.41*sunlight),.31);
    c*=vec3(1.08,.81,.64)+layer;
  }
  if(m.mode.x==3.)c=mix(c,cover,smoothstep(.23,.75,normal.y+n*.51));
  c*=mix(vec3(.38,.55,.62),vec3(1),smoothstep(-94.,-90.,h));
  c=c/(.84+.42*c);
 }else if(o.type<1.5){
  float low=fb(p.xz*.071),stems=fb(vec2(1.3*p.x+p.y,p.z)*3.4);
  float high=wf_noise(p.xz*vec2(29.,8.)+sin(p.y*13.));
  float wf_patch=fb(p.xz*.018+low*.72);
  vec3 meadow=mix(vec3(.061,.135,.036),vec3(.345,.477,.133),smoothstep(.23,.8,.35*low+.65*wf_patch));
  meadow=mix(meadow,vec3(.53,.43,.183),.44*smoothstep(.53,.78,wf_patch*.66+stems*.34));
  float bare=smoothstep(.21,.56,1.-abs(normal.y)+low*.28);
  meadow=mix(meadow,vec3(.268,.264,.164)*(.64+stems),bare*.34);
  float wind=sin(p.z*.67+p.x*.38-m.pose.w*2.7);
  meadow*=.91+.18*wf_noise(vec2(p.x*14.+wind*.34,p.z*3.1));
  if(m.mode.x==2. && season!=3. && season!=0.)meadow=mix(meadow,vec3(.58,.29,.135),.83);
  vec3 sand=m.mode.x==3.?vec3(.91,.81,.58):vec3(.36,.31,.245);
  c=mix(sand,meadow,smoothstep(1.,6.,o.color.w+low*5.-2.5));
  c*=(.41+.74*diff)*(.78+.35*sunlight)*(.44+.84*stems+.26*high);
  c*=.66+.34*smoothstep(-94.,-91.,h);
  if(m.mode.x!=2. && m.mode.x!=3.){
   float damp=smoothstep(-94.,-87.,h);
   vec3 soil=mix(vec3(.095,.083,.064),vec3(.244,.231,.154),wf_patch);
   c=mix(soil,c*vec3(.74,.64,.61),damp*smoothstep(.13,.66,wf_patch));
   c*=.38+.57*stems+.41*low;
  }else{
   float wet=1.-smoothstep(-94.,-90.,h);
   c*=1.-.41*wet;
   c+=vec3(.095,.092,.073)*wet*pow(saturate(dot(reflect(v,normal),sun)),12.);
   c*=.73+.42*stems+.16*low;
  }
  if(polar)c=vec3(.47,.79,.98)*(.51+.46*diff);
  if(o.color.w>499.)c=o.color.rgb*(.61+.36*sunlight+.24*saturate(dot(v,sun)));

 }else if(o.type<2.5){
  float time=m.pose.w,shore=max(0.,o.color.r);
  float speed=m.mode.x==4.?6.2:m.mode.x==0.?4.7:m.mode.x==2.?3.53:1.29;
  vec2 flow=vec2(o.color.g+.56*sin(p.z*.074-time*.87),p.z-time*speed);
  float wake=0.,bow=0.;
  for(int k=1;k<=int(surface[0].x);k++){
   vec4 craft=surface[k];
   vec2 local=spin(p.zx-craft.yx,-craft.z)/abs(craft.w);
   float aft=-local.x,side=abs(local.y);
   float ring=length(local*vec2(.19,.47));
   bow=max(bow,(1.-smoothstep(.02,.39,abs(ring-1.)))*.78);
   if(craft.w>0. && aft>1. && aft<48.){
    float edge=abs(side-(1.37+.23*aft+.27*sin(aft*1.7-time*4.)));
    float spray=exp(-edge*edge*1.25)+.91*exp(-side*side*.16-aft*.061);
    wake=max(wake,spray*(1.-smoothstep(9.,48.,aft)));
   }
  }
  float dockDistance=1000.;
  for(int k=0;k<int(surface[0].z);k++){
   vec4 pier=surface[9+k];
   vec2 gap=abs(p.xz-pier.xy)-pier.zw;
   dockDistance=min(dockDistance,max(gap.x,gap.y));
  }
  float rapid=fb(vec2(flow.x*.31,flow.y*.16));
  vec2 ripple=vec2(wf_noise(flow*vec2(1.6,2.1)+rapid*2.),wf_noise(flow*vec2(.75,3.1)-time*.65))-.5;
  vec2 slope=ripple*.23+vec2(sin(flow.x*1.4+rapid*5.),cos(flow.y*1.25+rapid*4.))*.052;
  float chop=fb(p.xz*.052+vec2(.02,-.17)*time);
  vec2 wave=vec2(sin(dot(p.xz,vec2(.19,.58))+chop*6.-time*2.04),sin(dot(p.xz,vec2(-.65,.24))+chop*4.3-time*2.46));
  slope*=mix(.84,.25,smoothstep(28.,238.,dist));
  slope+=wave*vec2(.034,.043)*(.41+chop);
  float lanes=fb(vec2(flow.x*.7,flow.y*.077)+rapid*.42);
  slope+=vec2(lanes-.5,rapid-.5)*(.14+.26*wake);
  {
   vec2 windUV=vec2(p.x*.78+p.z*.15,p.z*3.35-time*.71);
   float swash=wf_noise(windUV+chop*1.3);
   float rough=m.mode.x==1.?.46:m.mode.x==3.?.64:m.mode.x==4.?.92:.78;
   slope=slope*(rough+.35*wake)+vec2(ripple.x*.013,(swash-.5)*.052);
  }
  vec3 wn=normalize(vec3(slope.x,1,.105+slope.y));
  float fres=.042+.855*pow(1.-saturate(dot(-v,wn)),4.);
  vec2 uv=o.pos.xy/m.passInfo.yz;
  vec3 reflected=texture(mirror,clamp(uv+slope*vec2(.068,-.103),.002,.998)).rgb;
  if(m.passInfo.x<0.)reflected=mix(vec3(.12,.24,.19),vec3(.61,.78,.86),saturate(.45+wn.z));
  vec3 water=mix(vec3(.19,.43,.365),vec3(.015,.15,.165),smoothstep(0.,8.,shore+rapid*2.));
  if(m.mode.x==3.)water=mix(vec3(.21,.9,.78),vec3(.017,.47,.58),smoothstep(0.,72.,shore+rapid*12.));
  if(polar)water=vec3(.027,.17,.26);
  if(m.mode.x==1.){
   vec3 deep=season==3.?vec3(.018,.192,.267):vec3(.013,.227,.237);
   vec3 shallows=season==1.?vec3(.122,.585,.531):vec3(.158,.50,.52);
   water=mix(shallows,deep,smoothstep(1.,38.,shore+chop*9.));
  }
  if(m.mode.x==4.)water=vec3(.054,.168,.21);
  water*=.61+.56*sunlight+.24*rapid;
  float sparkle=.36*pow(saturate(dot(reflect(v,wn),sun)),160.);
  float froth=(1.-smoothstep(0.,3.,shore))*smoothstep(.32,.65,rapid+ripple.x*.32);
  float breakLine=shore-.87-.48*wave.x-.33*wave.y;
  froth+=exp(-abs(breakLine)*1.36)*smoothstep(.29,.73,rapid)*.83;
  froth+=smoothstep(.71,.87,rapid+.18*ripple.y)*.47;
  water=mix(water*(m.mode.x==1.?vec3(1.1,1.05,.97):vec3(1.44,1.33,1.09)),water,smoothstep(0.,9.,shore));
  if(m.mode.x==3.)water+=vec3(.11,.24,.18)*exp(-shore*.058);
  float glint=pow(saturate(dot(reflect(v,wn),sun)),52.);
  water+=vec3(1.,.89,.68)*glint*.21*lit;
  float dock=1.-smoothstep(-.85,4.5,dockDistance);
  float glassy=(m.mode.x==1.? .19:0.)+.13*dock;
  c=mix(water,reflected,clamp(fres+.14+glassy,.0,.95))+sparkle*1.9;
  if(m.mode.x==1.){
   float capillary=wf_noise(vec2(flow.x*1.67,flow.y*6.7+wave.x*1.4+rapid*7.));
   c*=.953+.095*capillary;
   c+=vec3(.67,.86,.89)*smoothstep(.79,.96,capillary+.09*ripple.x)*(.13+.17*lit);
  }
  float churn=wf_noise(vec2(flow.x*1.43,flow.y*.48)+ripple*4.);
  froth+=smoothstep(.64,.81,lanes)*churn*.53;
  froth+=(wake+bow)*(.42+.87*churn);
  c=mix(c,vec3(.83,.94,.95),saturate(froth));
  {
   float scatter=smoothstep(2.,34.,shore+9.*chop+4.*ripple.x);
   vec3 jade=mix(vec3(.049,.419,.252),vec3(.008,.175,.173),scatter);
   if(site!=13.){
    vec3 deep=season==3.?vec3(.012,.155,.205):vec3(.011,.164,.159);
    vec3 shoal=season==3.?vec3(.146,.377,.428):vec3(.09,.386,.251);
    if(m.mode.x==3.){deep=vec3(.009,.235,.316);shoal=vec3(.117,.659,.551);}
    if(m.mode.x==4.){deep=vec3(.036,.097,.122);shoal=vec3(.102,.192,.23);}
    if(m.mode.x==2.){deep=vec3(.116,.144,.132);shoal=vec3(.367,.293,.172);}
    float depth=smoothstep(.6,m.mode.x==2.?7.:m.mode.x==0.?14.:43.,shore+3.6*(rapid-.5)+wave.y);
    jade=mix(shoal,deep,depth);
    jade+=vec3(.034,.081,.066)*pow(1.-abs(2.*lanes-1.),8.)*(1.-depth);
   }
   vec3 floorTint=jade*(.58+.26*lit+.24*chop+.29*rapid);
   float fr=.23+.64*pow(1.-saturate(-dot(v,wn)),2.8);
   vec3 clearWater=mix(floorTint,reflected*vec3(.86,.94,.87),fr);
   c=mix(c,clearWater,site==13.?1.:m.mode.x==4.?.49:.81);
   c=mix(c,vec3(.81,.93,.96),saturate(froth*(site==13.?0.:.78)+.34*wake*churn));
   float rim=pow(saturate(dot(reflect(v,wn),normalize(vec3(-.55,.24,.96)))),33.);
   c+=vec3(1.,.78,.46)*rim*pow(ripple.x+.5,6.)*lit;
   c+=vec3(.46,.61,.49)*smoothstep(.72,.99,rapid+.37*ripple.x)*.08;
  }
  c*=1.-.57*dock;
  c+=vec3(.21,.34,.31)*smoothstep(.62,.9,rapid+ripple.y*.56)*exp(-abs(dockDistance-.45)*1.4);
 }
 if(site==6. && o.type==0.)c*=vec3(1.41,.83,.67);
 if(site==14. && o.type==0.)c=dot(c,vec3(.33))*vec3(.55,.67,.76);
 if(site==17. && o.type==0.)c=mix(c,vec3(.72,.88,1.),saturate(.4+normal.y*.65));
 if(site==20. && o.type==0.)c*=vec3(1.1,.78,.65);
 if(o.type==1.){
  if(season==0.)c*=vec3(1.18,1.27,.93);
  if(season==1. && site!=13.)c*=vec3(.89,1.04,1.03);
  if(season==2.){
   float litter=wf_noise(p.xz*1.8)*.48+wf_noise(p.xz*.137)*.52;
   vec3 dry=mix(vec3(.94,.41,.132),vec3(1.36,1.03,.39),litter);
   c=mix(c,dry*(.82*c.g+.26*c.r),.88*smoothstep(-94.,-91.,h));
  }
 }
 if(season==3. && (o.type==0. || o.type==1. || o.type== -7.)){
  float field=fb(p.xz*.036+.022*p.y);
  float powder=wf_noise(.41*p.xz+.17*p.y);
  float up=saturate(normal.y);
  float drift=smoothstep(.48,.91,.71*up+.49*field+.17*powder+.00074*h);
  if(o.type==1.)drift=max(o.color.w>499.?.72:.83,drift);
  if(o.type==0. && m.mode.x!=4.)c=mix(c,vec3(.44,.51,.56)*(.59+.41*diff),.22);
  drift*=smoothstep(-94.+m.mode.y,-93.34+m.mode.y,h);
  if(m.mode.x==4.)drift*=smoothstep(.22,.81,up);
  vec3 snow=mix(vec3(.636,.748,.857),vec3(.98,.992,1.),.46*field+.28*powder+.26*up);
  c=mix(c*vec3(.85,.94,1.08),snow*(.71+.31*diff),drift);
 }
 if(site==13. && o.type==2.)sunTint=vec3(.96,1.,.98);
 if(o.type== -2. && o.color.w==26.)c*=mix(sunTint,vec3(1.),.87);
 else if(o.type==2. && m.mode.x==1.){
  // Sky reflection remains visible even on the shadowed side of a lake.
  c*=mix(sunTint,vec3(.82,.9,.98),.54);
 }else if(o.type!= -2. || (o.color.w!=1. && o.color.w!=30. && o.color.w!=31. && o.color.w!=39. && o.color.w!=47.))c*=sunTint;
 if(site==20. && o.type==2.){
  float molten=fb(vec2(p.x*.43,(p.z-m.pose.w*4.)*.097));
  c=mix(vec3(.12,.046,.039),vec3(1.,.37,.035),smoothstep(.28,.7,molten));
 }
 if(site==20. && o.type==0.)c+=vec3(.95,.2,.035)*exp(-max(0.,h+94.)*.03);
 if(site==21. && o.type==2.)c+=vec3(.0,.68,.91)*smoothstep(.62,.87,fb(p.xz*.36+m.pose.w*.26));
 float f=1.-exp(-dist*(.00149+.00079*glow+.00036*saturate(-h/120.)));
 vec3 air=mix(vec3(.485,.611,.722),vec3(.965,.908,.81),glow*.77);
 if(m.mode.x==2. && season!=3. && season!=0.)air=vec3(.96,.71,.53);
 if(m.mode.x==3.)air=vec3(.61,.83,.88);
 if(m.mode.x==4.){air=vec3(.375,.46,.536);f=1.-exp(-dist*.0036);}
 if(polar){
  air=vec3(.088,.177,.294);
  if(o.type!= -2. && !night)c*=vec3(.29,.55,.73);
  glow=0.;
 }
 if(sunset)air=mix(vec3(.84,.535,.379),vec3(1.,.83,.59),pow(saturate(dot(v,lowSun)),7.));
 if(foggy){
  float mist=exp(-abs(h+17.+25.*sin(p.z*.014)+26.*(wf_noise(p.xz*.008)-.5))*.017);
  f=1.-exp(-dist*(.0021+.0023*mist)*mix(.29,1.,smoothstep(40.,280.,dist)));
  air=mix(vec3(.516,.68,.73),vec3(.87,.94,.93),mist*.66);
 }
 if(night){air=vec3(.124,.178,.289);glow=0.;}
 {
  float sunSide=pow(saturate(dot(v,normalize(vec3(-.53,.24,.91)))),7.);
  if(sunset)sunSide=pow(saturate(dot(v,lowSun)),6.);
  if(night)sunSide=0.;
  float ridgeFog=exp(-abs(h-44.*sin(p.z*.011)-26.*wf_noise(p.xz*.008))*.024);
  float optical=max(dist-68.,0.)*(.00143+.00151*ridgeFog);
  vec3 haze=mix(vec3(.447,.58,.65),vec3(1.,.842,.691),.74*sunSide);
  if(site!=13.){
   float thickness=night?.93:foggy?1.21:m.mode.x==3.?.86:1.;
   if(m.mode.x==4.)thickness=1.58;
   optical*=thickness;
   haze=mix(haze,air,night?1.:sunset?.92:m.mode.x==2.?.76:.61);
   if(night)haze*=vec3(.71,.82,.96);
  }
  optical*=1.+.37*smoothstep(140.,380.,dist);
  float shaft=fb(vec2(v.x+v.y*.6+.011*sin(v.x*34.),.42)*19.);
  c+=vec3(.18,.113,.053)*shaft*shaft*sunSide*smoothstep(81.,264.,dist);
  c=mix(c,haze,1.-exp(-optical));
  c+=vec3(1.,.69,.35)*sunSide*.094*smoothstep(60.,389.,dist);
  c=mix(c,haze,smoothstep(1100.,1550.,dist));
  c=(c-.19)*1.095+.19;
  c+=vec3(.012,.023,.034)*exp(-max(c,vec3(0.))*6.);
  c=c/(1.+.33*max(c-.58,0.));
  if(season==3. && !night && m.mode.x==4.)c*=vec3(.83,.93,1.03);
  else if(m.mode.x==4. && !sunset)c=storm(c*vec3(.81,.89,.98),o.pos.xy,m.mode.z);
  return vec4(c,1);
 }

}


void main(){
 pixel=shade(SurfacePoint(wp,paint,flag,treeUV,gl_FragCoord));
}
`,`precision highp float;
precision highp int;
struct Params {vec4 cam,fly,pose,body,motion,passInfo,nav,mode,course,light,kit,atlas,joints,response;};
uniform Params m;
uniform float pilotId;
float saturate(float x){return clamp(x,0.,1.);}
float path(float z,vec4 r){return r.x*sin(r.y*z)+r.z*(sin(r.w*z+.72)-sin(.72));}

vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the wf_fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}
// Orthographic light-space depth, with the centre snapped to whole texels.
// The reflected camera samples the same surface visibility as the main pass.
vec3 keyDirection(float site){
 return normalize(vec3(-.55,1.,.55));
}
vec3 sunPoint(vec3 p,vec3 anchor,float site){
 vec3 light=keyDirection(site);
 vec3 right=normalize(vec3(light.y,-light.x,0.));
 vec3 up=cross(light,right);
 vec2 axis=vec2(dot(p,right),dot(p,up));
 vec2 origin=round(vec2(dot(anchor,right),dot(anchor,up))*4.)*.25;
 return vec3((axis-origin)/256.,.5-dot(light,p-anchor)/1500.);
}
in vec3 wp; in vec4 paint; in float flag; in vec2 treeUV;

uniform sampler2D cliff,stone,mirror;
uniform highp sampler2DShadow shadows;
uniform vec4 surface[41];
out vec4 pixel;
struct SurfacePoint{vec3 p;vec4 color;float type;vec2 canopy;vec4 pos;};
float lightVisibility(vec3 p,vec3 anchor,float site){
 vec3 q=sunPoint(p,anchor,site);
 float border=max(abs(q.x),abs(q.y));
 if(border>=1.)return 1.;
 float light=0.;
 for(int i=0;i<4;i++){
  vec2 offset=vec2(i&1,i>>1)-.5;
  light+=.25*texture(shadows,vec3(.5+.5*q.xy+offset/1650.,q.z-.00012));
 }
 return mix(light,1.,smoothstep(.73,1.,border));
}
float wf_hash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float wf_noise(vec2 p){
 vec2 q=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(wf_hash(q),wf_hash(q+vec2(1,0)),t.x),mix(wf_hash(q+vec2(0,1)),wf_hash(q+1.),t.x),t.y);
}
float fb(vec2 p){
 return wf_noise(p)*.47+wf_noise(p*2.12)*.27+wf_noise(p*4.37)*.143+wf_noise(p*8.55)*.077+wf_noise(p*17.19)*.04;
}
vec2 wrap(vec2 a){return 1.-abs(fract(a*.5)*2.-1.);}
vec3 storm(vec3 c,vec2 uv,float t){
 float tick=mod(t,8.5);
 float flash=exp(-22.*tick)+.6*exp(-52.*abs(tick-.21));
 vec2 a=vec2(uv.x+.23*uv.y,uv.y-t*1280.)*vec2(.38,.028);
 float drop=wf_hash(floor(a));
 float streak=(1.-smoothstep(.01,.29,abs(fract(a.x)-.5)))*(1.-smoothstep(.05,.48,abs(fract(a.y)-.5)));
 return c*(1.+.56*flash)+vec3(.67,.81,.96)*(.22*streak*smoothstep(.89,1.,drop)+.18*flash);
}

vec4 shade(SurfacePoint o){
 vec3 p=o.p;
 vec3 sun=keyDirection(m.atlas.y);
 vec3 v=o.type== -1.?normalize(p):normalize(p-m.cam.xyz);
 float glow=pow(saturate(dot(v,sun)),12.);
 float region=m.atlas.x,site=m.atlas.y;
 float season=m.atlas.z,hour=m.atlas.w;
 bool night=hour>=19. || hour<6.;
 bool polar=m.mode.x==5. && night && season==3.;
 bool sunset=!night && (hour<=7. || hour>=16.);
 bool foggy=region==2. || hour==8.;
 vec3 lowSun=normalize(vec3(hour<12.?-.28:.24,.082+.059*min(abs(hour-6.),abs(hour-18.)),.98));
 {
  if(polar){
   // Curtains sweep across the horizon. Use the reflected view ray over water.
   vec2 skyUV=vec2(atan(v.x,v.z),v.y);
   vec2 grid=skyUV*193.;
   float star=step(.988,wf_hash(floor(grid)))*(1.-smoothstep(.045,.21,length(fract(grid)-.5)));
   vec3 c=mix(vec3(.17,.28,.48),vec3(.016,.027,.103),smoothstep(-.18,.39,v.y));
   for(int i=0;i<3;i++){
    float x=skyUV.x*4.+float(i)*1.8+.074*m.pose.w;
    float h=skyUV.y+.021-.08*float(i)-.074*sin(1.7*x)-.034*sin(x*4.6);
    float curtain=smoothstep(-.03,.011,h)*exp(-9.*max(h,0.))*(.38+.9*wf_noise(vec2(x*16.,m.pose.w*.19)));
    float energy=m.nav.w>0.?1.:(float(i)<m.mode.w ? 1.34:.37);
    c+=energy*curtain*mix(vec3(.043,.71,.51),vec3(.46,.12,.87),smoothstep(.023,.19,h));
   }
   return vec4(c+star*.86,1);
  }
  if(!night && !sunset && m.mode.x!=4. && m.mode.x!=2.){
   float aureole=pow(saturate(dot(v,normalize(vec3(-.58,.31,1.)))),9.);
   vec3 sky=mix(vec3(.79,.86,.9),vec3(.118,.312,.49),smoothstep(-.08,.64,v.y));
   float cloud=fb(v.xz*3.2/max(.04,v.y+.14)+m.pose.w*.003);
   sky=mix(sky,vec3(.94,.926,.91),smoothstep(.44,.72,cloud)*.67);
   if(m.mode.x==3.)sky*=vec3(.89,1.03,1.12);
   if(season==3.)sky=mix(sky,vec3(.86,.91,.97),.18);
   return vec4(sky+vec3(.51,.28,.12)*aureole,1);
  }
  vec2 a=v.xz/max(v.y+.065,.035);
  float cloud=smoothstep(.42,.68,fb(a*2.4+m.pose.w*.003))*smoothstep(.006,.23,v.y);
  vec3 c=mix(vec3(.87,.93,.97),vec3(.155,.46,.77),saturate(v.y*1.65));
  if(night){
   vec2 uv=vec2(atan(v.x,v.z),asin(clamp(v.y,-1.,1.)));
   vec2 grid=uv*236.;
   float stars=smoothstep(.968,1.,wf_hash(floor(grid)))*(1.-smoothstep(.045,.24,length(fract(grid)-.5)));
   vec3 dusk=mix(vec3(.055,.07,.164),vec3(.23,.39,.54),exp(-abs(v.y)*5.8));
   float moon=length(uv-vec2(.34,.297));
   dusk+=vec3(.78,.86,1.)*(.68*(1.-smoothstep(.033,.034,moon))+.4*exp(-11.*moon));
   dusk+=vec3(.88,.88,1.)*stars;
   dusk=mix(dusk,vec3(.144,.18,.31),cloud*.49);
   return vec4(m.mode.x==4.?storm(dusk,o.pos.xy,m.mode.z):dusk,1);
  }
  if(sunset){
   vec3 dusk=mix(vec3(.26,.375,.63),vec3(1.,.67,.395),exp(-abs(v.y)*4.9));
   float sunArc=length(v-lowSun);
   dusk+=vec3(1.,.71,.39)*(.66*exp(-sunArc*8.)+1.-smoothstep(.043,.044,sunArc));
   return vec4(mix(dusk,vec3(1.,.82,.72),.61*cloud),1);
  }
  if(foggy && m.mode.x!=4.)return vec4(mix(vec3(.7,.83,.844),vec3(.31,.51,.66),saturate(v.y*1.5))+.14*cloud,1);
  if(m.mode.x==4.){
   vec3 dusk=mix(vec3(.085,.118,.182),vec3(.46,.56,.63),saturate(cloud*.52+.61-v.y));
   dusk+=vec3(.48,.205,.08)*exp(-abs(v.y+.05)*6.)*(1.-cloud*.52);
   return vec4(season==3.?dusk:storm(dusk,o.pos.xy,m.mode.z),1);
  }
  if(m.mode.x==2. && season!=3.)c=mix(vec3(1.,.69,.45),vec3(.32,.47,.64),saturate(v.y*2.4));
  if(m.mode.x==3.)c=mix(vec3(.67,.91,.95),vec3(.035,.46,.79),saturate(v.y*1.8));
  c=mix(c,vec3(.98,.984,1),cloud)+glow*.21;
  float horizon=.021+fb(vec2(atan(v.x,v.z)*4.,.04))*0.18;
  c=mix(c,vec3(.63,.75,.815),.71*(1.-smoothstep(horizon-.018,horizon,v.y)));
  return vec4(c,1);
 }

}
void main(){
 pixel=shade(SurfacePoint(wp,paint,flag,treeUV,gl_FragCoord));
}
`,`precision highp float;
precision highp int;
struct Params {vec4 cam,fly,pose,body,motion,passInfo,nav,mode,course,light,kit,atlas,joints,response;};
uniform Params m;
uniform float pilotId;
float saturate(float x){return clamp(x,0.,1.);}
float path(float z,vec4 r){return r.x*sin(r.y*z)+r.z*(sin(r.w*z+.72)-sin(.72));}

vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the wf_fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}
// Orthographic light-space depth, with the centre snapped to whole texels.
// The reflected camera samples the same surface visibility as the main pass.
vec3 keyDirection(float site){
 return normalize(vec3(-.55,1.,.55));
}
vec3 sunPoint(vec3 p,vec3 anchor,float site){
 vec3 light=keyDirection(site);
 vec3 right=normalize(vec3(light.y,-light.x,0.));
 vec3 up=cross(light,right);
 vec2 axis=vec2(dot(p,right),dot(p,up));
 vec2 origin=round(vec2(dot(anchor,right),dot(anchor,up))*4.)*.25;
 return vec3((axis-origin)/256.,.5-dot(light,p-anchor)/1500.);
}
in vec3 wp; in vec4 paint; in float flag; in vec2 treeUV;

uniform sampler2D cliff,stone,mirror;
uniform highp sampler2DShadow shadows;
uniform vec4 surface[41];
out vec4 pixel;
struct SurfacePoint{vec3 p;vec4 color;float type;vec2 canopy;vec4 pos;};
float lightVisibility(vec3 p,vec3 anchor,float site){
 vec3 q=sunPoint(p,anchor,site);
 float border=max(abs(q.x),abs(q.y));
 if(border>=1.)return 1.;
 float light=0.;
 for(int i=0;i<4;i++){
  vec2 offset=vec2(i&1,i>>1)-.5;
  light+=.25*texture(shadows,vec3(.5+.5*q.xy+offset/1650.,q.z-.00012));
 }
 return mix(light,1.,smoothstep(.73,1.,border));
}
float wf_hash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float wf_noise(vec2 p){
 vec2 q=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(wf_hash(q),wf_hash(q+vec2(1,0)),t.x),mix(wf_hash(q+vec2(0,1)),wf_hash(q+1.),t.x),t.y);
}
float fb(vec2 p){
 return wf_noise(p)*.47+wf_noise(p*2.12)*.27+wf_noise(p*4.37)*.26;
}
vec2 wrap(vec2 a){return 1.-abs(fract(a*.5)*2.-1.);}
vec3 storm(vec3 c,vec2 uv,float t){
 float tick=mod(t,8.5);
 float flash=exp(-22.*tick)+.6*exp(-52.*abs(tick-.21));
 vec2 a=vec2(uv.x+.23*uv.y,uv.y-t*1280.)*vec2(.38,.028);
 float drop=wf_hash(floor(a));
 float streak=(1.-smoothstep(.01,.29,abs(fract(a.x)-.5)))*(1.-smoothstep(.05,.48,abs(fract(a.y)-.5)));
 return c*(1.+.56*flash)+vec3(.67,.81,.96)*(.22*streak*smoothstep(.89,1.,drop)+.18*flash);
}

vec4 shade(SurfacePoint o){
 vec3 p=o.p;
 vec3 sun=keyDirection(m.atlas.y);
 vec3 v=o.type== -1.?normalize(p):normalize(p-m.cam.xyz);
 float glow=pow(saturate(dot(v,sun)),12.);
 float region=m.atlas.x,site=m.atlas.y;
 float season=m.atlas.z,hour=m.atlas.w;
 bool night=hour>=19. || hour<6.;
 bool polar=m.mode.x==5. && night && season==3.;
 bool sunset=!night && (hour<=7. || hour>=16.);
 bool foggy=region==2. || hour==8.;
 vec3 lowSun=normalize(vec3(hour<12.?-.28:.24,.082+.059*min(abs(hour-6.),abs(hour-18.)),.98));
 float dist=distance(m.cam.xyz,p);
 vec3 normal=normalize(cross(dFdy(p),dFdx(p)));
 if(o.type==3. && (o.color.w==3. || o.color.w==5.))normal=normalize(o.color.xyz);
 if(dot(normal,v)>0.)normal=-normal;
 vec3 c=o.color.xyz;
 float h=p.y+p.z*.105;

 float diff=saturate(dot(normal,sun));
 float lit=lightVisibility(p+normal*.115,m.light.xyz,site);
 vec3 sunTint;
 float sunlight;
 {
  float breaks=smoothstep(.25,.68,fb((p.xz-p.y*vec2(-.55,.55))*.026));
  sunTint=mix(vec3(.705,.767,.806),vec3(1.39,1.19,.90),lit*(.67+.33*breaks));
  if(site!=13.){
   vec3 fill=night?vec3(.36,.52,.75):sunset?vec3(.617,.59,.66):vec3(.66,.745,.84);
   vec3 key=night?vec3(.69,.79,.99):sunset?vec3(1.44,1.047,.72):vec3(1.28,1.154,1.02);
   if(season==3. && !night)key*=vec3(.96,.98,1.01);
   if(m.mode.x==4. && !night)key=mix(key,vec3(.926,.99,1.08),.59);
   sunTint=mix(fill,key,lit*(.63+.37*breaks));
  }
  sunlight=.3+.7*lit;
 }
 if(o.type<.5 && o.color.w>6.){
  vec2 uv=p.xz*vec2(1.7,1.52)+p.y*.5;
  float n=fb(uv*1.7),rock=fb(uv*18.);
  vec3 tx=texture(stone,vec2(.025,.275)+wrap(uv*.17+n*.055)*vec2(.175,.19)).rgb;
  vec3 tint=mix(vec3(.17,.185,.155),vec3(.59,.53,.44),smoothstep(.23,.74,n));
  vec3 light=normalize(vec3(-.92,1.,.24));
  c=tint*(.36+tx*1.43)*(.61+rock*.77)*(.52+.72*saturate(dot(normal,light)));
  vec2 a=p.xz-m.fly.xz;
  vec2 l=vec2(dot(a,vec2(.757,-.653)),dot(a,vec2(.653,.757)));
  float contact=length(vec2((abs(l.x)-.205)*1.28,(l.y-.04)*.83));
  float shadow=0.;
  for(int j=0;j<12;j++){
   float b=float(j)/11.;
   float r=.17+.18*sin(b*3.14);
   vec2 delta=a+light.xz*(m.fly.y-24.82+mix(-1.13,.80,b));
   shadow=max(shadow,1.-smoothstep(r*.5,r+.18,length(delta)));
  }
  c*=1.-.49*shadow;
  c*=.26+.74*smoothstep(.06,.23,contact);
  return vec4(c,1);
 }else if(o.type<.5 && m.mode.x==4.){
  vec2 wall=vec2(abs(normal.x)>.6?p.z:p.x,p.y);
  vec2 grid=wall/(o.color.w< -8.5?vec2(2.6,5.3):o.color.w< -7.5?vec2(5.,3.8):vec2(3.8,4.25));
  vec2 pane=abs(fract(grid)-.5);
  float glass=(1.-smoothstep(.409,.45,pane.x))*(1.-smoothstep(.31,.35,pane.y));
  float rng=wf_hash(floor(grid)+o.color.w);
  float dirt=fb(wall*vec2(.13,.025));
  vec3 panel=mix(vec3(.079,.12,.17),vec3(.43,.49,.51),dirt)*(.62+.57*diff);
  panel*=o.color.w< -8.5?vec3(.76,.9,.99):o.color.w< -7.5?vec3(.72,.66,.58):vec3(1);
  vec3 ray=reflect(v,normal);
  ray.xz+=.008*vec2(rng-.5,dirt-.5);
  vec3 reflectedSky=mix(vec3(.68,.52,.41),vec3(.15,.245,.345),smoothstep(-.13,.42,ray.y));
  reflectedSky+=.17*(fb(ray.xz*4.7+vec2(m.pose.w*.025,1.))-.48);
  vec3 reflectSky=mix(vec3(.055,.13,.185),reflectedSky,smoothstep(-.27,.01,ray.y));
  if(dist<345. && glass>.035 && o.color.w< -6.){
   float nearest=410.;
   vec3 inv=1./(ray+.000001);
   vec3 hit=vec3(0.);
   float axis=0.;
   for(int k=0;k<int(surface[0].y);k++){
    vec3 a=(surface[9+2*k].xyz-p)*inv,b=(surface[10+2*k].xyz-p)*inv;
    vec3 lo=min(a,b),hi=max(a,b);
    float near=max(lo.x,max(lo.y,lo.z)),far=min(hi.x,min(hi.y,hi.z));
    if(near>.35 && near<nearest && near<far){
     nearest=near; hit=p+near*ray; axis=lo.x>lo.z?hit.z:hit.x;
    }
   }
   if(nearest<410.){
    vec2 block=vec2(axis/3.6,hit.y/4.3);
    vec2 g=abs(fract(block)-.5);
    float mask=(1.-smoothstep(.34,.45,max(g.x,g.y)));
    vec3 windows=mix(vec3(.094,.16,.237),vec3(.88,.57,.26),step(.924,wf_hash(floor(block))));
    reflectSky=mix(reflectSky,mix(vec3(.205,.264,.328),windows,mask),.87*(1.-smoothstep(255.,345.,dist))*(1.-smoothstep(200.,410.,nearest)));
   }
  }
  reflectSky*=.69+.54*pow(1.-saturate(dot(-v,normal)),2.)+.14*rng;
  reflectSky+=.19*pow(saturate(dot(ray,sun)),22.);
  float wet=wf_noise(vec2(wall.x*7.,wall.y*.12+m.pose.w*.93));
  reflectSky+=.064*smoothstep(.81,.96,wet);
  vec2 frame=abs(fract(grid*vec2(2.,1.))-.5);
  float slats=.55+.45*smoothstep(.28,.48,fract(grid.y*14.));
  float alive=step(.85,rng)*smoothstep(.39,.6,dirt);
  vec2 interior=fract(grid+vec2(dot(v.xz,vec2(.14,.23)),v.y*.32));
  float ceiling=smoothstep(.51,.84,interior.y);
  float blind=smoothstep(.14,.23,fract(interior.y*13.));
  float room=.59+.19*ceiling+.13*blind+.13*wf_hash(floor(grid)*.751);
  room*=.71+.29*smoothstep(.04,.11,abs(interior.x-.57));
  vec3 furnishing=mix(vec3(1.,.616,.285),vec3(.97,.868,.646),wf_hash(floor(grid)*.457));
  c=mix(panel,mix(reflectSky,furnishing*room+.15*reflectSky,alive),glass*step(o.color.w,-6.)*(1.-abs(normal.y)));
  if(o.color.w< -6.){
   c*=1.-glass*(.32*(1.-smoothstep(.009,.04,.5-frame.x))+.21*step(.63,rng)*(1.-slats));
   c+=vec3(.14,.17,.19)*smoothstep(.463,.48,pane.y);
   c*=.72+.28*smoothstep(.014,.064,abs(pane.y-.38));
  }
  if(o.color.w== -3.)c=vec3(1.,.285,.063)*(.77+.15*cos(m.pose.w*3.));
  if(o.color.w> -3.)c=vec3(1,.15,.033)*(.66+.34*cos(m.pose.w*6.));
  c+=vec3(.042,.077,.089)*exp(-.06*abs(h+94.-m.mode.y));
 }else if(o.type<.5){
  vec3 grain=vec3(p.z*.46,p.y*.121,p.x*.42);
  float ridge=fb(grain.xy)+.5*fb(grain.zy);
  vec3 dpdx=dFdx(p),dpdy=dFdy(p);
  vec3 a1=cross(dpdy,normal),b1=cross(normal,dpdx);
  float det=dot(dpdx,a1);
  vec3 bump=sign(det)*(dFdx(ridge)*a1+dFdy(ridge)*b1)/max(abs(det),.000001);
  normal=normalize(normal-min(1.,80./dist)*1.7*bump);
  diff=saturate(dot(normal,sun));
  vec2 uv=vec2(p.z+.21*p.x,p.y);
  vec2 uvB=vec2(p.x+.09*p.z,p.y);
  vec3 weight=pow(abs(normal),vec3(3));weight/=max(.01,weight.x+weight.y+weight.z);
  float n=fb(uv*.071),r=fb(uv*vec2(.16,.023));
  vec2 warp=vec2(n*.085,r*.082);
  vec2 uv1=wrap(uv*vec2(.018,-.012)+warp);
  vec2 uv2=wrap(vec2(uv.x-.28*uv.y,-uv.y)*.033+warp);
  vec2 uv3=wrap(vec2(uv.x+.13*uv.y,-uv.y)*.008+.2*warp);
  vec3 a=texture(cliff,vec2(.141,.269)+uv1*vec2(.188,.296)).rgb;
  vec3 b=texture(stone,vec2(.009,.275)+uv2*vec2(.199,.221)).rgb;
  vec3 d=texture(stone,vec2(.013,.223)+uv3*vec2(.202,.315)).rgb;
  vec3 alternate=texture(stone,vec2(.021,.224)+wrap(uvB*vec2(.017,-.012)+.3*warp)*vec2(.2,.31)).rgb;
  vec3 cap=texture(stone,vec2(.018,.25)+wrap(p.xz*.023+warp)*vec2(.19,.28)).rgb;
  vec3 tex=mix(a*1.26,d,.21+.56*n)*weight.x+cap*weight.y+alternate*weight.z;
  tex*=.28+1.07*b;
  tex*=.73+.42*fb(uv*1.89)+.19*wf_noise(uv*9.36);
  float fracture=fb(vec2(uv.x*.24,uv.y*.022)+n*.8);
  tex*=.64+.65*smoothstep(.21,.65,fracture)+.14*(r-.5);
  float seam=smoothstep(.20,.45,fb(uv*vec2(.032,.23)+r*.23));
  float ao=.44+.39*seam+.45*r;
  float bed=h+.73*sin(p.x*.27+p.z*.07)+2.2*n;
  float strat=abs(fract(bed*.218)-.5);
  float fissure=1.-smoothstep(.012,.062+fwidth(bed)*.16,strat);
  float streak=fb(vec2((p.x+p.z)*1.83,p.y*.051));
  c=tex*ao*c.r*1.77;
  float crack=1.-smoothstep(.009,.057,abs(fract(.064*uv.x+.009*p.y+.42*r+.21*n)-.5));
  c*=1.-crack*.41*smoothstep(.2,.72,streak)*(1.-smoothstep(48.,210.,dist));
  c*=1.-fissure*(.08+.31*streak)*(1.-smoothstep(84.,270.,dist));
  c*=mix(vec3(.73,.77,.8),vec3(1.12,1.09,1.),smoothstep(.22,.71,streak));
  c+=vec3(.055,.06,.062)*pow(saturate(dot(reflect(v,normal),sun)),10.);
  c*=mix(vec3(.65,.81,.98),vec3(1.32,1.26,1.18),sunlight)*(.62+diff*.68)*(.81+.25*ridge);
  float moss=smoothstep(.54,.83,r*.43+n*.57+normal.y*.28);
  vec3 cover=mix(vec3(.064,.13,.056),vec3(.35,.45,.124),n)*(.55+.76*diff)*(.59+.41*sunlight);
  if(season==0.)cover*=vec3(1.25,1.21,.91);
  if(season==2.)cover=mix(cover,cover.g*vec3(1.27,.83,.28),.76);
  if(season==3.)cover=cover.g*vec3(.69,.82,.87);
  c=mix(c,cover,moss*.85);


  if(m.mode.x==2. && season!=3. && season!=0.){
    float layer=sin(bed*.62+n*3.6)*.042+sin(h*.135+r)*.066;
    c=mix(c,vec3(.78,.276,.111)*(.57+.62*diff+layer)*(.72+.41*sunlight),.31);
    c*=vec3(1.08,.81,.64)+layer;
  }
  if(m.mode.x==3.)c=mix(c,cover,smoothstep(.23,.75,normal.y+n*.51));
  c*=mix(vec3(.38,.55,.62),vec3(1),smoothstep(-94.,-90.,h));
  c=c/(.84+.42*c);
 }else if(o.type<1.5){
  float low=fb(p.xz*.071),stems=fb(vec2(1.3*p.x+p.y,p.z)*3.4);
  float high=wf_noise(p.xz*vec2(29.,8.)+sin(p.y*13.));
  float wf_patch=fb(p.xz*.018+low*.72);
  vec3 meadow=mix(vec3(.061,.135,.036),vec3(.345,.477,.133),smoothstep(.23,.8,.35*low+.65*wf_patch));
  meadow=mix(meadow,vec3(.53,.43,.183),.44*smoothstep(.53,.78,wf_patch*.66+stems*.34));
  float bare=smoothstep(.21,.56,1.-abs(normal.y)+low*.28);
  meadow=mix(meadow,vec3(.268,.264,.164)*(.64+stems),bare*.34);
  float wind=sin(p.z*.67+p.x*.38-m.pose.w*2.7);
  meadow*=.91+.18*wf_noise(vec2(p.x*14.+wind*.34,p.z*3.1));
  if(m.mode.x==2. && season!=3. && season!=0.)meadow=mix(meadow,vec3(.58,.29,.135),.83);
  vec3 sand=m.mode.x==3.?vec3(.91,.81,.58):vec3(.36,.31,.245);
  c=mix(sand,meadow,smoothstep(1.,6.,o.color.w+low*5.-2.5));
  c*=(.41+.74*diff)*(.78+.35*sunlight)*(.44+.84*stems+.26*high);
  c*=.66+.34*smoothstep(-94.,-91.,h);
  if(m.mode.x!=2. && m.mode.x!=3.){
   float damp=smoothstep(-94.,-87.,h);
   vec3 soil=mix(vec3(.095,.083,.064),vec3(.244,.231,.154),wf_patch);
   c=mix(soil,c*vec3(.74,.64,.61),damp*smoothstep(.13,.66,wf_patch));
   c*=.38+.57*stems+.41*low;
  }else{
   float wet=1.-smoothstep(-94.,-90.,h);
   c*=1.-.41*wet;
   c+=vec3(.095,.092,.073)*wet*pow(saturate(dot(reflect(v,normal),sun)),12.);
   c*=.73+.42*stems+.16*low;
  }
  if(polar)c=vec3(.47,.79,.98)*(.51+.46*diff);
  if(o.color.w>499.)c=o.color.rgb*(.61+.36*sunlight+.24*saturate(dot(v,sun)));

 }else if(o.type<2.5){
  float time=m.pose.w,shore=max(0.,o.color.r);
  float speed=m.mode.x==4.?6.2:m.mode.x==0.?4.7:m.mode.x==2.?3.53:1.29;
  vec2 flow=vec2(o.color.g+.56*sin(p.z*.074-time*.87),p.z-time*speed);
  float wake=0.,bow=0.;
  for(int k=1;k<=int(surface[0].x);k++){
   vec4 craft=surface[k];
   vec2 local=spin(p.zx-craft.yx,-craft.z)/abs(craft.w);
   float aft=-local.x,side=abs(local.y);
   float ring=length(local*vec2(.19,.47));
   bow=max(bow,(1.-smoothstep(.02,.39,abs(ring-1.)))*.78);
   if(craft.w>0. && aft>1. && aft<48.){
    float edge=abs(side-(1.37+.23*aft+.27*sin(aft*1.7-time*4.)));
    float spray=exp(-edge*edge*1.25)+.91*exp(-side*side*.16-aft*.061);
    wake=max(wake,spray*(1.-smoothstep(9.,48.,aft)));
   }
  }
  float dockDistance=1000.;
  for(int k=0;k<int(surface[0].z);k++){
   vec4 pier=surface[9+k];
   vec2 gap=abs(p.xz-pier.xy)-pier.zw;
   dockDistance=min(dockDistance,max(gap.x,gap.y));
  }
  float rapid=fb(vec2(flow.x*.31,flow.y*.16));
  vec2 ripple=vec2(wf_noise(flow*vec2(1.6,2.1)+rapid*2.),wf_noise(flow*vec2(.75,3.1)-time*.65))-.5;
  vec2 slope=ripple*.23+vec2(sin(flow.x*1.4+rapid*5.),cos(flow.y*1.25+rapid*4.))*.052;
  float chop=fb(p.xz*.052+vec2(.02,-.17)*time);
  vec2 wave=vec2(sin(dot(p.xz,vec2(.19,.58))+chop*6.-time*2.04),sin(dot(p.xz,vec2(-.65,.24))+chop*4.3-time*2.46));
  slope*=mix(.84,.25,smoothstep(28.,238.,dist));
  slope+=wave*vec2(.034,.043)*(.41+chop);
  float lanes=fb(vec2(flow.x*.7,flow.y*.077)+rapid*.42);
  slope+=vec2(lanes-.5,rapid-.5)*(.14+.26*wake);
  {
   vec2 windUV=vec2(p.x*.78+p.z*.15,p.z*3.35-time*.71);
   float swash=wf_noise(windUV+chop*1.3);
   float rough=m.mode.x==1.?.46:m.mode.x==3.?.64:m.mode.x==4.?.92:.78;
   slope=slope*(rough+.35*wake)+vec2(ripple.x*.013,(swash-.5)*.052);
  }
  vec3 wn=normalize(vec3(slope.x,1,.105+slope.y));
  float fres=.042+.855*pow(1.-saturate(dot(-v,wn)),4.);
  vec2 uv=o.pos.xy/m.passInfo.yz;
  vec3 reflected=texture(mirror,clamp(uv+slope*vec2(.068,-.103),.002,.998)).rgb;
  if(m.passInfo.x<0.)reflected=mix(vec3(.12,.24,.19),vec3(.61,.78,.86),saturate(.45+wn.z));
  vec3 water=mix(vec3(.19,.43,.365),vec3(.015,.15,.165),smoothstep(0.,8.,shore+rapid*2.));
  if(m.mode.x==3.)water=mix(vec3(.21,.9,.78),vec3(.017,.47,.58),smoothstep(0.,72.,shore+rapid*12.));
  if(polar)water=vec3(.027,.17,.26);
  if(m.mode.x==1.){
   vec3 deep=season==3.?vec3(.018,.192,.267):vec3(.013,.227,.237);
   vec3 shallows=season==1.?vec3(.122,.585,.531):vec3(.158,.50,.52);
   water=mix(shallows,deep,smoothstep(1.,38.,shore+chop*9.));
  }
  if(m.mode.x==4.)water=vec3(.054,.168,.21);
  water*=.61+.56*sunlight+.24*rapid;
  float sparkle=.36*pow(saturate(dot(reflect(v,wn),sun)),160.);
  float froth=(1.-smoothstep(0.,3.,shore))*smoothstep(.32,.65,rapid+ripple.x*.32);
  float breakLine=shore-.87-.48*wave.x-.33*wave.y;
  froth+=exp(-abs(breakLine)*1.36)*smoothstep(.29,.73,rapid)*.83;
  froth+=smoothstep(.71,.87,rapid+.18*ripple.y)*.47;
  water=mix(water*(m.mode.x==1.?vec3(1.1,1.05,.97):vec3(1.44,1.33,1.09)),water,smoothstep(0.,9.,shore));
  if(m.mode.x==3.)water+=vec3(.11,.24,.18)*exp(-shore*.058);
  float glint=pow(saturate(dot(reflect(v,wn),sun)),52.);
  water+=vec3(1.,.89,.68)*glint*.21*lit;
  float dock=1.-smoothstep(-.85,4.5,dockDistance);
  float glassy=(m.mode.x==1.? .19:0.)+.13*dock;
  c=mix(water,reflected,clamp(fres+.14+glassy,.0,.95))+sparkle*1.9;
  if(m.mode.x==1.){
   float capillary=wf_noise(vec2(flow.x*1.67,flow.y*6.7+wave.x*1.4+rapid*7.));
   c*=.953+.095*capillary;
   c+=vec3(.67,.86,.89)*smoothstep(.79,.96,capillary+.09*ripple.x)*(.13+.17*lit);
  }
  float churn=wf_noise(vec2(flow.x*1.43,flow.y*.48)+ripple*4.);
  froth+=smoothstep(.64,.81,lanes)*churn*.53;
  froth+=(wake+bow)*(.42+.87*churn);
  c=mix(c,vec3(.83,.94,.95),saturate(froth));
  {
   float scatter=smoothstep(2.,34.,shore+9.*chop+4.*ripple.x);
   vec3 jade=mix(vec3(.049,.419,.252),vec3(.008,.175,.173),scatter);
   if(site!=13.){
    vec3 deep=season==3.?vec3(.012,.155,.205):vec3(.011,.164,.159);
    vec3 shoal=season==3.?vec3(.146,.377,.428):vec3(.09,.386,.251);
    if(m.mode.x==3.){deep=vec3(.009,.235,.316);shoal=vec3(.117,.659,.551);}
    if(m.mode.x==4.){deep=vec3(.036,.097,.122);shoal=vec3(.102,.192,.23);}
    if(m.mode.x==2.){deep=vec3(.116,.144,.132);shoal=vec3(.367,.293,.172);}
    float depth=smoothstep(.6,m.mode.x==2.?7.:m.mode.x==0.?14.:43.,shore+3.6*(rapid-.5)+wave.y);
    jade=mix(shoal,deep,depth);
    jade+=vec3(.034,.081,.066)*pow(1.-abs(2.*lanes-1.),8.)*(1.-depth);
   }
   vec3 floorTint=jade*(.58+.26*lit+.24*chop+.29*rapid);
   float fr=.23+.64*pow(1.-saturate(-dot(v,wn)),2.8);
   vec3 clearWater=mix(floorTint,reflected*vec3(.86,.94,.87),fr);
   c=mix(c,clearWater,site==13.?1.:m.mode.x==4.?.49:.81);
   c=mix(c,vec3(.81,.93,.96),saturate(froth*(site==13.?0.:.78)+.34*wake*churn));
   float rim=pow(saturate(dot(reflect(v,wn),normalize(vec3(-.55,.24,.96)))),33.);
   c+=vec3(1.,.78,.46)*rim*pow(ripple.x+.5,6.)*lit;
   c+=vec3(.46,.61,.49)*smoothstep(.72,.99,rapid+.37*ripple.x)*.08;
  }
  c*=1.-.57*dock;
  c+=vec3(.21,.34,.31)*smoothstep(.62,.9,rapid+ripple.y*.56)*exp(-abs(dockDistance-.45)*1.4);
 }
 if(site==6. && o.type==0.)c*=vec3(1.41,.83,.67);
 if(site==14. && o.type==0.)c=dot(c,vec3(.33))*vec3(.55,.67,.76);
 if(site==17. && o.type==0.)c=mix(c,vec3(.72,.88,1.),saturate(.4+normal.y*.65));
 if(site==20. && o.type==0.)c*=vec3(1.1,.78,.65);
 if(o.type==1.){
  if(season==0.)c*=vec3(1.18,1.27,.93);
  if(season==1. && site!=13.)c*=vec3(.89,1.04,1.03);
  if(season==2.){
   float litter=wf_noise(p.xz*1.8)*.48+wf_noise(p.xz*.137)*.52;
   vec3 dry=mix(vec3(.94,.41,.132),vec3(1.36,1.03,.39),litter);
   c=mix(c,dry*(.82*c.g+.26*c.r),.88*smoothstep(-94.,-91.,h));
  }
 }
 if(season==3. && (o.type==0. || o.type==1. || o.type== -7.)){
  float field=fb(p.xz*.036+.022*p.y);
  float powder=wf_noise(.41*p.xz+.17*p.y);
  float up=saturate(normal.y);
  float drift=smoothstep(.48,.91,.71*up+.49*field+.17*powder+.00074*h);
  if(o.type==1.)drift=max(o.color.w>499.?.72:.83,drift);
  if(o.type==0. && m.mode.x!=4.)c=mix(c,vec3(.44,.51,.56)*(.59+.41*diff),.22);
  drift*=smoothstep(-94.+m.mode.y,-93.34+m.mode.y,h);
  if(m.mode.x==4.)drift*=smoothstep(.22,.81,up);
  vec3 snow=mix(vec3(.636,.748,.857),vec3(.98,.992,1.),.46*field+.28*powder+.26*up);
  c=mix(c*vec3(.85,.94,1.08),snow*(.71+.31*diff),drift);
 }
 if(site==13. && o.type==2.)sunTint=vec3(.96,1.,.98);
 if(o.type== -2. && o.color.w==26.)c*=mix(sunTint,vec3(1.),.87);
 else if(o.type==2. && m.mode.x==1.){
  // Sky reflection remains visible even on the shadowed side of a lake.
  c*=mix(sunTint,vec3(.82,.9,.98),.54);
 }else if(o.type!= -2. || (o.color.w!=1. && o.color.w!=30. && o.color.w!=31. && o.color.w!=39. && o.color.w!=47.))c*=sunTint;
 if(site==20. && o.type==2.){
  float molten=fb(vec2(p.x*.43,(p.z-m.pose.w*4.)*.097));
  c=mix(vec3(.12,.046,.039),vec3(1.,.37,.035),smoothstep(.28,.7,molten));
 }
 if(site==20. && o.type==0.)c+=vec3(.95,.2,.035)*exp(-max(0.,h+94.)*.03);
 if(site==21. && o.type==2.)c+=vec3(.0,.68,.91)*smoothstep(.62,.87,fb(p.xz*.36+m.pose.w*.26));
 float f=1.-exp(-dist*(.00149+.00079*glow+.00036*saturate(-h/120.)));
 vec3 air=mix(vec3(.485,.611,.722),vec3(.965,.908,.81),glow*.77);
 if(m.mode.x==2. && season!=3. && season!=0.)air=vec3(.96,.71,.53);
 if(m.mode.x==3.)air=vec3(.61,.83,.88);
 if(m.mode.x==4.){air=vec3(.375,.46,.536);f=1.-exp(-dist*.0036);}
 if(polar){
  air=vec3(.088,.177,.294);
  if(o.type!= -2. && !night)c*=vec3(.29,.55,.73);
  glow=0.;
 }
 if(sunset)air=mix(vec3(.84,.535,.379),vec3(1.,.83,.59),pow(saturate(dot(v,lowSun)),7.));
 if(foggy){
  float mist=exp(-abs(h+17.+25.*sin(p.z*.014)+26.*(wf_noise(p.xz*.008)-.5))*.017);
  f=1.-exp(-dist*(.0021+.0023*mist)*mix(.29,1.,smoothstep(40.,280.,dist)));
  air=mix(vec3(.516,.68,.73),vec3(.87,.94,.93),mist*.66);
 }
 if(night){air=vec3(.124,.178,.289);glow=0.;}
 {
  float sunSide=pow(saturate(dot(v,normalize(vec3(-.53,.24,.91)))),7.);
  if(sunset)sunSide=pow(saturate(dot(v,lowSun)),6.);
  if(night)sunSide=0.;
  float ridgeFog=exp(-abs(h-44.*sin(p.z*.011)-26.*wf_noise(p.xz*.008))*.024);
  float optical=max(dist-68.,0.)*(.00143+.00151*ridgeFog);
  vec3 haze=mix(vec3(.447,.58,.65),vec3(1.,.842,.691),.74*sunSide);
  if(site!=13.){
   float thickness=night?.93:foggy?1.21:m.mode.x==3.?.86:1.;
   if(m.mode.x==4.)thickness=1.58;
   optical*=thickness;
   haze=mix(haze,air,night?1.:sunset?.92:m.mode.x==2.?.76:.61);
   if(night)haze*=vec3(.71,.82,.96);
  }
  optical*=1.+.37*smoothstep(140.,380.,dist);
  float shaft=fb(vec2(v.x+v.y*.6+.011*sin(v.x*34.),.42)*19.);
  c+=vec3(.18,.113,.053)*shaft*shaft*sunSide*smoothstep(81.,264.,dist);
  c=mix(c,haze,1.-exp(-optical));
  c+=vec3(1.,.69,.35)*sunSide*.094*smoothstep(60.,389.,dist);
  c=mix(c,haze,smoothstep(1100.,1550.,dist));
  c=(c-.19)*1.095+.19;
  c+=vec3(.012,.023,.034)*exp(-max(c,vec3(0.))*6.);
  c=c/(1.+.33*max(c-.58,0.));
  if(season==3. && !night && m.mode.x==4.)c*=vec3(.83,.93,1.03);
  else if(m.mode.x==4. && !sunset)c=storm(c*vec3(.81,.89,.98),o.pos.xy,m.mode.z);
  return vec4(c,1);
 }

}


void main(){
 pixel=shade(SurfacePoint(wp,paint,flag,treeUV,gl_FragCoord));
}
`];function ph(i,e=!1){let t=e?2048:1024,n=new gt(t,t,{depthBuffer:!1,format:Ss,wrapS:Vt,wrapT:Vt,minFilter:An,generateMipmaps:!0}),s=new xi({glslVersion:Ei,depthTest:!1,depthWrite:!1,vertexShader:`in vec3 position;
   void main(){gl_Position=vec4(position,1.);}`,fragmentShader:`precision highp float;
   out vec4 pixel;
   float hashCell(vec2 p,float period){
    vec3 v=fract(mod(p,period).xyx*vec3(.1031,.103,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
   }
   float layer(vec2 uv,float period){
    vec2 p=uv*period,q=floor(p),t=fract(p);
    t=t*t*(3.-2.*t);
    return mix(mix(hashCell(q,period),hashCell(q+vec2(1,0),period),t.x),
               mix(hashCell(q+vec2(0,1),period),hashCell(q+1.,period),t.x),t.y);
   }
   void main(){
    vec2 uv=gl_FragCoord.xy/${t}.;
    float a=layer(uv,48.);
    float f=.47*a+.27*layer(uv,102.)+.143*layer(uv,210.)+.077*layer(uv,410.)+.04*layer(uv,825.);
    pixel=vec4(f,a,0.,1.);
   }`}),o=new Ye(new Ht(2,2),s);return o.frustumCulled=!1,i.setRenderTarget(n),i.render(o,new pi),i.setRenderTarget(null),o.geometry.dispose(),s.dispose(),n}function Ur(i,e,t){let n=i.indexOf("float wf_noise("),s=i.indexOf("vec2 wrap(");if(n<0||s<n)throw Error("\u6750\u8D28\u51FD\u6570\u7F3A\u5931");return(i.slice(0,n)+`
 uniform highp sampler2D detailMap;
 float wf_noise(vec2 p){return texture(detailMap,p/48.).g;}
 float fb(vec2 p){return texture(detailMap,p/48.).r;}
 `+i.slice(s)).replace(/m\.atlas\.([xyzw])\b/g,(r,a)=>e.atlas[a].toFixed(2)).replace(/m\.mode\.x\b/g,t.toFixed(1))}function al(i){return i.replace("uniform Params m;",`uniform Params m;
uniform highp sampler2D mineral;`).replace("float ridge=fb(grain.xy)+.5*fb(grain.zy);",`
  vec3 alignW=pow(abs(normal),vec3(4.0));
  alignW/=max(.001,dot(alignW,vec3(1.)));
  vec3 cutX=texture(mineral,p.zy*.037).rgb;
  vec3 cutZ=texture(mineral,p.xy*.031).rgb;
  vec3 cutY=texture(mineral,p.xz*.048).rgb;
  vec3 pat=cutX*alignW.x+cutY*alignW.y+cutZ*alignW.z;
  vec3 fine=texture(mineral,vec2(p.z+.76*p.x,p.y+.17*p.x)*.248).rgb;
  vec2 grad=(pat.rg-.5)+.65*(fine.rg-.5);
  vec3 perturb=alignW.x*vec3(0.,grad.y,grad.x)+alignW.y*vec3(grad.x,0.,grad.y)+alignW.z*vec3(grad.x,grad.y,0.);
  normal=normalize(normal+perturb*.78);
  float ridge=fb(grain.xy)+.5*fb(grain.zy)+.14*pat.b;`).replace("tex*=.28+1.07*b;",`
  tex*=.28+1.07*b;
  tex*=clamp(1.+(pat.b-.5)*1.04+(fine.b-.5)*.4,.48,1.56);`).replace("float low=fb(p.xz*.071)","float low=fb(p.xz*.071)").replace("meadow=mix(meadow,vec3(.268,.264,.164)*(.64+stems),bare*.34);",`
  meadow=mix(meadow,vec3(.268,.264,.164)*(.64+stems),bare*.34);
  meadow*=.78+.44*texture(mineral,p.xz*.117).b;`)}function Ah(i,e,t,n,s,o,r,a,c,l,f,d){let u=f==="ultra",A=f==="hd"||u,g=f==="native",_=f==="fast",p=u?3072:g?2048:A?1536:_?768:1024,h=u?900:g?540:A?432:_?180:256,b=-1/0,m=-1/0,v=0,C=new sn,I=new tt,S=new Rn(p,p,qt);S.compareFunction=Ps,S.minFilter=S.magFilter=Pt;let D=new gt(p,p,{depthTexture:S}),w=new gt(960,h),x={};for(let we of["cam","fly","pose","body","motion","passInfo","nav","mode","course","light","kit","atlas","joints","response"])x[we]=new tt(0,0,0,0);let B=r%6;x.course.fromArray(o),x.atlas.set(Math.floor(r/6),r,a.season[B],a.hour[B]);let P=Array.from({length:41},()=>new tt);for(let we of[n,s])we.flipY=!1,we.anisotropy=Math.min(g?8:A?4:2,i.capabilities.getMaxAnisotropy()),we.needsUpdate=!0;let N={m:{value:x},cliff:{value:n},stone:{value:s},shadows:{value:S},mirror:{value:n},surface:{value:P}};d&&(d.wrapS=d.wrapT=Vt,d.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),d.needsUpdate=!0,N.mineral={value:d});let F=A?ph(i,u):null;F&&(N.detailMap={value:F.texture});let G=A?Ur(d?al(Lr):Lr,x,B):Lr,H=A?Ur(rl,x,B):rl;function K(we=1,Be=!1,W=!1){let J=we===1?x:{...x,pose:x.pose.clone(),body:x.body.clone(),motion:x.motion.clone(),joints:x.joints.clone(),response:x.response.clone()},se=new xi({uniforms:{...N,m:{value:J},pilotId:{value:we}},glslVersion:Ei,vertexShader:Be?fh:hh,fragmentShader:W?"precision highp float; void main(){}":Be?H:G,side:vt,depthWrite:!Be,colorWrite:!W,polygonOffset:W,polygonOffsetFactor:1.25,polygonOffsetUnits:4});return se.defaultAttributeValues={root:[0,0,0,1],stance:[0,0,0]},se}let k=K();k.vertexShader=dh,k.fragmentShader=_?uh:A?Ur(d?al(Fr):Fr,x,B):Fr;let Z=new Ye(new Ht(2,2),K(1,!0));Z.frustumCulled=!1,Z.renderOrder=100,e.add(Z);let j=K(1,!1,!0);j.onBeforeRender=(we,Be,W,J,se)=>{j.uniforms.m.value=se.material.uniforms?.m?.value??x,j.uniforms.pilotId.value=se.material.uniforms?.pilotId?.value??1,j.uniformsNeedUpdate=!0};function oe(we,Be){let W=0,J=0,se=0,pe=0;for(let ae of Be)ae.visible&&W<8&&P[++W].set(ae.position.x,-ae.position.z,-ae.rotation.y,ae.userData.wake);if(r===13)for(let[ae,ge,ke,T,Ge,De]of c.boxes)Ge<.5&&Math.abs(ke-we)<320&&J<16&&P[9+J++].set(ae,ke,T,De),Ge>2&&T>3&&Math.abs(ke-we)<290&&se<16&&P[25+se++].set(ae,ke,T,De);if(l){let ae=[];for(let ge=0;ge<l.length;ge+=8){let ke=(l[ge+2]+l[ge+6])*.5;if(ke<we-130||ke>we+400)continue;let T=(l[ge]+l[ge+4])*.5-x.fly.x;ae.push([T*T+(ke-we-65)**2,ge])}ae.sort((ge,ke)=>ge[0]-ke[0]);for(let[,ge]of ae.slice(0,16))P[9+pe*2].fromArray(l,ge),P[10+pe*2].fromArray(l,ge+4),pe++}P[0].set(W,pe,J,se)}function ye(we,Be,W,J,se){oe(we,Be);let{width:pe,height:ae}=i.domElement,ge=Math.min(4096,Math.round(h*t.aspect));w.width!==ge&&(w.setSize(ge,h),m=-1/0),x.cam.set(t.position.x,t.position.y,-t.position.z,pe/ae),W.visible=!1,Z.visible=!1,J&&(J.visible=!1),g||Math.abs(we-b)>32?(se(2),I.copy(x.light),b=we,e.overrideMaterial=j,x.passInfo.set(2,p,p,0),i.setRenderTarget(D),i.render(e,t),e.overrideMaterial=null):x.light.copy(I),Z.visible=!0,(g||++v>=(_?3:2)||Math.abs(we-m)>9||t.quaternion.angleTo(C)>.025||x.fly.y+.105*we<-72)&&(se(1),C.copy(t.quaternion),m=we,v=0,N.mirror.value=n,x.passInfo.set(1,ge,h,0),i.setRenderTarget(w),i.render(e,t)),N.mirror.value=w.texture,x.passInfo.set(0,pe,ae,0),se(0),W.visible=x.nav.w===0,J&&(J.visible=J.geometry.instanceCount>0),i.setRenderTarget(null),i.render(e,t)}function be(){d?.dispose(),F?.dispose(),j.dispose(),k.dispose(),D.dispose(),w.dispose()}return{m:x,ground:k,material:K,render:ye,dispose:be}}var on=i=>Math.max(0,Math.min(1,i)),jt=i=>on(i)**2*(3-2*on(i)),Un=(i,e,t)=>i+(e-i)*t;function mh(i,e,t,n,s,o){for(let r=0;r<e.length;r++){let a=t[r]*n,c=Math.exp(-a*i),l=s[r]-e[r],f=(o[r]+a*l)*i;s[r]=e[r]+(l+f)*c,o[r]=(o[r]-a*f)*c}}function jA(i,e,t){let n=i.posture??(i.posture={t:0,vx:0,vy:0,v:i.v,bank:0,lead:0,lag:0,chest:0,tuck:0,rate:0,q:[0,0,0,0],w:[0,0,0,0],hips:[0,0,0],hipsRate:[0,0,0]}),s=i.t-n.t;if(!(s>0))return n;let o=_=>Math.min(1,Math.max(-1,_)),r=(_,p,h)=>Un(_,p,1-Math.exp(-h*s)),a=o((e(i.s+34)+e(i.s-34)-2*e(i.s))*.079),c=o(i.bank+.52*a),l=(i.bank-n.bank)/s,f=o((i.vx-n.vx)/(125*s)+a*.39),d=o((i.vy-n.vy-.105*(i.v-n.v))/(110*s)),u=o(i.vy/35),A=Math.sin(i.s*.01)+.48*Math.sin(i.s*.026),g=[.64*u+.45*d,.44*f+.13*A+.12*a,d,f];return mh(s,g,[8,12,19,17],.82+.27*on(i.v/100),n.q,n.w),n.rate=r(n.rate,l,17),n.lead=r(n.lead,o(c+.07*l+.24*n.q[3]),15),n.lag=r(n.lag,c,4),n.chest=r(n.chest,o(u+.45*n.q[2]),10),mh(s,[i.bank,n.chest,t],[12,10,18],.82+.28*on(i.v/115),n.hips,n.hipsRate),n.tuck=r(n.tuck,on(.035+.45*on((i.v-78)/36)+.7*on(-u)+.05*Math.abs(l)),5.3),n.t=i.t,n.vx=i.vx,n.vy=i.vy,n.v=i.v,n.bank=i.bank,n}function gh(i,e,t,n,s,o,r,a){let c=i.opening<6,l=i.opening+i.t,f=jt(i.opening/3),d=on((i.opening-3)/3),u=jt(d),A=i.charge,g=(.18*f+.52*A+.3*jt((i.opening-2.5)*2))*(1-jt(d*9)),_=(i.v*2.4-144)*d**4*(d-1),p=c?-72+72*d*d+(9+A*11)*d*(1-d)**2+_:i.s,h=Math.atan2(e(p+5)-e(p-5),10),b=t(p)+i.bank*.15,m=Un(h,b,jt((d-.72)/.28)),v=(n===2?.105:.54)*(1-f)+.14*Math.sin(f*Math.PI)+.045,C=m-v*(1-jt(d*1.55)),I=26+.06*g*(1-u)+1.2*Math.sin(d*Math.PI*2)*(1-u)-26*jt((d-.18)/.82),S=A*7*(u+4.6*d*(1-d)**2),D=c?I+S:i.h-94,w=e(p)+(c?0:i.x),x=!c&&i.first,B=c?1.57-.29*jt(d*6)-2.05*jt(d*2.1)+.67*jt((d-.48)/.52):-.1+Math.atan2(i.vy,i.v)*.79+.011*Math.sin(1.82*l),P=Un(n===2?16.8:8.3,3.54,f),N=Math.sin(d*Math.PI),F=x?0:Un(P*Math.max(1,1.42/s.aspect),5.45,u)+1.75*N,G=x?.1:c?Un(1.23+.25*(P-3.54),2.37,u)+3.2*N:F*Math.tan(.41-.72*(B+.1)),H=c?-Math.atan2(G,F)+.061+u*.159:x?B:-.19+.72*(B+.1);o.position.set(w,D-.105*p,-p);let K=i.spin>0?1-i.spin/.78:0,k=i.spin>0?-i.dir*2*Math.PI*jt(K):0,Z=i.spin>0?i.dir*Math.sin(K*Math.PI)**2:0,j=jA(i,e,Z);o.rotation.set(B+.048*j.chest,-m-.038*(j.lead-j.lag),-i.bank+k,"YXZ"),o.visible=!x,s.position.set(w-F*Math.sin(C),o.position.y+G,-p+F*Math.cos(C)),s.rotation.set(H,-C,-i.bank*.16,"YXZ");let oe=x?1.49:1.67-.25*(1-f)-.22*N-.068*on((i.v-105)/42);s.fov=360/Math.PI*Math.atan(1/oe)+4*(i.thrust||0),s.updateProjectionMatrix(),a.light.set(e(p+124),-.105*p,p+147,0),a.fly.set(w,D-.105*p,p,1),a.pose.set(B,-i.bank,m,l),a.nav.set(g,0,0,c?1:0),a.mode.set(n,0,l,c?d:n===5?Math.floor(i.hit/5):0),a.body.set(j.lead,c?-.55*Math.sin(d*6.283)*N:j.chest,c?N:j.tuck,j.lag),a.motion.set(j.rate,c?.55*jt(d*1.45):on(i.v/115),m-C,0),a.joints.set(j.q[0],j.q[1],Z,0),a.response.set(i.bank-j.hips[0],j.chest-j.hips[1],j.hips[2],0),a.kit.set(i.kit||0,i.lift>i.t?1:0,i.opening/3,A);for(let[ye,be]of r.entries()){let we=n===2,Be=we?(1+(ye>>1))*(ye%2?1:-1)*2.5:2.5,W=we?i.racers[ye]-i.s:12+1.6*Math.sin(l*.73),J=p+W*u-Be*Math.sin(m)*(1-u),se=(we?Be:3.7)+.76*Math.sin(ye*2.15+.79*l),pe=Un(e(p)+Be*Math.cos(m),e(J)+se,u),ae=Un(o.position.y,.55+.4*Math.sin(1.1*l+ye*2.15)-J*.105+(we?(ye%3-1)*1.55:0),u);be.position.set(pe,ae,-J);let ge=l+(ye+1)*1.63,ke=u*(on(.5+(e(J+34)+e(J-34)-2*e(J))*.05)-.5),T=n===1&&ye===0;be.rotation.set(Un(B,-.1,u),-Un(m,t(J),u),(.1*Math.sin(ge)-ke)*u+(T?k:0),"YXZ");let Ge=be.material.uniforms.m.value;Ge.pose.set(B,-ke,m,ge),Ge.body.set(ke,0,c?N:.16+.07*Math.sin(ge),.6*ke),Ge.motion.set(.16*Math.cos(ge),a.motion.y,.04*Math.sin(ge),0),Ge.joints.set(0,.13*Math.cos(ge),T?Z:0,0),Ge.response.set(0,0,T?j.hips[2]:0,0),be.visible=c||J>p-3&&J<p+350,be.geometry=Math.hypot(pe-s.position.x,ae-s.position.y,J+s.position.z)<21?o.geometry:be.userData.far}return p}async function vh(i,e,t,n,s,o,r,a,c,l,f){let d=URL.createObjectURL(new Blob([f],{type:"text/javascript"})),u=new Worker(d);URL.revokeObjectURL(d);let A=new Map,g=new Set,_=[],p=[],h=-1,b,m=!1,v,C,I,S=new Promise((F,G)=>{C=F,I=G});function D(F){h=Math.max(-1,Math.floor((F-110)/240));for(let[G,H]of A)G<2||G>=h&&G<=h+9||(s.remove(H.object),H.object.geometry.dispose(),A.delete(G));for(let G=h;G<=h+9;G++)!A.has(G)&&!g.has(G)&&(g.add(G),u.postMessage({index:G}))}u.onerror=F=>{b=Error(F.message||"\u65E0\u6CD5\u751F\u6210\u822A\u7EBF"),I(b),u.terminate()},u.onmessage=({data:F})=>{if(F.scenery){v=F;return}let{v:G,ix:H,index:K,grid:k}=F;if(g.delete(K),K<h||K>h+9)return;let Z=new wt,j=new mi(G,8);for(let[oe,ye,be]of[["position",3,0],["kind",1,3],["tint",4,4]])Z.setAttribute(oe,new gi(j,ye,be));Z.setIndex(new mt(H,1)),A.set(K,{grid:k,object:o(Z,r)}),!m&&A.size>=4&&(m=!0,C(v))},u.postMessage({id:i,finish:e,fast:t,glass:n,ultra:l}),D(0);function w(F,G,H){for(let[K,{object:k}]of A)k.visible=K*240<F+G*100&&(K+1)*240>F-140,k.material=H?r:a.ground}function x(F,G,H){return Math.abs(G)>254?!0:!!A.get(Math.floor(F/240))?.grid?.[Math.floor(F%240/4)*8192+Math.floor((H+128)/4)*128+Math.floor((G+256)/4)]}let B=[];if(i%6!==4)for(let[F,G]of[["Spruce",720],["Birch",410],["Thicket",210],["Scree",345]]){let H=S.then(({roots:k})=>{let Z=k[F],j=new Map;if(Z)for(let oe=0;oe<Z.length;oe+=4){let ye=Math.floor(Z[oe+2]/240);j.has(ye)||j.set(ye,[]),j.get(ye).push(Z[oe],Z[oe+1],Z[oe+2],Z[oe+3])}for(let[oe,ye]of j)j.set(oe,new Float32Array(ye));return j}),K=F==="Spruce"&&i%6===3?"Coconut":F;for(let k of F==="Scree"?[!1]:[!1,!0])B.push((async()=>{let[Z,j]=await Promise.all([c(K+(k?"Far":"")),H]),oe=new vi(new Float32Array(22e3*4),4).setUsage(Fa);Z.setAttribute("root",oe),Z.instanceCount=0;let ye=o(Z,r);(F==="Scree"||F==="Thicket")&&p.push(ye),_.push((be,we)=>{let Be=0;for(let[W,J]of A){if(W*240>be+G||(W+1)*240<be-45)continue;let se=j.get(W);if(se)for(let pe=0;pe<se.length;pe+=4){let ae=se[pe+2]-be;if(ae<-38||ae>G)continue;let ge=se[pe]-we.position.x,ke=se[pe+1]-we.position.y,T=Math.sqrt(ge*ge+ke*ke+ae*ae);if(F!=="Scree"&&k!==T>(l?95:t?44:72))continue;let Ge=(T-(l?195:95))/(G*(t?.56:.88));if(Ge>0&&Math.abs(Math.sin(se[pe]*1243))<Ge)continue;if(Be>=oe.count)break;let De=Be++*4;for(let Me=0;Me<4;Me++)oe.array[De+Me]=se[pe+Me]}}Z.instanceCount=Be,ye.visible=Be>0,Be&&(oe.clearUpdateRanges(),oe.addUpdateRange(0,Be*4),oe.needsUpdate=!0)})})())}try{await Promise.all([...B,S])}catch(F){throw u.terminate(),F}let P=-1/0;function N(F,G){if(b)throw b;if(Math.abs(F-P)>12){P=F,D(F);for(let H of _)H(F,G)}}return{...v,stream:N,small:p,blocked:x,ranges:w,stopWorker:()=>u.terminate()}}var ll=[[95,.0058,42,.0091],[133,.0036,32,.0078],[59,.0087,26,.014],[73,.0062,32,.011],[50,.006,30,.009],[96,.0047,24,.0104],[-112,.0041,31,.0108,1.29,.83,1.48,.68],[86,.0061,-51,.0069,.71,.86,.73,.86],[-85,.0067,-18,.0151,1.46,.73,1.4,.6],[115,.0042,-39,.0087,1,.86,1.28,.74],[-76,.0058,19,.0116,1.45,.71,1.2,1.12],[104,.0053,-39,.0081,.7,.83,.76,1.23],[83,.0069,-25,.0112,.78,1.42,.91,1.42],[-127,.0035,-42,.0084,1.15,1.22,1.27,1],[45,.0109,-36,.0085,.76,1.67,.82,1.39],[-102,.0058,23,.0096,1,1.5,.75,1.5],[42,.0091,24,.0119,.87,1.17,.78,.95],[-82,.0064,-32,.0093,1.31,1.31,1.3,.89],[-93,.0052,-29,.0113,1.06,1.22,1.16,1.22],[147,.0033,38,.0095,.95,1.14,1.15,1.15],[74,.0076,-25,.0119,1,1.14,1.65,.91],[59,.0082,37,.0064,1,1.2,1.15,1.21],[-56,.0072,-32,.0095,1.13,1.31,1.07,1.18],[127,.004,-42,.0077,.91,1.51,1,1.08]];for(let i=24;i<50;i++){let e=i%6,t=Math.floor((i-24)/6),n=[.0049,.0039,.0073,.0056,.0057,.0052][e]+24e-5*t+31e-5*Math.sin(i*1.34),s=.009+.0025*Math.sin(i*.63);ll.push([(i%3===1?-1:1)*Math.round((.455+.018*t)/n),n,(i%4<2?-1:1)*Math.round(.26/s),s,1.25-.089*t+.125*Math.sin(8*i),.92+t*.098+.22*Math.cos(i*1.1),.96+.23*Math.cos(i*.9),.91+.084*t])}function xh(i){i.computeVertexNormals();let e={kit:{value:0},clock:{value:0},stand:{value:1}};for(let s of["body","motion","joints","response"])e[s]={value:new tt};let t=new ut({side:vt,uniforms:e,vertexShader:`
 attribute vec4 tint;
 attribute vec3 stance;
 uniform float clock, stand;
 uniform vec4 body,motion,joints,response;
 varying vec3 wp,bindPos,skin;
 varying vec4 materialData;
 float saturate(float x){return clamp(x,0.,1.);}
 vec2 spin(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
// Fit the suit after posing. Scaling the bind vertices would move the
// sleeve away from the fixed elbow pivot and the panel's wrist anchor.
float suitSpan(float u,float kit){
 return 1.+(kit==1.?.095:kit==2.?-.045:0.)*smoothstep(.32,.84,u);
}
// Joint centres in the bind pose from pilot.mjs. The same continuous weights
// drive the arm/leg seams, the tail wing and both levels of pilot detail.
vec3 posePilot(vec3 bind,vec3 panel,float t,vec4 body,vec4 motion,vec4 joints,vec4 response){
 float u=abs(bind.x),side=sign(bind.x),z=bind.z;
 float steer=body.x,lift=body.y,lag=body.w;
 float pressure=saturate(motion.y),rate=clamp(motion.x,-2.,2.);
 float trailing=joints.x,slip=joints.y,roll=joints.z,flip=joints.w;
 float fold=abs(roll)+abs(flip);
 // The shoulders lead the turn. Use the difference from the delayed
 // pose to distinguish tucking from reopening at the same bank angle.
 float load=clamp(response.x,-.85,.85);
 float pitchLoad=clamp(response.y,-.85,.85);
 float rollLead=roll-response.z,flipLead=flip-response.w;
 float legRoll=mix(roll,response.z,.74),legFlip=mix(flip,response.w,.75);
 float legFold=min(1.,abs(legRoll)+abs(legFlip));
 float reach=saturate(fold+.34*(fold-abs(response.z)-abs(response.w)));
 float speedPose=saturate(body.z),tuck=saturate(speedPose+.45*fold);
 float turn=clamp(.70*steer+.19*slip+.07*rate+.37*roll,-1.,1.);
 float inside=saturate(side*(turn+.55*roll));
 float twist=clamp(steer-lag+.45*slip,-1.,1.);
 float brace=clamp(lift-trailing+.45*pitchLoad,-1.,1.);
 // The loaded suit damps small trim corrections. Speed comes mostly from
 // pitching the extended body, not from drawing both arms and knees in.
 float tension=saturate(.58+.39*pressure-.58*fold);
 float heave=sin(1.76*t+.37*sin(.83*t))+.36*sin(3.27*t);
 // A small crosswind correction travels from the leading edge to the
 // feet. Neither side flaps independently of the pressure on the suit.
 float airTrim=(1.-.53*tension)*(.62*sin(2.13*t+.54*sin(1.35*t))+.38*sin(3.84*t+.8));
 float adjust=side*(airTrim+.37*slip)+.18*heave;
 float shift=clamp(.58*twist+.48*load+.31*slip+.44*airTrim,-1.,1.);
 vec3 p=bind;
 if(z>.53){
  // Rotate the visor around the helmet centre, then carry it with the neck.
  vec3 pivot=vec3(0.,.026,.759);
  vec3 head=p-pivot;
  float look=.81-.20*tuck-.16*lift-.14*brace+.16*flipLead+.025*heave;
  head.zy=spin(head.zy,look);
  head.xy=spin(head.xy,.33*lag+.22*steer+.16*roll+.09*load);
  head.zx=spin(head.zx,.44*steer+.16*slip-.22*motion.z+.08*rate+.12*rollLead+.07*airTrim);
  pivot.y+=.089*look;
  pivot.x+=.046*turn+.022*shift;
  p=mix(p,head+pivot,smoothstep(.53,.64,z)*(1.-smoothstep(.155,.216,u)));
 }
 // Follow the diagonal underarm seam down to the ankle. The membrane
 // transfers sweep into the body gradually, leaving the leg wing free.
 float rib=smoothstep(.24,.40,u);
 float seam=smoothstep(.225,.50,u+.32*z);
 // The trailing edge interpolates displacements between wrist and hip.
 // Rotating it rigidly about the shoulder folds the cloth through the knee.
 bool fabric=panel.x>=0.;
 float arm=rib*seam;
 vec3 driver=vec3(u,bind.y,z);
 if(fabric){
  arm=0.;
  if(panel.z<.5){
   float v=panel.y;
   vec3 root=vec3(.262,0.,.437),joint=vec3(.672,-.04,.24),tip=vec3(1.058,0.,.03);
   driver=v<.5?mix(root,joint,v*2.):mix(joint,tip,v*2.-1.);
   arm=mix(smoothstep(.24,.40,driver.x),1.,panel.x)*mix(1.,v,panel.x);
  }
 }
 if(arm>0.){
  vec3 hand=driver;
  vec3 wrist=vec3(1.058,0.,.03);
  vec3 glove=hand-wrist;
  glove.zy=spin(glove.zy,.055*lift-.03*tuck+.04*adjust-.055*side*slip);
  glove.xy=spin(glove.xy,.035*adjust+.04*brace-.045*inside);
  hand=mix(hand,glove+wrist,smoothstep(.97,1.107,driver.x));
  vec3 elbow=vec3(.672,-.04,.24);
  vec3 fore=hand-elbow;
  // The bind elbow already sits 4 cm below the shoulder-wrist line.
  // Align the forearm with the upper arm, then allow a small flexion
  // toward the leading edge. Tuck by sweeping from the shoulder.
  float flex=clamp(.035+.06*fold+.03*inside+.018*lift-.018*side*slip+.012*adjust,.012,.135);
  fore.xz=spin(fore.xz,.05+flex);
  fore.xy=spin(fore.xy,clamp(-.205+.025*adjust-.022*inside+.035*lift-.035*side*twist+.03*brace,-.27,-.14));
  hand=mix(hand,fore+elbow,smoothstep(.56,.77,driver.x));
  vec3 shoulder=vec3(.262,0.,.437);
  hand-=shoulder;
  hand.xy=spin(hand.xy,.079-.105*side*turn-.034*tuck+.051*lift+.021*heave-.062*adjust-.11*side*rollLead+.065*brace);
  hand.xz=spin(hand.xz,-.286-.12*speedPose-.11*inside+.06*lift-.32*reach-.094*side*shift-.13*side*rollLead);
  hand+=shoulder;
  hand-=driver;
  hand.x*=side;
  p+=hand*arm;
 }
 // Drive the side panel from the sewn leg edge, not from each cloth
 // vertex's own distance to the knee. Match pilot.mjs's hip/boot seam.
 vec3 legPoint=bind;
 float legWeight=1.-arm;
 if(fabric && panel.z<.5){
  float v=.8*saturate((panel.x-.44)/.56);
  legPoint=mix(vec3(.123*side,0.,-.116),vec3(.43*side,.018,-1.01),v);
  legWeight=1.-panel.y;
 }
 float leg=smoothstep(.10,.34,-legPoint.z)*legWeight;
 if(leg>0.){
  float s=clamp(legPoint.x/(.13-.29*legPoint.z),-1.,1.);
  float balance=.62*sin(1.94*t+.81*s)+.38*sin(3.26*t-1.53*s);
  float heel=clamp(load+.44*twist+.48*rollLead+.2*slip,-1.,1.);
  // The boot mesh is built for standing. Plantar flexion turns the toe
  // down the flight axis. Keep the heel, sole and tread together.
  vec3 ankle=vec3(.43*s,.018,-1.01);
  vec3 boot=legPoint-ankle;
  boot.zy=spin(boot.zy,-.84-.12*tension+.105*trailing+.14*s*heel+.06*balance+.25*legFold-.14*pitchLoad);
  boot.xy=spin(boot.xy,-.075*s+.095*lag+.05*balance-.09*heel);
  vec3 lower=mix(legPoint,boot+ankle,smoothstep(.925,1.034,-legPoint.z));
  vec3 knee=vec3(.284*s,0.,-.601);
  float bend=.104+.067*s*lag+.09*trailing+.048*balance+.54*abs(legFlip)+.19*abs(legRoll)+.15*s*legRoll+.095*s*heel+.105*pitchLoad;
  vec3 shin=lower-knee;
  shin.zy=spin(shin.zy,-clamp(bend,.018,.78));
  lower=mix(lower,shin+knee,smoothstep(.49,.712,-legPoint.z));
  vec3 hip=vec3(.123*s,0.,-.116);
  lower-=hip;
  lower.zx=spin(lower.zx,s*(.044*speedPose-.028*tension+.145*legFold)+.095*lag+.103*heel-.042*slip+.018*balance);
  lower.zy=spin(lower.zy,.047+.047*trailing-.095*pitchLoad-.048*s*heel-.022*balance+.25*legFlip-.17*flipLead);
  lower.xy=spin(lower.xy,.23*lag+.08*twist+.17*legRoll+.18*load+.17*rollLead);
  p+=(lower+hip-legPoint)*leg;
 }
 // Keep hands in the shoulder frame and boots in the hip frame. Blend
 // across the side wings to preserve the continuous underarm seam.
 float spine=mix(smoothstep(-.31,.36,z),1.,arm);
 if(fabric && panel.z<.5)spine=mix(1.-smoothstep(.07,.58,panel.x),1.,panel.y);
 float hips=.12*lag+.105*legRoll+.20*load+.21*rollLead;
 float chest=-.075*turn-.036*slip-.085*shift-.18*rollLead;
 p.xy=spin(p.xy,mix(hips,chest,spine));
 p.zy=spin(p.zy,mix(-.085*pitchLoad-.12*flipLead,.075*brace+.14*flipLead,spine));
 p.y+=(.018+.036*lift-.021*speedPose+.032*brace-.055*flip)*sin(3.14159*spine);
 p.y+=.012*heave*spine;
 p.x+=mix(-.045*lag-.044*shift,.052*shift,spine)+.016*slip;
 if(fabric){
  // The bind mesh already has camber. Add pressure near mid-chord only.
  float web=smoothstep(.02,.22,.44-.5*u-z)*smoothstep(.02,.21,.95-u+z*.72);
  float tail=smoothstep(.02,.2,-z-.12)*(1.-smoothstep(.77,.98,-z));
  tail*=1.-smoothstep(.47,1.,u/max(.13,.13-.29*z));
  float ripple=sin(16.*t+z*21.+u*4.)+.46*sin(24.*t+z*29.-u*11.);
  p.y+=max(web*smoothstep(.21,.44,u),tail)*(.029*tension-.033*fold+.012*lift+(.011-.008*tension)*ripple);
 }
 // Pitch tracks the velocity vector; apply positive incidence in the
 // pilot's own plane before banking, also for shadows and tip trails.
 p.zy=spin(p.zy,(.078+.059*lift-.042*speedPose+.026*brace)*(1.-fold));
 return p;
}

 void main(){
  materialData=tint;
  bindPos=position;
  skin=normal;
  if(tint.w==3.||tint.w==5.){
   vec3 d=position-vec3(0.,.018,.728);
   skin=normalize(d/vec3(.020164,.02528,.03098));
  }
  vec3 p=posePilot(position,tint.w==1.?tint.xyz:vec3(-1.),clock,body,motion,joints,response);
  p=mix(p,stance,stand);
  p.x*=.90;
  p.y*=.95;
  p.z*=-1.;
  wp=(modelMatrix*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,fragmentShader:`
 uniform float kit;
 varying vec3 wp,bindPos,skin;
 varying vec4 materialData;
 float rand2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void main(){
 vec3 v=normalize(cameraPosition-wp),n=normalize(cross(dFdx(wp),dFdy(wp)));
 // Transfer smooth bind normals to each articulated triangle, including its deformation.
 vec3 du=dFdx(bindPos),dv=dFdy(bindPos);
 vec3 a=dFdx(wp),b=dFdy(wp);
 vec3 bn=cross(du,dv);
 if(dot(bn,bn)>1.e-22 && (materialData.w==5.||materialData.w==3.||materialData.w>=6.)){
  bn=normalize(bn);
  vec3 sx=normalize(du),sy=cross(bn,sx);
  vec3 wx=normalize(a),wy=cross(n,wx);
  vec3 m=normalize(skin)*sign(dot(bn,skin));
  vec3 sn=normalize(wx*dot(m,sx)+wy*dot(m,sy)+n*dot(m,bn));
  n=normalize(mix(n,sn,materialData.w==3.||materialData.w==5.?1.:.67));
 }
 vec3 l=normalize(vec3(-.85,.85,-.39)),r=reflect(-v,n);
 float mat=floor(materialData.w+.5);
 vec3 c=materialData.rgb;
   bool textile=mat==1. || mat>=6.;
  vec2 weave=textile?materialData.xy:bindPos.xz;
  float micro=1.-smoothstep(.002,.009,length(fwidth(weave)));
  float cloth=rand2(weave*245.);
  vec3 dye=kit==1.?vec3(.049,.58,.54):kit==2.?vec3(.49,.338,.685):vec3(.99,.326,.054);
  vec3 ink=vec3(.078,.10,.13),graphite=vec3(.14,.166,.19);
  vec3 pearl=vec3(.89,.884,.818);
  if(textile){
   float u=weave.x,w=weave.y;
   float aa=clamp(length(fwidth(weave))*.47,.001,.07);
   float seam;
   if(mat==1.){
    bool tail=materialData.z>.5;
    float cells=w*(tail?4.:7.);
    float visible=1.-smoothstep(.14,.55,fwidth(cells));
    float rib=abs(fract(cells+.5)-.5);
    float hem=min(1.-u,1.-w);
    if(!tail)hem=min(hem,w);
    float cut=tail?u-.14*w:u+.19*w+.066*sin(3.14*w);
    float join=tail?.37:.45;
    c=mix(pearl,dye,smoothstep(join-aa,join+aa,cut));
    c=mix(c,ink,smoothstep(join+.39-aa,join+.39+aa,cut));
    c=mix(c,graphite,1.-smoothstep(.04-aa,.04+aa,hem));
    c*=1.-visible*(.21*exp(-48.*rib)+.12*exp(-10.*rib));
    c*=.93+.07*cos(6.283*cells)*visible;
    c*=1.-.28*smoothstep(.68,.995,w)-.34*(1.-smoothstep(.02,.23,u));
    seam=min(abs(hem-.026),abs(cut-join));
   }else if(mat==6. || mat==7.){
    bool arm=mat==6.;
    float side=abs(w-.5)*2.;
    float cut=arm?.36+.39*u+.08*cos(5.*u):.75-.15*u;
    float edge=side-cut;
    float elbow=exp(-pow(abs(u-.49)*10.,2.));
    float pleat=sin(142.*u+2.1*cos(w*6.28)+1.2*sin(63.*u+18.*w));
    float trim=arm?.74+.17*side:.72-.22*side;
    float tint=smoothstep(trim-aa,trim+aa,u);
    if(arm)tint=1.-tint;
    c=mix(ink,mix(graphite,dye,tint),smoothstep(-aa,aa,edge));
    c=mix(c,dye,.74*(1.-smoothstep(.012-aa,.012+aa,abs(edge+.07))));
    c=mix(c,ink,smoothstep(.895-aa,.895+aa,u));
    float tape=arm?.26+.15*side:.33-.15*side;
    float piping=1.-smoothstep(.006-aa,.006+aa,abs(u-tape));
    c=mix(c,pearl,.79*piping*smoothstep(.52,.68,side));
    c=mix(c,graphite,.44*(1.-smoothstep(.025-aa,.025+aa,abs(u-tape+.043)))*smoothstep(.4,.72,side));
    // Inset reinforcement and a woven ID tab, aligned to the arm.
    if(arm){
     float yoke=.16+.11*(1.-side);
     c=mix(graphite,c,smoothstep(yoke-aa,yoke+aa,u));
     float tab=max(abs(u-.336)-.046,abs(w-.885)-.064);
     c=mix(c,ink,1.-smoothstep(-aa,aa,tab));
     float tag=max(abs(u-.324)-.017,abs(w-.885)-.048);
     c=mix(c,pearl,.75*(1.-smoothstep(-aa,aa,tag)));
    }
    c*=.77+.23*smoothstep(.02,.18,u);
    c*=1.+pleat*elbow*.061;
    seam=min(abs(edge),abs(u-.884));
   }else if(mat==8.){
    float offset=min(w,1.-w);
    float flap=abs(u-.47-offset*.84);
    c=mix(vec3(.115,.134,.151),vec3(.215,.237,.245),smoothstep(.004,.065,flap));
    c*=.74+.26*smoothstep(.0,.24,u);
    c*=.78+.22*(1.-smoothstep(.10,.24,offset));
    seam=min(flap,abs(offset-.136));
    c*=1.-.3*exp(-56.*seam);
   }else{
    c=mix(ink,dye,.61*smoothstep(.39,.76,u));
    c*=.63+.37*smoothstep(.075,.22,min(w,1.-w));
    seam=abs(u-.42);
   }
   float stitch=1.-smoothstep(.001,.004+aa,seam);
   c*=1.-.28*stitch*(1.-smoothstep(.005,.029,aa));
   c+=.05*step(.46,fract(weave.y*95.))*micro*stitch;
  }

 float rim=pow(1.-max(0.,dot(n,v)),3.);
 float light=max(0.,dot(n,l));
 float spec=max(0.,dot(l,r));
 float x=abs(bindPos.x);
 if(mat==4.){
  vec2 q=bindPos.xz-vec2(0.,.298);
  float stripe=abs(q.x+.62*q.y);
  c=stripe<.009?dye:stripe<.022?pearl:ink;
 }
 if(mat==5.){
  float stripe=x+.09*(bindPos.z-.72);
  c=mix(vec3(.088,.111,.139),pearl,1.-smoothstep(.003,.005,abs(stripe-.084)));
  if(stripe>.094&&stripe<.108)c=dye;
 }
 if(mat==8.){
   float band=abs(bindPos.z-.065-.47*x);
   if(band<.014)c=dye;
   if(band>.02&&band<.024)c=pearl;
 }
 vec2 check=abs(fract(weave*78.)-.5);
 float textureFade=1.-smoothstep(.005,.022,length(fwidth(weave)));
 if(textile)c*=1.+(.24*(cloth-.5)-.10*exp(-16.*min(check.x,check.y)))*textureFade;
 else if(mat==0.){
   float rubber=max(smoothstep(1.04,1.16,x),smoothstep(.95,1.13,-bindPos.z));
   c*=.95+.10*rand2(gl_FragCoord.xy);
   c+=rubber*.045*max(0.,n.y);
   if(bindPos.z< -1.15 && abs(bindPos.y+.064)<.013)c=mix(c,dye,.72);
  }
 float gloss=mat==2.?1.:mat==5.?.62:.0;
 c*=vec3(.60,.67,.79)*(.86+.14*n.y)+vec3(.74,.65,.53)*light;
 c+=vec3(.35,.5,.62)*rim*(.36+.44*gloss)+(.055+.58*gloss)*pow(spec,13.+gloss*61.);
 c+=vec3(.07,.095,.12)*(.28+gloss)*smoothstep(.0,.32,r.y);
 if(mat==3.){
  float h=r.y-.105-.088*sin(r.x*7.)-.064*cos(r.x*15.)-.021*sin(42.*r.x)-.011*cos(75.*r.x);
  c=mix(vec3(.048,.080,.105),vec3(.15,.37,.46),smoothstep(-.018,.018,h));
  c+=vec3(.71,.57,.39)*exp(-10.*abs(h))+.71*pow(spec,48.)+.26*rim;
  c+=vec3(.37,.48,.52)*smoothstep(.21,.87,-r.y);
  c+=vec3(.08,.096,.14)*smoothstep(.41,.86,r.y);
 }
 gl_FragColor=vec4(c,1.);
 }`}),n=new Ye(i,t);return n.frustumCulled=!1,n}var{sin:It,cos:Us,abs:ei,PI:fl,max:kr,min:Or,pow:_h,floor:Qr,sqrt:Gv}=Math,Lt=(i,e=0,t=1)=>Or(t,kr(e,i));function ht(i,e,t){let n=Lt((t-i)/(e-i));return n*n*(3-2*n)}var Gr=4650,rn=i=>31*It(i*.006)+14*It(i*.011+1)-14*It(1)+ht(580,1600,i)*9*It(i*.019),Vr=i=>Math.atan((rn(i+4)-rn(i-4))/8),dl=i=>ht(2230,2490,i)*(1-ht(3660,3980,i)),wh=i=>-.244*i+3*It(i*.017)+7*It(i*.006)+6*(1-ht(0,35,i)),Eh=i=>wh(i)-.22,Nr=639;function bt(){return Nr=Math.imul(Nr,1664525)+1013904223>>>0,Nr/4294967296}function Fs(i,e){let t=Math.imul(i,37559323)^Math.imul(e,17413171);return t=Math.imul(t^t>>>13,1540483477),((t^t>>>15)>>>0)/4294967296}function xn(i,e){let t=Qr(i),n=Qr(e),s=ht(0,1,i-t),o=ht(0,1,e-n);return(Fs(t,n)*(1-s)+Fs(t+1,n)*s)*(1-o)+(Fs(t,n+1)*(1-s)+Fs(t+1,n+1)*s)*o}function zr(i,e){let t=ei(i),n=dl(e),s=i+rn(e),o=ht(2.6,9+n*3,t+It(e*.133)*1.2)*n*(1.55+xn(s*.06,e*.054)*2.8),r=(.65*It(s*.131+e*.052)+.65*It(e*.102+i*.092)+1.57*xn(s*.087,e*.067)-.7)*(1-n*.97)*ht(3,51,e),a=ht(9,35,t),c=kr(0,t-(18+11*It(e*.019+i*.025)+13*Us(.01*e))*(1-.42*n)),l=a*c*(.09+.6*xn(s*.013,e*.012)+.28*xn(s*.045,e*.035)+.17*xn(s*.12,e*.08)),f=ht(49,210,t);if(f>0){let d=0,u=.003,A=1;for(let g=0;g<6;g++,u*=2.08,A*=.51)d+=A*(1-ei(xn((s+.28*e)*u,e*u)*2-1));l+=f*(d-.98)*Or(1.08*t,368)}return wh(e)+o-.89*n+r+l*(.48+.28*ht(640,1830,e))+a*(xn(s*.049,e*.05)-.3)*3.9}function ti(i,e){return kr(zr(i-rn(e),e),Eh(e)-5*(1-dl(e)))}function $A(){let e=new Uint8Array(1048576);for(let n=0;n<512;n++)for(let s=0;s<512;s++){let o=(n*512+s)*4,r=0,a=97;for(let c=4;c<=256;c*=2){let l=s*c/512,f=n*c/512,d=Qr(l),u=Qr(f),A=ht(0,1,l-d),g=ht(0,1,f-u),_=(p,h)=>Fs((p+d)%c,(h+u)%c);r+=a*((_(0,0)*(1-A)+_(1,0)*A)*(1-g)+(_(0,1)*(1-A)+_(1,1)*A)*g),a*=.74}e[o]=Or(255,r*.8),e[o+1]=bt()*255,e[o+2]=bt()*255,e[o+3]=255}let t=new Yi(e,512,512);return t.wrapS=t.wrapT=Vt,t.generateMipmaps=!0,t.magFilter=Pt,t.minFilter=Sa,t.needsUpdate=!0,t}var bh=`
 uniform sampler2D grain;
 uniform float clock;
 const vec3 sun=normalize(vec3(-.85,.85,-.39));
 float fb(vec2 p){return texture2D(grain,p).r;}
 vec3 sky(vec3 d){
  float sunlit=max(0.,dot(d,sun));
  vec3 color=mix(vec3(.931,.952,.978),vec3(.175,.414,.691),smoothstep(-.06,.65,d.y));
  vec2 p=d.xz/(max(.0,d.y)+.15);
  float cloud=fb(p*.37)+.34*fb(p*.92)+.14*fb(p*2.65);
  color=mix(color,vec3(1.,.98,.97),.82*smoothstep(.53,.88,cloud));
  return color+vec3(1.,.81,.6)*(.36*pow(sunlit,9.)+.75*pow(sunlit,240.));
 }`,em=`
 varying vec3 w,N;
 varying float shade;
 attribute float ao;
 void main(){
  vec4 p=vec4(position,1.);N=normal;
  #ifdef USE_INSTANCING
  p=instanceMatrix*p; N=mat3(instanceMatrix)*N;
  #endif
  shade=ao; w=(modelMatrix*p).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`,tm=bh+`
 varying vec3 w,N;
 varying float shade;
 uniform sampler2D shadows;
 uniform sampler2D mineral;
 uniform sampler2D snowField;
 uniform float texel;
 uniform mat4 lightVP;
 float sunlight(){
  vec4 coord=lightVP*vec4(w,1.);
  vec3 q=coord.xyz*.5+.5;
  float border=max(abs(q.x-.5),abs(q.y-.5));
  if(border>.499||q.z>1.||q.z<0.)return 1.;
  float sh=0.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
   sh+=step(q.z-.00073,texture2D(shadows,q.xy+vec2(float(i),float(j))*texel).r);
  return mix(sh/9.,1.,smoothstep(.38,.498,border));
 }
 void main(){
  vec3 d=w-cameraPosition;
  float dist=length(d);d/=dist;
  vec3 n=normalize(N);
  float light=dist>170.?1.:sunlight();
  float ndl=dot(n,sun);
  vec3 c;
  #ifdef TREES
    vec2 q=vec2(w.x+.71*w.z,w.y-.42*w.z);
    float twig=fb(q*1.7);
    float clump=fb(q*.47);
    float t=shade;
    if(t>.11 && t<.34 && twig+.4*clump<.64-.24*smoothstep(65.,200.,dist))discard;
    t+=.39*(twig-.46)+.38*(clump-.46);
    vec3 green=mix(vec3(.025,.065,.072),vec3(.15,.26,.2),t);
    c=mix(green,vec3(.62,.72,.81),smoothstep(.40,.71,t));
    c*=(.54+.48*light+.32*max(0.,ndl)*light)*(.46+1.1*twig);
    c+=.07*pow(1.-abs(dot(d,n)),4.);
  #elif defined(RIVER)
    vec2 p=mat2(.86,.51,-.51,.86)*(w.xz*vec2(.218,.132)+vec2(0.,clock*.55));
    float rip=fb(p*1.7+fb(p)*.92)*.78+.22*fb(p*.27);
    c=mix(vec3(.06,.22,.28),vec3(.386,.606,.676),rip);
    c+=vec3(.63,.79,.88)*smoothstep(.585,.815,rip+.16*fb(p*3.4));
    c+=(.032+.12*rip)*light;
  #else
    vec2 p=w.xz+w.yy*vec2(.19,.43);
    float a=fb(p*.06),b=fb(p*.32),f=fb(p*1.68);
    float grains=texture2D(grain,p*.15).g;
    vec3 crust=texture2D(snowField,p*.068).rgb;
    vec3 crystals=texture2D(snowField,p.yx*.429).rgb;
    vec2 drift=crust.rg-.5+.54*(crystals.rg-.5);
    vec3 planeN=normalize(n+vec3(drift.x,0.,drift.y)*.46);
    ndl=dot(planeN,sun);
    float slope=n.y+(a-.5)*.39+(b-.5)*.29+(f-.5)*.18;
    float ice=smoothstep(.42,.68,slope);
    #ifdef ROCK
      ice=smoothstep(.41,.71,slope+.17*(f-.5));
    #endif
    vec2 cliff=vec2(w.x-w.z*.63,w.y+.34*w.x+.19*w.z);
    float r=fb(cliff*.053)+.51*fb(cliff*.251)+.28*fb(cliff*.94)+.21*(fb(cliff*2.03)-.52);
    vec3 erosion=texture2D(mineral,cliff*.064).rgb;
    float fracture=abs(fract((cliff.y+1.15*r)*.49)-.5);
    r+=.37*(erosion.b-.5)+.14*(erosion.g-.5);
    vec3 stone=mix(vec3(.063,.093,.133),vec3(.46,.437,.415),smoothstep(.24,1.25,r));
    stone*=.55+.42*light*max(0.,ndl)+.39*b-.34*exp(-19.*fracture)+.23*(f-.46);
    float glare=light*smoothstep(-.065,.77,ndl+(b-.5)*.22+(a-.46)*.23);
    float grain=(grains-.5)*.066+(a-.46)*.078+(b-.46)*.078+(f-.45)*.06;
    vec3 snow=mix(vec3(.485,.611,.803)+.123*n.y,vec3(.93,.921,.908),glare);
    snow+=.146*(crust.b-.5)+.07*(crystals.b-.5)+.052*(dot(planeN,sun)-dot(n,sun));
    snow+=grain+vec3(.06,.062,.07)*(ndl-.48);
    snow+=.14*pow(max(0.,dot(reflect(d,planeN),sun)),38.)*light;
    c=mix(stone,snow,ice)*shade;
  #endif
  float haze=1.-exp(-dist*.00093);
  c=mix(c,vec3(.796,.874,.955),haze*.92);
  gl_FragColor=vec4(c,1.);
 }`;function Ih(i,e,t){let n=new wt;return n.setAttribute("position",new At(i,3)),n.setAttribute("ao",new At(t,1)),n.setIndex(e),n.computeVertexNormals(),n.computeBoundingSphere(),n}function cl(i,e,t){let n=[],s=[],o=[];for(let r=0;r<=i;r++)for(let a=0;a<=e;a++){let[c,l,f,d]=t(r,a);if(n.push(c,l,f),o.push(d),r>0&&a>0){let u=r*(e+1)+a;s.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}}return Ih(n,s,o)}function hl(i){let e=[],t=[],n=[];function s(a,c,l,f){let d=n.length;for(let u=0;u<f;u++){let A=u*2*fl/f;e.push(c*Us(A),a,c*It(A)),n.push(l)}return d}let o=s(-.16,.016,.08,6),r=s(.97,.002,.14,6);for(let a=0;a<6;a++){let c=(a+1)%6;t.push(o+a,r+a,o+c,o+c,r+a,r+c)}for(let a=0;a<i;a++){let c=.1+.9*(a+.4)/i,l=.145*_h(1-c,.69)+.015,f=i>8?9:6;for(let d=0;d<f;d++){let v=function(C,I,S,D){e.push(A*(C*g-I*_),p-S*h,A*(C*_+I*g)),n.push(D)},u=d*fl*2/f+a*2.39+.24*bt(),A=l*(.48+.77*bt()),g=Us(u),_=It(u),p=c+bt()*.04,h=A*(.34+.41*bt()),b=bt()>.34?.73+.24*bt():.36+.23*bt(),m=n.length;if(v(0,0,-.27,.26),v(.59,-.29,1.04,.2),v(.56,0,.26,b),v(.55,.29,1.01,.12),v(1,0,.86,.26),t.push(m,m+2,m+1,m,m+3,m+2,m+1,m+2,m+4,m+4,m+2,m+3),i>8){v(.96,-.22,1.31,.26),v(.9,.23,1.35,.25),t.push(m+1,m+2,m+5,m+6,m+2,m+3);for(let C=0;C<6;C++){let I=C%2?1:-1,S=.18+C*.092,D=n.length;v(S,0,S-.15,b),v(S+.12,.13*I,S+.28,.31),v(S+.33,.32*I,S+.69,.19),t.push(D,D+1,D+2)}}}}return Ih(e,t,n)}function yh(){let i=new ws(1,3),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),o=e.getY(n),r=e.getZ(n),a=.93+.19*It(5*s+4*r)*Us(3*o+r)+.06*It(14*r-6*s);e.setXYZ(n,s*a*(1+.12*o),o*a-.16*s+.036*It(19*s+15*r),r*a*.84)}i.computeVertexNormals();let t=i.attributes.normal;for(let n=0;n<e.count;n++){let s=new O().fromBufferAttribute(t,n);s.lerp(new O().fromBufferAttribute(e,n).normalize(),.34).normalize(),t.setXYZ(n,s.x,s.y,s.z)}return i.setAttribute("ao",new At(Array.from({length:e.count},(n,s)=>.83+.16*e.getY(s)),1)),i}function Ch(i,e,t,n){Nr=639;let s=n?3072:1536,o=new gt(s,s);o.depthTexture=new Rn(s,s,gn);let r=new Zn(-70,70,70,-70,1,420),a=new un({side:vt,colorWrite:!1}),c={mineral:{value:e},snowField:{value:t},texel:{value:1/s},grain:{value:$A()},clock:{value:0},shadows:{value:o.depthTexture},lightVP:{value:new rt}},l=v=>new ut({uniforms:c,side:vt,defines:v,vertexShader:em,fragmentShader:tm}),f=l({}),d=l({ROCK:1}),u=l({TREES:1}),A=l({RIVER:1}),g=new Ye(new Es(3700,32,20),new ut({uniforms:c,side:Et,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:bh+"varying vec3 dir;void main(){gl_FragColor=vec4(sky(normalize(dir)),1.);}"}));g.frustumCulled=!1,g.renderOrder=10,i.add(g);let _=[],p=[],h=[hl(13),hl(11),hl(6)],b=[yh(),yh()];for(let v=-120;v<Gr+680;v+=120){let C=new Gt;p.push({start:v,block:C}),i.add(C);let I=n?2:1,S=cl(80*I,172*I,(x,B)=>{let P=B/I,N=v+1.5*x/I,F=ei(P-86),G=Math.sign(P-86)*(.95*F+.0043*kr(F-36,0)**3),H=zr(G,N),K=Lt((zr(G-7,N)+zr(G+7,N)-2*H)*.025,0,.24);return[rn(N)+G,H,-N,1-K]});C.add(new Ye(S,f)),v>2040&&v<4080&&C.add(new Ye(cl(80,1,(x,B)=>{let P=v+x*1.5;return[rn(P)+B*18-9,Eh(P)-5*(1-dl(P)),-P,1]}),A));let D=[[],[],[],[],[]],w=ht(505,1130,v)*(1-ht(3740,4370,v));for(let x=0;x<45+w*208;x++){let B=v+120*bt(),P=bt()<.5?-1:1,N=bt()<w*.81,F=N?8.3+3.2*It(B*.036+P):8+9*xn(B*.04,P),G=P*(F+_h(bt(),1.65)*94),H=rn(B)+G,K=ti(H,B);if(B<45&&ei(G)<18||N&&xn(H*.036,B*.031)<.28)continue;let k=N?4.7+bt()*12:1.1+bt()*Or(8,ei(G)*.18),Z=N?ei(G)>34?2:x%2:3+x%2,j=new rt().makeRotationY(bt()*6.28),oe=N?k:k*(.55+bt()*.85);j.scale(new O(k,oe,k)).setPosition(H,K-(N?.15:.28)*oe,-B),D[Z].push(j),ei(G)<72&&_.push({x:H,s:B,y:K,h:N?oe:oe*.67,r:N?k*.108:k*.89,isTree:N})}D.forEach((x,B)=>{if(!x.length)return;let P=new xs(B<3?h[B]:b[B-3],B<3?u:d,x.length);P.userData.fir=h[B],x.forEach((N,F)=>P.setMatrixAt(F,N)),P.computeBoundingSphere(),C.add(P)})}let m=[];for(let v=0;v<2;v++){let C=cl(68,640,(S,D)=>{let w=(D/640-.5)*fl*2,x=580+v*450+S*10,B=0,P=2.7,N=1;for(let G=0;G<7;G++,N*=.55,P*=2.08)B+=N*(1-ei(xn(w*P+42*v,S*P*.0043)*2-1));let F=(B-1.15)*.3+.014+v*.115;return[It(w)*x,x*(F-19e-5*(68-S)**2),-Us(w)*x,.9]}),I=new Ye(C,f);I.frustumCulled=!1,m.push(I),i.add(I)}return _.sort((v,C)=>v.s-C.s),{obstacle:_,dispose(){o.dispose(),c.grain.value.dispose(),a.dispose();for(let v of h.concat(b))v.dispose()},draw(v,C,I,S,D,w){for(let P of m)P.position.copy(C.position);for(let{start:P,block:N}of p)if(N.visible=P+120>S-110&&P<S+930,!!N.visible)for(let F of N.children)F.isInstancedMesh&&(F.visible=P<S+500,F.material===u&&(F.geometry=P>S+180?h[2]:F.userData.fir));c.clock.value=D;let x=new O(C.position.x,C.position.y-9,-S-38);r.zoom=S<.05?12:1,S<.05&&x.copy(I.position),r.updateProjectionMatrix(),r.position.copy(x).add(new O(-170,170,-78)),r.lookAt(x),r.updateMatrixWorld(),c.lightVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let B=I.visible;I.visible=g.visible=!1;for(let P of m)P.visible=!1;i.overrideMaterial=a,v.setRenderTarget(o),v.render(i,r),i.overrideMaterial=null,B&&(I.visible=!0,I.layers.set(1),r.layers.set(1),v.autoClear=!1,v.render(i,r),v.autoClear=!0,r.layers.set(0),I.layers.set(0)),g.visible=!0,I.visible=B;for(let P of m)P.visible=!0;v.setRenderTarget(w),v.render(i,C)}}}var{sin:yn,cos:ks,abs:Ns,max:Qs,min:zs,PI:Hr,atan2:ul,exp:nm}=Math;var Mh=(...i)=>new O(...i),an=(i,e,t)=>i+(e-i)*t,im=(i,e,t,n)=>an(i,e,1-nm(-n*t)),Sh=()=>[240,660,978,1302,1638,2100,2454,2820,3108,3498,3846,4260].map((i,e)=>{let t=rn(i)+(e%4===1||e%4===2?5.2:-5.2);return{s:i,x:t,top:ti(t,i)+8.8}});function Bh(i,e,t,n,s,o,r,a,c,l){t.far=4200,t.near=.065;let f=xh(s);e.add(f);let d=new gt(2,2,{samples:r?0:2}),u=new Ai,A=new Zn(-1,1,1,-1,0,1),g={source:{value:d.texture},blur:{value:0},focus:{value:new We(.5,.5)}};u.add(new Ye(new Ht(2,2),new ut({uniforms:g,vertexShader:`
 varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 st;uniform sampler2D source;uniform float blur;uniform vec2 focus;
 void main(){
 vec2 ray=st-focus;
 float r=length(ray);
 float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 vec2 delta=ray*blur*smoothstep(.135,.64,r);
 vec3 col=texture2D(source,st).rgb;
 for(int i=0;i<10;i++)col+=texture2D(source,st-delta*((float(i)+seed)*.1)).rgb;
 col/=11.;col=(col-.47)*1.055+.47;
 col*=1.-.16*smoothstep(.33,.75,length(st-.5));
 gl_FragColor=vec4(col+.004*(seed-.5),1.);
 }`})));for(let m of[a,c])m.wrapS=m.wrapT=Vt,m.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),m.needsUpdate=!0;let _=Ch(e,a,c,l),p=o.map(({s:m,x:v,top:C})=>{let I=new Gt,S=new un({color:16737031}),D=new un({color:16775628});function w(x,B,P,N,F){let G=new Ye(new Yn(P,N,.14),F);G.position.set(x,B,0),I.add(G)}for(let x of[-1,1])w(x*3.72,-5,.21,12,S),w(x*3.72,-1,.25,1,D),w(x*4.49,.2,1.5,1.6,S),w(x*4.49,.2,1.53,.32,D);return w(0,.12,7.44,.24,S),I.position.set(v,C,-m),e.add(I),I});function h(m,v){n(v);let{width:C,height:I}=i.domElement;(d.width!==C||d.height!==I)&&d.setSize(C,I),p.forEach((ge,ke)=>ge.visible=o[ke].s>m.s-5&&o[ke].s<m.s+410);let S=!1,D=m.t,w=m.cam,x=t.aspect<1?1.3:1,B=m.t,P=0;f.material.uniforms.kit.value=m.kit;let N=f.material.uniforms,F=1-ht(.02,1.01,D),G=S||w!==0||D<2.18,H=w===2?1:0,K=an(m.pitch,Hr/2,F)-.15*yn(F*Hr);f.rotation.set(K,-m.yaw,-m.bank*.81+m.roll,"YXZ"),f.position.set(m.x,m.y,-m.s),f.visible=G,N.stand.value=F,N.clock.value=B,N.body.value.set(m.bank,m.flex,Lt((m.v-44)/34-m.flex*.56),m.hip),N.motion.value.set(m.rate*.41,m.v/70,m.yaw-m.look,0),N.joints.value.set(m.knee,m.bank-m.hip,m.fold,0),N.response.value.set(m.bank-m.hip,m.flex-m.knee,m.trail,0);let k=m.look,Z=k-(.37+P+.13*yn(.35*B))*F,j=an(H?2.25:3.98*x,3.78*x,F),oe=H?1.65*(1-F):.25*m.hip,ye=an(Lt(-m.pitch*j+(H?1.31:1.54),1.13,3.6),.41*x,F),be=Mh(m.x-yn(Z)*j+ks(Z)*oe,m.y+ye,-m.s+ks(Z)*j+yn(Z)*oe);m.cover&&(t.setViewOffset(5120,2560,-780,0,5120,2560),be.y-=.72),be.y=Qs(be.y,ti(be.x,-be.z)+.46);let we=w===0?ht(1.45,2.24,D):0,Be=Mh(m.x+.72*yn(k),m.y+.12+.72*yn(m.pitch),-m.s-.72*ks(k));t.position.copy(be).lerp(Be,we);let W=yn(B*4.2)*.002+yn(B*7.42)*.0016,J=m.pitch+.115+W+.042*m.flex,se=ul(m.y-be.y,Math.hypot(be.x-m.x,be.z+m.s))+.082*(1-F),pe=Z-ul(oe,j)-(t.aspect<1?0:.248)*F;t.rotation.set(an(se-.026*F,J,we),-an(pe,k,we),-m.tilt+we*m.roll,"YXZ");let ae=Lt((m.v-25)/46);t.fov=an(an(H?46:56,75+ae*10,we),47,F)+4*(m.thrust||0)*(1-F),t.updateProjectionMatrix(),we>.33&&(f.visible=!1),g.blur.value=(l?.0015+.0035*ae:.008+.012*ae+.009*m.near)*ht(.6,2.6,D)*(G?.48:1),g.focus.value.set(.5+m.bank*.045,.49+.055*m.flex),_.draw(i,t,f,m.s,B,d),i.setRenderTarget(null),i.render(u,A)}function b(){let m=new Set([d,a,c]);for(let v of[e,u])v.traverse(C=>{C.isInstancedMesh&&C.dispose(),C.geometry&&m.add(C.geometry),C.material&&m.add(C.material)});for(let v of m)v.dispose();_.dispose(),i.renderLists.dispose()}return{draw:h,dispose:b,obstacles:_.obstacle}}function Th(i,e,t=!0,n=1){let s=e?.s||0,o=rn(s),r=e?6.6:1.15;Object.assign(i,{x:o,y:ti(o,s)+r,h:r,s,opening:6,yaw:Vr(s),look:Vr(s),v:e?44:18,vy:e?-10.7:0,pitch:-.22,head:0,hip:0,flex:0,knee:0,rate:0,trail:0,fold:0,dive:0,dir:0,near:0,tilt:0,obs:0,tricks:0,cam:n,assist:t}),e&&Object.assign(i,e,{checkpoint:e})}function Rh(i,e,t,n,s,o,r){let a=(I,S,D)=>im(I,S,e,D);i.t+=e,i.head=a(i.head,t,13);let c=i.bank;if(i.bank=a(i.bank,t,5.6),i.rate=(i.bank-c)/e,i.hip=a(i.hip,i.bank,3.7),i.flex=a(i.flex,n,n===0?6.5:4.8),i.knee=a(i.knee,i.flex,3.2),i.dive=n<-.25?zs(2,i.dive-n*e):Qs(0,i.dive-3*e),i.dir&&(i.spin=zs(1,i.spin+e/1.16),i.fold=i.dir*yn(Hr*i.spin)**2,i.roll=-i.dir*2*Hr*ht(0,1,i.spin),i.spin>=1))if(i.roll=i.fold=i.dir=0,i.tricks++,!i.scored&&o[i.index]){let I=i.h<4?240:100;i.scored=!0,i.points+=I,r.notify((I===240?"\u4F4E\u7A7A\u6EDA\u8F6C":"\u6EDA\u8F6C")+"  +"+I)}else o[i.index]&&r.notify("\u6BCF\u6BB5\u53EA\u8BA1\u4E00\u6B21\u6EDA\u8F6C");i.trail=a(i.trail,i.fold,5);let l=i.x-rn(i.s),f=Lt(l*.014,-.33,.33)*(1-.52*Ns(i.bank)),d=Vr(i.s+i.v*.15)+i.bank*.295-f-Lt((Ns(l)-14)*.022,0,.28)*Math.sign(l);i.yaw=i.assist?a(i.yaw,d,4.4):Lt(i.yaw+e*(.64*i.bank-.26*i.yaw),-1.12,1.12);let u=Lt(i.v*.42,11,29),A=ti(i.x+u*Math.tan(i.yaw),i.s+u)-ti(i.x,i.s),g=i.assist?Lt(A/u,-.46,.12)*i.v*ks(i.yaw)+Lt((6.35-i.h)*1.6,-7,9):-.249*i.v,_=i.flex*(i.flex>0?15:7.5+8*ht(.5,1.3,i.dive))*(.58+.42*i.v/64);i.vy=a(i.vy,an(4,g+_-2.8*Ns(i.fold)-.95*i.bank*i.bank,ht(.05,1.3,i.t)),4.3),i.v=Lt(i.v+e*(6.7+12*i.thrust-.4326*i.vy-.0035*i.v*i.v-6.5*Qs(0,i.flex)-2.5*i.bank*i.bank),17,Math.max(83+12*i.thrust,i.v-e*8));let p=i.x,h=i.y,b=i.s;if(i.x+=yn(i.yaw)*i.v*e,i.s+=ks(i.yaw)*i.v*e,i.y+=i.vy*e,i.h=i.y-ti(i.x,i.s),i.pitch=a(i.pitch,ul(i.vy,i.v),5.6),i.look=a(i.look,i.yaw+.066*i.head,6.4),i.tilt=a(i.tilt,i.bank*.24+.055*(i.bank-i.hip),4.6),i.h<.39)return r.crash("\u64E6\u5230\u96EA\u5761");for(;s[i.obs]?.s<i.s-14;)i.obs++;let m=10;for(let I=i.obs;s[I]?.s<i.s+14;I++){let S=s[I],D=(i.y-S.y)/S.h;if(D>=1.05||D<=-.46)continue;let w=S.r*(S.isTree?Qs(.12,1-D):Math.sqrt(Qs(0,1-D*D*.93))),x=Math.hypot(S.x-i.x,S.s-i.s)-w;if(x<.51)return r.crash(S.isTree?"\u78B0\u5230\u6811\u679D":"\u78B0\u5230\u5CA9\u58C1");m=zs(m,x)}let v=zs(m,i.h);i.near=a(i.near,1-ht(.8,4.7,v),8),i.chain=Lt(i.chain+(v<4?e:-e*2),0,8),i.points+=(i.s-b)*i.near*(1+i.chain/4)*(m<3?2:1),i.warning=i.t>1.6&&zs(i.h,i.h+i.vy*u/i.v-A)<1.65?"\u62C9\u8D77 \u2191":Ns(l)>12?l<0?"\u5411\u53F3\u56DE\u5230\u8C37\u5E95 \u2192":"\u2190 \u5411\u5DE6\u56DE\u5230\u8C37\u5E95":"";let C=o[i.index];if(C&&i.s>=C.s){let I=Lt((C.s-b)/(i.s-b)),S=Ns(an(p,i.x,I)-C.x);S<=3.65&&an(h,i.y,I)<=C.top?(i.hit++,i.points+=500,r.notify("\u7A7F\u95E8  +500"),r.gate()):r.notify(S>3.65?"\u9519\u8FC7\u65D7\u95E8":"\u98DE\u5F97\u592A\u9AD8\uFF0C\u538B\u4F4E\u7A7F\u95E8"),i.index++,i.scored=!1}if(i.index&&i.index%2===0){let I=o[i.index-1].s+72;if(b<I&&i.s>=I&&i.hit+o.length-i.index>=3){let{t:S,points:D,index:w,hit:x,tricks:B,scored:P}=i;i.checkpoint={s:I,t:S,points:D,index:w,hit:x,tricks:B,scored:P},r.notify("\u5DF2\u901A\u8FC7\u68C0\u67E5\u70B9")}}i.s>=Gr&&(i.s=Gr,i.earned=i.hit<3?0:1+ +(i.points>=6e3)+ +(i.hit>=8),r.finish(i.hit>=3?"\u98DE\u8D8A\u96EA\u810A":"\u65D7\u95E8\u4E0D\u8DB3"))}function Dh(i,e,t){let n=t==="ultra",s=Math.min(8192,i.capabilities.maxTextureSize,i.getContext().getParameter(i.getContext().MAX_RENDERBUFFER_SIZE)),o=t==="hd"||n,r=o||t==="native",a=t==="fast",c=a?[.54,.78,1,1.35]:[.82,1.12,1.55,2.05,2.75,3.6,4.8,6.4,8.4,11.52],l=a?2:3,f=0,d=0,u=0,A=0,g=6;return _=>{let p=innerWidth,h=innerHeight,b=devicePixelRatio||1;if(!(p&&h))return;let m=_-A;if(A=_,!r&&m>0&&m<650){if(g)g--;else if(f+=Math.min(100,m),d++,d>=24||d>=8&&f/d>46){let D=f/d,w=l;D>(a?23:30)?(l=Math.max(0,l-(D>48?2:1)),u=0):D<18.5&&++u>=5?(l=Math.min(c.length-1,l+1),u=0):D>=18.5&&(u=0),l!==w&&(g=6),f=d=0}}let v=n?Math.max(b,Math.sqrt(3840*2160/(p*h))):r?b:Math.min(b,Math.sqrt(c[l]*1e6/(p*h))),C=Math.min(v,s/Math.max(p,h),Math.sqrt(16e6/(p*h))),I=Math.max(1,Math.round(p*C)),S=Math.max(1,Math.round(h*C));(i.domElement.width!==I||i.domElement.height!==S)&&i.setSize(I,S,!1),e.aspect=p/h}}function ni(i,e=!1){let t=$n(i,0),n=$n(i,4);if(8+32*t+4*n>i.length)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");let s=e?new Is:new wt,o=new mi(new Float32Array(i.buffer,8,t*8),8);for(let[r,a,c]of[["position",3,0],["kind",1,3],["tint",4,4]])s.setAttribute(r,new gi(o,a,c));return s.setIndex(new mt(new Uint32Array(i.buffer,8+t*32,n),1)),s}function Ph(i,e){let t=ni(i),n=ni(e).getAttribute("position");if(t.getAttribute("position").count!==n.count)throw Error("\u7AD9\u59FF\u9876\u70B9\u4E0D\u5339\u914D");return t.setAttribute("stance",n),t}var _n,Lh;window.openWorld=async(i,e,t,n,s,o,r,a="hd",c,l)=>{let f=a==="ultra",d=a==="native",u=a==="fast",A=t%6,g=async R=>lh(R.endsWith("Glass")?new Uint8Array(await(await Vs(e[R])).arrayBuffer()):c(R)),_=new Ai,p=new St(61,1,.08,1900);if(_n&&Lh!==d){let R=i.cloneNode(!1);for(let Q of["onpointerdown","onpointermove","onlostpointercapture"])R[Q]=i[Q];i.replaceWith(R),i=R,_n.dispose(),_n.forceContextLoss(),_n=null}_n||(_n=new Rr({canvas:i,antialias:d,powerPreference:"high-performance"})),Lh=d;let h=Dh(_n,p,a);async function b(R,Q){let Y=await Vs(R,Q),V=URL.createObjectURL(Y);try{let le=new Image;return await new Promise((ee,Ae)=>{le.onload=ee,le.onerror=()=>Ae(Error("\u7EB9\u7406\u65E0\u6CD5\u89E3\u7801")),le.src=V}),le}finally{URL.revokeObjectURL(V)}}let m=async R=>new Bt(await b(R,"high")),v=R=>m("media/"+R+"-base.webp");function C(R,Q){if(!R||!(f||a==="hd"))return;let Y=!1;R.addEventListener("dispose",()=>{Y=!0}),setTimeout(async()=>{if(!Y)try{let V=await b(e[Q],"low");Y||(R.dispose(),R.image=V,R.needsUpdate=!0)}catch{console.warn("\u4FDD\u7559\u57FA\u7840\u6750\u8D28",Q)}},Q==="frost"?700:450)}l("\u6B63\u5728\u51C6\u5907\u7FFC\u88C5\u548C\u5730\u8C8C");let I=t===50?Promise.all([v("relief"),v("frost")]):Promise.all([m(e.Cliff),m(e.Stone),f||a==="hd"?v("relief"):null]),S=ol.init(),D=S.then(()=>Promise.all([g("Flyer"),g("Stance")])).then(R=>Ph(...R)),w=A===4?S.then(()=>g(t+"Glass")).then(R=>new Float32Array(R.buffer)):null;if(t===50){let[R,[Q,Y]]=await Promise.all([D,I]);return C(Q,"relief"),C(Y,"frost"),l("\u6B63\u5728\u751F\u6210\u96EA\u9053"),Bh(_n,_,p,h,R,s,u,Q,Y,f)}let[x,[B,P,N],F,G]=await Promise.all([D,I,w,Vs("valley.js?v=flight2","high")]);l("\u6B63\u5728\u751F\u6210\u5CE1\u8C37\u548C\u822A\u7EBF");let H=new Float32Array(ll[t].slice(0,4)),K=R=>H[0]*Math.sin(H[1]*R)+H[2]*(Math.sin(H[3]*R+.72)-Math.sin(.72)),k=R=>Math.atan((K(R+24)-K(R))/24),Z=(R,Q,Y,V)=>R.position.set(K(Q)+Y,V-94-.105*Q,-Q),j=Ah(_n,_,p,B,P,H,t,o,n,F,a,N),{m:oe,material:ye}=j,be=ye(),we=be,Be=be;function W(R,Q){let Y=new Ye(R,Q);return Y.frustumCulled=!1,_.add(Y),Y}let J=await vh(t,r,u,F,_,W,be,j,async R=>ni(await g(R),!0),f,G);C(N,"relief");let{stream:se,ranges:pe,small:ae,stopWorker:ge}=J;Object.assign(n,J.scenery);let ke=W(ni(J.Deck),be),T=W(x,Be),Ge=W(ni(J.Landmarks),[be]);function De(R){let Q=Ge.geometry,Y=n.sections;Q.clearGroups();for(let[V,[le,ee]]of Y.entries()){if(le<R-240||le>R+1740)continue;let Ae=Y[V+1]?.[1]??Q.index.count,me=Q.groups[Q.groups.length-1];me&&me.start+me.count===ee?me.count=Ae-me.start:Ae>ee&&Q.addGroup(ee,Ae-ee,0)}}let Me=[];if(A!==4){let R=ni(await g("Patrol"));(A===0?[1250,1560,1990,4840,5340,6450,8120,8440,9060,9320,11780,12230,12740,13600,14420]:[535,1240,1800,2560,2980,3840]).forEach((Y,V)=>{let le=W(R,be);le.userData={post:Y,side:(V%2?1:-1)*(A===0?4.3:10),wake:1},Me.push(le)})}let ve;if(A===3){let R=ni(await g("Ferry"));for(let Q of s)if(Q.action){let Y=W(R,be);Z(Y,Q.s,0,.15),Y.rotation.set(-.105,-k(Q.s),0,"YXZ"),Y.userData={post:Q.s,side:0,wake:-2.3},Me.push(Y)}ve=W(ni(await g("Parcel")),be)}let Ze=[],_e=Ph(await g("TeamFar"),await g("TeamStanceFar"));for(let R=0;R<(A===2?10:1);R++){let Q=W(_e,ye(R+2));Q.userData.far=_e,Ze.push(Q)}let Ue=ch(_,s,A,r,Z,k),dt=-1/0;function at(R,Q){h(Q);let Y=gh(R,K,k,A,p,T,Ze,oe);if(ke.visible=R.opening<6,!d)for(let V of Ze)V.userData.inFrame=V.visible,V.userData.mainGeometry=V.position.distanceToSquared(p.position)<49?V.geometry:_e;se(Y,p),Math.abs(Y-dt)>20&&(dt=Y,De(Y));for(let V of Me){let{post:le,side:ee,wake:Ae}=V.userData;if(V.visible=le>Y-235&&le<Y+440,!V.visible)continue;let me=le+(Ae>0?Math.min(190,(Y-le+440)*.138):0);Z(V,me,ee,.13+.084*Math.sin(2.13*R.t)),V.rotation.set(-.1,-k(me),.03*Math.sin(R.t*2.6+le),"YXZ")}if(ve&&(ve.visible=!!R.drop&&R.t-R.drop.time<1.7,ve.visible)){let V=(R.t-R.drop.time)/1.7;Z(ve,R.drop.s+18*Math.sin(Math.PI*V),R.drop.x*(1-V),R.drop.h*(1-V*V)),ve.rotation.y=R.t}R.opening>=6&&Ue.update(R),j.render(Y,Me,Ue.group,null,V=>{let le=V!==0&&!d;if(pe(Y,le?V===2?8:10:f||d?18:u?10:14,V),!d){for(let ee of ae)ee.visible=!le&&ee.geometry.instanceCount>0;T.visible=(R.opening<6||!R.first)&&(!le||V===1&&R.h<40);for(let ee of Ze)ee.visible=ee.userData.inFrame&&!le,ee.geometry=ee.userData.mainGeometry}})}function M(R){if(R.h<1)return!0;let Q=K(R.s)+R.x,Y=R.h-94;return Math.abs(R.x)>12&&J.blocked(R.s,Q,Y)?!0:A!==4&&n.boxes.some(([V,le,ee,Ae,me,ne])=>Math.abs(R.s-ee)<ne&&Math.abs(Q-V)<Ae&&Math.abs(Y-.105*R.s-le)<me)}function y(){ge();let R=new Set([_e,be,B,P]);_.traverse(Q=>{Q.isMesh&&(R.add(Q.geometry),Array.isArray(Q.material)||R.add(Q.material))});for(let Q of R)Q.dispose();j.dispose(),_n.renderLists.dispose()}return{draw:at,blocked:M,dispose:y}};window.flightRuntime={course:Sh,startRidge:Th,advance:Rh};})();
