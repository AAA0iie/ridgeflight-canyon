(()=>{function qr(i,e){let t=URL.createObjectURL(new Blob([i],{type:"text/javascript"})),n;try{n=new Worker(t)}finally{URL.revokeObjectURL(t)}let s=new Set([-1,0,1,2]),o={job:n,pending:s,queue:[]};n.onerror=r=>{o.error=Error(r.message||"\u65E0\u6CD5\u751F\u6210\u822A\u7EBF"),n.terminate()},n.onmessage=r=>o.queue.push(r.data),n.postMessage(e);for(let r of s)n.postMessage({index:r});return o}var Gh=i=>new Promise(e=>setTimeout(e,i)),Vh=new Map;async function _l(i,e="auto"){for(let t=0;t<3;t++){let n=new AbortController,s,o=r=>{clearTimeout(s),s=setTimeout(()=>n.abort(),r)};o(e==="low"?45e3:2e4+t*8e3);try{let r=await fetch(i,{signal:n.signal,cache:t?"reload":"force-cache",priority:e});if(!r.ok||r.headers.get("content-type")?.includes("text/html"))throw Error("HTTP "+r.status);if(!r.body?.getReader||e==="low")return await r.blob();let a=r.body.getReader(),c=[],l={bytes:0,size:Number(r.headers.get("content-length"))||0};for(Vh.set(i,l);;){let{done:f,value:d}=await a.read();if(f)break;l.bytes+=d.byteLength,c.push(d),o(18e3+t*5e3)}return l.size=l.bytes,new Blob(c,{type:r.headers.get("content-type")||""})}catch{if(t===2)throw Error("\u7F51\u7EDC\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002");await Gh(250*(t+1))}finally{clearTimeout(s)}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ol=0,_a=1,Gl=2;var wa=1,Vl=2,pn=3,Bn=0,Et=1,vt=2,Dn=0,ci=1,Ea=2,ba=3,Ia=4,Hl=5,qn=100,Wl=101,ql=102,Xl=103,Yl=104,Jl=200,Kl=201,Zl=202,jl=203,co=204,ho=205,$l=206,ec=207,tc=208,nc=209,ic=210,sc=211,oc=212,rc=213,ac=214,Fo=0,Uo=1,No=2,hi=3,zo=4,ko=5,Qo=6,Oo=7,Ca=0,lc=1,cc=2,Ln=0,hc=1,fc=2,dc=3,uc=4,pc=5,Ac=6,mc=7;var Ma=300,yi=301,_i=302,Go=303,Vo=304,Cs=306,Vt=1e3,Hn=1001,fo=1002,Ut=1003,gc=1004;var Ms=1005;var Lt=1006,Ho=1007;var An=1008,Sa=1008,mn=1009,Ba=1010,Ta=1011,Ji=1012,Wo=1013,gn=1014,qt=1015,Ki=1016,qo=1017,Xo=1018,Zi=1020,Ra=35902,Da=35899,La=1021,Pa=1022,Zt=1023,Hi=1026,ji=1027,Yo=1028,Jo=1029,Ss=1030,Ko=1031;var Zo=1033,Bs=33776,Ts=33777,Rs=33778,Ds=33779,jo=35840,$o=35841,er=35842,tr=35843,nr=36196,ir=37492,sr=37496,or=37808,rr=37809,ar=37810,lr=37811,cr=37812,hr=37813,fr=37814,dr=37815,ur=37816,pr=37817,Ar=37818,mr=37819,gr=37820,vr=37821,xr=36492,yr=36494,_r=36495,wr=36283,Er=36284,br=36285,Ir=36286;var hs=2300,uo=2301,lo=2302,ma=2400,ga=2401,va=2402;var vc=3200,xc=3201;var yc=0,_c=1,Pn="",Ot="srgb",fi="srgb-linear",fs="linear",Ze="srgb";var li=7680;var xa=519,wc=512,Ec=513,bc=514,Ls=515,Ic=516,Cc=517,Mc=518,Sc=519,po=35044,Fa=35048;var wi="300 es",nn=2e3,ds=2001;var Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xr=Math.PI/180,Ao=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Hh(i,e){return(i%e+e)%e}function Yr(i,e,t){return(1-t)*i+t*e}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],u=o[r+0],A=o[r+1],v=o[r+2],_=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=A,e[t+2]=v,e[t+3]=_;return}if(d!==_||c!==u||l!==A||f!==v){let p=1-a,h=c*u+l*A+f*v+d*_,I=h>=0?1:-1,g=1-h*h;if(g>Number.EPSILON){let M=Math.sqrt(g),C=Math.atan2(M,h*I);p=Math.sin(p*C)/M,a=Math.sin(a*C)/M}let x=a*I;if(c=c*p+u*x,l=l*p+A*x,f=f*p+v*x,d=d*p+_*x,p===1-a){let M=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=M,l*=M,f*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=o[r],u=o[r+1],A=o[r+2],v=o[r+3];return e[t]=a*v+f*d+c*A-l*u,e[t+1]=c*v+f*u+l*d-a*A,e[t+2]=l*v+f*A+a*u-c*d,e[t+3]=f*v-a*d-c*u-l*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),d=a(o/2),u=c(n/2),A=c(s/2),v=c(o/2);switch(r){case"XYZ":this._x=u*f*d+l*A*v,this._y=l*A*d-u*f*v,this._z=l*f*v+u*A*d,this._w=l*f*d-u*A*v;break;case"YXZ":this._x=u*f*d+l*A*v,this._y=l*A*d-u*f*v,this._z=l*f*v-u*A*d,this._w=l*f*d+u*A*v;break;case"ZXY":this._x=u*f*d-l*A*v,this._y=l*A*d+u*f*v,this._z=l*f*v+u*A*d,this._w=l*f*d-u*A*v;break;case"ZYX":this._x=u*f*d-l*A*v,this._y=l*A*d+u*f*v,this._z=l*f*v-u*A*d,this._w=l*f*d+u*A*v;break;case"YZX":this._x=u*f*d+l*A*v,this._y=l*A*d+u*f*v,this._z=l*f*v-u*A*d,this._w=l*f*d-u*A*v;break;case"XZY":this._x=u*f*d-l*A*v,this._y=l*A*d-u*f*v,this._z=l*f*v+u*A*d,this._w=l*f*d+u*A*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=n+a+d;if(u>0){let A=.5/Math.sqrt(u+1);this._w=.25/A,this._x=(f-c)*A,this._y=(o-l)*A,this._z=(r-s)*A}else if(n>a&&n>d){let A=2*Math.sqrt(1+n-a-d);this._w=(f-c)/A,this._x=.25*A,this._y=(s+r)/A,this._z=(o+l)/A}else if(a>d){let A=2*Math.sqrt(1+a-n-d);this._w=(o-l)/A,this._x=(s+r)/A,this._y=.25*A,this._z=(c+f)/A}else{let A=2*Math.sqrt(1+d-n-a);this._w=(r-s)/A,this._x=(o+l)/A,this._y=(c+f)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+r*a+s*l-o*c,this._y=s*f+r*c+o*a-n*l,this._z=o*f+r*l+n*c-s*a,this._w=r*f-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let A=1-t;return this._w=A*r+t*this._w,this._x=A*n+t*this._x,this._y=A*s+t*this._y,this._z=A*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),d=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),f=2*(a*t-o*s),d=2*(o*n-r*t);return this.x=t+c*l+r*d-a*f,this.y=n+c*f+a*l-o*d,this.z=s+c*d+o*f-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jr=new O,wl=new sn,ze=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=o,f[5]=c,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],u=n[2],A=n[5],v=n[8],_=s[0],p=s[3],h=s[6],I=s[1],g=s[4],x=s[7],M=s[2],C=s[5],S=s[8];return o[0]=r*_+a*I+c*M,o[3]=r*p+a*g+c*C,o[6]=r*h+a*x+c*S,o[1]=l*_+f*I+d*M,o[4]=l*p+f*g+d*C,o[7]=l*h+f*x+d*S,o[2]=u*_+A*I+v*M,o[5]=u*p+A*g+v*C,o[8]=u*h+A*x+v*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*r*f-t*a*l-n*o*f+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=f*r-a*l,u=a*c-f*o,A=l*o-r*c,v=t*d+n*u+s*A;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=d*_,e[1]=(s*l-f*n)*_,e[2]=(a*n-s*r)*_,e[3]=u*_,e[4]=(f*t-s*c)*_,e[5]=(s*o-a*t)*_,e[6]=A*_,e[7]=(n*c-l*t)*_,e[8]=(r*t-n*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kr=new ze;function Ua(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bc(){let i=us("canvas");return i.style.display="block",i}var El={};function Wi(i){i in El||(El[i]=!0,console.warn(i))}function Tc(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var bl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wh(){let i={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ze&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ze&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Wi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Wi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fi]:{primaries:e,whitePoint:n,transfer:fs,toXYZ:bl,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:bl,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var qe=Wh();function Sn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ti,mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ti===void 0&&(Ti=us("canvas")),Ti.width=e.width,Ti.height=e.height;let s=Ti.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Sn(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sn(t[n]/255)*255):t[n]=Sn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qh=0,qi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Zr(s[r].image)):o.push(Zr(s[r]))}else o=Zr(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function Zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xh=0,jr=new O,Bt=class i extends Tn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,o=Lt,r=An,a=Zt,c=mn,l=i.DEFAULT_ANISOTROPY,f=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Wn(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ma)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Ma;Bt.DEFAULT_ANISOTROPY=1;var et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],A=c[5],v=c[9],_=c[2],p=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+_)<.1&&Math.abs(v+p)<.1&&Math.abs(l+A+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,x=(A+1)/2,M=(h+1)/2,C=(f+u)/4,S=(d+_)/4,R=(v+p)/4;return g>x&&g>M?g<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(g),s=C/n,o=S/n):x>M?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=C/s,o=R/s):M<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(M),n=S/o,s=R/o),this.set(n,s,o,t),this}let I=Math.sqrt((p-v)*(p-v)+(d-_)*(d-_)+(u-f)*(u-f));return Math.abs(I)<.001&&(I=1),this.x=(p-v)/I,this.y=(d-_)/I,this.z=(u-f)/I,this.w=Math.acos((l+A+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let s={width:e,height:t,depth:n.depth},o=new Bt(s);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gt=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,$t):$t.fromBufferAttribute(o,r),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Hs.subVectors(this.max,ss),Ri.subVectors(e.a,ss),Di.subVectors(e.b,ss),Li.subVectors(e.c,ss),Nn.subVectors(Di,Ri),zn.subVectors(Li,Di),si.subVectors(Ri,Li);let t=[0,-Nn.z,Nn.y,0,-zn.z,zn.y,0,-si.z,si.y,Nn.z,0,-Nn.x,zn.z,0,-zn.x,si.z,0,-si.x,-Nn.y,Nn.x,0,-zn.y,zn.x,0,-si.y,si.x,0];return!$r(t,Ri,Di,Li,Hs)||(t=[1,0,0,0,1,0,0,0,1],!$r(t,Ri,Di,Li,Hs))?!1:(Ws.crossVectors(Nn,zn),t=[Ws.x,Ws.y,Ws.z],$r(t,Ri,Di,Li,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},En=[new O,new O,new O,new O,new O,new O,new O,new O],$t=new O,Vs=new fn,Ri=new O,Di=new O,Li=new O,Nn=new O,zn=new O,si=new O,ss=new O,Hs=new O,Ws=new O,oi=new O;function $r(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){oi.fromArray(i,o);let a=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),c=e.dot(oi),l=t.dot(oi),f=n.dot(oi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Yh=new fn,os=new O,ea=new O,Xn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yh.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ea)),this.expandByPoint(os.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bn=new O,ta=new O,qs=new O,kn=new O,na=new O,Xs=new O,ia=new O,xo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ta.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(ta);let o=e.distanceTo(t)*.5,r=-this.direction.dot(qs),a=kn.dot(this.direction),c=-kn.dot(qs),l=kn.lengthSq(),f=Math.abs(1-r*r),d,u,A,v;if(f>0)if(d=r*c-a,u=r*a-c,v=o*f,d>=0)if(u>=-v)if(u<=v){let _=1/f;d*=_,u*=_,A=d*(d+r*u+2*a)+u*(r*d+u+2*c)+l}else u=o,d=Math.max(0,-(r*u+a)),A=-d*d+u*(u+2*c)+l;else u=-o,d=Math.max(0,-(r*u+a)),A=-d*d+u*(u+2*c)+l;else u<=-v?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-c),o),A=-d*d+u*(u+2*c)+l):u<=v?(d=0,u=Math.min(Math.max(-o,-c),o),A=u*(u+2*c)+l):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-c),o),A=-d*d+u*(u+2*c)+l);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),A=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ta).addScaledVector(qs,u),A}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(o=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(o=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,s,o){na.subVectors(t,e),Xs.subVectors(n,e),ia.crossVectors(na,Xs);let r=this.direction.dot(ia),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;kn.subVectors(this.origin,e);let c=a*this.direction.dot(Xs.crossVectors(kn,Xs));if(c<0)return null;let l=a*this.direction.dot(na.cross(kn));if(l<0||c+l>r)return null;let f=-a*kn.dot(ia);return f<0?null:this.at(f/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,s,o,r,a,c,l,f,d,u,A,v,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,f,d,u,A,v,_,p)}set(e,t,n,s,o,r,a,c,l,f,d,u,A,v,_,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=A,h[7]=v,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),o=1/Pi.setFromMatrixColumn(e,1).length(),r=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let u=r*f,A=r*d,v=a*f,_=a*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=A+v*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=v+A*l,t[10]=r*c}else if(e.order==="YXZ"){let u=c*f,A=c*d,v=l*f,_=l*d;t[0]=u+_*a,t[4]=v*a-A,t[8]=r*l,t[1]=r*d,t[5]=r*f,t[9]=-a,t[2]=A*a-v,t[6]=_+u*a,t[10]=r*c}else if(e.order==="ZXY"){let u=c*f,A=c*d,v=l*f,_=l*d;t[0]=u-_*a,t[4]=-r*d,t[8]=v+A*a,t[1]=A+v*a,t[5]=r*f,t[9]=_-u*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let u=r*f,A=r*d,v=a*f,_=a*d;t[0]=c*f,t[4]=v*l-A,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=A*l-v,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let u=r*c,A=r*l,v=a*c,_=a*l;t[0]=c*f,t[4]=_-u*d,t[8]=v*d+A,t[1]=d,t[5]=r*f,t[9]=-a*f,t[2]=-l*f,t[6]=A*d+v,t[10]=u-_*d}else if(e.order==="XZY"){let u=r*c,A=r*l,v=a*c,_=a*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+_,t[5]=r*f,t[9]=A*d-v,t[2]=v*d-A,t[6]=a*f,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jh,e,Kh)}lookAt(e,t,n){let s=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Qn.crossVectors(n,kt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Qn.crossVectors(n,kt)),Qn.normalize(),Ys.crossVectors(kt,Qn),s[0]=Qn.x,s[4]=Ys.x,s[8]=kt.x,s[1]=Qn.y,s[5]=Ys.y,s[9]=kt.y,s[2]=Qn.z,s[6]=Ys.z,s[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],u=n[9],A=n[13],v=n[2],_=n[6],p=n[10],h=n[14],I=n[3],g=n[7],x=n[11],M=n[15],C=s[0],S=s[4],R=s[8],E=s[12],y=s[1],B=s[5],D=s[9],F=s[13],G=s[2],N=s[6],k=s[10],K=s[14],Q=s[3],$=s[7],Z=s[11],ie=s[15];return o[0]=r*C+a*y+c*G+l*Q,o[4]=r*S+a*B+c*N+l*$,o[8]=r*R+a*D+c*k+l*Z,o[12]=r*E+a*F+c*K+l*ie,o[1]=f*C+d*y+u*G+A*Q,o[5]=f*S+d*B+u*N+A*$,o[9]=f*R+d*D+u*k+A*Z,o[13]=f*E+d*F+u*K+A*ie,o[2]=v*C+_*y+p*G+h*Q,o[6]=v*S+_*B+p*N+h*$,o[10]=v*R+_*D+p*k+h*Z,o[14]=v*E+_*F+p*K+h*ie,o[3]=I*C+g*y+x*G+M*Q,o[7]=I*S+g*B+x*N+M*$,o[11]=I*R+g*D+x*k+M*Z,o[15]=I*E+g*F+x*K+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],A=e[14],v=e[3],_=e[7],p=e[11],h=e[15];return v*(+o*c*d-s*l*d-o*a*u+n*l*u+s*a*A-n*c*A)+_*(+t*c*A-t*l*u+o*r*u-s*r*A+s*l*f-o*c*f)+p*(+t*l*d-t*a*A-o*r*d+n*r*A+o*a*f-n*l*f)+h*(-s*a*f-t*c*d+t*a*u+s*r*d-n*r*u+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],A=e[11],v=e[12],_=e[13],p=e[14],h=e[15],I=d*p*l-_*u*l+_*c*A-a*p*A-d*c*h+a*u*h,g=v*u*l-f*p*l-v*c*A+r*p*A+f*c*h-r*u*h,x=f*_*l-v*d*l+v*a*A-r*_*A-f*a*h+r*d*h,M=v*d*c-f*_*c-v*a*u+r*_*u+f*a*p-r*d*p,C=t*I+n*g+s*x+o*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/C;return e[0]=I*S,e[1]=(_*u*o-d*p*o-_*s*A+n*p*A+d*s*h-n*u*h)*S,e[2]=(a*p*o-_*c*o+_*s*l-n*p*l-a*s*h+n*c*h)*S,e[3]=(d*c*o-a*u*o-d*s*l+n*u*l+a*s*A-n*c*A)*S,e[4]=g*S,e[5]=(f*p*o-v*u*o+v*s*A-t*p*A-f*s*h+t*u*h)*S,e[6]=(v*c*o-r*p*o-v*s*l+t*p*l+r*s*h-t*c*h)*S,e[7]=(r*u*o-f*c*o+f*s*l-t*u*l-r*s*A+t*c*A)*S,e[8]=x*S,e[9]=(v*d*o-f*_*o-v*n*A+t*_*A+f*n*h-t*d*h)*S,e[10]=(r*_*o-v*a*o+v*n*l-t*_*l-r*n*h+t*a*h)*S,e[11]=(f*a*o-r*d*o-f*n*l+t*d*l+r*n*A-t*a*A)*S,e[12]=M*S,e[13]=(f*_*s-v*d*s+v*n*u-t*_*u-f*n*p+t*d*p)*S,e[14]=(v*a*s-r*_*s-v*n*c+t*_*c+r*n*p-t*a*p)*S,e[15]=(r*d*s-f*a*s+f*n*c-t*d*c-r*n*u+t*a*u)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,f=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*r,0,l*c-s*a,f*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,f=r+r,d=a+a,u=o*l,A=o*f,v=o*d,_=r*f,p=r*d,h=a*d,I=c*l,g=c*f,x=c*d,M=n.x,C=n.y,S=n.z;return s[0]=(1-(_+h))*M,s[1]=(A+x)*M,s[2]=(v-g)*M,s[3]=0,s[4]=(A-x)*C,s[5]=(1-(u+h))*C,s[6]=(p+I)*C,s[7]=0,s[8]=(v+g)*S,s[9]=(p-I)*S,s[10]=(1-(u+_))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=Pi.set(s[0],s[1],s[2]).length(),r=Pi.set(s[4],s[5],s[6]).length(),a=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);let l=1/o,f=1/r,d=1/a;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=f,en.elements[5]*=f,en.elements[6]*=f,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,t.setFromRotationMatrix(en),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=nn,c=!1){let l=this.elements,f=2*o/(t-e),d=2*o/(n-s),u=(t+e)/(t-e),A=(n+s)/(n-s),v,_;if(c)v=o/(r-o),_=r*o/(r-o);else if(a===nn)v=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===ds)v=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=A,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=nn,c=!1){let l=this.elements,f=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),A=-(n+s)/(n-s),v,_;if(c)v=1/(r-o),_=r/(r-o);else if(a===nn)v=-2/(r-o),_=-(r+o)/(r-o);else if(a===ds)v=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=A,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pi=new O,en=new rt,Jh=new O(0,0,0),Kh=new O(1,1,1),Qn=new O,Ys=new O,kt=new O,Cl=new rt,Ml=new sn,dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],A=s[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,A),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,A),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,A),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-He(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,A),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zh=0,Sl=new O,Fi=new sn,In=new rt,Js=new O,rs=new O,jh=new O,$h=new sn,Bl=new O(1,0,0),Tl=new O(0,1,0),Rl=new O(0,0,1),Dl={type:"added"},ef={type:"removed"},Ui={type:"childadded",child:null},sa={type:"childremoved",child:null},Kt=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new dn,n=new sn,s=new O(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ze}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Bl,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return Sl.copy(e).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bl,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Js.copy(e):Js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(rs,Js,this.up):In.lookAt(Js,rs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(In),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,jh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,$h,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),f=r(e.images),d=r(e.shapes),u=r(e.skeletons),A=r(e.animations),v=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),A.length>0&&(n.animations=A),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new O(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new O,Cn=new O,oa=new O,Mn=new O,Ni=new O,zi=new O,Ll=new O,ra=new O,aa=new O,la=new O,ca=new et,ha=new et,fa=new et,Vn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){tn.subVectors(s,t),Cn.subVectors(n,t),oa.subVectors(e,t);let r=tn.dot(tn),a=tn.dot(Cn),c=tn.dot(oa),l=Cn.dot(Cn),f=Cn.dot(oa),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;let u=1/d,A=(l*c-a*f)*u,v=(r*f-a*c)*u;return o.set(1-A-v,v,A)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Mn.x),c.addScaledVector(r,Mn.y),c.addScaledVector(a,Mn.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return ca.setScalar(0),ha.setScalar(0),fa.setScalar(0),ca.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ca,o.x),r.addScaledVector(ha,o.y),r.addScaledVector(fa,o.z),r}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),Cn.subVectors(e,t),tn.cross(Cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),tn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;Ni.subVectors(s,n),zi.subVectors(o,n),ra.subVectors(e,n);let c=Ni.dot(ra),l=zi.dot(ra);if(c<=0&&l<=0)return t.copy(n);aa.subVectors(e,s);let f=Ni.dot(aa),d=zi.dot(aa);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return r=c/(c-f),t.copy(n).addScaledVector(Ni,r);la.subVectors(e,o);let A=Ni.dot(la),v=zi.dot(la);if(v>=0&&A<=v)return t.copy(o);let _=A*l-c*v;if(_<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(zi,a);let p=f*v-A*d;if(p<=0&&d-f>=0&&A-v>=0)return Ll.subVectors(o,s),a=(d-f)/(d-f+(A-v)),t.copy(s).addScaledVector(Ll,a);let h=1/(p+_+u);return r=_*h,a=u*h,t.copy(n).addScaledVector(Ni,r).addScaledVector(zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Hh(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=da(r,o,e+1/3),this.g=da(r,o,e),this.b=da(r,o,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Rc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return qe.workingToColorSpace(Mt.copy(this),e),Math.round(He(Mt.r*255,0,255))*65536+Math.round(He(Mt.g*255,0,255))*256+Math.round(He(Mt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Mt.copy(this),t);let n=Mt.r,s=Mt.g,o=Mt.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,f=(a+r)/2;if(a===r)c=0,l=0;else{let d=r-a;switch(l=f<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=Ot){qe.workingToColorSpace(Mt.copy(this),e);let t=Mt.r,n=Mt.g,s=Mt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Ks);let n=Yr(On.h,Ks.h,t),s=Yr(On.s,Ks.s,t),o=Yr(On.l,Ks.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new Je;Je.NAMES=Rc;var tf=0,di=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=ci,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new O,Zs=new We,nf=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=po,this.updateRanges=[],this.gpuType=qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array),o=$e(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==po&&(e.usage=this.usage),e}};var ms=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gs=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},sf=0,Jt=new rt,ua=new Kt,ki=new O,Qt=new fn,as=new fn,_t=new O,wt=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ua(e)?gs:ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ze().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Qt.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];as.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors(Qt.min,as.min),Qt.expandByPoint(_t),_t.addVectors(Qt.max,as.max),Qt.expandByPoint(_t)):(Qt.expandByPoint(as.min),Qt.expandByPoint(as.max))}Qt.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)_t.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)_t.fromBufferAttribute(a,l),c&&(ki.fromBufferAttribute(e,l),_t.add(ki)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new O,c[R]=new O;let l=new O,f=new O,d=new O,u=new We,A=new We,v=new We,_=new O,p=new O;function h(R,E,y){l.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),u.fromBufferAttribute(o,R),A.fromBufferAttribute(o,E),v.fromBufferAttribute(o,y),f.sub(l),d.sub(l),A.sub(u),v.sub(u);let B=1/(A.x*v.y-v.x*A.y);isFinite(B)&&(_.copy(f).multiplyScalar(v.y).addScaledVector(d,-A.y).multiplyScalar(B),p.copy(d).multiplyScalar(A.x).addScaledVector(f,-v.x).multiplyScalar(B),a[R].add(_),a[E].add(_),a[y].add(_),c[R].add(p),c[E].add(p),c[y].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let R=0,E=I.length;R<E;++R){let y=I[R],B=y.start,D=y.count;for(let F=B,G=B+D;F<G;F+=3)h(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let g=new O,x=new O,M=new O,C=new O;function S(R){M.fromBufferAttribute(s,R),C.copy(M);let E=a[R];g.copy(E),g.sub(M.multiplyScalar(M.dot(E))).normalize(),x.crossVectors(C,E);let B=x.dot(c[R])<0?-1:1;r.setXYZW(R,g.x,g.y,g.z,B)}for(let R=0,E=I.length;R<E;++R){let y=I[R],B=y.start,D=y.count;for(let F=B,G=B+D;F<G;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,A=n.count;u<A;u++)n.setXYZ(u,0,0,0);let s=new O,o=new O,r=new O,a=new O,c=new O,l=new O,f=new O,d=new O;if(e)for(let u=0,A=e.count;u<A;u+=3){let v=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,p),f.subVectors(r,o),d.subVectors(s,o),f.cross(d),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(f),c.add(f),l.add(f),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,A=t.count;u<A;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),f.subVectors(r,o),d.subVectors(s,o),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,d=a.normalized,u=new l.constructor(c.length*f),A=0,v=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?A=c[_]*a.data.stride+a.offset:A=c[_]*f;for(let h=0;h<f;h++)u[v++]=l[A++]}return new At(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let f=0,d=l.length;f<d;f++){let u=l[f],A=e(u,n);c.push(A)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let A=l[d];f.push(A.toJSON(e.data))}f.length>0&&(s[c]=f,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let o=e.morphAttributes;for(let l in o){let f=[],d=o[l];for(let u=0,A=d.length;u<A;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,f=r.length;l<f;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new rt,ri=new xo,js=new Xn,Fl=new O,$s=new O,eo=new O,to=new O,pa=new O,no=new O,Ul=new O,io=new O,Ye=class extends Kt{constructor(e=new wt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){no.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let f=a[c],d=o[c];f!==0&&(pa.fromBufferAttribute(d,e),r?no.addScaledVector(pa,f):no.addScaledVector(pa.sub(t),f))}t.add(no)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(o),ri.copy(e.ray).recast(e.near),!(js.containsPoint(ri.origin)===!1&&(ri.intersectSphere(js,Fl)===null||ri.origin.distanceToSquared(Fl)>(e.far-e.near)**2))&&(Pl.copy(o).invert(),ri.copy(e.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,f=o.attributes.uv1,d=o.attributes.normal,u=o.groups,A=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,_=u.length;v<_;v++){let p=u[v],h=r[p.materialIndex],I=Math.max(p.start,A.start),g=Math.min(a.count,Math.min(p.start+p.count,A.start+A.count));for(let x=I,M=g;x<M;x+=3){let C=a.getX(x),S=a.getX(x+1),R=a.getX(x+2);s=so(this,h,e,n,l,f,d,C,S,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,A.start),_=Math.min(a.count,A.start+A.count);for(let p=v,h=_;p<h;p+=3){let I=a.getX(p),g=a.getX(p+1),x=a.getX(p+2);s=so(this,r,e,n,l,f,d,I,g,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,_=u.length;v<_;v++){let p=u[v],h=r[p.materialIndex],I=Math.max(p.start,A.start),g=Math.min(c.count,Math.min(p.start+p.count,A.start+A.count));for(let x=I,M=g;x<M;x+=3){let C=x,S=x+1,R=x+2;s=so(this,h,e,n,l,f,d,C,S,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,A.start),_=Math.min(c.count,A.start+A.count);for(let p=v,h=_;p<h;p+=3){let I=p,g=p+1,x=p+2;s=so(this,r,e,n,l,f,d,I,g,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function of(i,e,t,n,s,o,r,a){let c;if(e.side===Et?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Bn,a),c===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(io);return l<t.near||l>t.far?null:{distance:l,point:io.clone(),object:i}}function so(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,$s),i.getVertexPosition(c,eo),i.getVertexPosition(l,to);let f=of(i,e,t,n,$s,eo,to,Ul);if(f){let d=new O;Vn.getBarycoord(Ul,$s,eo,to,d),s&&(f.uv=Vn.getInterpolatedAttribute(s,a,c,l,d,new We)),o&&(f.uv1=Vn.getInterpolatedAttribute(o,a,c,l,d,new We)),r&&(f.normal=Vn.getInterpolatedAttribute(r,a,c,l,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};Vn.getNormal($s,eo,to,u.normal),f.face=u,f.barycoord=d}return f}var Yn=class i extends wt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],f=[],d=[],u=0,A=0;v("z","y","x",-1,-1,n,t,e,r,o,0),v("z","y","x",1,-1,n,t,-e,r,o,1),v("x","z","y",1,1,e,n,t,s,r,2),v("x","z","y",1,-1,e,n,-t,s,r,3),v("x","y","z",1,-1,e,t,n,s,o,4),v("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function v(_,p,h,I,g,x,M,C,S,R,E){let y=x/S,B=M/R,D=x/2,F=M/2,G=C/2,N=S+1,k=R+1,K=0,Q=0,$=new O;for(let Z=0;Z<k;Z++){let ie=Z*B-F;for(let pe=0;pe<N;pe++){let Ie=pe*y-D;$[_]=Ie*I,$[p]=ie*g,$[h]=G,l.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[h]=C>0?1:-1,f.push($.x,$.y,$.z),d.push(pe/S),d.push(1-Z/R),K+=1}}for(let Z=0;Z<R;Z++)for(let ie=0;ie<S;ie++){let pe=u+ie+N*Z,Ie=u+ie+N*(Z+1),he=u+(ie+1)+N*(Z+1),Be=u+(ie+1)+N*Z;c.push(pe,Ie,Be),c.push(Ie,he,Be),Q+=6}a.addGroup(A,Q,E),A+=Q,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ei(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tt(i){let e={};for(let t=0;t<i.length;t++){let n=Ei(i[t]);for(let s in n)e[s]=n[s]}return e}function rf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Na(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Dc={clone:Ei,merge:Tt},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ui=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new O,Nl=new We,zl=new We,St=class extends ui{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Nl,zl),t.subVectors(zl,Nl)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=-90,Oi=1,yo=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(Qi,Oi,e,t);s.layers=this.layers,this.add(s);let o=new St(Qi,Oi,e,t);o.layers=this.layers,this.add(o);let r=new St(Qi,Oi,e,t);r.layers=this.layers,this.add(r);let a=new St(Qi,Oi,e,t);a.layers=this.layers,this.add(a);let c=new St(Qi,Oi,e,t);c.layers=this.layers,this.add(c);let l=new St(Qi,Oi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(d,u,A),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},vs=class extends Bt{constructor(e=[],t=yi,n,s,o,r,a,c,l,f){super(e,t,n,s,o,r,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),o=new dt({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:Dn});o.uniforms.tEquirect.value=t;let r=new Ye(s,o),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Lt),new yo(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},Gt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cf={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),h=this._getHandJoint(l,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),A=.02,v=.005;l.inputState.pinching&&u>A+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=A-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var pi=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=po,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dt=new O,mi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array),o=$e(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Yi=class extends Bt{constructor(e=null,t=1,n=1,s,o,r,a,c,l=Ut,f=Ut,d,u){super(null,r,a,c,l,f,s,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gi=new rt,kl=new rt,oo=[],Ql=new fn,hf=new rt,ls=new Ye,cs=new Xn,xs=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),Ql.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Ql)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),cs.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Gi),kl.multiplyMatrices(n,Gi),ls.matrixWorld=kl,ls.raycast(e,oo);for(let r=0,a=oo.length;r<a;r++){let c=oo[r];c.instanceId=o,c.object=this,t.push(c)}oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(s*this.count),s,this.count,Yo,qt));let o=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=s*e;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Aa=new O,ff=new O,df=new ze,cn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Aa.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||df.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new Xn,uf=new We(.5,.5),ro=new O,ys=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,o=new cn,r=new cn){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let s=this.planes,o=e.elements,r=o[0],a=o[1],c=o[2],l=o[3],f=o[4],d=o[5],u=o[6],A=o[7],v=o[8],_=o[9],p=o[10],h=o[11],I=o[12],g=o[13],x=o[14],M=o[15];if(s[0].setComponents(l-r,A-f,h-v,M-I).normalize(),s[1].setComponents(l+r,A+f,h+v,M+I).normalize(),s[2].setComponents(l+a,A+d,h+_,M+g).normalize(),s[3].setComponents(l-a,A-d,h-_,M-g).normalize(),n)s[4].setComponents(c,u,p,x).normalize(),s[5].setComponents(l-c,A-u,h-p,M-x).normalize();else if(s[4].setComponents(l-c,A-u,h-p,M-x).normalize(),t===nn)s[5].setComponents(l+c,A+u,h+p,M+x).normalize();else if(t===ds)s[5].setComponents(c,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){ai.center.set(0,0,0);let t=uf.distanceTo(e.center);return ai.radius=.7071067811865476+t,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rn=class extends Bt{constructor(e,t,n=gn,s,o,r,a=Ut,c=Ut,l,f=Hi,d=1){if(f!==Hi&&f!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,o,r,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_s=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var wo=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],r=[];a(s),l(n),f(),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(o.slice(),3)),this.setAttribute("uv",new mt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(I){let g=new O,x=new O,M=new O;for(let C=0;C<t.length;C+=3)A(t[C+0],g),A(t[C+1],x),A(t[C+2],M),c(g,x,M,I)}function c(I,g,x,M){let C=M+1,S=[];for(let R=0;R<=C;R++){S[R]=[];let E=I.clone().lerp(x,R/C),y=g.clone().lerp(x,R/C),B=C-R;for(let D=0;D<=B;D++)D===0&&R===C?S[R][D]=E:S[R][D]=E.clone().lerp(y,D/B)}for(let R=0;R<C;R++)for(let E=0;E<2*(C-R)-1;E++){let y=Math.floor(E/2);E%2===0?(u(S[R][y+1]),u(S[R+1][y]),u(S[R][y])):(u(S[R][y+1]),u(S[R+1][y+1]),u(S[R+1][y]))}}function l(I){let g=new O;for(let x=0;x<o.length;x+=3)g.x=o[x+0],g.y=o[x+1],g.z=o[x+2],g.normalize().multiplyScalar(I),o[x+0]=g.x,o[x+1]=g.y,o[x+2]=g.z}function f(){let I=new O;for(let g=0;g<o.length;g+=3){I.x=o[g+0],I.y=o[g+1],I.z=o[g+2];let x=p(I)/2/Math.PI+.5,M=h(I)/Math.PI+.5;r.push(x,1-M)}v(),d()}function d(){for(let I=0;I<r.length;I+=6){let g=r[I+0],x=r[I+2],M=r[I+4],C=Math.max(g,x,M),S=Math.min(g,x,M);C>.9&&S<.1&&(g<.2&&(r[I+0]+=1),x<.2&&(r[I+2]+=1),M<.2&&(r[I+4]+=1))}}function u(I){o.push(I.x,I.y,I.z)}function A(I,g){let x=I*3;g.x=e[x+0],g.y=e[x+1],g.z=e[x+2]}function v(){let I=new O,g=new O,x=new O,M=new O,C=new We,S=new We,R=new We;for(let E=0,y=0;E<o.length;E+=9,y+=6){I.set(o[E+0],o[E+1],o[E+2]),g.set(o[E+3],o[E+4],o[E+5]),x.set(o[E+6],o[E+7],o[E+8]),C.set(r[y+0],r[y+1]),S.set(r[y+2],r[y+3]),R.set(r[y+4],r[y+5]),M.copy(I).add(g).add(x).divideScalar(3);let B=p(M);_(C,y+0,I,B),_(S,y+2,g,B),_(R,y+4,x,B)}}function _(I,g,x,M){M<0&&I.x===1&&(r[g]=I.x-1),x.x===0&&x.z===0&&(r[g]=M/2/Math.PI+.5)}function p(I){return Math.atan2(I.z,-I.x)}function h(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ws=class i extends wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ht=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,d=e/a,u=t/c,A=[],v=[],_=[],p=[];for(let h=0;h<f;h++){let I=h*u-r;for(let g=0;g<l;g++){let x=g*d-o;v.push(x,-I,0),_.push(0,0,1),p.push(g/a),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let I=0;I<a;I++){let g=I+l*h,x=I+l*(h+1),M=I+1+l*(h+1),C=I+1+l*h;A.push(g,x,C),A.push(x,M,C)}this.setIndex(A),this.setAttribute("position",new mt(v,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Es=class i extends wt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,f=[],d=new O,u=new O,A=[],v=[],_=[],p=[];for(let h=0;h<=n;h++){let I=[],g=h/n,x=0;h===0&&r===0?x=.5/t:h===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t;d.x=-e*Math.cos(s+C*o)*Math.sin(r+g*a),d.y=e*Math.cos(r+g*a),d.z=e*Math.sin(s+C*o)*Math.sin(r+g*a),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(C+x,1-g),I.push(l++)}f.push(I)}for(let h=0;h<n;h++)for(let I=0;I<t;I++){let g=f[h][I+1],x=f[h][I],M=f[h+1][I],C=f[h+1][I+1];(h!==0||r>0)&&A.push(g,x,C),(h!==n-1||c<Math.PI)&&A.push(x,M,C)}this.setIndex(A),this.setAttribute("position",new mt(v,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vi=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Eo=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bo=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ao(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Io=class extends xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ma,endingEnd:ma}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case ga:o=e,a=2*t-n;break;case va:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ga:r=e,c=2*n-t;break;case va:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*f,this._offsetNext=r*f}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,A=this._weightNext,v=(n-t)/(s-t),_=v*v,p=_*v,h=-u*p+2*u*_-u*v,I=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*v+1,g=(-1-A)*p+(1.5+A)*_+.5*v,x=A*p-A*_;for(let M=0;M!==a;++M)o[M]=h*r[f+M]+I*r[l+M]+g*r[c+M]+x*r[d+M];return o}},Co=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),d=1-f;for(let u=0;u!==a;++u)o[u]=r[l+u]*d+r[c+u]*f;return o}},Mo=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Io(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&pf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,u=d-n,A=d+n;for(let v=0;v!==n;++v){let _=t[d+v];if(_!==t[u+v]||_!==t[A+v]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let d=a*n,u=r*n;for(let A=0;A!==n;++A)t[u+A]=t[d+A]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=uo;var Jn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=hs;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var Bo=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="number";var To=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)sn.slerpFlat(o,0,r,l-a,r,l,c);return o}},bs=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=hs;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Wt{constructor(e,t,n,s){super(e,t,n,s)}};Ro.prototype.ValueTypeName="vector";var Do=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,o===!1&&s.onStart!==void 0&&s.onStart(f,r,a),o=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let A=l[d],v=l[d+1];if(A.global&&(A.lastIndex=0),A.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lc=new Do,Lo=class{constructor(e){this.manager=e!==void 0?e:Lc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn=class extends ui{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Is=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Po=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var za="\\[\\]\\.:\\/",Af=new RegExp("["+za+"]","g"),ka="[^"+za+"]",mf="[^"+za.replace("\\.","")+"]",gf=/((?:WC+[\/:])*)/.source.replace("WC",ka),vf=/(WCOD+)?/.source.replace("WCOD",mf),xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ka),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ka),_f=new RegExp("^"+gf+vf+xf+yf+"$"),wf=["material","materials","bones","map"],ya=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=_f.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);wf.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=ya;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hm=new Float32Array(1);function Qa(i,e,t,n){let s=Ef(n);switch(t){case La:return i*e;case Yo:return i*e/s.components*s.byteLength;case Jo:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case Ko:return i*e*2/s.components*s.byteLength;case Pa:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case Zo:return i*e*4/s.components*s.byteLength;case Bs:case Ts:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rs:case Ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:case tr:return Math.max(i,16)*Math.max(e,8)/4;case jo:case er:return Math.max(i,8)*Math.max(e,8)/2;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ar:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ur:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ar:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xr:case yr:case _r:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wr:case Er:return Math.ceil(i/4)*Math.ceil(e/4)*8;case br:case Ir:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ef(i){switch(i){case mn:case Ba:return{byteLength:1,components:1};case Ji:case Ta:case Ki:return{byteLength:2,components:1};case qo:case Xo:return{byteLength:2,components:4};case gn:case Wo:case qt:return{byteLength:4,components:1};case Ra:case Da:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ih(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function If(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let A;if(l instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)A=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?A=i.HALF_FLOAT:A=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)A=i.SHORT;else if(l instanceof Uint32Array)A=i.UNSIGNED_INT;else if(l instanceof Int32Array)A=i.INT;else if(l instanceof Int8Array)A=i.BYTE;else if(l instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:A,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,f);else{d.sort((A,v)=>A.start-v.start);let u=0;for(let A=1;A<d.length;A++){let v=d[u],_=d[A];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,d[u]=_)}d.length=u+1;for(let A=0,v=d.length;A<v;A++){let _=d[A];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pf=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ud=`#ifdef USE_GRADIENTMAP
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
}`,pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gd=`uniform bool receiveShadow;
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
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ed=`PhysicalMaterial material;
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
#endif`,bd=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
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
#endif`,Gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,Jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,su=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ou=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ru=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hu=`float getShadowMask() {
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
}`,fu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,du=`#ifdef USE_SKINNING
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
#endif`,uu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pu=`#ifdef USE_SKINNING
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
#endif`,Au=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xu=`#ifdef USE_TRANSMISSION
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
#endif`,yu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cu=`uniform sampler2D t2D;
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
}`,Mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Su=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`#include <common>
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
}`,Du=`#if DEPTH_PACKING == 3200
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
}`,Lu=`#define DISTANCE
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
}`,Pu=`#define DISTANCE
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
}`,Fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nu=`uniform float scale;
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
}`,zu=`uniform vec3 diffuse;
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
}`,ku=`#include <common>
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
}`,Qu=`uniform vec3 diffuse;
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
}`,Ou=`#define LAMBERT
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
}`,Gu=`#define LAMBERT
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
}`,Vu=`#define MATCAP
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
}`,Hu=`#define MATCAP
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
}`,Wu=`#define NORMAL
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
}`,qu=`#define NORMAL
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
}`,Xu=`#define PHONG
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
}`,Yu=`#define PHONG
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
}`,Ju=`#define STANDARD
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
}`,Ku=`#define STANDARD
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
}`,Zu=`#define TOON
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
}`,ju=`#define TOON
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
}`,$u=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,np=`uniform vec3 color;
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
}`,ip=`uniform float rotation;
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
}`,sp=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Cf,alphahash_pars_fragment:Mf,alphamap_fragment:Sf,alphamap_pars_fragment:Bf,alphatest_fragment:Tf,alphatest_pars_fragment:Rf,aomap_fragment:Df,aomap_pars_fragment:Lf,batching_pars_vertex:Pf,batching_vertex:Ff,begin_vertex:Uf,beginnormal_vertex:Nf,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Hf,color_fragment:Wf,color_pars_fragment:qf,color_pars_vertex:Xf,color_vertex:Yf,common:Jf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:jf,displacementmap_vertex:$f,emissivemap_fragment:ed,emissivemap_pars_fragment:td,colorspace_fragment:nd,colorspace_pars_fragment:id,envmap_fragment:sd,envmap_common_pars_fragment:od,envmap_pars_fragment:rd,envmap_pars_vertex:ad,envmap_physical_pars_fragment:vd,envmap_vertex:ld,fog_vertex:cd,fog_pars_vertex:hd,fog_fragment:fd,fog_pars_fragment:dd,gradientmap_pars_fragment:ud,lightmap_pars_fragment:pd,lights_lambert_fragment:Ad,lights_lambert_pars_fragment:md,lights_pars_begin:gd,lights_toon_fragment:xd,lights_toon_pars_fragment:yd,lights_phong_fragment:_d,lights_phong_pars_fragment:wd,lights_physical_fragment:Ed,lights_physical_pars_fragment:bd,lights_fragment_begin:Id,lights_fragment_maps:Cd,lights_fragment_end:Md,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:Bd,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:Rd,map_fragment:Dd,map_pars_fragment:Ld,map_particle_fragment:Pd,map_particle_pars_fragment:Fd,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Nd,morphinstance_vertex:zd,morphcolor_vertex:kd,morphnormal_vertex:Qd,morphtarget_pars_vertex:Od,morphtarget_vertex:Gd,normal_fragment_begin:Vd,normal_fragment_maps:Hd,normal_pars_fragment:Wd,normal_pars_vertex:qd,normal_vertex:Xd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:Jd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:Zd,iridescence_pars_fragment:jd,opaque_fragment:$d,packing:eu,premultiplied_alpha_fragment:tu,project_vertex:nu,dithering_fragment:iu,dithering_pars_fragment:su,roughnessmap_fragment:ou,roughnessmap_pars_fragment:ru,shadowmap_pars_fragment:au,shadowmap_pars_vertex:lu,shadowmap_vertex:cu,shadowmask_pars_fragment:hu,skinbase_vertex:fu,skinning_pars_vertex:du,skinning_vertex:uu,skinnormal_vertex:pu,specularmap_fragment:Au,specularmap_pars_fragment:mu,tonemapping_fragment:gu,tonemapping_pars_fragment:vu,transmission_fragment:xu,transmission_pars_fragment:yu,uv_pars_fragment:_u,uv_pars_vertex:wu,uv_vertex:Eu,worldpos_vertex:bu,background_vert:Iu,background_frag:Cu,backgroundCube_vert:Mu,backgroundCube_frag:Su,cube_vert:Bu,cube_frag:Tu,depth_vert:Ru,depth_frag:Du,distanceRGBA_vert:Lu,distanceRGBA_frag:Pu,equirect_vert:Fu,equirect_frag:Uu,linedashed_vert:Nu,linedashed_frag:zu,meshbasic_vert:ku,meshbasic_frag:Qu,meshlambert_vert:Ou,meshlambert_frag:Gu,meshmatcap_vert:Vu,meshmatcap_frag:Hu,meshnormal_vert:Wu,meshnormal_frag:qu,meshphong_vert:Xu,meshphong_frag:Yu,meshphysical_vert:Ju,meshphysical_frag:Ku,meshtoon_vert:Zu,meshtoon_frag:ju,points_vert:$u,points_frag:ep,shadow_vert:tp,shadow_frag:np,sprite_vert:ip,sprite_frag:sp},ce={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},vn={basic:{uniforms:Tt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Tt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Tt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Tt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Tt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Tt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Tt([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Tt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Tt([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Tt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Tt([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Tt([ce.common,ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Tt([ce.lights,ce.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};vn.physical={uniforms:Tt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Cr={r:0,b:0,g:0},bi=new dn,op=new rt;function rp(i,e,t,n,s,o,r){let a=new Je(0),c=o===!0?0:1,l,f,d=null,u=0,A=null;function v(g){let x=g.isScene===!0?g.background:null;return x&&x.isTexture&&(x=(g.backgroundBlurriness>0?t:e).get(x)),x}function _(g){let x=!1,M=v(g);M===null?h(a,c):M&&M.isColor&&(h(M,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(g,x){let M=v(x);M&&(M.isCubeTexture||M.mapping===Cs)?(f===void 0&&(f=new Ye(new Yn(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Ei(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),bi.copy(x.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(bi)),f.material.toneMapped=qe.getTransfer(M.colorSpace)!==Ze,(d!==M||u!==M.version||A!==i.toneMapping)&&(f.material.needsUpdate=!0,d=M,u=M.version,A=i.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ye(new Ht(2,2),new dt({name:"BackgroundMaterial",uniforms:Ei(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=qe.getTransfer(M.colorSpace)!==Ze,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,A=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function h(g,x){g.getRGB(Cr,Na(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,x,r)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),c=x,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,h(a,c)},render:_,addToRenderList:p,dispose:I}}function ap(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),o=s,r=!1;function a(y,B,D,F,G){let N=!1,k=d(F,D,B);o!==k&&(o=k,l(o.object)),N=A(y,F,D,G),N&&v(y,F,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,x(y,B,D,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function d(y,B,D){let F=D.wireframe===!0,G=n[y.id];G===void 0&&(G={},n[y.id]=G);let N=G[B.id];N===void 0&&(N={},G[B.id]=N);let k=N[F];return k===void 0&&(k=u(c()),N[F]=k),k}function u(y){let B=[],D=[],F=[];for(let G=0;G<t;G++)B[G]=0,D[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:F,object:y,attributes:{},index:null}}function A(y,B,D,F){let G=o.attributes,N=B.attributes,k=0,K=D.getAttributes();for(let Q in K)if(K[Q].location>=0){let Z=G[Q],ie=N[Q];if(ie===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),Z===void 0||Z.attribute!==ie||ie&&Z.data!==ie.data)return!0;k++}return o.attributesNum!==k||o.index!==F}function v(y,B,D,F){let G={},N=B.attributes,k=0,K=D.getAttributes();for(let Q in K)if(K[Q].location>=0){let Z=N[Q];Z===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));let ie={};ie.attribute=Z,Z&&Z.data&&(ie.data=Z.data),G[Q]=ie,k++}o.attributes=G,o.attributesNum=k,o.index=F}function _(){let y=o.newAttributes;for(let B=0,D=y.length;B<D;B++)y[B]=0}function p(y){h(y,0)}function h(y,B){let D=o.newAttributes,F=o.enabledAttributes,G=o.attributeDivisors;D[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),G[y]!==B&&(i.vertexAttribDivisor(y,B),G[y]=B)}function I(){let y=o.newAttributes,B=o.enabledAttributes;for(let D=0,F=B.length;D<F;D++)B[D]!==y[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function g(y,B,D,F,G,N,k){k===!0?i.vertexAttribIPointer(y,B,D,G,N):i.vertexAttribPointer(y,B,D,F,G,N)}function x(y,B,D,F){_();let G=F.attributes,N=D.getAttributes(),k=B.defaultAttributeValues;for(let K in N){let Q=N[K];if(Q.location>=0){let $=G[K];if($===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){let Z=$.normalized,ie=$.itemSize,pe=e.get($);if(pe===void 0)continue;let Ie=pe.buffer,he=pe.type,Be=pe.bytesPerElement,X=he===i.INT||he===i.UNSIGNED_INT||$.gpuType===Wo;if($.isInterleavedBufferAttribute){let Y=$.data,ae=Y.stride,ge=$.offset;if(Y.isInstancedInterleavedBuffer){for(let se=0;se<Q.locationSize;se++)h(Q.location+se,Y.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<Q.locationSize;se++)p(Q.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let se=0;se<Q.locationSize;se++)g(Q.location+se,ie/Q.locationSize,he,Z,ae*Be,(ge+ie/Q.locationSize*se)*Be,X)}else{if($.isInstancedBufferAttribute){for(let Y=0;Y<Q.locationSize;Y++)h(Q.location+Y,$.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Y=0;Y<Q.locationSize;Y++)p(Q.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let Y=0;Y<Q.locationSize;Y++)g(Q.location+Y,ie/Q.locationSize,he,Z,ie*Be,ie/Q.locationSize*Y*Be,X)}}else if(k!==void 0){let Z=k[K];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(Q.location,Z);break;case 3:i.vertexAttrib3fv(Q.location,Z);break;case 4:i.vertexAttrib4fv(Q.location,Z);break;default:i.vertexAttrib1fv(Q.location,Z)}}}}I()}function M(){R();for(let y in n){let B=n[y];for(let D in B){let F=B[D];for(let G in F)f(F[G].object),delete F[G];delete B[D]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let B=n[y.id];for(let D in B){let F=B[D];for(let G in F)f(F[G].object),delete F[G];delete B[D]}delete n[y.id]}function S(y){for(let B in n){let D=n[B];if(D[y.id]===void 0)continue;let F=D[y.id];for(let G in F)f(F[G].object),delete F[G];delete D[y.id]}}function R(){E(),r=!0,o!==s&&(o=s,l(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:C,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:I}}function lp(i,e,t){let n;function s(l){n=l}function o(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function r(l,f,d){d!==0&&(i.drawArraysInstanced(n,l,f,d),t.update(f,n,d))}function a(l,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let A=0;for(let v=0;v<d;v++)A+=f[v];t.update(A,n,1)}function c(l,f,d,u){if(d===0)return;let A=e.get("WEBGL_multi_draw");if(A===null)for(let v=0;v<l.length;v++)r(l[v],f[v],u[v]);else{A.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,d);let v=0;for(let _=0;_<d;_++)v+=f[_]*u[_];t.update(v,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function cp(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(S){return!(S!==Zt&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==mn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==qt&&!R)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),A=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:A,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:I,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:M,maxSamples:C}}function hp(i){let e=this,t=null,n=0,s=!1,o=!1,r=new cn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let A=d.length!==0||u||n!==0||s;return s=u,n=d.length,A},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,A){let v=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||v===null||v.length===0||o&&!p)o?f(null):l();else{let I=o?0:n,g=I*4,x=h.clippingState||null;c.value=x,x=f(v,u,g,A);for(let M=0;M!==g;++M)x[M]=t[M];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,A,v){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,v!==!0||p===null){let h=A+_*4,I=u.matrixWorldInverse;a.getNormalMatrix(I),(p===null||p.length<h)&&(p=new Float32Array(h));for(let g=0,x=A;g!==_;++g,x+=4)r.copy(d[g]).applyMatrix4(I,a),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function fp(i){let e=new WeakMap;function t(r,a){return a===Go?r.mapping=yi:a===Vo&&(r.mapping=_i),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===Go||a===Vo)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new _o(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var es=4,Pc=[.125,.215,.35,.446,.526,.582],Mi=20,Oa=new Zn,Fc=new Je,Ga=null,Va=0,Ha=0,Wa=!1,Ci=(1+Math.sqrt(5))/2,$i=1/Ci,Uc=[new O(-Ci,$i,0),new O(Ci,$i,0),new O(-$i,0,Ci),new O($i,0,Ci),new O(0,Ci,-$i),new O(0,Ci,$i),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],dp=new O,Br=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,o={}){let{size:r=256,position:a=dp}=o;Ga=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,Va,Ha),this._renderer.xr.enabled=Wa,e.scissorTest=!1,Mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Ki,format:Zt,colorSpace:fi,depthBuffer:!1},s=Nc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nc(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=up(o)),this._blurMaterial=pp(o,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Oa)}_sceneToCubeUV(e,t,n,s,o){let c=new St(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,A=d.toneMapping;d.getClearColor(Fc),d.toneMapping=Ln,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let _=new un({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),p=new Ye(new Yn,_),h=!1,I=e.background;I?I.isColor&&(_.color.copy(I),e.background=null,h=!0):(_.color.copy(Fc),h=!0);for(let g=0;g<6;g++){let x=g%3;x===0?(c.up.set(0,l[g],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+f[g],o.y,o.z)):x===1?(c.up.set(0,0,l[g]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+f[g],o.z)):(c.up.set(0,l[g],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+f[g]));let M=this._cubeSize;Mr(s,x*M,g>2?M:0,M,M),d.setRenderTarget(s),h&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=A,d.autoClear=u,e.background=I}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===yi||e.mapping===_i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zc());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new Ye(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;Mr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Oa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Uc[(s-o-1)%Uc.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Ye(this._lodPlanes[s],l),u=l.uniforms,A=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*A):2*Math.PI/(2*Mi-1),_=o/v,p=isFinite(o)?1+Math.floor(f*_):Mi;p>Mi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mi}`);let h=[],I=0;for(let S=0;S<Mi;++S){let R=S/_,E=Math.exp(-R*R/2);h.push(E),S===0?I+=E:S<p&&(I+=2*E)}for(let S=0;S<h.length;S++)h[S]=h[S]/I;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=h,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:g}=this;u.dTheta.value=v,u.mipInt.value=g-n;let x=this._sizeLods[s],M=3*x*(s>g-es?s-g+es:0),C=4*(this._cubeSize-x);Mr(t,M,C,3*x,2*x),c.setRenderTarget(t),c.render(d,Oa)}};function up(i){let e=[],t=[],n=[],s=i,o=i-es+1+Pc.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-es?c=Pc[r-i+es-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,d=1+l,u=[f,f,d,f,d,d,f,f,d,d,f,d],A=6,v=6,_=3,p=2,h=1,I=new Float32Array(_*v*A),g=new Float32Array(p*v*A),x=new Float32Array(h*v*A);for(let C=0;C<A;C++){let S=C%3*2/3-1,R=C>2?0:-1,E=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];I.set(E,_*v*C),g.set(u,p*v*C);let y=[C,C,C,C,C,C];x.set(y,h*v*C)}let M=new wt;M.setAttribute("position",new At(I,_)),M.setAttribute("uv",new At(g,p)),M.setAttribute("faceIndex",new At(x,h)),e.push(M),s>es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nc(i,e,t){let n=new gt(i,e,t);return n.texture.mapping=Cs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pp(i,e,t){let n=new Float32Array(Mi),s=new O(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function zc(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function kc(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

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
	`}function Ap(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Go||c===Vo,f=c===yi||c===_i;if(l||f){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Br(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let A=a.image;return l&&A&&A.height>0||f&&A&&s(A)?(t===null&&(t=new Br(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function mp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gp(i,e,t,n){let s={},o=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",r),delete s[u.id];let A=o.get(u);A&&(e.remove(A),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let A in u)e.update(u[A],i.ARRAY_BUFFER)}function l(d){let u=[],A=d.index,v=d.attributes.position,_=0;if(A!==null){let I=A.array;_=A.version;for(let g=0,x=I.length;g<x;g+=3){let M=I[g+0],C=I[g+1],S=I[g+2];u.push(M,C,C,S,S,M)}}else if(v!==void 0){let I=v.array;_=v.version;for(let g=0,x=I.length/3-1;g<x;g+=3){let M=g+0,C=g+1,S=g+2;u.push(M,C,C,S,S,M)}}else return;let p=new(Ua(u)?gs:ms)(u,1);p.version=_;let h=o.get(d);h&&e.remove(h),o.set(d,p)}function f(d){let u=o.get(d);if(u){let A=d.index;A!==null&&u.version<A.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function vp(i,e,t){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,A){i.drawElements(n,A,o,u*r),t.update(A,n,1)}function l(u,A,v){v!==0&&(i.drawElementsInstanced(n,A,o,u*r,v),t.update(A,n,v))}function f(u,A,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,o,u,0,v);let p=0;for(let h=0;h<v;h++)p+=A[h];t.update(p,n,1)}function d(u,A,v,_){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)l(u[h]/r,A[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(n,A,0,o,u,0,_,0,v);let h=0;for(let I=0;I<v;I++)h+=A[I]*_[I];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function xp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yp(i,e,t){let n=new WeakMap,s=new et;function o(r,a,c){let l=r.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==d){let E=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let A=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],g=0;A===!0&&(g=1),v===!0&&(g=2),_===!0&&(g=3);let x=a.attributes.position.count*g,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*M*4*d),S=new ps(C,x,M,d);S.type=qt,S.needsUpdate=!0;let R=g*4;for(let y=0;y<d;y++){let B=p[y],D=h[y],F=I[y],G=x*M*4*y;for(let N=0;N<B.count;N++){let k=N*R;A===!0&&(s.fromBufferAttribute(B,N),C[G+k+0]=s.x,C[G+k+1]=s.y,C[G+k+2]=s.z,C[G+k+3]=0),v===!0&&(s.fromBufferAttribute(D,N),C[G+k+4]=s.x,C[G+k+5]=s.y,C[G+k+6]=s.z,C[G+k+7]=0),_===!0&&(s.fromBufferAttribute(F,N),C[G+k+8]=s.x,C[G+k+9]=s.y,C[G+k+10]=s.z,C[G+k+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new We(x,M)},n.set(a,u),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let A=0;for(let _=0;_<l.length;_++)A+=l[_];let v=a.morphTargetsRelative?1:1-A;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function _p(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}var sh=new Bt,Qc=new Rn(1,1),oh=new ps,rh=new vo,ah=new vs,Oc=[],Gc=[],Vc=new Float32Array(16),Hc=new Float32Array(9),Wc=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=Oc[s];if(o===void 0&&(o=new Float32Array(s),Oc[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rr(i,e){let t=Gc[e];t===void 0&&(t=new Int32Array(e),Gc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Cp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Wc.set(n),i.uniformMatrix2fv(this.addr,!1,Wc),yt(t,n)}}function Mp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Hc.set(n),i.uniformMatrix3fv(this.addr,!1,Hc),yt(t,n)}}function Sp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),yt(t,n)}}function Bp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function Rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function Lp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Np(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Qc.compareFunction=Ls,o=Qc):o=sh,t.setTexture2D(e||o,s)}function zp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rh,s)}function kp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ah,s)}function Qp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||oh,s)}function Op(i){switch(i){case 5126:return wp;case 35664:return Ep;case 35665:return bp;case 35666:return Ip;case 35674:return Cp;case 35675:return Mp;case 35676:return Sp;case 5124:case 35670:return Bp;case 35667:case 35671:return Tp;case 35668:case 35672:return Rp;case 35669:case 35673:return Dp;case 5125:return Lp;case 36294:return Pp;case 36295:return Fp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Qp}}function Gp(i,e){i.uniform1fv(this.addr,e)}function Vp(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Hp(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function Wp(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function qp(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xp(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yp(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jp(i,e){i.uniform1iv(this.addr,e)}function Kp(i,e){i.uniform2iv(this.addr,e)}function Zp(i,e){i.uniform3iv(this.addr,e)}function jp(i,e){i.uniform4iv(this.addr,e)}function $p(i,e){i.uniform1uiv(this.addr,e)}function eA(i,e){i.uniform2uiv(this.addr,e)}function tA(i,e){i.uniform3uiv(this.addr,e)}function nA(i,e){i.uniform4uiv(this.addr,e)}function iA(i,e,t){let n=this.cache,s=e.length,o=Rr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||sh,o[r])}function sA(i,e,t){let n=this.cache,s=e.length,o=Rr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||rh,o[r])}function oA(i,e,t){let n=this.cache,s=e.length,o=Rr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||ah,o[r])}function rA(i,e,t){let n=this.cache,s=e.length,o=Rr(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),yt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||oh,o[r])}function aA(i){switch(i){case 5126:return Gp;case 35664:return Vp;case 35665:return Hp;case 35666:return Wp;case 35674:return qp;case 35675:return Xp;case 35676:return Yp;case 5124:case 35670:return Jp;case 35667:case 35671:return Kp;case 35668:case 35672:return Zp;case 35669:case 35673:return jp;case 5125:return $p;case 36294:return eA;case 36295:return tA;case 36296:return nA;case 35678:case 36198:case 36298:case 36306:case 35682:return iA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return oA;case 36289:case 36303:case 36311:case 36292:return rA}}var Xa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Op(t.type)}},Ya=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aA(t.type)}},Ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function qc(i,e){i.seq.push(e),i.map[e.id]=e}function lA(i,e,t){let n=i.name,s=n.length;for(qa.lastIndex=0;;){let o=qa.exec(n),r=qa.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){qc(t,l===void 0?new Xa(a,i,e):new Ya(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ja(a),qc(t,d)),t=d}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);lA(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Xc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cA=37297,hA=0;function fA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Yc=new ze;function dA(i){qe._getMatrix(Yc,qe.workingColorSpace,i);let e=`mat3( ${Yc.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case fs:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+fA(i.getShaderSource(e),a)}else return o}function uA(i,e){let t=dA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pA(i,e){let t;switch(e){case hc:t="Linear";break;case fc:t="Reinhard";break;case dc:t="Cineon";break;case uc:t="ACESFilmic";break;case Ac:t="AgX";break;case mc:t="Neutral";break;case pc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sr=new O;function AA(){qe.getLuminanceCoefficients(Sr);let i=Sr.x.toFixed(4),e=Sr.y.toFixed(4),t=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function gA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Ps(i){return i!==""}function Kc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(i){return i.replace(xA,_A)}var yA=new Map;function _A(i,e){let t=Ge[e];if(t===void 0){let n=yA.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ka(t)}var wA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(i){return i.replace(wA,EA)}function EA(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function $c(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bA(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pn&&(e="SHADOWMAP_TYPE_VSM"),e}function IA(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yi:case _i:e="ENVMAP_TYPE_CUBE";break;case Cs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function CA(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_i&&(e="ENVMAP_MODE_REFRACTION"),e}function MA(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ca:e="ENVMAP_BLENDING_MULTIPLY";break;case lc:e="ENVMAP_BLENDING_MIX";break;case cc:e="ENVMAP_BLENDING_ADD";break}return e}function SA(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function BA(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=bA(t),l=IA(t),f=CA(t),d=MA(t),u=SA(t),A=mA(t),v=gA(o),_=s.createProgram(),p,h,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ps).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ps).join(`
`),h.length>0&&(h+=`
`)):(p=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),h=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Ln?pA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,uA("linearToOutputTexel",t.outputColorSpace),AA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),r=Ka(r),r=Kc(r,t),r=Zc(r,t),a=Ka(a),a=Kc(a,t),a=Zc(a,t),r=jc(r),a=jc(a),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,p=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===wi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let g=I+p+r,x=I+h+a,M=Xc(s,s.VERTEX_SHADER,g),C=Xc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,M),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(B){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(C)||"",N=D.trim(),k=F.trim(),K=G.trim(),Q=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,C);else{let Z=Jc(s,M,"vertex"),ie=Jc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+N+`
`+Z+`
`+ie)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||K==="")&&($=!1);$&&(B.diagnostics={runnable:Q,programLog:N,vertexShader:{log:k,prefix:p},fragmentShader:{log:K,prefix:h}})}s.deleteShader(M),s.deleteShader(C),R=new ts(s,_),E=vA(s,_)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,cA)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=C,this}var TA=0,Za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ja(e),t.set(e,n)),n}},ja=class{constructor(e){this.id=TA++,this.code=e,this.usedTimes=0}};function RA(i,e,t,n,s,o,r){let a=new As,c=new Za,l=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,A=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,y,B,D,F){let G=D.fog,N=F.geometry,k=E.isMeshStandardMaterial?D.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),Q=K&&K.mapping===Cs?K.image.height:null,$=v[E.type];E.precision!==null&&(A=s.getMaxPrecision(E.precision),A!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",A,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=Z!==void 0?Z.length:0,pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let Ie,he,Be,X;if($){let Ke=vn[$];Ie=Ke.vertexShader,he=Ke.fragmentShader}else Ie=E.vertexShader,he=E.fragmentShader,c.update(E),Be=c.getVertexShaderID(E),X=c.getFragmentShaderID(E);let Y=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ge=F.isInstancedMesh===!0,se=F.isBatchedMesh===!0,Ae=!!E.map,Oe=!!E.matcap,T=!!K,ke=!!E.aoMap,Se=!!E.lightMap,Te=!!E.bumpMap,me=!!E.normalMap,tt=!!E.displacementMap,_e=!!E.emissiveMap,Ne=!!E.metalnessMap,ut=!!E.roughnessMap,at=E.anisotropy>0,w=E.clearcoat>0,m=E.dispersion>0,L=E.iridescence>0,V=E.sheen>0,J=E.transmission>0,H=at&&!!E.anisotropyMap,ve=w&&!!E.clearcoatMap,ee=w&&!!E.clearcoatNormalMap,Ee=w&&!!E.clearcoatRoughnessMap,Ce=L&&!!E.iridescenceMap,oe=L&&!!E.iridescenceThicknessMap,ue=V&&!!E.sheenColorMap,Pe=V&&!!E.sheenRoughnessMap,Me=!!E.specularMap,fe=!!E.specularColorMap,Qe=!!E.specularIntensityMap,P=J&&!!E.transmissionMap,re=J&&!!E.thicknessMap,le=!!E.gradientMap,ye=!!E.alphaMap,te=E.alphaTest>0,j=!!E.alphaHash,be=!!E.extensions,Ue=Ln;E.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let it={shaderID:$,shaderType:E.type,shaderName:E.name,vertexShader:Ie,fragmentShader:he,defines:E.defines,customVertexShaderID:Be,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:A,batching:se,batchingColor:se&&F._colorsTexture!==null,instancing:ge,instancingColor:ge&&F.instanceColor!==null,instancingMorph:ge&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fi,alphaToCoverage:!!E.alphaToCoverage,map:Ae,matcap:Oe,envMap:T,envMapMode:T&&K.mapping,envMapCubeUVHeight:Q,aoMap:ke,lightMap:Se,bumpMap:Te,normalMap:me,displacementMap:u&&tt,emissiveMap:_e,normalMapObjectSpace:me&&E.normalMapType===_c,normalMapTangentSpace:me&&E.normalMapType===yc,metalnessMap:Ne,roughnessMap:ut,anisotropy:at,anisotropyMap:H,clearcoat:w,clearcoatMap:ve,clearcoatNormalMap:ee,clearcoatRoughnessMap:Ee,dispersion:m,iridescence:L,iridescenceMap:Ce,iridescenceThicknessMap:oe,sheen:V,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:Me,specularColorMap:fe,specularIntensityMap:Qe,transmission:J,transmissionMap:P,thicknessMap:re,gradientMap:le,opaque:E.transparent===!1&&E.blending===ci&&E.alphaToCoverage===!1,alphaMap:ye,alphaTest:te,alphaHash:j,combine:E.combine,mapUv:Ae&&_(E.map.channel),aoMapUv:ke&&_(E.aoMap.channel),lightMapUv:Se&&_(E.lightMap.channel),bumpMapUv:Te&&_(E.bumpMap.channel),normalMapUv:me&&_(E.normalMap.channel),displacementMapUv:tt&&_(E.displacementMap.channel),emissiveMapUv:_e&&_(E.emissiveMap.channel),metalnessMapUv:Ne&&_(E.metalnessMap.channel),roughnessMapUv:ut&&_(E.roughnessMap.channel),anisotropyMapUv:H&&_(E.anisotropyMap.channel),clearcoatMapUv:ve&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(E.sheenRoughnessMap.channel),specularMapUv:Me&&_(E.specularMap.channel),specularColorMapUv:fe&&_(E.specularColorMap.channel),specularIntensityMapUv:Qe&&_(E.specularIntensityMap.channel),transmissionMapUv:P&&_(E.transmissionMap.channel),thicknessMapUv:re&&_(E.thicknessMap.channel),alphaMapUv:ye&&_(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(me||at),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ae||ye),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ae&&E.map.isVideoTexture===!0&&qe.getTransfer(E.map.colorSpace)===Ze,decodeVideoTextureEmissive:_e&&E.emissiveMap.isVideoTexture===!0&&qe.getTransfer(E.emissiveMap.colorSpace)===Ze,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===vt,flipSided:E.side===Et,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:be&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&E.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function h(E){let y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)y.push(B),y.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(I(y,E),g(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function I(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function g(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let y=v[E.type],B;if(y){let D=vn[y];B=Dc.clone(D.uniforms)}else B=E.uniforms;return B}function M(E,y){let B;for(let D=0,F=f.length;D<F;D++){let G=f[D];if(G.cacheKey===y){B=G,++B.usedTimes;break}}return B===void 0&&(B=new BA(i,y,E,o),f.push(B)),B}function C(E){if(--E.usedTimes===0){let y=f.indexOf(E);f[y]=f[f.length-1],f.pop(),E.destroy()}}function S(E){c.remove(E)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:M,releaseProgram:C,releaseShaderCache:S,programs:f,dispose:R}}function DA(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function LA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function eh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function th(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(d,u,A,v,_,p){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:u,material:A,groupOrder:v,renderOrder:d.renderOrder,z:_,group:p},i[e]=h):(h.id=d.id,h.object=d,h.geometry=u,h.material=A,h.groupOrder=v,h.renderOrder=d.renderOrder,h.z=_,h.group=p),e++,h}function a(d,u,A,v,_,p){let h=r(d,u,A,v,_,p);A.transmission>0?n.push(h):A.transparent===!0?s.push(h):t.push(h)}function c(d,u,A,v,_,p){let h=r(d,u,A,v,_,p);A.transmission>0?n.unshift(h):A.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,u){t.length>1&&t.sort(d||LA),n.length>1&&n.sort(u||eh),s.length>1&&s.sort(u||eh)}function f(){for(let d=e,u=i.length;d<u;d++){let A=i[d];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:f,sort:l}}function PA(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new th,i.set(n,[r])):s>=o.length?(r=new th,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function FA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Je};break;case"SpotLight":t={position:new O,direction:new O,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function UA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var NA=0;function zA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kA(i){let e=new FA,t=UA(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,o=new rt,r=new rt;function a(l){let f=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let A=0,v=0,_=0,p=0,h=0,I=0,g=0,x=0,M=0,C=0,S=0;l.sort(zA);for(let E=0,y=l.length;E<y;E++){let B=l[E],D=B.color,F=B.intensity,G=B.distance,N=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=D.r*F,d+=D.g*F,u+=D.b*F;else if(B.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(B.sh.coefficients[k],F);S++}else if(B.isDirectionalLight){let k=e.get(B);if(k.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let K=B.shadow,Q=t.get(B);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.directionalShadow[A]=Q,n.directionalShadowMap[A]=N,n.directionalShadowMatrix[A]=B.shadow.matrix,I++}n.directional[A]=k,A++}else if(B.isSpotLight){let k=e.get(B);k.position.setFromMatrixPosition(B.matrixWorld),k.color.copy(D).multiplyScalar(F),k.distance=G,k.coneCos=Math.cos(B.angle),k.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),k.decay=B.decay,n.spot[_]=k;let K=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,K.updateMatrices(B),B.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,B.castShadow){let Q=t.get(B);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=N,x++}_++}else if(B.isRectAreaLight){let k=e.get(B);k.color.copy(D).multiplyScalar(F),k.halfWidth.set(B.width*.5,0,0),k.halfHeight.set(0,B.height*.5,0),n.rectArea[p]=k,p++}else if(B.isPointLight){let k=e.get(B);if(k.color.copy(B.color).multiplyScalar(B.intensity),k.distance=B.distance,k.decay=B.decay,B.castShadow){let K=B.shadow,Q=t.get(B);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,n.pointShadow[v]=Q,n.pointShadowMap[v]=N,n.pointShadowMatrix[v]=B.shadow.matrix,g++}n.point[v]=k,v++}else if(B.isHemisphereLight){let k=e.get(B);k.skyColor.copy(B.color).multiplyScalar(F),k.groundColor.copy(B.groundColor).multiplyScalar(F),n.hemi[h]=k,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==A||R.pointLength!==v||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==h||R.numDirectionalShadows!==I||R.numPointShadows!==g||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==S)&&(n.directional.length=A,n.spot.length=_,n.rectArea.length=p,n.point.length=v,n.hemi.length=h,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=S,R.directionalLength=A,R.pointLength=v,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=h,R.numDirectionalShadows=I,R.numPointShadows=g,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=S,n.version=NA++)}function c(l,f){let d=0,u=0,A=0,v=0,_=0,p=f.matrixWorldInverse;for(let h=0,I=l.length;h<I;h++){let g=l[h];if(g.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(g.isSpotLight){let x=n.spot[A];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),A++}else if(g.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),r.identity(),o.copy(g.matrixWorld),o.premultiply(p),r.extractRotation(o),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),v++}else if(g.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),u++}else if(g.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function nh(i){let e=new kA(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function o(f){t.push(f)}function r(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function QA(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new nh(i),e.set(s,[a])):o>=r.length?(a=new nh(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var OA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GA=`uniform sampler2D shadow_pass;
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
}`;function VA(i,e,t){let n=new ys,s=new We,o=new We,r=new et,a=new Eo({depthPacking:xc}),c=new bo,l={},f=t.maxTextureSize,d={[Bn]:Et,[Et]:Bn,[vt]:vt},u=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:OA,fragmentShader:GA}),A=u.clone();A.defines.HORIZONTAL_PASS=1;let v=new wt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let h=this.type;this.render=function(C,S,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let E=i.getRenderTarget(),y=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Dn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=h!==pn&&this.type===pn,G=h===pn&&this.type!==pn;for(let N=0,k=C.length;N<k;N++){let K=C[N],Q=K.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let $=Q.getFrameExtents();if(s.multiply($),o.copy(Q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/$.x),s.x=o.x*$.x,Q.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/$.y),s.y=o.y*$.y,Q.mapSize.y=o.y)),Q.map===null||F===!0||G===!0){let ie=this.type!==pn?{minFilter:Ut,magFilter:Ut}:{};Q.map!==null&&Q.map.dispose(),Q.map=new gt(s.x,s.y,ie),Q.map.texture.name=K.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let Z=Q.getViewportCount();for(let ie=0;ie<Z;ie++){let pe=Q.getViewport(ie);r.set(o.x*pe.x,o.y*pe.y,o.x*pe.z,o.y*pe.w),D.viewport(r),Q.updateMatrices(K,ie),n=Q.getFrustum(),x(S,R,Q.camera,K,this.type)}Q.isPointLightShadow!==!0&&this.type===pn&&I(Q,R),Q.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(E,y,B)};function I(C,S){let R=e.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,A.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,A.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new gt(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(S,null,R,u,_,null),A.uniforms.shadow_pass.value=C.mapPass.texture,A.uniforms.resolution.value=C.mapSize,A.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(S,null,R,A,_,null)}function g(C,S,R,E){let y=null,B=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)y=B;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=y.uuid,F=S.uuid,G=l[D];G===void 0&&(G={},l[D]=G);let N=G[F];N===void 0&&(N=y.clone(),G[F]=N,S.addEventListener("dispose",M)),y=N}if(y.visible=S.visible,y.wireframe=S.wireframe,E===pn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:d[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=R}return y}function x(C,S,R,E,y){if(C.visible===!1)return;if(C.layers.test(S.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===pn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let F=e.update(C),G=C.material;if(Array.isArray(G)){let N=F.groups;for(let k=0,K=N.length;k<K;k++){let Q=N[k],$=G[Q.materialIndex];if($&&$.visible){let Z=g(C,$,E,y);C.onBeforeShadow(i,C,S,R,F,Z,Q),i.renderBufferDirect(R,null,F,Z,C,Q),C.onAfterShadow(i,C,S,R,F,Z,Q)}}}else if(G.visible){let N=g(C,G,E,y);C.onBeforeShadow(i,C,S,R,F,N,null),i.renderBufferDirect(R,null,F,N,C,null),C.onAfterShadow(i,C,S,R,F,N,null)}}let D=C.children;for(let F=0,G=D.length;F<G;F++)x(D[F],S,R,E,y)}function M(C){C.target.removeEventListener("dispose",M);for(let R in l){let E=l[R],y=C.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}var HA={[Fo]:Uo,[No]:Qo,[zo]:Oo,[hi]:ko,[Uo]:Fo,[Qo]:No,[Oo]:zo,[ko]:hi};function WA(i,e){function t(){let P=!1,re=new et,le=null,ye=new et(0,0,0,0);return{setMask:function(te){le!==te&&!P&&(i.colorMask(te,te,te,te),le=te)},setLocked:function(te){P=te},setClear:function(te,j,be,Ue,it){it===!0&&(te*=Ue,j*=Ue,be*=Ue),re.set(te,j,be,Ue),ye.equals(re)===!1&&(i.clearColor(te,j,be,Ue),ye.copy(re))},reset:function(){P=!1,le=null,ye.set(-1,0,0,0)}}}function n(){let P=!1,re=!1,le=null,ye=null,te=null;return{setReversed:function(j){if(re!==j){let be=e.get("EXT_clip_control");j?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),re=j;let Ue=te;te=null,this.setClear(Ue)}},getReversed:function(){return re},setTest:function(j){j?Y(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(j){le!==j&&!P&&(i.depthMask(j),le=j)},setFunc:function(j){if(re&&(j=HA[j]),ye!==j){switch(j){case Fo:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case hi:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=j}},setLocked:function(j){P=j},setClear:function(j){te!==j&&(re&&(j=1-j),i.clearDepth(j),te=j)},reset:function(){P=!1,le=null,ye=null,te=null,re=!1}}}function s(){let P=!1,re=null,le=null,ye=null,te=null,j=null,be=null,Ue=null,it=null;return{setTest:function(Ke){P||(Ke?Y(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Ke){re!==Ke&&!P&&(i.stencilMask(Ke),re=Ke)},setFunc:function(Ke,wn,ln){(le!==Ke||ye!==wn||te!==ln)&&(i.stencilFunc(Ke,wn,ln),le=Ke,ye=wn,te=ln)},setOp:function(Ke,wn,ln){(j!==Ke||be!==wn||Ue!==ln)&&(i.stencilOp(Ke,wn,ln),j=Ke,be=wn,Ue=ln)},setLocked:function(Ke){P=Ke},setClear:function(Ke){it!==Ke&&(i.clearStencil(Ke),it=Ke)},reset:function(){P=!1,re=null,le=null,ye=null,te=null,j=null,be=null,Ue=null,it=null}}}let o=new t,r=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},d={},u=new WeakMap,A=[],v=null,_=!1,p=null,h=null,I=null,g=null,x=null,M=null,C=null,S=new Je(0,0,0),R=0,E=!1,y=null,B=null,D=null,F=null,G=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=K>=1):Q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=K>=2);let $=null,Z={},ie=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Ie=new et().fromArray(ie),he=new et().fromArray(pe);function Be(P,re,le,ye){let te=new Uint8Array(4),j=i.createTexture();i.bindTexture(P,j),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<le;be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(re+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return j}let X={};X[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),r.setFunc(hi),Te(!1),me(_a),Y(i.CULL_FACE),ke(Dn);function Y(P){f[P]!==!0&&(i.enable(P),f[P]=!0)}function ae(P){f[P]!==!1&&(i.disable(P),f[P]=!1)}function ge(P,re){return d[P]!==re?(i.bindFramebuffer(P,re),d[P]=re,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function se(P,re){let le=A,ye=!1;if(P){le=u.get(re),le===void 0&&(le=[],u.set(re,le));let te=P.textures;if(le.length!==te.length||le[0]!==i.COLOR_ATTACHMENT0){for(let j=0,be=te.length;j<be;j++)le[j]=i.COLOR_ATTACHMENT0+j;le.length=te.length,ye=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ye=!0);ye&&i.drawBuffers(le)}function Ae(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let Oe={[qn]:i.FUNC_ADD,[Wl]:i.FUNC_SUBTRACT,[ql]:i.FUNC_REVERSE_SUBTRACT};Oe[Xl]=i.MIN,Oe[Yl]=i.MAX;let T={[Jl]:i.ZERO,[Kl]:i.ONE,[Zl]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[ic]:i.SRC_ALPHA_SATURATE,[tc]:i.DST_COLOR,[$l]:i.DST_ALPHA,[jl]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[nc]:i.ONE_MINUS_DST_COLOR,[ec]:i.ONE_MINUS_DST_ALPHA,[sc]:i.CONSTANT_COLOR,[oc]:i.ONE_MINUS_CONSTANT_COLOR,[rc]:i.CONSTANT_ALPHA,[ac]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(P,re,le,ye,te,j,be,Ue,it,Ke){if(P===Dn){_===!0&&(ae(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),P!==Hl){if(P!==p||Ke!==E){if((h!==qn||x!==qn)&&(i.blendEquation(i.FUNC_ADD),h=qn,x=qn),Ke)switch(P){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case ba:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ia:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ba:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ia:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}I=null,g=null,M=null,C=null,S.set(0,0,0),R=0,p=P,E=Ke}return}te=te||re,j=j||le,be=be||ye,(re!==h||te!==x)&&(i.blendEquationSeparate(Oe[re],Oe[te]),h=re,x=te),(le!==I||ye!==g||j!==M||be!==C)&&(i.blendFuncSeparate(T[le],T[ye],T[j],T[be]),I=le,g=ye,M=j,C=be),(Ue.equals(S)===!1||it!==R)&&(i.blendColor(Ue.r,Ue.g,Ue.b,it),S.copy(Ue),R=it),p=P,E=!1}function Se(P,re){P.side===vt?ae(i.CULL_FACE):Y(i.CULL_FACE);let le=P.side===Et;re&&(le=!le),Te(le),P.blending===ci&&P.transparent===!1?ke(Dn):ke(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),o.setMask(P.colorWrite);let ye=P.stencilWrite;a.setTest(ye),ye&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_e(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function me(P){P!==Ol?(Y(i.CULL_FACE),P!==B&&(P===_a?i.cullFace(i.BACK):P===Gl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),B=P}function tt(P){P!==D&&(k&&i.lineWidth(P),D=P)}function _e(P,re,le){P?(Y(i.POLYGON_OFFSET_FILL),(F!==re||G!==le)&&(i.polygonOffset(re,le),F=re,G=le)):ae(i.POLYGON_OFFSET_FILL)}function Ne(P){P?Y(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function ut(P){P===void 0&&(P=i.TEXTURE0+N-1),$!==P&&(i.activeTexture(P),$=P)}function at(P,re,le){le===void 0&&($===null?le=i.TEXTURE0+N-1:le=$);let ye=Z[le];ye===void 0&&(ye={type:void 0,texture:void 0},Z[le]=ye),(ye.type!==P||ye.texture!==re)&&($!==le&&(i.activeTexture(le),$=le),i.bindTexture(P,re||X[P]),ye.type=P,ye.texture=re)}function w(){let P=Z[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function V(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ee(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function oe(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(P){Ie.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Ie.copy(P))}function Pe(P){he.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),he.copy(P))}function Me(P,re){let le=l.get(re);le===void 0&&(le=new WeakMap,l.set(re,le));let ye=le.get(P);ye===void 0&&(ye=i.getUniformBlockIndex(re,P.name),le.set(P,ye))}function fe(P,re){let ye=l.get(re).get(P);c.get(re)!==ye&&(i.uniformBlockBinding(re,ye,P.__bindingPointIndex),c.set(re,ye))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},$=null,Z={},d={},u=new WeakMap,A=[],v=null,_=!1,p=null,h=null,I=null,g=null,x=null,M=null,C=null,S=new Je(0,0,0),R=0,E=!1,y=null,B=null,D=null,F=null,G=null,Ie.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Y,disable:ae,bindFramebuffer:ge,drawBuffers:se,useProgram:Ae,setBlending:ke,setMaterial:Se,setFlipSided:Te,setCullFace:me,setLineWidth:tt,setPolygonOffset:_e,setScissorTest:Ne,activeTexture:ut,bindTexture:at,unbindTexture:w,compressedTexImage2D:m,compressedTexImage3D:L,texImage2D:Ce,texImage3D:oe,updateUBOMapping:Me,uniformBlockBinding:fe,texStorage2D:ee,texStorage3D:Ee,texSubImage2D:V,texSubImage3D:J,compressedTexSubImage2D:H,compressedTexSubImage3D:ve,scissor:ue,viewport:Pe,reset:Qe}}function qA(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,f=new WeakMap,d,u=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,m){return A?new OffscreenCanvas(w,m):us("canvas")}function _(w,m,L){let V=1,J=at(w);if((J.width>L||J.height>L)&&(V=L/Math.max(J.width,J.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let H=Math.floor(V*J.width),ve=Math.floor(V*J.height);d===void 0&&(d=v(H,ve));let ee=m?v(H,ve):d;return ee.width=H,ee.height=ve,ee.getContext("2d").drawImage(w,0,0,H,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+ve+")."),ee}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function p(w){return w.generateMipmaps}function h(w){i.generateMipmap(w)}function I(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(w,m,L,V,J=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let H=m;if(m===i.RED&&(L===i.FLOAT&&(H=i.R32F),L===i.HALF_FLOAT&&(H=i.R16F),L===i.UNSIGNED_BYTE&&(H=i.R8)),m===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(H=i.R8UI),L===i.UNSIGNED_SHORT&&(H=i.R16UI),L===i.UNSIGNED_INT&&(H=i.R32UI),L===i.BYTE&&(H=i.R8I),L===i.SHORT&&(H=i.R16I),L===i.INT&&(H=i.R32I)),m===i.RG&&(L===i.FLOAT&&(H=i.RG32F),L===i.HALF_FLOAT&&(H=i.RG16F),L===i.UNSIGNED_BYTE&&(H=i.RG8)),m===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(H=i.RG8UI),L===i.UNSIGNED_SHORT&&(H=i.RG16UI),L===i.UNSIGNED_INT&&(H=i.RG32UI),L===i.BYTE&&(H=i.RG8I),L===i.SHORT&&(H=i.RG16I),L===i.INT&&(H=i.RG32I)),m===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(H=i.RGB8UI),L===i.UNSIGNED_SHORT&&(H=i.RGB16UI),L===i.UNSIGNED_INT&&(H=i.RGB32UI),L===i.BYTE&&(H=i.RGB8I),L===i.SHORT&&(H=i.RGB16I),L===i.INT&&(H=i.RGB32I)),m===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),L===i.UNSIGNED_INT&&(H=i.RGBA32UI),L===i.BYTE&&(H=i.RGBA8I),L===i.SHORT&&(H=i.RGBA16I),L===i.INT&&(H=i.RGBA32I)),m===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),m===i.RGBA){let ve=J?fs:qe.getTransfer(V);L===i.FLOAT&&(H=i.RGBA32F),L===i.HALF_FLOAT&&(H=i.RGBA16F),L===i.UNSIGNED_BYTE&&(H=ve===Ze?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function x(w,m){let L;return w?m===null||m===gn||m===Zi?L=i.DEPTH24_STENCIL8:m===qt?L=i.DEPTH32F_STENCIL8:m===Ji&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===gn||m===Zi?L=i.DEPTH_COMPONENT24:m===qt?L=i.DEPTH_COMPONENT32F:m===Ji&&(L=i.DEPTH_COMPONENT16),L}function M(w,m){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ut&&w.minFilter!==Lt?Math.log2(Math.max(m.width,m.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?m.mipmaps.length:1}function C(w){let m=w.target;m.removeEventListener("dispose",C),R(m),m.isVideoTexture&&f.delete(m)}function S(w){let m=w.target;m.removeEventListener("dispose",S),y(m)}function R(w){let m=n.get(w);if(m.__webglInit===void 0)return;let L=w.source,V=u.get(L);if(V){let J=V[m.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(w),Object.keys(V).length===0&&u.delete(L)}n.remove(w)}function E(w){let m=n.get(w);i.deleteTexture(m.__webglTexture);let L=w.source,V=u.get(L);delete V[m.__cacheKey],r.memory.textures--}function y(w){let m=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(m.__webglFramebuffer[V]))for(let J=0;J<m.__webglFramebuffer[V].length;J++)i.deleteFramebuffer(m.__webglFramebuffer[V][J]);else i.deleteFramebuffer(m.__webglFramebuffer[V]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[V])}else{if(Array.isArray(m.__webglFramebuffer))for(let V=0;V<m.__webglFramebuffer.length;V++)i.deleteFramebuffer(m.__webglFramebuffer[V]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let V=0;V<m.__webglColorRenderbuffer.length;V++)m.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[V]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let L=w.textures;for(let V=0,J=L.length;V<J;V++){let H=n.get(L[V]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),r.memory.textures--),n.remove(L[V])}n.remove(w)}let B=0;function D(){B=0}function F(){let w=B;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),B+=1,w}function G(w){let m=[];return m.push(w.wrapS),m.push(w.wrapT),m.push(w.wrapR||0),m.push(w.magFilter),m.push(w.minFilter),m.push(w.anisotropy),m.push(w.internalFormat),m.push(w.format),m.push(w.type),m.push(w.generateMipmaps),m.push(w.premultiplyAlpha),m.push(w.flipY),m.push(w.unpackAlignment),m.push(w.colorSpace),m.join()}function N(w,m){let L=n.get(w);if(w.isVideoTexture&&Ne(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&L.__version!==w.version){let V=w.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(L,w,m);return}}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+m)}function k(w,m){let L=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){X(L,w,m);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+m)}function K(w,m){let L=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){X(L,w,m);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+m)}function Q(w,m){let L=n.get(w);if(w.version>0&&L.__version!==w.version){Y(L,w,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+m)}let $={[Vt]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},Z={[Ut]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},ie={[wc]:i.NEVER,[Sc]:i.ALWAYS,[Ec]:i.LESS,[Ls]:i.LEQUAL,[bc]:i.EQUAL,[Mc]:i.GEQUAL,[Ic]:i.GREATER,[Cc]:i.NOTEQUAL};function pe(w,m){if(m.type===qt&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===Lt||m.magFilter===Ho||m.magFilter===Ms||m.magFilter===An||m.minFilter===Lt||m.minFilter===Ho||m.minFilter===Ms||m.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,$[m.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,$[m.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,$[m.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Z[m.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Z[m.minFilter]),m.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ie[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Ut||m.minFilter!==Ms&&m.minFilter!==An||m.type===qt&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Ie(w,m){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,m.addEventListener("dispose",C));let V=m.source,J=u.get(V);J===void 0&&(J={},u.set(V,J));let H=G(m);if(H!==w.__cacheKey){J[H]===void 0&&(J[H]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,L=!0),J[H].usedTimes++;let ve=J[w.__cacheKey];ve!==void 0&&(J[w.__cacheKey].usedTimes--,ve.usedTimes===0&&E(m)),w.__cacheKey=H,w.__webglTexture=J[H].texture}return L}function he(w,m,L){return Math.floor(Math.floor(w/L)/m)}function Be(w,m,L,V){let H=w.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,L,V,m.data);else{H.sort((oe,ue)=>oe.start-ue.start);let ve=0;for(let oe=1;oe<H.length;oe++){let ue=H[ve],Pe=H[oe],Me=ue.start+ue.count,fe=he(Pe.start,m.width,4),Qe=he(ue.start,m.width,4);Pe.start<=Me+1&&fe===Qe&&he(Pe.start+Pe.count-1,m.width,4)===fe?ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start):(++ve,H[ve]=Pe)}H.length=ve+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let oe=0,ue=H.length;oe<ue;oe++){let Pe=H[oe],Me=Math.floor(Pe.start/4),fe=Math.ceil(Pe.count/4),Qe=Me%m.width,P=Math.floor(Me/m.width),re=fe,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,Qe,P,re,le,L,V,m.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function X(w,m,L){let V=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(V=i.TEXTURE_3D);let J=Ie(w,m),H=m.source;t.bindTexture(V,w.__webglTexture,i.TEXTURE0+L);let ve=n.get(H);if(H.version!==ve.__version||J===!0){t.activeTexture(i.TEXTURE0+L);let ee=qe.getPrimaries(qe.workingColorSpace),Ee=m.colorSpace===Pn?null:qe.getPrimaries(m.colorSpace),Ce=m.colorSpace===Pn||ee===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let oe=_(m.image,!1,s.maxTextureSize);oe=ut(m,oe);let ue=o.convert(m.format,m.colorSpace),Pe=o.convert(m.type),Me=g(m.internalFormat,ue,Pe,m.colorSpace,m.isVideoTexture);pe(V,m);let fe,Qe=m.mipmaps,P=m.isVideoTexture!==!0,re=ve.__version===void 0||J===!0,le=H.dataReady,ye=M(m,oe);if(m.isDepthTexture)Me=x(m.format===ji,m.type),re&&(P?t.texStorage2D(i.TEXTURE_2D,1,Me,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Me,oe.width,oe.height,0,ue,Pe,null));else if(m.isDataTexture)if(Qe.length>0){P&&re&&t.texStorage2D(i.TEXTURE_2D,ye,Me,Qe[0].width,Qe[0].height);for(let te=0,j=Qe.length;te<j;te++)fe=Qe[te],P?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,Pe,fe.data):t.texImage2D(i.TEXTURE_2D,te,Me,fe.width,fe.height,0,ue,Pe,fe.data);m.generateMipmaps=!1}else P?(re&&t.texStorage2D(i.TEXTURE_2D,ye,Me,oe.width,oe.height),le&&Be(m,oe,ue,Pe)):t.texImage2D(i.TEXTURE_2D,0,Me,oe.width,oe.height,0,ue,Pe,oe.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){P&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Me,Qe[0].width,Qe[0].height,oe.depth);for(let te=0,j=Qe.length;te<j;te++)if(fe=Qe[te],m.format!==Zt)if(ue!==null)if(P){if(le)if(m.layerUpdates.size>0){let be=Qa(fe.width,fe.height,m.format,m.type);for(let Ue of m.layerUpdates){let it=fe.data.subarray(Ue*be/fe.data.BYTES_PER_ELEMENT,(Ue+1)*be/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ue,fe.width,fe.height,1,ue,it)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,oe.depth,ue,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Me,fe.width,fe.height,oe.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,oe.depth,ue,Pe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Me,fe.width,fe.height,oe.depth,0,ue,Pe,fe.data)}else{P&&re&&t.texStorage2D(i.TEXTURE_2D,ye,Me,Qe[0].width,Qe[0].height);for(let te=0,j=Qe.length;te<j;te++)fe=Qe[te],m.format!==Zt?ue!==null?P?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Me,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,Pe,fe.data):t.texImage2D(i.TEXTURE_2D,te,Me,fe.width,fe.height,0,ue,Pe,fe.data)}else if(m.isDataArrayTexture)if(P){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Me,oe.width,oe.height,oe.depth),le)if(m.layerUpdates.size>0){let te=Qa(oe.width,oe.height,m.format,m.type);for(let j of m.layerUpdates){let be=oe.data.subarray(j*te/oe.data.BYTES_PER_ELEMENT,(j+1)*te/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,oe.width,oe.height,1,ue,Pe,be)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ue,Pe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,oe.width,oe.height,oe.depth,0,ue,Pe,oe.data);else if(m.isData3DTexture)P?(re&&t.texStorage3D(i.TEXTURE_3D,ye,Me,oe.width,oe.height,oe.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ue,Pe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Me,oe.width,oe.height,oe.depth,0,ue,Pe,oe.data);else if(m.isFramebufferTexture){if(re)if(P)t.texStorage2D(i.TEXTURE_2D,ye,Me,oe.width,oe.height);else{let te=oe.width,j=oe.height;for(let be=0;be<ye;be++)t.texImage2D(i.TEXTURE_2D,be,Me,te,j,0,ue,Pe,null),te>>=1,j>>=1}}else if(Qe.length>0){if(P&&re){let te=at(Qe[0]);t.texStorage2D(i.TEXTURE_2D,ye,Me,te.width,te.height)}for(let te=0,j=Qe.length;te<j;te++)fe=Qe[te],P?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue,Pe,fe):t.texImage2D(i.TEXTURE_2D,te,Me,ue,Pe,fe);m.generateMipmaps=!1}else if(P){if(re){let te=at(oe);t.texStorage2D(i.TEXTURE_2D,ye,Me,te.width,te.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Pe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Me,ue,Pe,oe);p(m)&&h(V),ve.__version=H.version,m.onUpdate&&m.onUpdate(m)}w.__version=m.version}function Y(w,m,L){if(m.image.length!==6)return;let V=Ie(w,m),J=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+L);let H=n.get(J);if(J.version!==H.__version||V===!0){t.activeTexture(i.TEXTURE0+L);let ve=qe.getPrimaries(qe.workingColorSpace),ee=m.colorSpace===Pn?null:qe.getPrimaries(m.colorSpace),Ee=m.colorSpace===Pn||ve===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ce=m.isCompressedTexture||m.image[0].isCompressedTexture,oe=m.image[0]&&m.image[0].isDataTexture,ue=[];for(let j=0;j<6;j++)!Ce&&!oe?ue[j]=_(m.image[j],!0,s.maxCubemapSize):ue[j]=oe?m.image[j].image:m.image[j],ue[j]=ut(m,ue[j]);let Pe=ue[0],Me=o.convert(m.format,m.colorSpace),fe=o.convert(m.type),Qe=g(m.internalFormat,Me,fe,m.colorSpace),P=m.isVideoTexture!==!0,re=H.__version===void 0||V===!0,le=J.dataReady,ye=M(m,Pe);pe(i.TEXTURE_CUBE_MAP,m);let te;if(Ce){P&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Qe,Pe.width,Pe.height);for(let j=0;j<6;j++){te=ue[j].mipmaps;for(let be=0;be<te.length;be++){let Ue=te[be];m.format!==Zt?Me!==null?P?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,0,0,Ue.width,Ue.height,Me,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,Qe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,0,0,Ue.width,Ue.height,Me,fe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,Qe,Ue.width,Ue.height,0,Me,fe,Ue.data)}}}else{if(te=m.mipmaps,P&&re){te.length>0&&ye++;let j=at(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Qe,j.width,j.height)}for(let j=0;j<6;j++)if(oe){P?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ue[j].width,ue[j].height,Me,fe,ue[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,ue[j].width,ue[j].height,0,Me,fe,ue[j].data);for(let be=0;be<te.length;be++){let it=te[be].image[j].image;P?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,0,0,it.width,it.height,Me,fe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,Qe,it.width,it.height,0,Me,fe,it.data)}}else{P?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me,fe,ue[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,Me,fe,ue[j]);for(let be=0;be<te.length;be++){let Ue=te[be];P?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,0,0,Me,fe,Ue.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,Qe,Me,fe,Ue.image[j])}}}p(m)&&h(i.TEXTURE_CUBE_MAP),H.__version=J.version,m.onUpdate&&m.onUpdate(m)}w.__version=m.version}function ae(w,m,L,V,J,H){let ve=o.convert(L.format,L.colorSpace),ee=o.convert(L.type),Ee=g(L.internalFormat,ve,ee,L.colorSpace),Ce=n.get(m),oe=n.get(L);if(oe.__renderTarget=m,!Ce.__hasExternalTextures){let ue=Math.max(1,m.width>>H),Pe=Math.max(1,m.height>>H);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,H,Ee,ue,Pe,m.depth,0,ve,ee,null):t.texImage2D(J,H,Ee,ue,Pe,0,ve,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),_e(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,J,oe.__webglTexture,0,tt(m)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,J,oe.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(w,m,L){if(i.bindRenderbuffer(i.RENDERBUFFER,w),m.depthBuffer){let V=m.depthTexture,J=V&&V.isDepthTexture?V.type:null,H=x(m.stencilBuffer,J),ve=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=tt(m);_e(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,H,m.width,m.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,H,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,H,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,w)}else{let V=m.textures;for(let J=0;J<V.length;J++){let H=V[J],ve=o.convert(H.format,H.colorSpace),ee=o.convert(H.type),Ee=g(H.internalFormat,ve,ee,H.colorSpace),Ce=tt(m);L&&_e(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Ee,m.width,m.height):_e(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Ee,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(w,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(m.depthTexture);V.__renderTarget=m,(!V.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),N(m.depthTexture,0);let J=V.__webglTexture,H=tt(m);if(m.depthTexture.format===Hi)_e(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(m.depthTexture.format===ji)_e(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ae(w){let m=n.get(w),L=w.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==w.depthTexture){let V=w.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),V){let J=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,V.removeEventListener("dispose",J)};V.addEventListener("dispose",J),m.__depthDisposeCallback=J}m.__boundDepthTexture=V}if(w.depthTexture&&!m.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let V=w.texture.mipmaps;V&&V.length>0?se(m.__webglFramebuffer[0],w):se(m.__webglFramebuffer,w)}else if(L){m.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[V]),m.__webglDepthbuffer[V]===void 0)m.__webglDepthbuffer[V]=i.createRenderbuffer(),ge(m.__webglDepthbuffer[V],w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=m.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}else{let V=w.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),ge(m.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(w,m,L){let V=n.get(w);m!==void 0&&ae(V.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Ae(w)}function T(w){let m=w.texture,L=n.get(w),V=n.get(m);w.addEventListener("dispose",S);let J=w.textures,H=w.isWebGLCubeRenderTarget===!0,ve=J.length>1;if(ve||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=m.version,r.memory.textures++),H){L.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer[ee]=[];for(let Ee=0;Ee<m.mipmaps.length;Ee++)L.__webglFramebuffer[ee][Ee]=i.createFramebuffer()}else L.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer=[];for(let ee=0;ee<m.mipmaps.length;ee++)L.__webglFramebuffer[ee]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ee=0,Ee=J.length;ee<Ee;ee++){let Ce=n.get(J[ee]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),r.memory.textures++)}if(w.samples>0&&_e(w)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ee=0;ee<J.length;ee++){let Ee=J[ee];L.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ee]);let Ce=o.convert(Ee.format,Ee.colorSpace),oe=o.convert(Ee.type),ue=g(Ee.internalFormat,Ce,oe,Ee.colorSpace,w.isXRRenderTarget===!0),Pe=tt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ue,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,L.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),pe(i.TEXTURE_CUBE_MAP,m);for(let ee=0;ee<6;ee++)if(m.mipmaps&&m.mipmaps.length>0)for(let Ee=0;Ee<m.mipmaps.length;Ee++)ae(L.__webglFramebuffer[ee][Ee],w,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee);else ae(L.__webglFramebuffer[ee],w,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(m)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ee=0,Ee=J.length;ee<Ee;ee++){let Ce=J[ee],oe=n.get(Ce),ue=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,oe.__webglTexture),pe(ue,Ce),ae(L.__webglFramebuffer,w,Ce,i.COLOR_ATTACHMENT0+ee,ue,0),p(Ce)&&h(ue)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,V.__webglTexture),pe(ee,m),m.mipmaps&&m.mipmaps.length>0)for(let Ee=0;Ee<m.mipmaps.length;Ee++)ae(L.__webglFramebuffer[Ee],w,m,i.COLOR_ATTACHMENT0,ee,Ee);else ae(L.__webglFramebuffer,w,m,i.COLOR_ATTACHMENT0,ee,0);p(m)&&h(ee),t.unbindTexture()}w.depthBuffer&&Ae(w)}function ke(w){let m=w.textures;for(let L=0,V=m.length;L<V;L++){let J=m[L];if(p(J)){let H=I(w),ve=n.get(J).__webglTexture;t.bindTexture(H,ve),h(H),t.unbindTexture()}}}let Se=[],Te=[];function me(w){if(w.samples>0){if(_e(w)===!1){let m=w.textures,L=w.width,V=w.height,J=i.COLOR_BUFFER_BIT,H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(w),ee=m.length>1;if(ee)for(let Ce=0;Ce<m.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Ee=w.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ce=0;Ce<m.length;Ce++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ce]);let oe=n.get(m[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,L,V,0,0,L,V,J,i.NEAREST),c===!0&&(Se.length=0,Te.length=0,Se.push(i.COLOR_ATTACHMENT0+Ce),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Se.push(H),Te.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Ce=0;Ce<m.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ce]);let oe=n.get(m[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let m=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function tt(w){return Math.min(s.maxSamples,w.samples)}function _e(w){let m=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Ne(w){let m=r.render.frame;f.get(w)!==m&&(f.set(w,m),w.update())}function ut(w,m){let L=w.colorSpace,V=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==fi&&L!==Pn&&(qe.getTransfer(L)===Ze?(V!==Zt||J!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),m}function at(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=Oe,this.setupRenderTarget=T,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=_e}function XA(i,e){function t(n,s=Pn){let o,r=qe.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ra)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Da)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ba)return i.BYTE;if(n===Ta)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===qt)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===La)return i.ALPHA;if(n===Pa)return i.RGB;if(n===Zt)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Yo)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===Ko)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===Bs||n===Ts||n===Rs||n===Ds)if(r===Ze)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Bs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ts)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Bs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ts)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===$o||n===er||n===tr)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===jo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===er)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nr||n===ir||n===sr)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===nr||n===ir)return r===Ze?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===sr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===or||n===rr||n===ar||n===lr||n===cr||n===hr||n===fr||n===dr||n===ur||n===pr||n===Ar||n===mr||n===gr||n===vr)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===or)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ar)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ur)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ar)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vr)return r===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===yr||n===_r)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===xr)return r===Ze?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_r)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wr||n===Er||n===br||n===Ir)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===wr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Er)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===br)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ir)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var YA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JA=`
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

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:YA,fragmentShader:JA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends Tn{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,f=null,d=null,u=null,A=null,v=null,_=typeof XRWebGLBinding<"u",p=new $a,h={},I=t.getContextAttributes(),g=null,x=null,M=[],C=[],S=new We,R=null,E=new St;E.viewport=new et;let y=new St;y.viewport=new et;let B=[E,y],D=new Po,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=M[X];return Y===void 0&&(Y=new Xi,M[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=M[X];return Y===void 0&&(Y=new Xi,M[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=M[X];return Y===void 0&&(Y=new Xi,M[X]=Y),Y.getHandSpace()};function N(X){let Y=C.indexOf(X.inputSource);if(Y===-1)return;let ae=M[Y];ae!==void 0&&(ae.update(X.inputSource,X.frame,l||r),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let X=0;X<M.length;X++){let Y=C[X];Y!==null&&(C[X]=null,M[X].disconnect(Y))}F=null,G=null,p.reset();for(let X in h)delete h[X];e.setRenderTarget(g),A=null,u=null,d=null,s=null,x=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:A},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),I.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ge=null,se=null;I.depth&&(se=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=I.stencil?ji:Hi,ge=I.stencil?Zi:gn);let Ae={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(Ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new gt(u.textureWidth,u.textureHeight,{format:Zt,type:mn,depthTexture:new Rn(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};A=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),x=new gt(A.framebufferWidth,A.framebufferHeight,{format:Zt,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(X){for(let Y=0;Y<X.removed.length;Y++){let ae=X.removed[Y],ge=C.indexOf(ae);ge>=0&&(C[ge]=null,M[ge].disconnect(ae))}for(let Y=0;Y<X.added.length;Y++){let ae=X.added[Y],ge=C.indexOf(ae);if(ge===-1){for(let Ae=0;Ae<M.length;Ae++)if(Ae>=C.length){C.push(ae),ge=Ae;break}else if(C[Ae]===null){C[Ae]=ae,ge=Ae;break}if(ge===-1)break}let se=M[ge];se&&se.connect(ae)}}let Q=new O,$=new O;function Z(X,Y,ae){Q.setFromMatrixPosition(Y.matrixWorld),$.setFromMatrixPosition(ae.matrixWorld);let ge=Q.distanceTo($),se=Y.projectionMatrix.elements,Ae=ae.projectionMatrix.elements,Oe=se[14]/(se[10]-1),T=se[14]/(se[10]+1),ke=(se[9]+1)/se[5],Se=(se[9]-1)/se[5],Te=(se[8]-1)/se[0],me=(Ae[8]+1)/Ae[0],tt=Oe*Te,_e=Oe*me,Ne=ge/(-Te+me),ut=Ne*-Te;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ut),X.translateZ(Ne),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),se[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let at=Oe+Ne,w=T+Ne,m=tt-ut,L=_e+(ge-ut),V=ke*T/w*at,J=Se*T/w*at;X.projectionMatrix.makePerspective(m,L,V,J,at,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ie(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Y=X.near,ae=X.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),D.near=y.near=E.near=Y,D.far=y.far=E.far=ae,(F!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,G=D.far),D.layers.mask=X.layers.mask|6,E.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let ge=X.parent,se=D.cameras;ie(D,ge);for(let Ae=0;Ae<se.length;Ae++)ie(se[Ae],ge);se.length===2?Z(D,E,y):D.projectionMatrix.copy(E.projectionMatrix),pe(X,D,ge)};function pe(X,Y,ae){ae===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ao*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&A===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(X){return h[X]};let Ie=null;function he(X,Y){if(f=Y.getViewerPose(l||r),v=Y,f!==null){let ae=f.views;A!==null&&(e.setRenderTargetFramebuffer(x,A.framebuffer),e.setRenderTarget(x));let ge=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let T=0;T<ae.length;T++){let ke=ae[T],Se=null;if(A!==null)Se=A.getViewport(ke);else{let me=d.getViewSubImage(u,ke);Se=me.viewport,T===0&&(e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x))}let Te=B[T];Te===void 0&&(Te=new St,Te.layers.enable(T),Te.viewport=new et,B[T]=Te),Te.matrix.fromArray(ke.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(ke.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Se.x,Se.y,Se.width,Se.height),T===0&&(D.matrix.copy(Te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(Te)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let T=d.getDepthInformation(ae[0]);T&&T.isValid&&T.texture&&p.init(T,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let T=0;T<ae.length;T++){let ke=ae[T].camera;if(ke){let Se=h[ke];Se||(Se=new _s,h[ke]=Se);let Te=d.getCameraImage(ke);Se.sourceTexture=Te}}}}for(let ae=0;ae<M.length;ae++){let ge=C[ae],se=M[ae];ge!==null&&se!==void 0&&se.update(ge,Y,l||r)}Ie&&Ie(X,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),v=null}let Be=new ih;Be.setAnimationLoop(he),this.setAnimationLoop=function(X){Ie=X},this.dispose=function(){}}},Ii=new dn,KA=new rt;function ZA(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Na(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,I,g,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(p,h):h.isMeshToonMaterial?(o(p,h),d(p,h)):h.isMeshPhongMaterial?(o(p,h),f(p,h)):h.isMeshStandardMaterial?(o(p,h),u(p,h),h.isMeshPhysicalMaterial&&A(p,h,x)):h.isMeshMatcapMaterial?(o(p,h),v(p,h)):h.isMeshDepthMaterial?o(p,h):h.isMeshDistanceMaterial?(o(p,h),_(p,h)):h.isMeshNormalMaterial?o(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?c(p,h,I,g):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Et&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Et&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let I=e.get(h),g=I.envMap,x=I.envMapRotation;g&&(p.envMap.value=g,Ii.copy(x),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),p.envMapRotation.value.setFromMatrix4(KA.makeRotationFromEuler(Ii)),p.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,I,g){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*I,p.scale.value=g*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function A(p,h,I){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Et&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){let I=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jA(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,g){let x=g.program;n.uniformBlockBinding(I,x)}function l(I,g){let x=s[I.id];x===void 0&&(v(I),x=f(I),s[I.id]=x,I.addEventListener("dispose",p));let M=g.program;n.updateUBOMapping(I,M);let C=e.render.frame;o[I.id]!==C&&(u(I),o[I.id]=C)}function f(I){let g=d();I.__bindingPointIndex=g;let x=i.createBuffer(),M=I.__size,C=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,x),x}function d(){for(let I=0;I<a;I++)if(r.indexOf(I)===-1)return r.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(I){let g=s[I.id],x=I.uniforms,M=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let C=0,S=x.length;C<S;C++){let R=Array.isArray(x[C])?x[C]:[x[C]];for(let E=0,y=R.length;E<y;E++){let B=R[E];if(A(B,C,E,M)===!0){let D=B.__offset,F=Array.isArray(B.value)?B.value:[B.value],G=0;for(let N=0;N<F.length;N++){let k=F[N],K=_(k);typeof k=="number"||typeof k=="boolean"?(B.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+G,B.__data)):k.isMatrix3?(B.__data[0]=k.elements[0],B.__data[1]=k.elements[1],B.__data[2]=k.elements[2],B.__data[3]=0,B.__data[4]=k.elements[3],B.__data[5]=k.elements[4],B.__data[6]=k.elements[5],B.__data[7]=0,B.__data[8]=k.elements[6],B.__data[9]=k.elements[7],B.__data[10]=k.elements[8],B.__data[11]=0):(k.toArray(B.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(I,g,x,M){let C=I.value,S=g+"_"+x;if(M[S]===void 0)return typeof C=="number"||typeof C=="boolean"?M[S]=C:M[S]=C.clone(),!0;{let R=M[S];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return M[S]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function v(I){let g=I.uniforms,x=0,M=16;for(let S=0,R=g.length;S<R;S++){let E=Array.isArray(g[S])?g[S]:[g[S]];for(let y=0,B=E.length;y<B;y++){let D=E[y],F=Array.isArray(D.value)?D.value:[D.value];for(let G=0,N=F.length;G<N;G++){let k=F[G],K=_(k),Q=x%M,$=Q%K.boundary,Z=Q+$;x+=$,Z!==0&&M-Z<K.storage&&(x+=M-Z),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=K.storage}}}let C=x%M;return C>0&&(x+=M-C),I.__size=x,I.__cache={},this}function _(I){let g={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(g.boundary=4,g.storage=4):I.isVector2?(g.boundary=8,g.storage=8):I.isVector3||I.isColor?(g.boundary=16,g.storage=12):I.isVector4?(g.boundary=16,g.storage=16):I.isMatrix3?(g.boundary=48,g.storage=48):I.isMatrix4?(g.boundary=64,g.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),g}function p(I){let g=I.target;g.removeEventListener("dispose",p);let x=r.indexOf(g.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete o[g.id]}function h(){for(let I in s)i.deleteBuffer(s[I]);r=[],s={},o={}}return{bind:c,update:l,dispose:h}}var Tr=class{constructor(e={}){let{canvas:t=Bc(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=r;let v=new Uint32Array(4),_=new Int32Array(4),p=null,h=null,I=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Ot;let C=0,S=0,R=null,E=-1,y=null,B=new et,D=new et,F=null,G=new Je(0),N=0,k=t.width,K=t.height,Q=1,$=null,Z=null,ie=new et(0,0,k,K),pe=new et(0,0,k,K),Ie=!1,he=new ys,Be=!1,X=!1,Y=new rt,ae=new O,ge=new et,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Oe(){return R===null?Q:1}let T=n;function ke(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",te,!1),T===null){let U="webgl2";if(T=ke(U,b),T===null)throw ke(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Se,Te,me,tt,_e,Ne,ut,at,w,m,L,V,J,H,ve,ee,Ee,Ce,oe,ue,Pe,Me,fe,Qe;function P(){Se=new mp(T),Se.init(),Me=new XA(T,Se),Te=new cp(T,Se,e,Me),me=new WA(T,Se),Te.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),tt=new xp(T),_e=new DA,Ne=new qA(T,Se,me,_e,Te,Me,tt),ut=new fp(x),at=new Ap(x),w=new If(T),fe=new ap(T,w),m=new gp(T,w,tt,fe),L=new _p(T,m,w,tt),oe=new yp(T,Te,Ne),ee=new hp(_e),V=new RA(x,ut,at,Se,Te,fe,ee),J=new ZA(x,_e),H=new PA,ve=new QA(Se),Ce=new rp(x,ut,at,me,L,A,c),Ee=new VA(x,L,Te),Qe=new jA(T,tt,Te,me),ue=new lp(T,Se,tt),Pe=new vp(T,Se,tt),tt.programs=V.programs,x.capabilities=Te,x.extensions=Se,x.properties=_e,x.renderLists=H,x.shadowMap=Ee,x.state=me,x.info=tt}P();let re=new el(x,T);this.xr=re,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let b=Se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(k,K,!1))},this.getSize=function(b){return b.set(k,K)},this.setSize=function(b,U,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,K=U,t.width=Math.floor(b*Q),t.height=Math.floor(U*Q),W===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(k*Q,K*Q).floor()},this.setDrawingBufferSize=function(b,U,W){k=b,K=U,Q=W,t.width=Math.floor(b*W),t.height=Math.floor(U*W),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(B)},this.getViewport=function(b){return b.copy(ie)},this.setViewport=function(b,U,W,q){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,U,W,q),me.viewport(B.copy(ie).multiplyScalar(Q).round())},this.getScissor=function(b){return b.copy(pe)},this.setScissor=function(b,U,W,q){b.isVector4?pe.set(b.x,b.y,b.z,b.w):pe.set(b,U,W,q),me.scissor(D.copy(pe).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(b){me.setScissorTest(Ie=b)},this.setOpaqueSort=function(b){$=b},this.setTransparentSort=function(b){Z=b},this.getClearColor=function(b){return b.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,W=!0){let q=0;if(b){let z=!1;if(R!==null){let ne=R.texture.format;z=ne===Zo||ne===Ko||ne===Jo}if(z){let ne=R.texture.type,de=ne===mn||ne===gn||ne===Ji||ne===Zi||ne===qo||ne===Xo,we=Ce.getClearColor(),xe=Ce.getClearAlpha(),Le=we.r,Fe=we.g,Re=we.b;de?(v[0]=Le,v[1]=Fe,v[2]=Re,v[3]=xe,T.clearBufferuiv(T.COLOR,0,v)):(_[0]=Le,_[1]=Fe,_[2]=Re,_[3]=xe,T.clearBufferiv(T.COLOR,0,_))}else q|=T.COLOR_BUFFER_BIT}U&&(q|=T.DEPTH_BUFFER_BIT),W&&(q|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ce.dispose(),H.dispose(),ve.dispose(),_e.dispose(),ut.dispose(),at.dispose(),L.dispose(),fe.dispose(),Qe.dispose(),V.dispose(),re.dispose(),re.removeEventListener("sessionstart",ln),re.removeEventListener("sessionend",Al),ni.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=tt.autoReset,U=Ee.enabled,W=Ee.autoUpdate,q=Ee.needsUpdate,z=Ee.type;P(),tt.autoReset=b,Ee.enabled=U,Ee.autoUpdate=W,Ee.needsUpdate=q,Ee.type=z}function te(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function j(b){let U=b.target;U.removeEventListener("dispose",j),be(U)}function be(b){Ue(b),_e.remove(b)}function Ue(b){let U=_e.get(b).programs;U!==void 0&&(U.forEach(function(W){V.releaseProgram(W)}),b.isShaderMaterial&&V.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,W,q,z,ne){U===null&&(U=se);let de=z.isMesh&&z.matrixWorld.determinant()<0,we=Uh(b,U,W,q,z);me.setMaterial(q,de);let xe=W.index,Le=1;if(q.wireframe===!0){if(xe=m.getWireframeAttribute(W),xe===void 0)return;Le=2}let Fe=W.drawRange,Re=W.attributes.position,Ve=Fe.start*Le,je=(Fe.start+Fe.count)*Le;ne!==null&&(Ve=Math.max(Ve,ne.start*Le),je=Math.min(je,(ne.start+ne.count)*Le)),xe!==null?(Ve=Math.max(Ve,0),je=Math.min(je,xe.count)):Re!=null&&(Ve=Math.max(Ve,0),je=Math.min(je,Re.count));let ft=je-Ve;if(ft<0||ft===1/0)return;fe.setup(z,q,we,W,xe);let st,nt=ue;if(xe!==null&&(st=w.get(xe),nt=Pe,nt.setIndex(st)),z.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*Oe()),nt.setMode(T.LINES)):nt.setMode(T.TRIANGLES);else if(z.isLine){let De=q.linewidth;De===void 0&&(De=1),me.setLineWidth(De*Oe()),z.isLineSegments?nt.setMode(T.LINES):z.isLineLoop?nt.setMode(T.LINE_LOOP):nt.setMode(T.LINE_STRIP)}else z.isPoints?nt.setMode(T.POINTS):z.isSprite&&nt.setMode(T.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))nt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let De=z._multiDrawStarts,lt=z._multiDrawCounts,Xe=z._multiDrawCount,Nt=xe?w.get(xe).bytesPerElement:1,Bi=_e.get(q).currentProgram.getUniforms();for(let zt=0;zt<Xe;zt++)Bi.setValue(T,"_gl_DrawID",zt),nt.render(De[zt]/Nt,lt[zt])}else if(z.isInstancedMesh)nt.renderInstances(Ve,ft,z.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,lt=Math.min(W.instanceCount,De);nt.renderInstances(Ve,ft,lt)}else nt.render(Ve,ft)};function it(b,U,W){b.transparent===!0&&b.side===vt&&b.forceSinglePass===!1?(b.side=Et,b.needsUpdate=!0,Gs(b,U,W),b.side=Bn,b.needsUpdate=!0,Gs(b,U,W),b.side=vt):Gs(b,U,W)}this.compile=function(b,U,W=null){W===null&&(W=b),h=ve.get(W),h.init(U),g.push(h),W.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),b!==W&&b.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();let q=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ne=z.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){let we=ne[de];it(we,W,z),q.add(we)}else it(ne,W,z),q.add(ne)}),h=g.pop(),q},this.compileAsync=function(b,U,W=null){let q=this.compile(b,U,W);return new Promise(z=>{function ne(){if(q.forEach(function(de){_e.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){z(b);return}setTimeout(ne,10)}Se.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Ke=null;function wn(b){Ke&&Ke(b)}function ln(){ni.stop()}function Al(){ni.start()}let ni=new ih;ni.setAnimationLoop(wn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(b){Ke=b,re.setAnimationLoop(b),b===null?ni.stop():ni.start()},re.addEventListener("sessionstart",ln),re.addEventListener("sessionend",Al),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,U,R),h=ve.get(b,g.length),h.init(U),g.push(h),Y.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),he.setFromProjectionMatrix(Y,nn,U.reversedDepth),X=this.localClippingEnabled,Be=ee.init(this.clippingPlanes,X),p=H.get(b,I.length),p.init(),I.push(p),re.enabled===!0&&re.isPresenting===!0){let ne=x.xr.getDepthSensingMesh();ne!==null&&Hr(ne,U,-1/0,x.sortObjects)}Hr(b,U,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort($,Z),Ae=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ae&&Ce.addToRenderList(p,b),this.info.render.frame++,Be===!0&&ee.beginShadows();let W=h.state.shadowsArray;Ee.render(W,b,U),Be===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,z=p.transmissive;if(h.setupLights(),U.isArrayCamera){let ne=U.cameras;if(z.length>0)for(let de=0,we=ne.length;de<we;de++){let xe=ne[de];gl(q,z,b,xe)}Ae&&Ce.render(b);for(let de=0,we=ne.length;de<we;de++){let xe=ne[de];ml(p,b,xe,xe.viewport)}}else z.length>0&&gl(q,z,b,U),Ae&&Ce.render(b),ml(p,b,U);R!==null&&S===0&&(Ne.updateMultisampleRenderTarget(R),Ne.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(x,b,U),fe.resetDefaultState(),E=-1,y=null,g.pop(),g.length>0?(h=g[g.length-1],Be===!0&&ee.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,I.pop(),I.length>0?p=I[I.length-1]:p=null};function Hr(b,U,W,q){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||he.intersectsSprite(b)){q&&ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Y);let de=L.update(b),we=b.material;we.visible&&p.push(b,de,we,W,ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||he.intersectsObject(b))){let de=L.update(b),we=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ge.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ge.copy(de.boundingSphere.center)),ge.applyMatrix4(b.matrixWorld).applyMatrix4(Y)),Array.isArray(we)){let xe=de.groups;for(let Le=0,Fe=xe.length;Le<Fe;Le++){let Re=xe[Le],Ve=we[Re.materialIndex];Ve&&Ve.visible&&p.push(b,de,Ve,W,ge.z,Re)}}else we.visible&&p.push(b,de,we,W,ge.z,null)}}let ne=b.children;for(let de=0,we=ne.length;de<we;de++)Hr(ne[de],U,W,q)}function ml(b,U,W,q){let z=b.opaque,ne=b.transmissive,de=b.transparent;h.setupLightsView(W),Be===!0&&ee.setGlobalState(x.clippingPlanes,W),q&&me.viewport(B.copy(q)),z.length>0&&Os(z,U,W),ne.length>0&&Os(ne,U,W),de.length>0&&Os(de,U,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function gl(b,U,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new gt(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Ki:mn,minFilter:An,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ne=h.state.transmissionRenderTarget[q.id],de=q.viewport||B;ne.setSize(de.z*x.transmissionResolutionScale,de.w*x.transmissionResolutionScale);let we=x.getRenderTarget(),xe=x.getActiveCubeFace(),Le=x.getActiveMipmapLevel();x.setRenderTarget(ne),x.getClearColor(G),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),Ae&&Ce.render(W);let Fe=x.toneMapping;x.toneMapping=Ln;let Re=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),Be===!0&&ee.setGlobalState(x.clippingPlanes,q),Os(b,W,q),Ne.updateMultisampleRenderTarget(ne),Ne.updateRenderTargetMipmap(ne),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let je=0,ft=U.length;je<ft;je++){let st=U[je],nt=st.object,De=st.geometry,lt=st.material,Xe=st.group;if(lt.side===vt&&nt.layers.test(q.layers)){let Nt=lt.side;lt.side=Et,lt.needsUpdate=!0,vl(nt,W,q,De,lt,Xe),lt.side=Nt,lt.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ne.updateMultisampleRenderTarget(ne),Ne.updateRenderTargetMipmap(ne))}x.setRenderTarget(we,xe,Le),x.setClearColor(G,N),Re!==void 0&&(q.viewport=Re),x.toneMapping=Fe}function Os(b,U,W){let q=U.isScene===!0?U.overrideMaterial:null;for(let z=0,ne=b.length;z<ne;z++){let de=b[z],we=de.object,xe=de.geometry,Le=de.group,Fe=de.material;Fe.allowOverride===!0&&q!==null&&(Fe=q),we.layers.test(W.layers)&&vl(we,U,W,xe,Fe,Le)}}function vl(b,U,W,q,z,ne){b.onBeforeRender(x,U,W,q,z,ne),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(x,U,W,q,b,ne),z.transparent===!0&&z.side===vt&&z.forceSinglePass===!1?(z.side=Et,z.needsUpdate=!0,x.renderBufferDirect(W,U,q,z,b,ne),z.side=Bn,z.needsUpdate=!0,x.renderBufferDirect(W,U,q,z,b,ne),z.side=vt):x.renderBufferDirect(W,U,q,z,b,ne),b.onAfterRender(x,U,W,q,z,ne)}function Gs(b,U,W){U.isScene!==!0&&(U=se);let q=_e.get(b),z=h.state.lights,ne=h.state.shadowsArray,de=z.state.version,we=V.getParameters(b,z.state,ne,U,W),xe=V.getProgramCacheKey(we),Le=q.programs;q.environment=b.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(b.isMeshStandardMaterial?at:ut).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",j),Le=new Map,q.programs=Le);let Fe=Le.get(xe);if(Fe!==void 0){if(q.currentProgram===Fe&&q.lightsStateVersion===de)return yl(b,we),Fe}else we.uniforms=V.getUniforms(b),b.onBeforeCompile(we,x),Fe=V.acquireProgram(we,xe),Le.set(xe,Fe),q.uniforms=we.uniforms;let Re=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=ee.uniform),yl(b,we),q.needsLights=zh(b),q.lightsStateVersion=de,q.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.directionalShadowMap.value=z.state.directionalShadowMap,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotShadowMap.value=z.state.spotShadowMap,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMap.value=z.state.pointShadowMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Fe,q.uniformsList=null,Fe}function xl(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=ts.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function yl(b,U){let W=_e.get(b);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Uh(b,U,W,q,z){U.isScene!==!0&&(U=se),Ne.resetTextureUnits();let ne=U.fog,de=q.isMeshStandardMaterial?U.environment:null,we=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fi,xe=(q.isMeshStandardMaterial?at:ut).get(q.envMap||de),Le=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Fe=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!W.morphAttributes.position,Ve=!!W.morphAttributes.normal,je=!!W.morphAttributes.color,ft=Ln;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ft=x.toneMapping);let st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=st!==void 0?st.length:0,De=_e.get(q),lt=h.state.lights;if(Be===!0&&(X===!0||b!==y)){let Rt=b===y&&q.id===E;ee.setState(q,b,Rt)}let Xe=!1;q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==lt.state.version||De.outputColorSpace!==we||z.isBatchedMesh&&De.batching===!1||!z.isBatchedMesh&&De.batching===!0||z.isBatchedMesh&&De.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&De.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&De.instancing===!1||!z.isInstancedMesh&&De.instancing===!0||z.isSkinnedMesh&&De.skinning===!1||!z.isSkinnedMesh&&De.skinning===!0||z.isInstancedMesh&&De.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&De.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&De.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&De.instancingMorph===!1&&z.morphTexture!==null||De.envMap!==xe||q.fog===!0&&De.fog!==ne||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==Le||De.vertexTangents!==Fe||De.morphTargets!==Re||De.morphNormals!==Ve||De.morphColors!==je||De.toneMapping!==ft||De.morphTargetsCount!==nt)&&(Xe=!0):(Xe=!0,De.__version=q.version);let Nt=De.currentProgram;Xe===!0&&(Nt=Gs(q,U,z));let Bi=!1,zt=!1,is=!1,ct=Nt.getUniforms(),Xt=De.uniforms;if(me.useProgram(Nt.program)&&(Bi=!0,zt=!0,is=!0),q.id!==E&&(E=q.id,zt=!0),Bi||y!==b){me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ct.setValue(T,"projectionMatrix",b.projectionMatrix),ct.setValue(T,"viewMatrix",b.matrixWorldInverse);let Ft=ct.map.cameraPosition;Ft!==void 0&&Ft.setValue(T,ae.setFromMatrixPosition(b.matrixWorld)),Te.logarithmicDepthBuffer&&ct.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ct.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,zt=!0,is=!0)}if(z.isSkinnedMesh){ct.setOptional(T,z,"bindMatrix"),ct.setOptional(T,z,"bindMatrixInverse");let Rt=z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ct.setValue(T,"boneTexture",Rt.boneTexture,Ne))}z.isBatchedMesh&&(ct.setOptional(T,z,"batchingTexture"),ct.setValue(T,"batchingTexture",z._matricesTexture,Ne),ct.setOptional(T,z,"batchingIdTexture"),ct.setValue(T,"batchingIdTexture",z._indirectTexture,Ne),ct.setOptional(T,z,"batchingColorTexture"),z._colorsTexture!==null&&ct.setValue(T,"batchingColorTexture",z._colorsTexture,Ne));let Yt=W.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&oe.update(z,W,Nt),(zt||De.receiveShadow!==z.receiveShadow)&&(De.receiveShadow=z.receiveShadow,ct.setValue(T,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Xt.envMap.value=xe,Xt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(Xt.envMapIntensity.value=U.environmentIntensity),zt&&(ct.setValue(T,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&Nh(Xt,is),ne&&q.fog===!0&&J.refreshFogUniforms(Xt,ne),J.refreshMaterialUniforms(Xt,q,Q,K,h.state.transmissionRenderTarget[b.id]),ts.upload(T,xl(De),Xt,Ne)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ts.upload(T,xl(De),Xt,Ne),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ct.setValue(T,"center",z.center),ct.setValue(T,"modelViewMatrix",z.modelViewMatrix),ct.setValue(T,"normalMatrix",z.normalMatrix),ct.setValue(T,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Rt=q.uniformsGroups;for(let Ft=0,Wr=Rt.length;Ft<Wr;Ft++){let ii=Rt[Ft];Qe.update(ii,Nt),Qe.bind(ii,Nt)}}return Nt}function Nh(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function zh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,U,W){let q=_e.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_e.get(b.texture).__webglTexture=U,_e.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let W=_e.get(b);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};let kh=T.createFramebuffer();this.setRenderTarget=function(b,U=0,W=0){R=b,C=U,S=W;let q=!0,z=null,ne=!1,de=!1;if(b){let xe=_e.get(b);if(xe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(T.FRAMEBUFFER,null),q=!1;else if(xe.__webglFramebuffer===void 0)Ne.setupRenderTarget(b);else if(xe.__hasExternalTextures)Ne.rebindTextures(b,_e.get(b.texture).__webglTexture,_e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Re=b.depthTexture;if(xe.__boundDepthTexture!==Re){if(Re!==null&&_e.has(Re)&&(b.width!==Re.image.width||b.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(b)}}let Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);let Fe=_e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?z=Fe[U][W]:z=Fe[U],ne=!0):b.samples>0&&Ne.useMultisampledRTT(b)===!1?z=_e.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[W]:z=Fe,B.copy(b.viewport),D.copy(b.scissor),F=b.scissorTest}else B.copy(ie).multiplyScalar(Q).floor(),D.copy(pe).multiplyScalar(Q).floor(),F=Ie;if(W!==0&&(z=kh),me.bindFramebuffer(T.FRAMEBUFFER,z)&&q&&me.drawBuffers(b,z),me.viewport(B),me.scissor(D),me.setScissorTest(F),ne){let xe=_e.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,W)}else if(de){let xe=U;for(let Le=0;Le<b.textures.length;Le++){let Fe=_e.get(b.textures[Le]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Le,Fe.__webglTexture,W,xe)}}else if(b!==null&&W!==0){let xe=_e.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,xe.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(b,U,W,q,z,ne,de,we=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){me.bindFramebuffer(T.FRAMEBUFFER,xe);try{let Le=b.textures[we],Fe=Le.format,Re=Le.type;if(!Te.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-q&&W>=0&&W<=b.height-z&&(b.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+we),T.readPixels(U,W,q,z,Me.convert(Fe),Me.convert(Re),ne))}finally{let Le=R!==null?_e.get(R).__webglFramebuffer:null;me.bindFramebuffer(T.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,U,W,q,z,ne,de,we=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe)if(U>=0&&U<=b.width-q&&W>=0&&W<=b.height-z){me.bindFramebuffer(T.FRAMEBUFFER,xe);let Le=b.textures[we],Fe=Le.format,Re=Le.type;if(!Te.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ve),T.bufferData(T.PIXEL_PACK_BUFFER,ne.byteLength,T.STREAM_READ),b.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+we),T.readPixels(U,W,q,z,Me.convert(Fe),Me.convert(Re),0);let je=R!==null?_e.get(R).__webglFramebuffer:null;me.bindFramebuffer(T.FRAMEBUFFER,je);let ft=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Tc(T,ft,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ve),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ne),T.deleteBuffer(Ve),T.deleteSync(ft),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,W=0){let q=Math.pow(2,-W),z=Math.floor(b.image.width*q),ne=Math.floor(b.image.height*q),de=U!==null?U.x:0,we=U!==null?U.y:0;Ne.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,W,0,0,de,we,z,ne),me.unbindTexture()};let Qh=T.createFramebuffer(),Oh=T.createFramebuffer();this.copyTextureToTexture=function(b,U,W=null,q=null,z=0,ne=null){ne===null&&(z!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=z,z=0):ne=0);let de,we,xe,Le,Fe,Re,Ve,je,ft,st=b.isCompressedTexture?b.mipmaps[ne]:b.image;if(W!==null)de=W.max.x-W.min.x,we=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,Fe=W.min.y,Re=W.isBox3?W.min.z:0;else{let Yt=Math.pow(2,-z);de=Math.floor(st.width*Yt),we=Math.floor(st.height*Yt),b.isDataArrayTexture?xe=st.depth:b.isData3DTexture?xe=Math.floor(st.depth*Yt):xe=1,Le=0,Fe=0,Re=0}q!==null?(Ve=q.x,je=q.y,ft=q.z):(Ve=0,je=0,ft=0);let nt=Me.convert(U.format),De=Me.convert(U.type),lt;U.isData3DTexture?(Ne.setTexture3D(U,0),lt=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ne.setTexture2DArray(U,0),lt=T.TEXTURE_2D_ARRAY):(Ne.setTexture2D(U,0),lt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);let Xe=T.getParameter(T.UNPACK_ROW_LENGTH),Nt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Bi=T.getParameter(T.UNPACK_SKIP_PIXELS),zt=T.getParameter(T.UNPACK_SKIP_ROWS),is=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,st.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,st.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Le),T.pixelStorei(T.UNPACK_SKIP_ROWS,Fe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Re);let ct=b.isDataArrayTexture||b.isData3DTexture,Xt=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let Yt=_e.get(b),Rt=_e.get(U),Ft=_e.get(Yt.__renderTarget),Wr=_e.get(Rt.__renderTarget);me.bindFramebuffer(T.READ_FRAMEBUFFER,Ft.__webglFramebuffer),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let ii=0;ii<xe;ii++)ct&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_e.get(b).__webglTexture,z,Re+ii),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,ne,ft+ii)),T.blitFramebuffer(Le,Fe,de,we,Ve,je,de,we,T.DEPTH_BUFFER_BIT,T.NEAREST);me.bindFramebuffer(T.READ_FRAMEBUFFER,null),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||_e.has(b)){let Yt=_e.get(b),Rt=_e.get(U);me.bindFramebuffer(T.READ_FRAMEBUFFER,Qh),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,Oh);for(let Ft=0;Ft<xe;Ft++)ct?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Yt.__webglTexture,z,Re+Ft):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Yt.__webglTexture,z),Xt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.__webglTexture,ne,ft+Ft):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,ne),z!==0?T.blitFramebuffer(Le,Fe,de,we,Ve,je,de,we,T.COLOR_BUFFER_BIT,T.NEAREST):Xt?T.copyTexSubImage3D(lt,ne,Ve,je,ft+Ft,Le,Fe,de,we):T.copyTexSubImage2D(lt,ne,Ve,je,Le,Fe,de,we);me.bindFramebuffer(T.READ_FRAMEBUFFER,null),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Xt?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(lt,ne,Ve,je,ft,de,we,xe,nt,De,st.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(lt,ne,Ve,je,ft,de,we,xe,nt,st.data):T.texSubImage3D(lt,ne,Ve,je,ft,de,we,xe,nt,De,st):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ne,Ve,je,de,we,nt,De,st.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ne,Ve,je,st.width,st.height,nt,st.data):T.texSubImage2D(T.TEXTURE_2D,ne,Ve,je,de,we,nt,De,st);T.pixelStorei(T.UNPACK_ROW_LENGTH,Xe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Nt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Bi),T.pixelStorei(T.UNPACK_SKIP_ROWS,zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,is),ne===0&&U.generateMipmaps&&T.generateMipmap(lt),me.unbindTexture()},this.initRenderTarget=function(b){_e.get(b).__webglFramebuffer===void 0&&Ne.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ne.setTextureCube(b,0):b.isData3DTexture?Ne.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ne.setTexture2DArray(b,0):Ne.setTexture2D(b,0),me.unbindTexture()},this.resetState=function(){C=0,S=0,R=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var nl,Fn,sl,il={env:{emscripten_notify_memory_growth:function(i){sl=new Uint8Array(Fn.exports.memory.buffer)}}},Dr=class{init(){return nl||(nl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+lh).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,il)).then(this._init):WebAssembly.instantiate(Buffer.from(lh,"base64"),il).then(this._init),nl)}_init(e){Fn=e.instance,il.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Fn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,s=Fn.exports.malloc(n);sl.set(e,s),t=t||Number(Fn.exports.ZSTD_findDecompressedSize(s,n));let o=Fn.exports.malloc(t),r=Fn.exports.ZSTD_decompress(o,t,s,n),a=sl.slice(o,o+r);return Fn.exports.free(s),Fn.exports.free(o),a}},lh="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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";var ol=new Dr,$A=i=>String.fromCharCode(...i.subarray(0,8)),$n=(i,e)=>new DataView(i.buffer,i.byteOffset+e,4).getUint32(0,!0);function ch(i){if($A(i)!=="WFPACK01")return i.slice();let e=$n(i,8),t=$n(i,12),n=new Uint8Array(e),s=16+12*t,o=0;for(let r=0;r<t;r++){let a=$n(i,16+12*r),c=$n(i,20+12*r),l=$n(i,24+12*r),f=ol.decode(i.subarray(s,s+l),a);if(f.length!==a)throw Error("\u8D44\u6E90\u89E3\u538B\u4E0D\u5B8C\u6574");if(!c)n.set(f,o);else{let d=new Uint32Array(n.buffer,o,a/4),u=a/4/c;for(let A=0;A<c;A++){let v=0;for(let _=0;_<u;_++){let p=A*4*u+_,h=f[p]|f[p+u]<<8|f[p+2*u]<<16|f[p+3*u]<<24;v=v+(h>>>1^-(h&1))>>>0,d[_*c+A]=v}}}o+=a,s+=l}if(o!==e||s!==i.length)throw Error("\u8D44\u6E90\u957F\u5EA6\u6821\u9A8C\u5931\u8D25");return n}function hh(i,e,t,n,s,o){let r=new Gt;i.add(r);let a=new Ht(2,2),c={value:0};function l(p,h,I){let g=new dt({transparent:!0,side:vt,depthWrite:!1,forceSinglePass:!0,uniforms:{clock:c,strength:{value:1},focus:{value:0}},vertexShader:`varying vec2 st;
    void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;uniform float clock,strength,focus;
    void main(){
     vec2 b=abs(st);
     vec3 gold=vec3(1.,.73,.20),mint=vec3(.18,.94,1.);
     vec3 ink=mix(mint,gold,focus);
     float alpha=1.;
     ${I}
     if(alpha<.008)discard;
     gl_FragColor=vec4(ink,alpha*strength);
    }`}),x=new Ye(a,g);return x.scale.set(p,h,1),r.add(x),x}let f=Array.from({length:13},()=>l(2.15,2.15,`
  float d=abs(st.y-.21+.72*b.x);
  alpha=(1.-smoothstep(.055,.15,d))*(1.-smoothstep(.44,.62,b.x));`)),d=e.map(p=>{let h=l(p.radius*1.2,p.radius*1.2,`
   float d=abs(length(st)-.83333);
   float aa=min(.084,max(fwidth(d),.006));
   float edge=1.-smoothstep(.012,.012+aa,d);
   float tick=smoothstep(.91,.98,cos(atan(st.y,st.x)*12.));
   alpha=.83*edge+.34*exp(-28.*d)+.4*tick*(1.-smoothstep(.023,.064,d));
   ink=mix(ink,vec3(1.),.34*edge+.21*tick);
   if(focus>.5)alpha+=.14*exp(-22.*abs(length(st)-.69-.13*fract(clock))); `);if(s(h,p.s,p.x,p.h),h.rotation.y=-o(p.s),t===4)for(let I of[-1,1]){let g=l(33,86,`
     vec2 cell=st*vec2(40.,117.);
     vec2 grid=abs(fract((cell.x+vec2(-cell.y,cell.y))/10.)-.5);
     float glow=exp(-min(grid.x,grid.y)*33.);
     float stripe=step(.946,b.x)*step(.48,fract(cell.y*.124+clock*.86));
     ink=mix(vec3(1.,.049,.017),gold,stripe);
     alpha=.19+.56*glow+.2*stripe;`);h.add(g),g.position.x=I*(33+p.radius)/h.scale.x,g.scale.divide(h.scale)}return h}),u=l(49,2.8,`
   float square=mod(floor((st.x+1.)*32.)+floor((st.y+1.)*2.),2.);
   ink=b.y>.9?gold:mix(vec3(.035,.054,.078),vec3(1.),square);`);for(let p of[-49,49]){let h=l(1.1,98,"ink=mix(gold,vec3(1.,.93,.59),1.-smoothstep(.12,.55,b.x));");u.add(h),h.position.x=p/49,h.scale.divide(u.scale)}function A(p,h){if(p.visible=h>.002,!!p.visible){p.material.uniforms.strength.value=h;for(let I of p.children)I.material.uniforms.strength.value=h}}let v=p=>Math.max(0,Math.min(1,p));function _(p){let h=p.s,I=e[p.index];c.value=p.t,d.forEach((g,x)=>{let M=e[x].s-h;A(g,v((530-M)/235)*v(M/9)*(p.index===x?1:.47)),g.material.uniforms.focus.value=+(x===p.index)});for(let[g,x]of f.entries()){let M=(Math.floor(h/24)+1+g)*24,C=M-h;if(A(x,I&&M<I.s-6?v((C-8)/19)*v((315-C)/165)*(.67+.33*Math.cos(C*.071-p.t*4)):0),!x.visible)continue;let S=C/(I.s-h);s(x,M,p.x+(I.x-p.x)*S,p.h+(I.h-p.h)*S),x.rotation.y=-o(M)}A(u,v((645-n+h)/185)),u.visible&&s(u,n,0,p.h+7)}return{group:r,update:_}}var[fh,dh,Lr,uh,Pr,rl,ph]=[`precision highp float;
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
`];function Ah(i,e=!1){let t=e?2048:1024,n=new gt(t,t,{depthBuffer:!1,format:Ss,wrapS:Vt,wrapT:Vt,minFilter:An,generateMipmaps:!0}),s=new vi({glslVersion:wi,depthTest:!1,depthWrite:!1,vertexShader:`in vec3 position;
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
   }`}),o=new Ye(new Ht(2,2),s);return o.frustumCulled=!1,i.setRenderTarget(n),i.render(o,new ui),i.setRenderTarget(null),o.geometry.dispose(),s.dispose(),n}function Fr(i,e,t){let n=i.indexOf("float wf_noise("),s=i.indexOf("vec2 wrap(");if(n<0||s<n)throw Error("\u6750\u8D28\u51FD\u6570\u7F3A\u5931");return(i.slice(0,n)+`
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
  meadow*=.78+.44*texture(mineral,p.xz*.117).b;`)}function mh(i,e,t,n,s,o,r,a,c,l,f,d){let u=f==="ultra",A=f==="hd"||u,v=f==="native",_=f==="fast",p=u?3072:v?2048:A?1536:_?768:1024,h=u?900:v?540:A?432:_?180:256,I=-1/0,g=-1/0,x=0,M=new sn,C=new et,S=new Rn(p,p,qt);S.compareFunction=Ls,S.minFilter=S.magFilter=Lt;let R=new gt(p,p,{depthTexture:S}),E=new gt(960,h),y={};for(let he of["cam","fly","pose","body","motion","passInfo","nav","mode","course","light","kit","atlas","joints","response"])y[he]=new et(0,0,0,0);let B=r%6;y.course.fromArray(o),y.atlas.set(Math.floor(r/6),r,a.season[B],a.hour[B]);let D=Array.from({length:41},()=>new et);for(let he of[n,s])he.flipY=!1,he.anisotropy=Math.min(v?8:A?4:2,i.capabilities.getMaxAnisotropy()),he.needsUpdate=!0;let F={m:{value:y},cliff:{value:n},stone:{value:s},shadows:{value:S},mirror:{value:n},surface:{value:D}};d&&(d.wrapS=d.wrapT=Vt,d.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),d.needsUpdate=!0,F.mineral={value:d});let G=A?Ah(i,u):null;G&&(F.detailMap={value:G.texture});let N=A?Fr(d?al(Lr):Lr,y,B):Lr,k=A?Fr(rl,y,B):rl;function K(he=1,Be=!1,X=!1){let Y=he===1?y:{...y,pose:y.pose.clone(),body:y.body.clone(),motion:y.motion.clone(),joints:y.joints.clone(),response:y.response.clone()},ae=new vi({uniforms:{...F,m:{value:Y},pilotId:{value:he}},glslVersion:wi,vertexShader:Be?dh:fh,fragmentShader:X?"precision highp float; void main(){}":Be?k:N,side:vt,depthWrite:!Be,colorWrite:!X,polygonOffset:X,polygonOffsetFactor:1.25,polygonOffsetUnits:4});return ae.defaultAttributeValues={root:[0,0,0,1],stance:[0,0,0]},ae}let Q=K();Q.vertexShader=uh,Q.fragmentShader=_?ph:A?Fr(d?al(Pr):Pr,y,B):Pr;let $=new Ye(new Ht(2,2),K(1,!0));$.frustumCulled=!1,$.renderOrder=100,e.add($);let Z=K(1,!1,!0);Z.onBeforeRender=(he,Be,X,Y,ae)=>{Z.uniforms.m.value=ae.material.uniforms?.m?.value??y,Z.uniforms.pilotId.value=ae.material.uniforms?.pilotId?.value??1,Z.uniformsNeedUpdate=!0};function ie(he,Be){let X=0,Y=0,ae=0,ge=0;for(let se of Be)se.visible&&X<8&&D[++X].set(se.position.x,-se.position.z,-se.rotation.y,se.userData.wake);if(r===13)for(let[se,Ae,Oe,T,ke,Se]of c.boxes)ke<.5&&Math.abs(Oe-he)<320&&Y<16&&D[9+Y++].set(se,Oe,T,Se),ke>2&&T>3&&Math.abs(Oe-he)<290&&ae<16&&D[25+ae++].set(se,Oe,T,Se);if(l){let se=[];for(let Ae=0;Ae<l.length;Ae+=8){let Oe=(l[Ae+2]+l[Ae+6])*.5;if(Oe<he-130||Oe>he+400)continue;let T=(l[Ae]+l[Ae+4])*.5-y.fly.x;se.push([T*T+(Oe-he-65)**2,Ae])}se.sort((Ae,Oe)=>Ae[0]-Oe[0]);for(let[,Ae]of se.slice(0,16))D[9+ge*2].fromArray(l,Ae),D[10+ge*2].fromArray(l,Ae+4),ge++}D[0].set(X,ge,Y,ae)}function pe(he,Be,X,Y,ae){ie(he,Be);let{width:ge,height:se}=i.domElement,Ae=Math.min(4096,Math.round(h*t.aspect));E.width!==Ae&&(E.setSize(Ae,h),g=-1/0),y.cam.set(t.position.x,t.position.y,-t.position.z,ge/se),X.visible=!1,$.visible=!1,Y&&(Y.visible=!1),v||Math.abs(he-I)>32?(ae(2),C.copy(y.light),I=he,e.overrideMaterial=Z,y.passInfo.set(2,p,p,0),i.setRenderTarget(R),i.render(e,t),e.overrideMaterial=null):y.light.copy(C),$.visible=!0,(v||++x>=(_?3:2)||Math.abs(he-g)>9||t.quaternion.angleTo(M)>.025||y.fly.y+.105*he<-72)&&(ae(1),M.copy(t.quaternion),g=he,x=0,F.mirror.value=n,y.passInfo.set(1,Ae,h,0),i.setRenderTarget(E),i.render(e,t)),F.mirror.value=E.texture,y.passInfo.set(0,ge,se,0),ae(0),X.visible=y.nav.w===0,Y&&(Y.visible=Y.geometry.instanceCount>0),i.setRenderTarget(null),i.render(e,t)}function Ie(){d?.dispose(),G?.dispose(),Z.dispose(),Q.dispose(),R.dispose(),E.dispose()}return{m:y,ground:Q,material:K,render:pe,dispose:Ie}}var on=i=>Math.max(0,Math.min(1,i)),jt=i=>on(i)**2*(3-2*on(i)),Un=(i,e,t)=>i+(e-i)*t;function gh(i,e,t,n,s,o){for(let r=0;r<e.length;r++){let a=t[r]*n,c=Math.exp(-a*i),l=s[r]-e[r],f=(o[r]+a*l)*i;s[r]=e[r]+(l+f)*c,o[r]=(o[r]-a*f)*c}}function em(i,e,t){let n=i.posture??(i.posture={t:0,vx:0,vy:0,v:i.v,bank:0,lead:0,lag:0,chest:0,tuck:0,rate:0,q:[0,0,0,0],w:[0,0,0,0],hips:[0,0,0],hipsRate:[0,0,0]}),s=i.t-n.t;if(!(s>0))return n;let o=_=>Math.min(1,Math.max(-1,_)),r=(_,p,h)=>Un(_,p,1-Math.exp(-h*s)),a=o((e(i.s+34)+e(i.s-34)-2*e(i.s))*.079),c=o(i.bank+.52*a),l=(i.bank-n.bank)/s,f=o((i.vx-n.vx)/(125*s)+a*.39),d=o((i.vy-n.vy-.105*(i.v-n.v))/(110*s)),u=o(i.vy/35),A=Math.sin(i.s*.01)+.48*Math.sin(i.s*.026),v=[.64*u+.45*d,.44*f+.13*A+.12*a,d,f];return gh(s,v,[8,12,19,17],.82+.27*on(i.v/100),n.q,n.w),n.rate=r(n.rate,l,17),n.lead=r(n.lead,o(c+.07*l+.24*n.q[3]),15),n.lag=r(n.lag,c,4),n.chest=r(n.chest,o(u+.45*n.q[2]),10),gh(s,[i.bank,n.chest,t],[12,10,18],.82+.28*on(i.v/115),n.hips,n.hipsRate),n.tuck=r(n.tuck,on(.035+.45*on((i.v-78)/36)+.7*on(-u)+.05*Math.abs(l)),5.3),n.t=i.t,n.vx=i.vx,n.vy=i.vy,n.v=i.v,n.bank=i.bank,n}function vh(i,e,t,n,s,o,r,a){let c=i.opening<6,l=i.opening+i.t,f=jt(i.opening/3),d=on((i.opening-3)/3),u=jt(d),A=i.charge,v=(.18*f+.52*A+.3*jt((i.opening-2.5)*2))*(1-jt(d*9)),_=(i.v*2.4-144)*d**4*(d-1),p=c?-72+72*d*d+(9+A*11)*d*(1-d)**2+_:i.s,h=Math.atan2(e(p+5)-e(p-5),10),I=t(p)+i.bank*.15,g=Un(h,I,jt((d-.72)/.28)),x=(n===2?.105:.54)*(1-f)+.14*Math.sin(f*Math.PI)+.045,M=g-x*(1-jt(d*1.55)),C=26+.06*v*(1-u)+1.2*Math.sin(d*Math.PI*2)*(1-u)-26*jt((d-.18)/.82),S=A*7*(u+4.6*d*(1-d)**2),R=c?C+S:i.h-94,E=e(p)+(c?0:i.x),y=!c&&i.first,B=c?1.57-.29*jt(d*6)-2.05*jt(d*2.1)+.67*jt((d-.48)/.52):-.1+Math.atan2(i.vy,i.v)*.79+.011*Math.sin(1.82*l),D=Un(n===2?16.8:8.3,3.54,f),F=Math.sin(d*Math.PI),G=y?0:Un(D*Math.max(1,1.42/s.aspect),5.45,u)+1.75*F,N=y?.1:c?Un(1.23+.25*(D-3.54),2.37,u)+3.2*F:G*Math.tan(.41-.72*(B+.1)),k=c?-Math.atan2(N,G)+.061+u*.159:y?B:-.19+.72*(B+.1);o.position.set(E,R-.105*p,-p);let K=i.spin>0?1-i.spin/.78:0,Q=i.spin>0?-i.dir*2*Math.PI*jt(K):0,$=i.spin>0?i.dir*Math.sin(K*Math.PI)**2:0,Z=em(i,e,$);o.rotation.set(B+.048*Z.chest,-g-.038*(Z.lead-Z.lag),-i.bank+Q,"YXZ"),o.visible=!y,s.position.set(E-G*Math.sin(M),o.position.y+N,-p+G*Math.cos(M)),s.rotation.set(k,-M,-i.bank*.16,"YXZ");let ie=y?1.49:1.67-.25*(1-f)-.22*F-.068*on((i.v-105)/42);s.fov=360/Math.PI*Math.atan(1/ie)+4*(i.thrust||0),s.updateProjectionMatrix(),a.light.set(e(p+124),-.105*p,p+147,0),a.fly.set(E,R-.105*p,p,1),a.pose.set(B,-i.bank,g,l),a.nav.set(v,0,0,c?1:0),a.mode.set(n,0,l,c?d:n===5?Math.floor(i.hit/5):0),a.body.set(Z.lead,c?-.55*Math.sin(d*6.283)*F:Z.chest,c?F:Z.tuck,Z.lag),a.motion.set(Z.rate,c?.55*jt(d*1.45):on(i.v/115),g-M,0),a.joints.set(Z.q[0],Z.q[1],$,0),a.response.set(i.bank-Z.hips[0],Z.chest-Z.hips[1],Z.hips[2],0),a.kit.set(i.kit||0,i.lift>i.t?1:0,i.opening/3,A);for(let[pe,Ie]of r.entries()){let he=n===2,Be=he?(1+(pe>>1))*(pe%2?1:-1)*2.5:2.5,X=he?i.racers[pe]-i.s:12+1.6*Math.sin(l*.73),Y=p+X*u-Be*Math.sin(g)*(1-u),ae=(he?Be:3.7)+.76*Math.sin(pe*2.15+.79*l),ge=Un(e(p)+Be*Math.cos(g),e(Y)+ae,u),se=Un(o.position.y,.55+.4*Math.sin(1.1*l+pe*2.15)-Y*.105+(he?(pe%3-1)*1.55:0),u);Ie.position.set(ge,se,-Y);let Ae=l+(pe+1)*1.63,Oe=u*(on(.5+(e(Y+34)+e(Y-34)-2*e(Y))*.05)-.5),T=n===1&&pe===0;Ie.rotation.set(Un(B,-.1,u),-Un(g,t(Y),u),(.1*Math.sin(Ae)-Oe)*u+(T?Q:0),"YXZ");let ke=Ie.material.uniforms.m.value;ke.pose.set(B,-Oe,g,Ae),ke.body.set(Oe,0,c?F:.16+.07*Math.sin(Ae),.6*Oe),ke.motion.set(.16*Math.cos(Ae),a.motion.y,.04*Math.sin(Ae),0),ke.joints.set(0,.13*Math.cos(Ae),T?$:0,0),ke.response.set(0,0,T?Z.hips[2]:0,0),Ie.visible=c||Y>p-3&&Y<p+350,Ie.geometry=Math.hypot(ge-s.position.x,se-s.position.y,Y+s.position.z)<21?o.geometry:Ie.userData.far}return p}async function xh(i,e,t,n,s,o,r,a,c,l,f){let d=f.state??(f.state=qr(f.script,{id:i,finish:e,fast:t,glass:n,ultra:l}));if(d.error)throw d.error;let{job:u,pending:A,queue:v}=d,_=new Map,p=[],h=[],I=-1,g,x=!1,M,C,S,R=new Promise((N,k)=>{C=N,S=k});function E(N){I=Math.max(-1,Math.floor((N-110)/240));for(let[k,K]of _)k<2||k>=I&&k<=I+9||(s.remove(K.object),K.object.geometry.dispose(),_.delete(k));for(let k=I;k<=I+9;k++)!_.has(k)&&!A.has(k)&&(A.add(k),u.postMessage({index:k}))}u.onerror=N=>{g=Error(N.message||"\u65E0\u6CD5\u751F\u6210\u822A\u7EBF"),S(g),u.terminate()},u.onmessage=({data:N})=>{if(N.scenery){M=N;return}let{v:k,ix:K,index:Q,grid:$}=N;if(A.delete(Q),Q<I||Q>I+9)return;let Z=new wt,ie=new Ai(k,8);for(let[pe,Ie,he]of[["position",3,0],["kind",1,3],["tint",4,4]])Z.setAttribute(pe,new mi(ie,Ie,he));Z.setIndex(new At(K,1)),_.set(Q,{grid:$,object:o(Z,r)}),!x&&_.size>=4&&(x=!0,C(M))};for(let N of v)u.onmessage({data:N});v.length=0,E(0);function y(N,k,K){for(let[Q,{object:$}]of _)$.visible=Q*240<N+k*100&&(Q+1)*240>N-140,$.material=K?r:a.ground}function B(N,k,K){return Math.abs(k)>254?!0:!!_.get(Math.floor(N/240))?.grid?.[Math.floor(N%240/4)*8192+Math.floor((K+128)/4)*128+Math.floor((k+256)/4)]}let D=[];if(i%6!==4)for(let[N,k]of[["Spruce",720],["Birch",410],["Thicket",210],["Scree",345]]){let K=R.then(({roots:$})=>{let Z=$[N],ie=new Map;if(Z)for(let pe=0;pe<Z.length;pe+=4){let Ie=Math.floor(Z[pe+2]/240);ie.has(Ie)||ie.set(Ie,[]),ie.get(Ie).push(Z[pe],Z[pe+1],Z[pe+2],Z[pe+3])}for(let[pe,Ie]of ie)ie.set(pe,new Float32Array(Ie));return ie}),Q=N==="Spruce"&&i%6===3?"Coconut":N;for(let $ of N==="Scree"?[!1]:[!1,!0])D.push((async()=>{let[Z,ie]=await Promise.all([c(Q+($?"Far":"")),K]),pe=new gi(new Float32Array(22e3*4),4).setUsage(Fa);Z.setAttribute("root",pe),Z.instanceCount=0;let Ie=o(Z,r);(N==="Scree"||N==="Thicket")&&h.push(Ie),p.push((he,Be)=>{let X=0;for(let[Y,ae]of _){if(Y*240>he+k||(Y+1)*240<he-45)continue;let ge=ie.get(Y);if(ge)for(let se=0;se<ge.length;se+=4){let Ae=ge[se+2]-he;if(Ae<-38||Ae>k)continue;let Oe=ge[se]-Be.position.x,T=ge[se+1]-Be.position.y,ke=Math.sqrt(Oe*Oe+T*T+Ae*Ae);if(N!=="Scree"&&$!==ke>(l?95:t?44:72))continue;let Se=(ke-(l?195:95))/(k*(t?.56:.88));if(Se>0&&Math.abs(Math.sin(ge[se]*1243))<Se)continue;if(X>=pe.count)break;let Te=X++*4;for(let me=0;me<4;me++)pe.array[Te+me]=ge[se+me]}}Z.instanceCount=X,Ie.visible=X>0,X&&(pe.clearUpdateRanges(),pe.addUpdateRange(0,X*4),pe.needsUpdate=!0)})})())}try{await Promise.all([...D,R])}catch(N){throw u.terminate(),N}let F=-1/0;function G(N,k){if(g)throw g;if(Math.abs(N-F)>12){F=N,E(N);for(let K of p)K(N,k)}}return{...M,stream:G,small:h,blocked:B,ranges:y,stopWorker:()=>u.terminate()}}var ll=[[95,.0058,42,.0091],[133,.0036,32,.0078],[59,.0087,26,.014],[73,.0062,32,.011],[50,.006,30,.009],[96,.0047,24,.0104],[-112,.0041,31,.0108,1.29,.83,1.48,.68],[86,.0061,-51,.0069,.71,.86,.73,.86],[-85,.0067,-18,.0151,1.46,.73,1.4,.6],[115,.0042,-39,.0087,1,.86,1.28,.74],[-76,.0058,19,.0116,1.45,.71,1.2,1.12],[104,.0053,-39,.0081,.7,.83,.76,1.23],[83,.0069,-25,.0112,.78,1.42,.91,1.42],[-127,.0035,-42,.0084,1.15,1.22,1.27,1],[45,.0109,-36,.0085,.76,1.67,.82,1.39],[-102,.0058,23,.0096,1,1.5,.75,1.5],[42,.0091,24,.0119,.87,1.17,.78,.95],[-82,.0064,-32,.0093,1.31,1.31,1.3,.89],[-93,.0052,-29,.0113,1.06,1.22,1.16,1.22],[147,.0033,38,.0095,.95,1.14,1.15,1.15],[74,.0076,-25,.0119,1,1.14,1.65,.91],[59,.0082,37,.0064,1,1.2,1.15,1.21],[-56,.0072,-32,.0095,1.13,1.31,1.07,1.18],[127,.004,-42,.0077,.91,1.51,1,1.08]];for(let i=24;i<50;i++){let e=i%6,t=Math.floor((i-24)/6),n=[.0049,.0039,.0073,.0056,.0057,.0052][e]+24e-5*t+31e-5*Math.sin(i*1.34),s=.009+.0025*Math.sin(i*.63);ll.push([(i%3===1?-1:1)*Math.round((.455+.018*t)/n),n,(i%4<2?-1:1)*Math.round(.26/s),s,1.25-.089*t+.125*Math.sin(8*i),.92+t*.098+.22*Math.cos(i*1.1),.96+.23*Math.cos(i*.9),.91+.084*t])}function yh(i){i.computeVertexNormals();let e={kit:{value:0},clock:{value:0},stand:{value:1}};for(let s of["body","motion","joints","response"])e[s]={value:new et};let t=new dt({side:vt,uniforms:e,vertexShader:`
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
 }`}),n=new Ye(i,t);return n.frustumCulled=!1,n}var{sin:It,cos:Us,abs:ei,PI:fl,max:kr,min:Qr,pow:wh,floor:zr,sqrt:Yv}=Math,Pt=(i,e=0,t=1)=>Qr(t,kr(e,i));function ht(i,e,t){let n=Pt((t-i)/(e-i));return n*n*(3-2*n)}var Or=4650,rn=i=>31*It(i*.006)+14*It(i*.011+1)-14*It(1)+ht(580,1600,i)*9*It(i*.019),Gr=i=>Math.atan((rn(i+4)-rn(i-4))/8),dl=i=>ht(2230,2490,i)*(1-ht(3660,3980,i)),Eh=i=>-.244*i+3*It(i*.017)+7*It(i*.006)+6*(1-ht(0,35,i)),bh=i=>Eh(i)-.22,Ur=639;function bt(){return Ur=Math.imul(Ur,1664525)+1013904223>>>0,Ur/4294967296}function Fs(i,e){let t=Math.imul(i,37559323)^Math.imul(e,17413171);return t=Math.imul(t^t>>>13,1540483477),((t^t>>>15)>>>0)/4294967296}function xn(i,e){let t=zr(i),n=zr(e),s=ht(0,1,i-t),o=ht(0,1,e-n);return(Fs(t,n)*(1-s)+Fs(t+1,n)*s)*(1-o)+(Fs(t,n+1)*(1-s)+Fs(t+1,n+1)*s)*o}function Nr(i,e){let t=ei(i),n=dl(e),s=i+rn(e),o=ht(2.6,9+n*3,t+It(e*.133)*1.2)*n*(1.55+xn(s*.06,e*.054)*2.8),r=(.65*It(s*.131+e*.052)+.65*It(e*.102+i*.092)+1.57*xn(s*.087,e*.067)-.7)*(1-n*.97)*ht(3,51,e),a=ht(9,35,t),c=kr(0,t-(18+11*It(e*.019+i*.025)+13*Us(.01*e))*(1-.42*n)),l=a*c*(.09+.6*xn(s*.013,e*.012)+.28*xn(s*.045,e*.035)+.17*xn(s*.12,e*.08)),f=ht(49,210,t);if(f>0){let d=0,u=.003,A=1;for(let v=0;v<6;v++,u*=2.08,A*=.51)d+=A*(1-ei(xn((s+.28*e)*u,e*u)*2-1));l+=f*(d-.98)*Qr(1.08*t,368)}return Eh(e)+o-.89*n+r+l*(.48+.28*ht(640,1830,e))+a*(xn(s*.049,e*.05)-.3)*3.9}function ti(i,e){return kr(Nr(i-rn(e),e),bh(e)-5*(1-dl(e)))}function tm(){let e=new Uint8Array(1048576);for(let n=0;n<512;n++)for(let s=0;s<512;s++){let o=(n*512+s)*4,r=0,a=97;for(let c=4;c<=256;c*=2){let l=s*c/512,f=n*c/512,d=zr(l),u=zr(f),A=ht(0,1,l-d),v=ht(0,1,f-u),_=(p,h)=>Fs((p+d)%c,(h+u)%c);r+=a*((_(0,0)*(1-A)+_(1,0)*A)*(1-v)+(_(0,1)*(1-A)+_(1,1)*A)*v),a*=.74}e[o]=Qr(255,r*.8),e[o+1]=bt()*255,e[o+2]=bt()*255,e[o+3]=255}let t=new Yi(e,512,512);return t.wrapS=t.wrapT=Vt,t.generateMipmaps=!0,t.magFilter=Lt,t.minFilter=Sa,t.needsUpdate=!0,t}var Ih=`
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
 }`,nm=`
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
 }`,im=Ih+`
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
 }`;function Ch(i,e,t){let n=new wt;return n.setAttribute("position",new mt(i,3)),n.setAttribute("ao",new mt(t,1)),n.setIndex(e),n.computeVertexNormals(),n.computeBoundingSphere(),n}function cl(i,e,t){let n=[],s=[],o=[];for(let r=0;r<=i;r++)for(let a=0;a<=e;a++){let[c,l,f,d]=t(r,a);if(n.push(c,l,f),o.push(d),r>0&&a>0){let u=r*(e+1)+a;s.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}}return Ch(n,s,o)}function hl(i){let e=[],t=[],n=[];function s(a,c,l,f){let d=n.length;for(let u=0;u<f;u++){let A=u*2*fl/f;e.push(c*Us(A),a,c*It(A)),n.push(l)}return d}let o=s(-.16,.016,.08,6),r=s(.97,.002,.14,6);for(let a=0;a<6;a++){let c=(a+1)%6;t.push(o+a,r+a,o+c,o+c,r+a,r+c)}for(let a=0;a<i;a++){let c=.1+.9*(a+.4)/i,l=.145*wh(1-c,.69)+.015,f=i>8?9:6;for(let d=0;d<f;d++){let x=function(M,C,S,R){e.push(A*(M*v-C*_),p-S*h,A*(M*_+C*v)),n.push(R)},u=d*fl*2/f+a*2.39+.24*bt(),A=l*(.48+.77*bt()),v=Us(u),_=It(u),p=c+bt()*.04,h=A*(.34+.41*bt()),I=bt()>.34?.73+.24*bt():.36+.23*bt(),g=n.length;if(x(0,0,-.27,.26),x(.59,-.29,1.04,.2),x(.56,0,.26,I),x(.55,.29,1.01,.12),x(1,0,.86,.26),t.push(g,g+2,g+1,g,g+3,g+2,g+1,g+2,g+4,g+4,g+2,g+3),i>8){x(.96,-.22,1.31,.26),x(.9,.23,1.35,.25),t.push(g+1,g+2,g+5,g+6,g+2,g+3);for(let M=0;M<6;M++){let C=M%2?1:-1,S=.18+M*.092,R=n.length;x(S,0,S-.15,I),x(S+.12,.13*C,S+.28,.31),x(S+.33,.32*C,S+.69,.19),t.push(R,R+1,R+2)}}}}return Ch(e,t,n)}function _h(){let i=new ws(1,3),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),o=e.getY(n),r=e.getZ(n),a=.93+.19*It(5*s+4*r)*Us(3*o+r)+.06*It(14*r-6*s);e.setXYZ(n,s*a*(1+.12*o),o*a-.16*s+.036*It(19*s+15*r),r*a*.84)}i.computeVertexNormals();let t=i.attributes.normal;for(let n=0;n<e.count;n++){let s=new O().fromBufferAttribute(t,n);s.lerp(new O().fromBufferAttribute(e,n).normalize(),.34).normalize(),t.setXYZ(n,s.x,s.y,s.z)}return i.setAttribute("ao",new mt(Array.from({length:e.count},(n,s)=>.83+.16*e.getY(s)),1)),i}function Mh(i,e,t,n){Ur=639;let s=n?3072:1536,o=new gt(s,s);o.depthTexture=new Rn(s,s,gn);let r=new Zn(-70,70,70,-70,1,420),a=new un({side:vt,colorWrite:!1}),c={mineral:{value:e},snowField:{value:t},texel:{value:1/s},grain:{value:tm()},clock:{value:0},shadows:{value:o.depthTexture},lightVP:{value:new rt}},l=x=>new dt({uniforms:c,side:vt,defines:x,vertexShader:nm,fragmentShader:im}),f=l({}),d=l({ROCK:1}),u=l({TREES:1}),A=l({RIVER:1}),v=new Ye(new Es(3700,32,20),new dt({uniforms:c,side:Et,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Ih+"varying vec3 dir;void main(){gl_FragColor=vec4(sky(normalize(dir)),1.);}"}));v.frustumCulled=!1,v.renderOrder=10,i.add(v);let _=[],p=[],h=[hl(13),hl(11),hl(6)],I=[_h(),_h()];for(let x=-120;x<Or+680;x+=120){let M=new Gt;p.push({start:x,block:M}),i.add(M);let C=n?2:1,S=cl(80*C,172*C,(y,B)=>{let D=B/C,F=x+1.5*y/C,G=ei(D-86),N=Math.sign(D-86)*(.95*G+.0043*kr(G-36,0)**3),k=Nr(N,F),K=Pt((Nr(N-7,F)+Nr(N+7,F)-2*k)*.025,0,.24);return[rn(F)+N,k,-F,1-K]});M.add(new Ye(S,f)),x>2040&&x<4080&&M.add(new Ye(cl(80,1,(y,B)=>{let D=x+y*1.5;return[rn(D)+B*18-9,bh(D)-5*(1-dl(D)),-D,1]}),A));let R=[[],[],[],[],[]],E=ht(505,1130,x)*(1-ht(3740,4370,x));for(let y=0;y<45+E*208;y++){let B=x+120*bt(),D=bt()<.5?-1:1,F=bt()<E*.81,G=F?8.3+3.2*It(B*.036+D):8+9*xn(B*.04,D),N=D*(G+wh(bt(),1.65)*94),k=rn(B)+N,K=ti(k,B);if(B<45&&ei(N)<18||F&&xn(k*.036,B*.031)<.28)continue;let Q=F?4.7+bt()*12:1.1+bt()*Qr(8,ei(N)*.18),$=F?ei(N)>34?2:y%2:3+y%2,Z=new rt().makeRotationY(bt()*6.28),ie=F?Q:Q*(.55+bt()*.85);Z.scale(new O(Q,ie,Q)).setPosition(k,K-(F?.15:.28)*ie,-B),R[$].push(Z),ei(N)<72&&_.push({x:k,s:B,y:K,h:F?ie:ie*.67,r:F?Q*.108:Q*.89,isTree:F})}R.forEach((y,B)=>{if(!y.length)return;let D=new xs(B<3?h[B]:I[B-3],B<3?u:d,y.length);D.userData.fir=h[B],y.forEach((F,G)=>D.setMatrixAt(G,F)),D.computeBoundingSphere(),M.add(D)})}let g=[];for(let x=0;x<2;x++){let M=cl(68,640,(S,R)=>{let E=(R/640-.5)*fl*2,y=580+x*450+S*10,B=0,D=2.7,F=1;for(let N=0;N<7;N++,F*=.55,D*=2.08)B+=F*(1-ei(xn(E*D+42*x,S*D*.0043)*2-1));let G=(B-1.15)*.3+.014+x*.115;return[It(E)*y,y*(G-19e-5*(68-S)**2),-Us(E)*y,.9]}),C=new Ye(M,f);C.frustumCulled=!1,g.push(C),i.add(C)}return _.sort((x,M)=>x.s-M.s),{obstacle:_,dispose(){o.dispose(),c.grain.value.dispose(),a.dispose();for(let x of h.concat(I))x.dispose()},draw(x,M,C,S,R,E){for(let D of g)D.position.copy(M.position);for(let{start:D,block:F}of p)if(F.visible=D+120>S-110&&D<S+930,!!F.visible)for(let G of F.children)G.isInstancedMesh&&(G.visible=D<S+500,G.material===u&&(G.geometry=D>S+180?h[2]:G.userData.fir));c.clock.value=R;let y=new O(M.position.x,M.position.y-9,-S-38);r.zoom=S<.05?12:1,S<.05&&y.copy(C.position),r.updateProjectionMatrix(),r.position.copy(y).add(new O(-170,170,-78)),r.lookAt(y),r.updateMatrixWorld(),c.lightVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let B=C.visible;C.visible=v.visible=!1;for(let D of g)D.visible=!1;i.overrideMaterial=a,x.setRenderTarget(o),x.render(i,r),i.overrideMaterial=null,B&&(C.visible=!0,C.layers.set(1),r.layers.set(1),x.autoClear=!1,x.render(i,r),x.autoClear=!0,r.layers.set(0),C.layers.set(0)),v.visible=!0,C.visible=B;for(let D of g)D.visible=!0;x.setRenderTarget(E),x.render(i,M)}}}var{sin:yn,cos:Qs,abs:Ns,max:ks,min:zs,PI:Vr,atan2:ul,exp:sm}=Math;var Sh=(...i)=>new O(...i),an=(i,e,t)=>i+(e-i)*t,om=(i,e,t,n)=>an(i,e,1-sm(-n*t)),Bh=()=>[240,660,978,1302,1638,2100,2454,2820,3108,3498,3846,4260].map((i,e)=>{let t=rn(i)+(e%4===1||e%4===2?5.2:-5.2);return{s:i,x:t,top:ti(t,i)+8.8}});function Th(i,e,t,n,s,o,r,a,c,l){t.far=4200,t.near=.065;let f=yh(s);e.add(f);let d=new gt(2,2,{samples:r?0:2}),u=new pi,A=new Zn(-1,1,1,-1,0,1),v={source:{value:d.texture},blur:{value:0},focus:{value:new We(.5,.5)}};u.add(new Ye(new Ht(2,2),new dt({uniforms:v,vertexShader:`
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
 }`})));for(let g of[a,c])g.wrapS=g.wrapT=Vt,g.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),g.needsUpdate=!0;let _=Mh(e,a,c,l),p=o.map(({s:g,x,top:M})=>{let C=new Gt,S=new un({color:16737031}),R=new un({color:16775628});function E(y,B,D,F,G){let N=new Ye(new Yn(D,F,.14),G);N.position.set(y,B,0),C.add(N)}for(let y of[-1,1])E(y*3.72,-5,.21,12,S),E(y*3.72,-1,.25,1,R),E(y*4.49,.2,1.5,1.6,S),E(y*4.49,.2,1.53,.32,R);return E(0,.12,7.44,.24,S),C.position.set(x,M,-g),e.add(C),C});function h(g,x){n(x);let{width:M,height:C}=i.domElement;(d.width!==M||d.height!==C)&&d.setSize(M,C),p.forEach((Ae,Oe)=>Ae.visible=o[Oe].s>g.s-5&&o[Oe].s<g.s+410);let S=!1,R=g.t,E=g.cam,y=t.aspect<1?1.3:1,B=g.t,D=0;f.material.uniforms.kit.value=g.kit;let F=f.material.uniforms,G=1-ht(.02,1.01,R),N=S||E!==0||R<2.18,k=E===2?1:0,K=an(g.pitch,Vr/2,G)-.15*yn(G*Vr);f.rotation.set(K,-g.yaw,-g.bank*.81+g.roll,"YXZ"),f.position.set(g.x,g.y,-g.s),f.visible=N,F.stand.value=G,F.clock.value=B,F.body.value.set(g.bank,g.flex,Pt((g.v-44)/34-g.flex*.56),g.hip),F.motion.value.set(g.rate*.41,g.v/70,g.yaw-g.look,0),F.joints.value.set(g.knee,g.bank-g.hip,g.fold,0),F.response.value.set(g.bank-g.hip,g.flex-g.knee,g.trail,0);let Q=g.look,$=Q-(.37+D+.13*yn(.35*B))*G,Z=an(k?2.25:3.98*y,3.78*y,G),ie=k?1.65*(1-G):.25*g.hip,pe=an(Pt(-g.pitch*Z+(k?1.31:1.54),1.13,3.6),.41*y,G),Ie=Sh(g.x-yn($)*Z+Qs($)*ie,g.y+pe,-g.s+Qs($)*Z+yn($)*ie);g.cover&&(t.setViewOffset(5120,2560,-780,0,5120,2560),Ie.y-=.72),Ie.y=ks(Ie.y,ti(Ie.x,-Ie.z)+.46);let he=E===0?ht(1.45,2.24,R):0,Be=Sh(g.x+.72*yn(Q),g.y+.12+.72*yn(g.pitch),-g.s-.72*Qs(Q));t.position.copy(Ie).lerp(Be,he);let X=yn(B*4.2)*.002+yn(B*7.42)*.0016,Y=g.pitch+.115+X+.042*g.flex,ae=ul(g.y-Ie.y,Math.hypot(Ie.x-g.x,Ie.z+g.s))+.082*(1-G),ge=$-ul(ie,Z)-(t.aspect<1?0:.248)*G;t.rotation.set(an(ae-.026*G,Y,he),-an(ge,Q,he),-g.tilt+he*g.roll,"YXZ");let se=Pt((g.v-25)/46);t.fov=an(an(k?46:56,75+se*10,he),47,G)+4*(g.thrust||0)*(1-G),t.updateProjectionMatrix(),he>.33&&(f.visible=!1),v.blur.value=(l?.0015+.0035*se:.008+.012*se+.009*g.near)*ht(.6,2.6,R)*(N?.48:1),v.focus.value.set(.5+g.bank*.045,.49+.055*g.flex),_.draw(i,t,f,g.s,B,d),i.setRenderTarget(null),i.render(u,A)}function I(){let g=new Set([d,a,c]);for(let x of[e,u])x.traverse(M=>{M.isInstancedMesh&&M.dispose(),M.geometry&&g.add(M.geometry),M.material&&g.add(M.material)});for(let x of g)x.dispose();_.dispose(),i.renderLists.dispose()}return{draw:h,dispose:I,obstacles:_.obstacle}}function Rh(i,e,t=!0,n=1){let s=e?.s||0,o=rn(s),r=e?6.6:1.15;Object.assign(i,{x:o,y:ti(o,s)+r,h:r,s,opening:6,yaw:Gr(s),look:Gr(s),v:e?44:18,vy:e?-10.7:0,pitch:-.22,head:0,hip:0,flex:0,knee:0,rate:0,trail:0,fold:0,dive:0,dir:0,near:0,tilt:0,obs:0,tricks:0,cam:n,assist:t}),e&&Object.assign(i,e,{checkpoint:e})}function Dh(i,e,t,n,s,o,r){let a=(C,S,R)=>om(C,S,e,R);i.t+=e,i.head=a(i.head,t,13);let c=i.bank;if(i.bank=a(i.bank,t,5.6),i.rate=(i.bank-c)/e,i.hip=a(i.hip,i.bank,3.7),i.flex=a(i.flex,n,n===0?6.5:4.8),i.knee=a(i.knee,i.flex,3.2),i.dive=n<-.25?zs(2,i.dive-n*e):ks(0,i.dive-3*e),i.dir&&(i.spin=zs(1,i.spin+e/1.16),i.fold=i.dir*yn(Vr*i.spin)**2,i.roll=-i.dir*2*Vr*ht(0,1,i.spin),i.spin>=1))if(i.roll=i.fold=i.dir=0,i.tricks++,!i.scored&&o[i.index]){let C=i.h<4?240:100;i.scored=!0,i.points+=C,r.notify((C===240?"\u4F4E\u7A7A\u6EDA\u8F6C":"\u6EDA\u8F6C")+"  +"+C)}else o[i.index]&&r.notify("\u6BCF\u6BB5\u53EA\u8BA1\u4E00\u6B21\u6EDA\u8F6C");i.trail=a(i.trail,i.fold,5);let l=i.x-rn(i.s),f=Pt(l*.014,-.33,.33)*(1-.52*Ns(i.bank)),d=Gr(i.s+i.v*.15)+i.bank*.295-f-Pt((Ns(l)-14)*.022,0,.28)*Math.sign(l);i.yaw=i.assist?a(i.yaw,d,4.4):Pt(i.yaw+e*(.64*i.bank-.26*i.yaw),-1.12,1.12);let u=Pt(i.v*.42,11,29),A=ti(i.x+u*Math.tan(i.yaw),i.s+u)-ti(i.x,i.s),v=i.assist?Pt(A/u,-.46,.12)*i.v*Qs(i.yaw)+Pt((6.35-i.h)*1.6,-7,9):-.249*i.v,_=i.flex*(i.flex>0?15:7.5+8*ht(.5,1.3,i.dive))*(.58+.42*i.v/64);i.vy=a(i.vy,an(4,v+_-2.8*Ns(i.fold)-.95*i.bank*i.bank,ht(.05,1.3,i.t)),4.3),i.v=Pt(i.v+e*(6.7+12*i.thrust-.4326*i.vy-.0035*i.v*i.v-6.5*ks(0,i.flex)-2.5*i.bank*i.bank),17,Math.max(83+12*i.thrust,i.v-e*8));let p=i.x,h=i.y,I=i.s;if(i.x+=yn(i.yaw)*i.v*e,i.s+=Qs(i.yaw)*i.v*e,i.y+=i.vy*e,i.h=i.y-ti(i.x,i.s),i.pitch=a(i.pitch,ul(i.vy,i.v),5.6),i.look=a(i.look,i.yaw+.066*i.head,6.4),i.tilt=a(i.tilt,i.bank*.24+.055*(i.bank-i.hip),4.6),i.h<.39)return r.crash("\u64E6\u5230\u96EA\u5761");for(;s[i.obs]?.s<i.s-14;)i.obs++;let g=10;for(let C=i.obs;s[C]?.s<i.s+14;C++){let S=s[C],R=(i.y-S.y)/S.h;if(R>=1.05||R<=-.46)continue;let E=S.r*(S.isTree?ks(.12,1-R):Math.sqrt(ks(0,1-R*R*.93))),y=Math.hypot(S.x-i.x,S.s-i.s)-E;if(y<.51)return r.crash(S.isTree?"\u78B0\u5230\u6811\u679D":"\u78B0\u5230\u5CA9\u58C1");g=zs(g,y)}let x=zs(g,i.h);i.near=a(i.near,1-ht(.8,4.7,x),8),i.chain=Pt(i.chain+(x<4?e:-e*2),0,8),i.points+=(i.s-I)*i.near*(1+i.chain/4)*(g<3?2:1),i.warning=i.t>1.6&&zs(i.h,i.h+i.vy*u/i.v-A)<1.65?"\u62C9\u8D77 \u2191":Ns(l)>12?l<0?"\u5411\u53F3\u56DE\u5230\u8C37\u5E95 \u2192":"\u2190 \u5411\u5DE6\u56DE\u5230\u8C37\u5E95":"";let M=o[i.index];if(M&&i.s>=M.s){let C=Pt((M.s-I)/(i.s-I)),S=Ns(an(p,i.x,C)-M.x);S<=3.65&&an(h,i.y,C)<=M.top?(i.hit++,i.points+=500,r.notify("\u7A7F\u95E8  +500"),r.gate()):r.notify(S>3.65?"\u9519\u8FC7\u65D7\u95E8":"\u98DE\u5F97\u592A\u9AD8\uFF0C\u538B\u4F4E\u7A7F\u95E8"),i.index++,i.scored=!1}if(i.index&&i.index%2===0){let C=o[i.index-1].s+72;if(I<C&&i.s>=C&&i.hit+o.length-i.index>=3){let{t:S,points:R,index:E,hit:y,tricks:B,scored:D}=i;i.checkpoint={s:C,t:S,points:R,index:E,hit:y,tricks:B,scored:D},r.notify("\u5DF2\u901A\u8FC7\u68C0\u67E5\u70B9")}}i.s>=Or&&(i.s=Or,i.earned=i.hit<3?0:1+ +(i.points>=6e3)+ +(i.hit>=8),r.finish(i.hit>=3?"\u98DE\u8D8A\u96EA\u810A":"\u65D7\u95E8\u4E0D\u8DB3"))}function Lh(i,e,t){let n=t==="ultra",s=Math.min(8192,i.capabilities.maxTextureSize,i.getContext().getParameter(i.getContext().MAX_RENDERBUFFER_SIZE)),o=t==="hd"||n,r=o||t==="native",a=t==="fast",c=a?[.54,.78,1,1.35]:[.82,1.12,1.55,2.05,2.75,3.6,4.8,6.4,8.4,11.52],l=a?2:3,f=0,d=0,u=0,A=0,v=6;return _=>{let p=innerWidth,h=innerHeight,I=devicePixelRatio||1;if(!(p&&h))return;let g=_-A;if(A=_,!r&&g>0&&g<650){if(v)v--;else if(f+=Math.min(100,g),d++,d>=24||d>=8&&f/d>46){let R=f/d,E=l;R>(a?23:30)?(l=Math.max(0,l-(R>48?2:1)),u=0):R<18.5&&++u>=5?(l=Math.min(c.length-1,l+1),u=0):R>=18.5&&(u=0),l!==E&&(v=6),f=d=0}}let x=n?Math.max(I,Math.sqrt(3840*2160/(p*h))):r?I:Math.min(I,Math.sqrt(c[l]*1e6/(p*h))),M=Math.min(x,s/Math.max(p,h),Math.sqrt(16e6/(p*h))),C=Math.max(1,Math.round(p*M)),S=Math.max(1,Math.round(h*M));(i.domElement.width!==C||i.domElement.height!==S)&&i.setSize(C,S,!1),e.aspect=p/h}}function Si(i,e=!1){let t=$n(i,0),n=$n(i,4);if(8+32*t+4*n>i.length)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");let s=e?new Is:new wt,o=new Ai(new Float32Array(i.buffer,8,t*8),8);for(let[r,a,c]of[["position",3,0],["kind",1,3],["tint",4,4]])s.setAttribute(r,new mi(o,a,c));return s.setIndex(new At(new Uint32Array(i.buffer,8+t*32,n),1)),s}function Ph(i,e){let t=Si(i),n=new At(new Float32Array(e.buffer),3);if(t.getAttribute("position").count!==n.count)throw Error("\u7AD9\u59FF\u9876\u70B9\u4E0D\u5339\u914D");return t.setAttribute("stance",n),t}var _n,Fh;window.openWorld=async(i,e,t,n,s,o,r,a="hd",c,l,f)=>{let d=a==="ultra",u=a==="native",A=a==="fast",v=t%6,_=async w=>ch(w.endsWith("Glass")?new Uint8Array(await f.city.arrayBuffer()):c(w)),p=new pi,h=new St(61,1,.08,1900);if(_n&&Fh!==u){let w=i.cloneNode(!1);for(let m of["onpointerdown","onpointermove","onlostpointercapture"])w[m]=i[m];i.replaceWith(w),i=w,_n.dispose(),_n.forceContextLoss(),_n=null}_n||(_n=new Tr({canvas:i,antialias:u,powerPreference:"high-performance"})),Fh=u;let I=Lh(_n,h,a);async function g(w){let m=URL.createObjectURL(w);try{let L=new Image;return await new Promise((V,J)=>{L.onload=V,L.onerror=()=>J(Error("\u7EB9\u7406\u65E0\u6CD5\u89E3\u7801")),L.src=m}),L}finally{URL.revokeObjectURL(m)}}function x(w,m){if(!w)return;let V=(m==="relief"||m==="frost")&&!d&&a!=="hd"?"media/"+m+"-base.webp":e[m],J=!1;w.addEventListener("dispose",()=>{J=!0}),requestAnimationFrame(()=>requestAnimationFrame(async()=>{if(!J)try{let H=await _l(V,"low");if(J)return;let ve=await g(H);J||(w.dispose(),w.image=ve,w.needsUpdate=!0)}catch{console.warn("\u4FDD\u7559\u57FA\u7840\u6750\u8D28",m)}}))}l("\u6B63\u5728\u51C6\u5907\u7FFC\u88C5\u548C\u5730\u8C8C");let M=Promise.all(f.images.map(async w=>new Bt(await g(w)))),C=ol.init(),S=C.then(()=>Promise.all([_("Flyer"),_("Stance")])).then(w=>Ph(...w)),R=v===4?C.then(()=>_(t+"Glass")).then(w=>new Float32Array(w.buffer)):null;if(t===50){let[w,[m,L]]=await Promise.all([S,M]);return x(m,"relief"),x(L,"frost"),l("\u6B63\u5728\u751F\u6210\u96EA\u9053"),Th(_n,p,h,I,w,s,A,m,L,d)}let[E,[y,B,D],F]=await Promise.all([S,M,R]);l("\u6B63\u5728\u751F\u6210\u5CE1\u8C37\u548C\u822A\u7EBF");let G=new Float32Array(ll[t].slice(0,4)),N=w=>G[0]*Math.sin(G[1]*w)+G[2]*(Math.sin(G[3]*w+.72)-Math.sin(.72)),k=w=>Math.atan((N(w+24)-N(w))/24),K=(w,m,L,V)=>w.position.set(N(m)+L,V-94-.105*m,-m),Q=mh(_n,p,h,y,B,G,t,o,n,F,a,D),{m:$,material:Z}=Q,ie=Z(),pe=ie,Ie=ie;function he(w,m){let L=new Ye(w,m);return L.frustumCulled=!1,p.add(L),L}let Be=await xh(t,r,A,F,p,he,ie,Q,async w=>Si(await _(w),!0),d,f);x(y,"Cliff"),x(B,"Stone"),x(D,"relief");let{stream:X,ranges:Y,small:ae,stopWorker:ge}=Be;Object.assign(n,Be.scenery);let se=he(Si(Be.Deck),ie),Ae=he(E,Ie),Oe=he(Si(Be.Landmarks),[ie]);function T(w){let m=Oe.geometry,L=n.sections;m.clearGroups();for(let[V,[J,H]]of L.entries()){if(J<w-240||J>w+1740)continue;let ve=L[V+1]?.[1]??m.index.count,ee=m.groups[m.groups.length-1];ee&&ee.start+ee.count===H?ee.count=ve-ee.start:ve>H&&m.addGroup(H,ve-H,0)}}let ke=[];if(v!==4){let w=Si(await _("Patrol"));(v===0?[1250,1560,1990,4840,5340,6450,8120,8440,9060,9320,11780,12230,12740,13600,14420]:[535,1240,1800,2560,2980,3840]).forEach((L,V)=>{let J=he(w,ie);J.userData={post:L,side:(V%2?1:-1)*(v===0?4.3:10),wake:1},ke.push(J)})}let Se;if(v===3){let w=Si(await _("Ferry"));for(let m of s)if(m.action){let L=he(w,ie);K(L,m.s,0,.15),L.rotation.set(-.105,-k(m.s),0,"YXZ"),L.userData={post:m.s,side:0,wake:-2.3},ke.push(L)}Se=he(Si(await _("Parcel")),ie)}let Te=[],me=Ph(await _("TeamFar"),await _("TeamStanceFar"));for(let w=0;w<(v===2?10:1);w++){let m=he(me,Z(w+2));m.userData.far=me,Te.push(m)}let tt=hh(p,s,v,r,K,k),_e=-1/0;function Ne(w,m){I(m);let L=vh(w,N,k,v,h,Ae,Te,$);if(se.visible=w.opening<6,!u)for(let V of Te)V.userData.inFrame=V.visible,V.userData.mainGeometry=V.position.distanceToSquared(h.position)<49?V.geometry:me;X(L,h),Math.abs(L-_e)>20&&(_e=L,T(L));for(let V of ke){let{post:J,side:H,wake:ve}=V.userData;if(V.visible=J>L-235&&J<L+440,!V.visible)continue;let ee=J+(ve>0?Math.min(190,(L-J+440)*.138):0);K(V,ee,H,.13+.084*Math.sin(2.13*w.t)),V.rotation.set(-.1,-k(ee),.03*Math.sin(w.t*2.6+J),"YXZ")}if(Se&&(Se.visible=!!w.drop&&w.t-w.drop.time<1.7,Se.visible)){let V=(w.t-w.drop.time)/1.7;K(Se,w.drop.s+18*Math.sin(Math.PI*V),w.drop.x*(1-V),w.drop.h*(1-V*V)),Se.rotation.y=w.t}w.opening>=6&&tt.update(w),Q.render(L,ke,tt.group,null,V=>{let J=V!==0&&!u;if(Y(L,J?V===2?8:10:d||u?18:A?10:14,V),!u){for(let H of ae)H.visible=!J&&H.geometry.instanceCount>0;Ae.visible=(w.opening<6||!w.first)&&(!J||V===1&&w.h<40);for(let H of Te)H.visible=H.userData.inFrame&&!J,H.geometry=H.userData.mainGeometry}})}function ut(w){if(w.h<1)return!0;let m=N(w.s)+w.x,L=w.h-94;return Math.abs(w.x)>12&&Be.blocked(w.s,m,L)?!0:v!==4&&n.boxes.some(([V,J,H,ve,ee,Ee])=>Math.abs(w.s-H)<Ee&&Math.abs(m-V)<ve&&Math.abs(L-.105*w.s-J)<ee)}function at(){ge();let w=new Set([me,ie,y,B]);p.traverse(m=>{m.isMesh&&(w.add(m.geometry),Array.isArray(m.material)||w.add(m.material))});for(let m of w)m.dispose();Q.dispose(),_n.renderLists.dispose()}return{draw:Ne,blocked:ut,dispose:at}};window.flightRuntime={course:Bh,startRidge:Rh,advance:Dh};})();
