(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,ee=1016,te=1017,T=1018,ne=1020,E=35902,re=35899,D=1021,ie=1022,O=1023,ae=1026,oe=1027,se=1028,ce=1029,le=1030,ue=1031,de=1033,fe=33776,pe=33777,me=33778,he=33779,ge=35840,_e=35841,ve=35842,ye=35843,be=36196,xe=37492,Se=37496,Ce=37488,we=37489,Te=37490,Ee=37491,et=37808,tt=37809,nt=37810,rt=37811,it=37812,at=37813,ot=37814,st=37815,ct=37816,lt=37817,ut=37818,dt=37819,ft=37820,pt=37821,k=36492,mt=36494,ht=36495,gt=36283,A=36284,_t=36285,vt=36286,yt=2300,bt=2301,xt=2302,St=2303,Ct=2400,wt=2401,Tt=2402,Et=3200,en=3201,tn=`srgb`,nn=`srgb-linear`,rn=`linear`,an=`srgb`,on=7680,sn=35044,cn=35048,ln=2e3;function un(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function dn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function fn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function pn(){let e=fn(`canvas`);return e.style.display=`block`,e}var mn={};function hn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function _n(...e){e=gn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function vn(...e){e=gn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function yn(...e){let t=e.join(` `);t in mn||(mn[t]=!0,_n(...e))}function bn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var xn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wn=Math.PI/180,Tn=180/Math.PI;function En(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+`-`+Cn[t&255]+Cn[t>>8&255]+`-`+Cn[t>>16&15|64]+Cn[t>>24&255]+`-`+Cn[n&63|128]+Cn[n>>8&255]+`-`+Cn[n>>16&255]+Cn[n>>24&255]+Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]).toLowerCase()}function er(e,t,n){return Math.max(t,Math.min(n,e))}function tr(e,t){return(e%t+t)%t}function nr(e,t,n){return(1-n)*e+n*t}function rr(e){return 2**Math.floor(Math.log2(e))}function ir(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ar(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ir(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function or(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ir(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var j=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=er(this.x,e.x,t.x),this.y=er(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=er(this.x,e,t),this.y=er(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(er(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=j,e.prototype.isVector2=!0;var sr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:_n(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(er(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var M=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=er(this.x,e.x,t.x),this.y=er(this.y,e.y,t.y),this.z=er(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=er(this.x,e,t),this.y=er(this.y,e,t),this.z=er(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cr.copy(this).projectOnVector(e),this.sub(cr)}reflect(e){return this.sub(cr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(er(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=M,t.prototype.isVector3=!0;var cr=new M,lr=new sr,ur=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return yn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dr.makeScale(e,t)),this}rotate(e){return yn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dr.makeRotation(-e)),this}translate(e,t){return yn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=ur,n.prototype.isMatrix3=!0;var dr=new ur,fr=new ur().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pr=new ur().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mr=function(){let e={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hr(e.r),e.g=hr(e.g),e.b=hr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gr(e.r),e.g=gr(e.g),e.b=gr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?rn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[nn]:{primaries:t,whitePoint:r,transfer:rn,toXYZ:fr,fromXYZ:pr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:r,transfer:an,toXYZ:fr,fromXYZ:pr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),e}();function hr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _r,vr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=fn(`canvas`)),_r.width=e.width,_r.height=e.height;let t=_r.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hr(t[e]/255)*255):t[e]=hr(t[e]);return{data:t,width:e.width,height:e.height}}return _n(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yr=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xr(r[t].image)):e.push(xr(r[t]))}else e=xr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(_n(`Texture: Unable to serialize Texture.`),{})}var Sr=0,Cr=new M,wr=class e extends Sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=O,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=En(),this.name=``,this.source=new br(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ur,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cr).x}get height(){return this.source.getSize(Cr).y}get depth(){return this.source.getSize(Cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){_n(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?_n(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wr.DEFAULT_IMAGE=null,wr.DEFAULT_MAPPING=300,wr.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var Tr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=er(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=er(this.x,e.x,t.x),this.y=er(this.y,e.y,t.y),this.z=er(this.z,e.z,t.z),this.w=er(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=er(this.x,e,t),this.y=er(this.y,e,t),this.z=er(this.z,e,t),this.w=er(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=Tr,r.prototype.isVector4=!0;var Er=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tr(0,0,e,t),this.scissorTest=!1,this.viewport=new Tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new br(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ei=class extends Er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ti=class extends wr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ni=class extends wr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ri=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ii.setFromMatrixColumn(e,0).length(),i=1/ii.setFromMatrixColumn(e,1).length(),a=1/ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oi,e,si)}lookAt(e,t,n){let r=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ci.crossVectors(n,ui),ci.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ci.crossVectors(n,ui)),ci.normalize(),li.crossVectors(ui,ci),r[0]=ci.x,r[4]=li.x,r[8]=ui.x,r[1]=ci.y,r[5]=li.y,r[9]=ui.y,r[2]=ci.z,r[6]=li.z,r[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],ee=r[1],te=r[5],T=r[9],ne=r[13],E=r[2],re=r[6],D=r[10],ie=r[14],O=r[3],ae=r[7],oe=r[11],se=r[15];return i[0]=a*x+o*ee+s*E+c*O,i[4]=a*S+o*te+s*re+c*ae,i[8]=a*C+o*T+s*D+c*oe,i[12]=a*w+o*ne+s*ie+c*se,i[1]=l*x+u*ee+d*E+f*O,i[5]=l*S+u*te+d*re+f*ae,i[9]=l*C+u*T+d*D+f*oe,i[13]=l*w+u*ne+d*ie+f*se,i[2]=p*x+m*ee+h*E+g*O,i[6]=p*S+m*te+h*re+g*ae,i[10]=p*C+m*T+h*D+g*oe,i[14]=p*w+m*ne+h*ie+g*se,i[3]=_*x+v*ee+y*E+b*O,i[7]=_*S+v*te+y*re+b*ae,i[11]=_*C+v*T+y*D+b*oe,i[15]=_*w+v*ne+y*ie+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,ee=l*g-f*p,te=u*h-d*m,T=u*g-f*m,ne=d*g-f*h,E=_*ne-v*T+y*te+b*ee-x*w+S*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let re=1/E;return e[0]=(o*ne-s*T+c*te)*re,e[1]=(r*T-n*ne-i*te)*re,e[2]=(m*S-h*x+g*b)*re,e[3]=(d*x-u*S-f*b)*re,e[4]=(s*ee-a*ne-c*w)*re,e[5]=(t*ne-r*ee+i*w)*re,e[6]=(h*y-p*S-g*v)*re,e[7]=(l*S-d*y+f*v)*re,e[8]=(a*T-o*ee+c*C)*re,e[9]=(n*ee-t*T-i*C)*re,e[10]=(p*x-m*y+g*_)*re,e[11]=(u*y-l*x-f*_)*re,e[12]=(o*w-a*te-s*C)*re,e[13]=(t*te-n*w+r*C)*re,e[14]=(m*v-p*b-h*_)*re,e[15]=(l*b-u*v+d*_)*re,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ii.set(r[0],r[1],r[2]).length(),o=ii.set(r[4],r[5],r[6]).length(),s=ii.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ai.copy(this);let c=1/a,l=1/o,u=1/s;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=l,ai.elements[5]*=l,ai.elements[6]*=l,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ln,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ln,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=ri,i.prototype.isMatrix4=!0;var ii=new M,ai=new ri,oi=new M(0,0,0),si=new M(1,1,1),ci=new M,li=new M,ui=new M,di=new ri,fi=new sr,pi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(er(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-er(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(er(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-er(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(er(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-er(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:_n(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return di.makeRotationFromQuaternion(e),this.setFromRotationMatrix(di,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fi.setFromEuler(this),this.setFromQuaternion(fi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER=`XYZ`;var mi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hi=0,gi=new M,_i=new sr,vi=new ri,yi=new M,bi=new M,xi=new M,Si=new sr,Ci=new M(1,0,0),wi=new M(0,1,0),Ti=new M(0,0,1),Ei={type:`added`},ea={type:`removed`},ta={type:`childadded`,child:null},na={type:`childremoved`,child:null},ra=!0,ia=!0,aa=class e extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hi++}),this.uuid=En(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new M,n=new pi,r=new sr,i=new M(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ri},normalMatrix:{value:new ur}}),this.matrix=new ri,this.matrixWorld=new ri,this.matrixAutoUpdate=ra,this.matrixWorldAutoUpdate=ia,this.matrixWorldNeedsUpdate=!1,this.layers=new mi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Ci,e)}rotateY(e){return this.rotateOnAxis(wi,e)}rotateZ(e){return this.rotateOnAxis(Ti,e)}translateOnAxis(e,t){return gi.copy(e).applyQuaternion(this.quaternion),this.position.add(gi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ci,e)}translateY(e){return this.translateOnAxis(wi,e)}translateZ(e){return this.translateOnAxis(Ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yi.copy(e):yi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(bi,yi,this.up):vi.lookAt(yi,bi,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),_i.setFromRotationMatrix(vi),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(vn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ei),ta.child=e,this.dispatchEvent(ta),ta.child=null):vn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ea),na.child=e,this.dispatchEvent(na),na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ei),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bi,e,xi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bi,Si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ra}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ra=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ia}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ia=e}};aa.DEFAULT_UP=new M(0,1,0);var oa=class extends aa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sa={type:`move`},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},la={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ua={h:0,s:0,l:0},da={h:0,s:0,l:0};function fa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var pa=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mr.workingColorSpace){return this.r=e,this.g=t,this.b=n,mr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mr.workingColorSpace){if(e=tr(e,1),t=er(t,0,1),n=er(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fa(i,r,e+1/3),this.g=fa(i,r,e),this.b=fa(i,r,e-1/3)}return mr.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function n(t){t!==void 0&&parseFloat(t)<1&&_n(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:_n(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);_n(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=la[e.toLowerCase()];return n===void 0?_n(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return mr.workingToColorSpace(ma.copy(this),e),Math.round(er(ma.r*255,0,255))*65536+Math.round(er(ma.g*255,0,255))*256+Math.round(er(ma.b*255,0,255))}getHexString(e=tn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mr.workingColorSpace){mr.workingToColorSpace(ma.copy(this),t);let n=ma.r,r=ma.g,i=ma.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mr.workingColorSpace){return mr.workingToColorSpace(ma.copy(this),t),e.r=ma.r,e.g=ma.g,e.b=ma.b,e}getStyle(e=tn){mr.workingToColorSpace(ma.copy(this),e);let t=ma.r,n=ma.g,r=ma.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ua),this.setHSL(ua.h+e,ua.s+t,ua.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ua),e.getHSL(da),ua.s===0&&(ua.h=da.h),da.s===0&&(da.h=ua.h);let n=nr(ua.h,da.h,t),r=nr(ua.s,da.s,t),i=nr(ua.l,da.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ma=new pa;pa.NAMES=la;var ha=class extends aa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ga=new M,_a=new M,va=new M,ya=new M,ba=new M,xa=new M,Sa=new M,Ca=new M,wa=new M,Ta=new M,Ea=new Tr,eo=new Tr,to=new Tr,no=class e{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ga.subVectors(e,t),r.cross(ga);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ga.subVectors(r,t),_a.subVectors(n,t),va.subVectors(e,t);let a=ga.dot(ga),o=ga.dot(_a),s=ga.dot(va),c=_a.dot(_a),l=_a.dot(va),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ya)!==null&&ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ya)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ya.x),s.addScaledVector(a,ya.y),s.addScaledVector(o,ya.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ea.setScalar(0),eo.setScalar(0),to.setScalar(0),Ea.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ea,i.x),a.addScaledVector(eo,i.y),a.addScaledVector(to,i.z),a}static isFrontFacing(e,t,n,r){return ga.subVectors(n,t),_a.subVectors(e,t),ga.cross(_a).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ga.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),ga.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ba.subVectors(r,n),xa.subVectors(i,n),Ca.subVectors(e,n);let s=ba.dot(Ca),c=xa.dot(Ca);if(s<=0&&c<=0)return t.copy(n);wa.subVectors(e,r);let l=ba.dot(wa),u=xa.dot(wa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ba,a);Ta.subVectors(e,i);let f=ba.dot(Ta),p=xa.dot(Ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ba,a).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ro=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ao.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ao.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ao.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ao):ao.fromBufferAttribute(r,t),ao.applyMatrix4(e.matrixWorld),this.expandByPoint(ao);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ao),ao.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mo),ho.subVectors(this.max,mo),so.subVectors(e.a,mo),co.subVectors(e.b,mo),lo.subVectors(e.c,mo),!yo(vo,so,co,lo,ho)))return!1;uo.subVectors(co,so),fo.subVectors(lo,co),po.subVectors(so,lo);let t=[0,-uo.z,uo.y,0,-fo.z,fo.y,0,-po.z,po.y,uo.z,0,-uo.x,fo.z,0,-fo.x,po.z,0,-po.x,-uo.y,uo.x,0,-fo.y,fo.x,0,-po.y,po.x,0];return yo(t,so,co,lo,ho)?(go.crossVectors(uo,fo),t=[go.x,go.y,go.z],yo(t,so,co,lo,ho)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ao).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ao).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(io[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),io[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),io[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),io[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),io[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),io[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),io[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),io[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(io)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},io=[new M,new M,new M,new M,new M,new M,new M,new M],ao=new M,oo=new ro,so=new M,co=new M,lo=new M,uo=new M,fo=new M,po=new M,mo=new M,ho=new M,go=new M,_o=new M,vo=[1,0,0,0,1,0,0,0,1];function yo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_o.fromArray(e,a);let o=i.x*Math.abs(_o.x)+i.y*Math.abs(_o.y)+i.z*Math.abs(_o.z),s=t.dot(_o),c=n.dot(_o),l=r.dot(_o);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bo=new M,xo=new j,So=0,Co=class extends Sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:So++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sn,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:ir(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ar(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?or(e,this.array):Math.round(e*t)}},wo=class extends Co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},To=class extends Co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Eo=class extends Co{constructor(e,t,n){super(new Float32Array(e),t,n)}},es=new ro,ts=new M,ns=new M,rs=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?es.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ts,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ns.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(ns)),this.expandByPoint(ts.copy(e.center).sub(ns))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},is=0,as=new ri,os=new aa,ss=new M,cs=new ro,ls=new ro,us=new M,ds=new M,fs=new M,ps=class e extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=En(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(un(e)?To:wo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ur().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return as.makeRotationFromQuaternion(e),this.applyMatrix4(as),this}rotateX(e){return as.makeRotationX(e),this.applyMatrix4(as),this}rotateY(e){return as.makeRotationY(e),this.applyMatrix4(as),this}rotateZ(e){return as.makeRotationZ(e),this.applyMatrix4(as),this}translate(e,t,n){return as.makeTranslation(e,t,n),this.applyMatrix4(as),this}scale(e,t,n){return as.makeScale(e,t,n),this.applyMatrix4(as),this}lookAt(e){return os.lookAt(e),os.updateMatrix(),this.applyMatrix4(os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&_n(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)vn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cs.setFromBufferAttribute(n),this.morphTargetsRelative?(ds.addVectors(this.boundingBox.min,cs.min),fs.addVectors(this.boundingBox.max,cs.max),this.boundingBox.expandByPoint(ds),this.boundingBox.expandByPoint(fs)):(this.boundingBox.expandByPoint(cs.min),this.boundingBox.expandByPoint(cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)vn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new M,1/0);else if(e){let n=this.boundingSphere.center;if(cs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ls.setFromBufferAttribute(n),this.morphTargetsRelative?(ds.addVectors(cs.min,ls.min),fs.addVectors(cs.max,ls.max),cs.expandByPoint(ds),cs.expandByPoint(fs)):(cs.expandByPoint(ls.min),cs.expandByPoint(ls.max))}cs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)us.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(us));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)us.fromBufferAttribute(a,t),o&&(ss.fromBufferAttribute(e,t),us.add(ss)),r=Math.max(r,n.distanceToSquared(us))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new M,s[e]=new M;let l=new M,u=new M,d=new M,f=new j,p=new j,m=new j,h=new M,g=new M;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new M,b=new M,x=new M,S=new M;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new M,i=new M,a=new M,o=new M,s=new M,c=new M,l=new M,u=new M;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)us.fromBufferAttribute(e,t),us.normalize(),e.setXYZ(t,us.x,us.y,us.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Co(a,r,i)}if(this.index===null)return _n(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ms=new M,hs=new M,gs=new ur,_s=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ms.subVectors(n,t).cross(hs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ms),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gs.getNormalMatrix(e),r=this.coplanarPoint(ms).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vs=0,ys=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=En(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pa(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){_n(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?_n(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pa().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _s().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new j().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new j().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bs=new M,xs=new M,Ss=new M,Cs=new M,ws=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(xs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ss),o=Cs.dot(this.direction),s=-Cs.dot(Ss),c=Cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xs).addScaledVector(Ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),r=bs.dot(bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,ee,te,T,ne,E,re,D,ie,O;if(y>=b&&y>=x?(w=s,T=u,re=p,O=g,s>=0?(S=c,C=l,ee=d,te=f,ne=m,E=h,D=_,ie=v):(S=l,C=c,ee=f,te=d,ne=h,E=m,D=v,ie=_)):b>=x?(w=c,T=d,re=m,O=_,c>=0?(S=l,C=s,ee=f,te=u,ne=h,E=p,D=v,ie=g):(S=s,C=l,ee=u,te=f,ne=p,E=h,D=g,ie=v)):(w=l,T=f,re=h,O=v,l>=0?(S=s,C=c,ee=u,te=d,ne=p,E=m,D=g,ie=_):(S=c,C=s,ee=d,te=u,ne=m,E=p,D=_,ie=g)),w===0)return null;let ae=S/w,oe=C/w,se=1/w,ce=ee-ae*T,le=te-oe*T,ue=ne-ae*re,de=E-oe*re,fe=D-ae*O,pe=ie-oe*O,me=fe*de-pe*ue,he=ce*pe-le*fe,ge=ue*le-de*ce;if(r){if(me<0||he<0||ge<0)return null}else if((me<0||he<0||ge<0)&&(me>0||he>0||ge>0))return null;let _e=me+he+ge;if(_e===0)return null;let ve=se*(me*T+he*re+ge*O);return(_e>0?ve<0:ve>0)?null:this.at(ve/_e,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new pa(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Es=new ri,ec=new ws,tc=new rs,nc=new M,rc=new M,ic=new M,ac=new M,oc=new M,sc=new M,cc=new M,lc=new j,uc=new j,dc=new j,fc=new Tr,pc=new Tr,mc=new M,hc=new M,gc=class extends aa{constructor(e=new ps,t=new Ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fc.fromBufferAttribute(a[e],t),o?pc.addScaledVector(fc,r):pc.addScaledVector(fc.sub(n),r))}n.add(pc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(i),ec.copy(e.ray).recast(e.near),tc.containsPoint(ec.origin)===!1&&(ec.intersectSphere(tc,nc)===null||ec.origin.distanceToSquared(nc)>(e.far-e.near)**2)||(Es.copy(i).invert(),ec.copy(e.ray).applyMatrix4(Es),(n.boundingBox===null||ec.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ec)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _c(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hc.copy(s),hc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hc);return c<n.near||c>n.far?null:{distance:c,point:hc.clone(),object:e}}function vc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rc),e.getVertexAttribute(`position`,c,ic),e.getVertexAttribute(`position`,l,ac);let u=_c(e,t,n,r,rc,ic,ac,mc);if(u){let t=new M;no.getBarycoord(mc,rc,ic,ac,t),i&&(e.getVertexAttribute(`uv`,s,lc),e.getVertexAttribute(`uv`,c,uc),e.getVertexAttribute(`uv`,l,dc),u.uv=new j().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lc),e.getVertexAttribute(`uv1`,c,uc),e.getVertexAttribute(`uv1`,l,dc),u.uv1=new j().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),o&&(e.getVertexAttribute(`normal`,s,oc),e.getVertexAttribute(`normal`,c,sc),e.getVertexAttribute(`normal`,l,cc),u.normal=new M().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new M,materialIndex:0};no.getNormal(rc,ic,ac,n.normal),u.face=n,u.barycoord=t}return u}var yc=class extends wr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=class extends Co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xc=new ri,Sc=new ri,Cc=[],wc=new ro,Tc=new ri,Ec=new gc,el=new rs,tl=class extends gc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ro),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),wc.copy(e.boundingBox).applyMatrix4(xc),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),el.copy(e.boundingSphere).applyMatrix4(xc),this.boundingSphere.union(el)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ec.geometry=this.geometry,Ec.material=this.material,Ec.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(n),e.ray.intersectsSphere(el)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xc),Sc.multiplyMatrices(n,xc),Ec.matrixWorld=Sc,Ec.raycast(e,Cc);for(let e=0,n=Cc.length;e<n;e++){let n=Cc[e];n.instanceId=i,n.object=this,t.push(n)}Cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(r*this.count),r,this.count,se,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nl=new rs,rl=new j(.5,.5),il=new M,al=class{constructor(e=new _s,t=new _s,n=new _s,r=new _s,i=new _s,a=new _s){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nl)}intersectsSprite(e){return nl.center.set(0,0,0),nl.radius=.7071067811865476+rl.distanceTo(e.center),nl.applyMatrix4(e.matrixWorld),this.intersectsSphere(nl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(il.x=r.normal.x>0?e.max.x:e.min.x,il.y=r.normal.y>0?e.max.y:e.min.y,il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ol=new ri,sl=class e{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ol.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new al),n[e].setFromProjectionMatrix(ol,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new al),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cl=class extends ys{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new pa(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new M,ul=new M,dl=new ri,fl=new ws,pl=new rs,ml=new M,hl=new M,gl=class extends aa{constructor(e=new ps,t=new cl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ll.fromBufferAttribute(t,e-1),ul.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ll.distanceTo(ul);e.setAttribute(`lineDistance`,new Eo(n,1))}else _n(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),pl.radius+=i,e.ray.intersectsSphere(pl)===!1)return;dl.copy(r).invert(),fl.copy(e.ray).applyMatrix4(dl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=_l(this,e,fl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=_l(this,e,fl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=_l(this,e,fl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=_l(this,e,fl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _l(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ll.fromBufferAttribute(s,i),ul.fromBufferAttribute(s,a),n.distanceSqToSegment(ll,ul,ml,hl)>r)return;ml.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ml);if(!(c<t.near||c>t.far))return{distance:c,point:hl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var vl=new M,yl=new M,bl=class extends gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+vl.distanceTo(yl);e.setAttribute(`lineDistance`,new Eo(n,1))}else _n(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},xl=class extends ys{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new pa(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sl=new ri,Cl=new ws,wl=new rs,Tl=new M,El=class extends aa{constructor(e=new ps,t=new xl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=i,e.ray.intersectsSphere(wl)===!1)return;Sl.copy(r).invert(),Cl.copy(e.ray).applyMatrix4(Sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tl.fromBufferAttribute(l,n),eu(Tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tl.fromBufferAttribute(l,a),eu(Tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=Cl.distanceSqToPoint(e);if(s<n){let n=new M;Cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tu=class extends wr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nu=class extends wr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ru=class extends wr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=ae,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iu=class extends ru{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=ae){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},au=class extends wr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ou=class e extends ps{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Eo(c,3)),this.setAttribute(`normal`,new Eo(l,3)),this.setAttribute(`uv`,new Eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,ee=0,te=0,T=new M;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)T[e]=(s*v-b)*r,T[t]=o*i,T[n]=S,c.push(T.x,T.y,T.z),T[e]=0,T[t]=0,T[n]=m>0?1:-1,l.push(T.x,T.y,T.z),u.push(s/h),u.push(1-a/g),ee+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),te+=6}o.addGroup(f,te,_),f+=te,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},su=class e extends ps{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new M,l=new j;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Eo(a,3)),this.setAttribute(`normal`,new Eo(o,3)),this.setAttribute(`uv`,new Eo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cu=class e extends ps{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new M,_=new M,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Eo(u,3)),this.setAttribute(`normal`,new Eo(d,3)),this.setAttribute(`uv`,new Eo(f,2));function _(n){let i=p,a=new j,m=new M,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lu=class e extends cu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class e extends ps{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new M,r=new M,i=new M;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new M;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new M;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Eo(i,3)),this.setAttribute(`normal`,new Eo(i.slice(),3)),this.setAttribute(`uv`,new Eo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new M,t=new M,n=new M,r=new M,o=new j,s=new j,c=new j;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},du=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_n(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new j:new M);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new M,r=[],i=[],a=[],o=new M,s=new ri;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new M)}i[0]=new M,a[0]=new M;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(er(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(er(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fu=class extends du{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new j){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pu=class extends fu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function mu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hu=new M,gu=new M,_u=new mu,vu=new mu,yu=new mu,bu=class extends du{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(gu.subVectors(r[0],r[1]).add(r[0]),c=gu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(hu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=hu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_u.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),vu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),yu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(_u.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),vu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),yu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(_u.calc(s),vu.calc(s),yu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new M().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Su(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Cu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var wu=class extends du{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cu(e,r.x,i.x,a.x,o.x),Cu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends du{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cu(e,r.x,i.x,a.x,o.x),Cu(e,r.y,i.y,a.y,o.y),Cu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends du{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends du{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends du{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Su(e,r.x,i.x,a.x),Su(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends du{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Su(e,r.x,i.x,a.x),Su(e,r.y,i.y,a.y),Su(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends du{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new j){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(xu(o,s.x,c.x,l.x,u.x),xu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new j().fromArray(n))}return this}},id=Object.freeze({__proto__:null,ArcCurve:pu,CatmullRomCurve3:bu,CubicBezierCurve:wu,CubicBezierCurve3:Tu,EllipseCurve:fu,LineCurve:Eu,LineCurve3:ed,QuadraticBezierCurve:td,QuadraticBezierCurve3:nd,SplineCurve:rd}),ad=class extends du{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new id[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new id[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},od=class extends ad{constructor(e){super(),this.type=`Path`,this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Eu(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new td(this.currentPoint.clone(),new j(e,t),new j(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wu(this.currentPoint.clone(),new j(e,t),new j(n,r),new j(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new rd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sd=class extends od{constructor(e){super(e),this.uuid=En(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new od().fromJSON(n))}return this}};function cd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ld(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=gd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return dd(a,o,n,s,c,l,0),o}function ld(e,t,n,r,i){let a;if(i===mf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=df(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=df(i/r|0,e[i],e[i+1],a);return a&&nf(a,a.next)&&(ff(a),a=a.next),a}function ud(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(nf(n,n.next)||tf(n.prev,n,n.next)===0)){if(ff(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function dd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&xd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?pd(e,r,i,a):fd(e))t.push(c.i,e.i,l.i),ff(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=md(ud(e),t),dd(e,t,n,r,i,a,2)):o===2&&hd(e,t,n,r,i,a):dd(ud(e),t,n,r,i,a,1);break}}}function fd(e){let t=e.prev,n=e,r=e.next;if(tf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ed(i,s,a,c,o,l,m.x,m.y)&&tf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function pd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(tf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Cd(p,m,t,n,r),v=Cd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ed(s,u,c,d,l,f,y.x,y.y)&&tf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ed(s,u,c,d,l,f,b.x,b.y)&&tf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ed(s,u,c,d,l,f,y.x,y.y)&&tf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ed(s,u,c,d,l,f,b.x,b.y)&&tf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function md(e,t){let n=e;do{let r=n.prev,i=n.next.next;!nf(r,i)&&rf(r,n,n.next,i)&&cf(r,i)&&cf(i,r)&&(t.push(r.i,n.i,i.i),ff(n),ff(n.next),n=e=i),n=n.next}while(n!==e);return ud(n)}function hd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ef(o,e)){let s=uf(o,e);o=ud(o,o.next),s=ud(s,s.next),dd(o,t,n,r,i,a,0),dd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ld(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(wd(o))}i.sort(_d);for(let e=0;e<i.length;e++)n=vd(i[e],n);return n}function _d(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function vd(e,t){let n=yd(e,t);if(!n)return t;let r=uf(n,e);return ud(r,r.next),ud(n,n.next)}function yd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(nf(e,n))return n;do{if(nf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Td(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);cf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function bd(e,t){return tf(e.prev,e,t.prev)<0&&tf(t.next,e,e.next)<0}function xd(e,t,n,r){let i=e;do i.z===0&&(i.z=Cd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Sd(i)}function Sd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Cd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function wd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Td(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ed(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Td(e,t,n,r,i,a,o,s)}function ef(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!sf(e,t)&&(cf(e,t)&&cf(t,e)&&lf(e,t)&&(tf(e.prev,e,t.prev)||tf(e,t.prev,t))||nf(e,t)&&tf(e.prev,e,e.next)>0&&tf(t.prev,t,t.next)>0)}function tf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function nf(e,t){return e.x===t.x&&e.y===t.y}function rf(e,t,n,r){let i=of(tf(e,t,n)),a=of(tf(e,t,r)),o=of(tf(n,r,e)),s=of(tf(n,r,t));return!!(i!==a&&o!==s||i===0&&af(e,n,t)||a===0&&af(e,r,t)||o===0&&af(n,e,r)||s===0&&af(n,t,r))}function af(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function of(e){return e>0?1:e<0?-1:0}function sf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&rf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function cf(e,t){return tf(e.prev,e,e.next)<0?tf(e,t,e.next)>=0&&tf(e,e.prev,t)>=0:tf(e,t,e.prev)<0||tf(e,e.next,t)<0}function lf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function uf(e,t){let n=pf(e.i,e.x,e.y),r=pf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function df(e,t,n,r){let i=pf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ff(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var hf=class{static triangulate(e,t,n=2){return cd(e,t,n)}},gf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];_f(e),vf(n,e);let a=e.length;t.forEach(_f);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,vf(n,t[e]);let o=hf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function _f(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function vf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var yf=class e extends ps{constructor(e=new sd([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Eo(r,3)),this.setAttribute(`uv`,new Eo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?bf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new M,b=new M,x=new M}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;gf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];gf.isClockWise(t)&&(w[e]=t.reverse())}function ee(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}ee(C),w.forEach(ee);let te=w.length,T=C;for(let e=0;e<te;e++){let t=w[e];C=C.concat(t)}function ne(e,t,n){return t||vn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let E=C.length;function re(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new j(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new j(r/a,i/a)}let D=[];for(let e=0,t=T.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),D[e]=re(T[e],T[n],T[r]);let ie=[],O,ae=D.concat();for(let e=0,t=te;e<t;e++){let t=w[e];O=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),O[e]=re(t[e],t[r],t[i]);ie.push(O),ae=ae.concat(O)}let oe;if(p===0)oe=gf.triangulateShape(T,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=T.length;t<n;t++){let n=ne(T[t],D[t],a);ue(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=te;e<n;e++){let n=w[e];O=ie[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ne(n[e],O[e],a);ue(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}oe=gf.triangulateShape(e,t)}let se=oe.length,ce=d+f;for(let e=0;e<E;e++){let t=l?ne(C[e],ae[e],ce):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ue(x.x,x.y,x.z)):ue(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<E;t++){let n=l?ne(C[t],ae[t],ce):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ue(x.x,x.y,x.z)):ue(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=T.length;e<t;e++){let t=ne(T[e],D[e],r);ue(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];O=ie[e];for(let e=0,i=t.length;e<i;e++){let i=ne(t[e],O[e],r);_?ue(i.x,i.y+g[s-1].y,g[s-1].x+n):ue(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=E*e;for(let e=0;e<se;e++){let n=oe[e];de(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=E*e;for(let e=0;e<se;e++){let n=oe[e];de(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<se;e++){let t=oe[e];de(t[2],t[1],t[0])}for(let e=0;e<se;e++){let t=oe[e];de(t[0]+E*s,t[1]+E*s,t[2]+E*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;le(T,t),t+=T.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];le(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function le(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=E*e,a=E*(e+1);fe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ue(e,t,n){a.push(e),a.push(t),a.push(n)}function de(e,t,i){pe(e),pe(t),pe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);me(o[0]),me(o[1]),me(o[2])}function fe(e,t,i,a){pe(e),pe(t),pe(a),pe(t),pe(i),pe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);me(s[0]),me(s[1]),me(s[3]),me(s[1]),me(s[2]),me(s[3])}function pe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function me(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return xf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new id[i.type]().fromJSON(i)),new e(r,t.options)}},bf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new j(a,o),new j(s,c),new j(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new j(o,1-c),new j(l,1-d),new j(f,1-m),new j(h,1-_)]:[new j(s,1-c),new j(u,1-d),new j(p,1-m),new j(g,1-_)]}};function xf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Sf=class e extends uu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cf=class e extends ps{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Eo(p,3)),this.setAttribute(`normal`,new Eo(m,3)),this.setAttribute(`uv`,new Eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wf=class e extends ps{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new M,p=new j;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Eo(s,3)),this.setAttribute(`normal`,new Eo(c,3)),this.setAttribute(`uv`,new Eo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Tf=class e extends ps{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new M,d=new M,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Eo(p,3)),this.setAttribute(`normal`,new Eo(m,3)),this.setAttribute(`uv`,new Eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ef=class e extends ps{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new M,f=new M,p=new M;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Eo(c,3)),this.setAttribute(`normal`,new Eo(l,3)),this.setAttribute(`uv`,new Eo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ep(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(np(i))i.isRenderTargetTexture?(_n(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(np(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tp(e){let t={};for(let n=0;n<e.length;n++){let r=ep(e[n]);for(let e in r)t[e]=r[e]}return t}function np(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ip(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mr.workingColorSpace}var ap={clone:ep,merge:tp},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cp=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ep(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new pa().setHex(r.value);break;case`v2`:this.uniforms[n].value=new j().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new M().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ur().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ri().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lp=class extends cp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},up=class extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new pa(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pa(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dp=class extends ys{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new pa(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pa(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fp=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Et,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pp=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_p=class extends gp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ct,endingEnd:Ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wt:i=e,o=2*t-n;break;case Tt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wt:a=e,s=2*n-t;break;case Tt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bp=class extends gp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cp(n,t,g,y,r);i[p]=xp(x,o,_,b,m)}return i}};function xp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mp(t,this.TimeBufferType),this.values=mp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mp(e.times,Array),values:mp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hp(e.settings)&&(n.settings={inTangents:mp(e.settings.inTangents,Array),outTangents:mp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yt:t=this.InterpolantFactoryMethodDiscrete;break;case bt:t=this.InterpolantFactoryMethodLinear;break;case xt:t=this.InterpolantFactoryMethodSmooth;break;case St:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return _n(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yt;case this.InterpolantFactoryMethodLinear:return bt;case this.InterpolantFactoryMethodSmooth:return xt;case this.InterpolantFactoryMethodBezier:return St}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hp(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hp(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(vn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){vn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){vn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&dn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){vn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ep(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wp.prototype.ValueTypeName=``,wp.prototype.TimeBufferType=Float32Array,wp.prototype.ValueBufferType=Float32Array,wp.prototype.DefaultInterpolation=bt;var em=class extends wp{constructor(e,t,n){super(e,t,n)}};em.prototype.ValueTypeName=`bool`,em.prototype.ValueBufferType=Array,em.prototype.DefaultInterpolation=yt,em.prototype.InterpolantFactoryMethodLinear=void 0,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`color`;var nm=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};nm.prototype.ValueTypeName=`number`;var rm=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sr.slerpFlat(i,0,a,c-o,a,c,s);return i}},im=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rm(this.times,this.values,this.getValueSize(),e)}};im.prototype.ValueTypeName=`quaternion`,im.prototype.InterpolantFactoryMethodSmooth=void 0;var am=class extends wp{constructor(e,t,n){super(e,t,n)}};am.prototype.ValueTypeName=`string`,am.prototype.ValueBufferType=Array,am.prototype.DefaultInterpolation=yt,am.prototype.InterpolantFactoryMethodLinear=void 0,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`vector`;var sm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},um=class{constructor(e){this.manager=e===void 0?lm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};um.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var dm=new WeakMap,fm=class extends um{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=dm.get(a);e===void 0&&(e=[],dm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=fn(`img`);function s(){l(),t&&t(this);let n=dm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}dm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sm.remove(`image:${e}`);let n=dm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}dm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pm=class extends um{constructor(e){super(e)}load(e,t,n,r){let i=new wr,a=new fm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},mm=class extends aa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new pa(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hm=class extends mm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(aa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pa(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gm=new ri,_m=new M,vm=new M,ym=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new ri,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new Tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_m.setFromMatrixPosition(e.matrixWorld),t.position.copy(_m),vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bm=new M,xm=new sr,Sm=new M,Cm=class extends aa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ri,this.projectionMatrix=new ri,this.projectionMatrixInverse=new ri,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bm,xm,Sm),Sm.x===1&&Sm.y===1&&Sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bm,xm,Sm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bm,xm,Sm),Sm.x===1&&Sm.y===1&&Sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bm,xm,Sm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wm=new M,Tm=new j,Em=new j,eh=class extends Cm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tn*2*Math.atan(Math.tan(wn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wm.x,wm.y).multiplyScalar(-e/wm.z),wm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wm.x,wm.y).multiplyScalar(-e/wm.z)}getViewSize(e,t){return this.getViewBounds(e,Tm,Em),t.subVectors(Em,Tm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},th=class extends Cm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends ym{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rh=class extends mm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(aa.DEFAULT_UP),this.updateMatrix(),this.target=new aa,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ih=class extends ps{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ah=-90,oh=1,sh=class extends aa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eh(ah,oh,e,t);r.layers=this.layers,this.add(r);let i=new eh(ah,oh,e,t);i.layers=this.layers,this.add(i);let a=new eh(ah,oh,e,t);a.layers=this.layers,this.add(a);let o=new eh(ah,oh,e,t);o.layers=this.layers,this.add(o);let s=new eh(ah,oh,e,t);s.layers=this.layers,this.add(s);let c=new eh(ah,oh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends eh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lh=RegExp(`[\\[\\]\\.:\\/]`,`g`),uh=`[^\\[\\]\\.:\\/]`,dh=`((?:WC+[\\/:])*)`.replace(`WC`,uh),fh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uh),ph=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uh),mh=RegExp(`^`+dh+`([^\\[\\]:\\/]+)?`+fh+ph+`$`),hh=[`material`,`materials`,`bones`,`map`],gh=[`__proto__`,`constructor`,`prototype`],_h=class{constructor(e,t,n){let r=n||vh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lh,``)}static parseTrackName(e){let t=mh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_n(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(gh.includes(r)||gh.includes(n.objectIndex)||gh.includes(i)||gh.includes(a)){vn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){vn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){vn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){vn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){vn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){vn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){vn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){vn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){vn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){vn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){vn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){vn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vh.Composite=_h,vh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vh.prototype.GetterByBindingType=[vh.prototype._getValue_direct,vh.prototype._getValue_array,vh.prototype._getValue_arrayElement,vh.prototype._getValue_toArray],vh.prototype.SetterByBindingTypeAndVersioning=[[vh.prototype._setValue_direct,vh.prototype._setValue_direct_setNeedsUpdate,vh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_array,vh.prototype._setValue_array_setNeedsUpdate,vh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_arrayElement,vh.prototype._setValue_arrayElement_setNeedsUpdate,vh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_fromArray,vh.prototype._setValue_fromArray_setNeedsUpdate,vh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;var yh=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function bh(e){Math.abs(e)>65504&&_n(`DataUtils.toHalfFloat(): Value out of range.`),e=er(e,-65504,65504),yh.floatView[0]=e;let t=yh.uint32View[0],n=t>>23&511;return yh.baseTable[n]+((t&8388607)>>yh.shiftTable[n])}function xh(e){let t=e>>10;return yh.uint32View[0]=yh.mantissaTable[yh.offsetTable[t]+(e&1023)]+yh.exponentTable[t],yh.floatView[0]}var Sh=class{static toHalfFloat(e){return bh(e)}static fromHalfFloat(e){return xh(e)}};function Ch(e,t,n,r){let i=wh(r);switch(n){case D:return e*t;case se:case ce:return e*t/i.components*i.byteLength;case le:case ue:return e*t*2/i.components*i.byteLength;case ie:return e*t*3/i.components*i.byteLength;case O:case de:return e*t*4/i.components*i.byteLength;case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:case ye:return Math.max(e,16)*Math.max(t,8)/4;case ge:case ve:return Math.max(e,8)*Math.max(t,8)/2;case be:case xe:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Se:case Te:case Ee:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case it:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case at:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ft:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case k:case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gt:case A:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _t:case vt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wh(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case ee:return{byteLength:2,components:1};case te:case T:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case E:case re:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?_n(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Th(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Eh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var eg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},tg=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ou(5,5,5),i=new cp({name:`CubemapFromEquirect`,uniforms:ep(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ng=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sh(1,10,null),this._boxMesh=new gc(new ou(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=og(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rg(e,t,n){return new tg(e,{minFilter:_,generateMipmaps:t,type:ee,colorSpace:nn,depthBuffer:n})}function ig(e,t,n){return new cp({name:e,uniforms:t,vertexShader:eg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ag(e){return ig(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function og(e){return ig(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sg=256,cg=256,lg=512,ug=class{constructor(e){this._cubeMapGenerator=new ng(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(rr(6/i),16),sg),o=Math.min(2*a,cg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rg(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rr(n),cg),lg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dg(){return ig(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var N={common:{diffuse:{value:new pa(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ur},alphaMap:{value:null},alphaMapTransform:{value:new ur},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ur}},envmap:{envMap:{value:null},envMapRotation:{value:new ur},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ur}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ur}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ur},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ur},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ur},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ur}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ur}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ur}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pa(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pa(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ur},alphaTest:{value:0},uvTransform:{value:new ur}},sprite:{diffuse:{value:new pa(0xffffff)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ur},alphaMap:{value:null},alphaMapTransform:{value:new ur},alphaTest:{value:0}}},fg={basic:{uniforms:tp([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:eg.meshbasic_vert,fragmentShader:eg.meshbasic_frag},lambert:{uniforms:tp([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new pa(0)},envMapIntensity:{value:1}}]),vertexShader:eg.meshlambert_vert,fragmentShader:eg.meshlambert_frag},phong:{uniforms:tp([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new pa(0)},specular:{value:new pa(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:eg.meshphong_vert,fragmentShader:eg.meshphong_frag},standard:{uniforms:tp([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new pa(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:eg.meshphysical_vert,fragmentShader:eg.meshphysical_frag},toon:{uniforms:tp([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new pa(0)}}]),vertexShader:eg.meshtoon_vert,fragmentShader:eg.meshtoon_frag},matcap:{uniforms:tp([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:eg.meshmatcap_vert,fragmentShader:eg.meshmatcap_frag},points:{uniforms:tp([N.points,N.fog]),vertexShader:eg.points_vert,fragmentShader:eg.points_frag},dashed:{uniforms:tp([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:eg.linedashed_vert,fragmentShader:eg.linedashed_frag},depth:{uniforms:tp([N.common,N.displacementmap]),vertexShader:eg.depth_vert,fragmentShader:eg.depth_frag},normal:{uniforms:tp([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:eg.meshnormal_vert,fragmentShader:eg.meshnormal_frag},sprite:{uniforms:tp([N.sprite,N.fog]),vertexShader:eg.sprite_vert,fragmentShader:eg.sprite_frag},background:{uniforms:{uvTransform:{value:new ur},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:eg.background_vert,fragmentShader:eg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ur}},vertexShader:eg.backgroundCube_vert,fragmentShader:eg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:eg.cube_vert,fragmentShader:eg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:eg.equirect_vert,fragmentShader:eg.equirect_frag},distance:{uniforms:tp([N.common,N.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:eg.distance_vert,fragmentShader:eg.distance_frag},shadow:{uniforms:tp([N.lights,N.fog,{color:{value:new pa(0)},opacity:{value:1}}]),vertexShader:eg.shadow_vert,fragmentShader:eg.shadow_frag}};fg.physical={uniforms:tp([fg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ur},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ur},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ur},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ur},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ur},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ur},sheen:{value:0},sheenColor:{value:new pa(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ur},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ur},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ur},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ur},attenuationDistance:{value:0},attenuationColor:{value:new pa(0)},specularColor:{value:new pa(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ur},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ur},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ur}}]),vertexShader:eg.meshphysical_vert,fragmentShader:eg.meshphysical_frag};var pg={r:0,b:0,g:0},mg=new ri,hg=new ur;hg.set(-1,0,0,0,1,0,0,0,1);function gg(e,t,n,r,i,a){let o=new pa(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ug(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(pg,ip(e)),n.buffers.color.setClear(pg.r,pg.g,pg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gc(new ou(1,1,1),new cp({name:`BackgroundCubeMaterial`,uniforms:ep(fg.backgroundCube.uniforms),vertexShader:fg.backgroundCube.vertexShader,fragmentShader:fg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hg),l.material.toneMapped=mr.getTransfer(i.colorSpace)!==an,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gc(new Cf(2,2),new cp({name:`BackgroundMaterial`,uniforms:ep(fg.background.uniforms),vertexShader:fg.background.vertexShader,fragmentShader:fg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mr.getTransfer(i.colorSpace)!==an,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _g(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function vg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function yg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(_n(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&_n(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&_n(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _s,s=new ur,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xg=256,Sg=3,Cg=20,wg=256,Tg=16,Eg=3,e_=new M,t_=new pa,n_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ng(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=e_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(t_));let h=new sh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xg,rr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rg(e,!1,!1),n=Math.log2(e)-Sg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=i_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Eg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function r_(){return ig(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wg}u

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
	`)}function i_(){return ig(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tg}},`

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
	`)}function a_(){return ig(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function o_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new tg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new n_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new n_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function s_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&yn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function c_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?To:wo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function l_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function u_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:vn(`WebGLInfo: Unknown draw mode:`,r)}}}}function d_(e,t,n){let r=new WeakMap,i=new Tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ti(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new j(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function f_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var p_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function m_(e,t,n,r,i,a){let o=new ei(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ps;u.setAttribute(`position`,new Eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Eo([0,2,0,0,2,0],2));let d=new lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gc(u,d),p=new th(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ei(t,n,{type:ee,depthBuffer:!1,stencilBuffer:!1}),c=new ei(t,n,{type:ee,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ru(t,n),a===!0&&(l.format=oe,l.type=ne)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=p_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var h_=new wr,g_=new ru(1,1),__=new iu(1),v_=new ti,y_=new ni,b_=new tu,x_=[],S_=[],C_=new Float32Array(16),w_=new Float32Array(9),T_=new Float32Array(4);function E_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=x_[i];if(a===void 0&&(a=new Float32Array(i),x_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n1(e,t){let n=S_[t];n===void 0&&(n=new Int32Array(t),S_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2fv(this.addr,t),t1(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e1(n,t))return;e.uniform3fv(this.addr,t),t1(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4fv(this.addr,t),t1(n,t)}}function s1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;T_.set(r),e.uniformMatrix2fv(this.addr,!1,T_),t1(n,r)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;w_.set(r),e.uniformMatrix3fv(this.addr,!1,w_),t1(n,r)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;C_.set(r),e.uniformMatrix4fv(this.addr,!1,C_),t1(n,r)}}function u1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2iv(this.addr,t),t1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3iv(this.addr,t),t1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4iv(this.addr,t),t1(n,t)}}function m1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2uiv(this.addr,t),t1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3uiv(this.addr,t),t1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4uiv(this.addr,t),t1(n,t)}}function v1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_,n.setTexture2D(t||a,i)}function b1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||y_,i)}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_,n.setTextureCube(t||a,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||v_,i)}function C1(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}function w1(e,t){e.uniform1fv(this.addr,t)}function T1(e,t){let n=E_(t,this.size,2);e.uniform2fv(this.addr,n)}function E1(e,t){let n=E_(t,this.size,3);e.uniform3fv(this.addr,n)}function e0(e,t){let n=E_(t,this.size,4);e.uniform4fv(this.addr,n)}function t0(e,t){let n=E_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function n0(e,t){let n=E_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function r0(e,t){let n=E_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function i0(e,t){e.uniform1iv(this.addr,t)}function a0(e,t){e.uniform2iv(this.addr,t)}function o0(e,t){e.uniform3iv(this.addr,t)}function s0(e,t){e.uniform4iv(this.addr,t)}function c0(e,t){e.uniform1uiv(this.addr,t)}function l0(e,t){e.uniform2uiv(this.addr,t)}function u0(e,t){e.uniform3uiv(this.addr,t)}function d0(e,t){e.uniform4uiv(this.addr,t)}function f0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function p0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||y_,a[e])}function m0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function h0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||v_,a[e])}function g0(e){switch(e){case 5126:return w1;case 35664:return T1;case 35665:return E1;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return r0;case 5124:case 35670:return i0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return s0;case 5125:return c0;case 36294:return l0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return h0}}var _0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g0(t.type)}},y0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},b0=/(\w+)(\])?(\[|\.)?/g;function x0(e,t){e.seq.push(t),e.map[t.id]=t}function S0(e,t,n){let r=e.name,i=r.length;for(b0.lastIndex=0;;){let a=b0.exec(r),o=b0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){x0(n,l===void 0?new _0(s,e,t):new v0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new y0(s),x0(n,e)),n=e}}}var C0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);S0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function w0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var T0=37297,E0=0;function ev(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tv=new ur;function nv(e){mr._getMatrix(tv,mr.workingColorSpace,e);let t=`mat3( ${tv.elements.map(e=>e.toFixed(4))} )`;switch(mr.getTransfer(e)){case rn:return[t,`LinearTransferOETF`];case an:return[t,`sRGBTransferOETF`];default:return _n(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ev(e.getShaderSource(t),r)}return i}var iv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},av=new M;function ov(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cv(e){return e!==``}function lv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fv(e){return e.replace(dv,pv)}function pv(e,t){let n=eg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fv(n)}var mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(e){return e.replace(mv,gv)}function gv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _v(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yv={302:`ENVMAP_MODE_REFRACTION`},bv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cv).join(`
`),p=ov(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cv).join(`
`)).length>0&&(g+=`
`)):(h=[_v(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cv).join(`
`),g=[_v(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:eg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=iv[t];return n===void 0?(_n(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,eg.colorspace_pars_fragment,function(e,t){let n=nv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mr.getLuminanceCoefficients(av),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${av.x.toFixed(4)}, ${av.y.toFixed(4)}, ${av.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cv).join(`
`)),o=fv(o),o=lv(o,n),o=uv(o,n),s=fv(s),s=lv(s,n),s=uv(s,n),o=hv(o),s=hv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=w0(i,i.VERTEX_SHADER,v),x=w0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rv(i,b,`vertex`),n=rv(i,x,`fragment`);vn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):_n(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new C0(i,m),w=sv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,T0)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sv=0,Cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wv(e),t.set(e,n)),n}},wv=class{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}};function Tv(e,t,n,r,i,a){let o=new mi,s=new Cv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&_n(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,ee=w===void 0?0:w.length,te=0,T,ne,E,re;if(v.morphAttributes.position!==void 0&&(te=1),v.morphAttributes.normal!==void 0&&(te=2),v.morphAttributes.color!==void 0&&(te=3),S){let e=fg[S];T=e.vertexShader,ne=e.fragmentShader}else{T=i.vertexShader,ne=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),E=e.id,re=t.id}let D=e.getRenderTarget(),ie=e.state.buffers.depth.getReversed(),O=m.isInstancedMesh===!0,ae=m.isBatchedMesh===!0,oe=!!i.map,se=!!i.matcap,ce=!!x,le=ce&&x.isPMREMTexture===!0,ue=!!i.aoMap,de=!!i.lightMap,fe=!!i.bumpMap&&i.wireframe===!1,pe=!!i.normalMap,me=!!i.displacementMap,he=!!i.emissiveMap,ge=!!i.metalnessMap,_e=!!i.roughnessMap,ve=i.anisotropy>0,ye=i.clearcoat>0,be=i.diffuseRoughness>0,xe=i.dispersion>0,Se=i.retroreflectivity>0,Ce=i.iridescence>0,we=i.sheen>0,Te=i.transmission>0,Ee=ve&&!!i.anisotropyMap,et=ye&&!!i.clearcoatMap,tt=ye&&!!i.clearcoatNormalMap,nt=ye&&!!i.clearcoatRoughnessMap,rt=be&&!!i.diffuseRoughnessMap,it=Ce&&!!i.iridescenceMap,at=Ce&&!!i.iridescenceThicknessMap,ot=we&&!!i.sheenColorMap,st=we&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=Te&&!!i.transmissionMap,ft=Te&&!!i.thicknessMap,pt=!!i.gradientMap,k=!!i.alphaMap,mt=i.alphaTest>0,ht=!!i.alphaHash,gt=!!i.extensions,A=0;i.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(A=e.toneMapping);let _t=le?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,vt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:T,fragmentShader:ne,defines:i.defines,customVertexShaderID:E,customFragmentShaderID:re,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ae,batchingColor:ae&&m._colorsTexture!==null,instancing:O,instancingColor:O&&m.instanceColor!==null,instancingMorph:O&&m.morphTexture!==null,outputColorSpace:D===null?e.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:mr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:oe,matcap:se,envMap:ce,envMapMode:ce&&x.mapping,envMapPMREM:le,envMapMaxLod:le?_t.length-1:null,envMapSize:le?_t[0].width:null,aoMap:ue,lightMap:de,bumpMap:fe,normalMap:pe,displacementMap:me,emissiveMap:he,normalMapObjectSpace:pe&&i.normalMapType===1,normalMapTangentSpace:pe&&i.normalMapType===0,packedNormalMap:pe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ge,roughnessMap:_e,anisotropy:ve,anisotropyMap:Ee,clearcoat:ye,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:be,diffuseRoughnessMap:rt,dispersion:xe,retroreflection:Se,iridescence:Ce,iridescenceMap:it,iridescenceThicknessMap:at,sheen:we,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:Te,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:k,alphaTest:mt,alphaHash:ht,combine:i.combine,mapUv:oe&&p(i.map.channel),aoMapUv:ue&&p(i.aoMap.channel),lightMapUv:de&&p(i.lightMap.channel),bumpMapUv:fe&&p(i.bumpMap.channel),normalMapUv:pe&&p(i.normalMap.channel),displacementMapUv:me&&p(i.displacementMap.channel),emissiveMapUv:he&&p(i.emissiveMap.channel),metalnessMapUv:ge&&p(i.metalnessMap.channel),roughnessMapUv:_e&&p(i.roughnessMap.channel),anisotropyMapUv:Ee&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:k&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(pe||ve),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(oe||k),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&pe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:te,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:A,decodeVideoTexture:oe&&i.map.isVideoTexture===!0&&mr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:he&&i.emissiveMap.isVideoTexture===!0&&mr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:gt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(gt&&i.extensions.multiDraw===!0||ae)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=fg[t];n=ap.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ev(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ey(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ny(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ey),r.length>1&&r.sort(t||ty),i.length>1&&i.sort(t||ty)}}}function ry(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ny,e.set(t,[i])):n>=r.length?(i=new ny,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function iy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new M,color:new pa};break;case`SpotLight`:n={position:new M,direction:new M,color:new pa,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new M,color:new pa,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new M,skyColor:new pa,groundColor:new pa};break;case`RectAreaLight`:n={color:new pa,position:new M,halfWidth:new M,halfHeight:new M}}return e[t.id]=n,n}}}function ay(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var oy=0;function sy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cy(e){let t=new iy,n=ay(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new M,a=new ri,o=new ri;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,ee=null;if(x.shadow&&x.shadow.map&&(ee=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=ee;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=ee,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=ee,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=ee,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=N.LTC_FLOAT_1,r.rectAreaLTC2=N.LTC_FLOAT_2):(r.rectAreaLTC1=N.LTC_HALF_1,r.rectAreaLTC2=N.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=oy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ly(e){let t=new cy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function uy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ly(e),t.set(n,[a])):r>=i.length?(a=new ly(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`,py=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],my=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],hy=new ri,gy=new M,_y=new M;function vy(e,t,n){let r=new al,i=new j,a=new j,o=new Tr,s=new fp,c=new pp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new cp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:dy,fragmentShader:fy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new ps;g.setAttribute(`position`,new Co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gc(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(_n(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){_n(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){_n(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ei(i.x,i.y,{format:le,type:ee,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ru(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ae,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new tg(i.x),d.map.depthTexture=new iu(i.x,C)):(d.map=new ei(i.x,i.y),d.map.depthTexture=new ru(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ae,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gy.setFromMatrixPosition(l.matrixWorld),e.position.copy(gy),_y.copy(e.position),_y.add(py[t]),e.up.copy(my[t]),e.lookAt(_y),e.updateMatrixWorld(),n.makeTranslation(-gy.x,-gy.y,-gy.z),hy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(hy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ei(i.x,i.y,{format:le,type:ee}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,te)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function te(e){e.target.removeEventListener(`dispose`,te);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yy(e,t){let n=new function(){let t=!1,n=new Tr,r=null,i=new Tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?fe(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?fe(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pa(0,0,0),S=0,C=!1,w=null,ee=null,te=null,T=null,ne=null,E=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,D=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),re=D>=2):(D=parseFloat(/^WebGL (\d)/.exec(ie)[1]),re=D>=1);let O=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new Tr().fromArray(oe),le=new Tr().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),fe(e.DEPTH_TEST),r.setFunc(3),_e(!1),ve(1),fe(e.CULL_FACE),ge(0);function fe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function pe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(pe(e.BLEND),p=!1);else if(p===!1&&(fe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:vn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:vn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:vn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:vn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(me[n],me[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function _e(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ve(t){t===0?pe(e.CULL_FACE):(fe(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function ye(t,n,i){t?(fe(e.POLYGON_OFFSET_FILL),(T!==n||ne!==i)&&(T=n,ne=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):pe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:fe,disable:pe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ge,setMaterial:function(t,a){t.side===2?pe(e.CULL_FACE):fe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),_e(o),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_e,setCullFace:ve,setLineWidth:function(t){t!==te&&(re&&e.lineWidth(t),te=t)},setPolygonOffset:ye,setScissorTest:function(t){t?fe(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+E-1),O!==t&&(e.activeTexture(t),O=t)},bindTexture:function(t,n,r){r===void 0&&(r=O===null?e.TEXTURE0+E-1:O);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(O!==r&&(e.activeTexture(r),O=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ae[O];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){vn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){vn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){vn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){vn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){vn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){vn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){vn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){vn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){vn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){vn(`WebGLState:`,e)}},scissor:function(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))},viewport:function(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},O=null,ae={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pa(0,0,0),S=0,C=!1,w=null,ee=null,te=null,T=null,ne=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function by(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new j,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),ee=!1;try{ee=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function te(e,t){return ee?new OffscreenCanvas(e,t):fn(`canvas`)}function T(e,t,n){let r=1,i=lt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=te(n,a));let o=t?te(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),_n(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&_n(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ne(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function re(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];_n(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||_n(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?rn:mr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ie(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,_n(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return ne(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ae(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function se(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ce(e){ue(e.target)}function le(e){de(e.target)}function ue(e){e.removeEventListener(`dispose`,ce),se(e),fe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function de(e){e.removeEventListener(`dispose`,le),se(e),me(e)}function fe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&pe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function pe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function me(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ue(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let he=0;function ge(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function _e(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)_n(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)_n(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ee(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ve(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?et(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ye={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},be={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},xe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&yn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,ye[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ye[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ye[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,be[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,be[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,xe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function Ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ce),ae(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ge(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&pe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function we(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Te(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=we(n.start,r.width,4),c=we(t.start,r.width,4);n.start<=i+1&&a===c&&we(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ee(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=Ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mr.getPrimaries(mr.workingColorSpace),r=o.colorSpace===``?null:mr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=T(o.image,!1,i.maxTextureSize);r=ct(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=D(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);Se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=O(o,r);if(o.isDepthTexture)m=ie(o.format===oe,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&Te(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=Ch(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else _n(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?_n(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=Ch(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=lt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=lt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);ne(o)&&o.mipmapsAutoUpdate===!0&&E(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function et(t,o,s){if(o.image.length!==6)return;let c=Ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mr.getPrimaries(mr.workingColorSpace),r=o.colorSpace===``?null:mr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ct(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=D(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=O(o,h),C;if(Se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=ie(o.format===oe,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?_n(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=lt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}ne(o)&&o.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function tt(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ot(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ie(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,c,l,o.normalized,o.colorSpace);st(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ve(i.depthTexture,0):_e(i.depthTexture,0);let u=c.__webglTexture,d=ot(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function it(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)rt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?rt(i.__webglFramebuffer[0],t,0):rt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),nt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),nt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let at=[];function ot(e){return Math.min(i.maxSamples,e.samples)}function st(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ct(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&_n(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):vn(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=he;return e>=i.maxTextures&&_n(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),he+=1,e},this.resetTextureUnits=function(){he=0},this.getTextureUnits=function(){return he},this.setTextureUnits=function(e){he=e},this.setTexture2D=_e,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ee(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ee(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ve,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&tt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&it(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,le),ae(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&st(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ot(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),nt(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),Se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)tt(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else tt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);ne(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),Se(c,a),tt(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),ne(a)&&E(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),Se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)tt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else tt(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);ne(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&it(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(ne(a)&&a.mipmapsAutoUpdate===!0){let t=re(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(st(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(at.length=0,at.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&at.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=st,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?de(t):ue(t))}C.clear(),b.clear()}}function xy(e,t){return{convert:function(n,r=``){let i,a=mr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,wy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cp({vertexShader:Sy,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gc(new Cf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ty=class extends Sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new wy,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new j,ee=null,te=null,T=new eh;T.viewport=new Tr;let E=new eh;E.viewport=new Tr;let re=[T,E],D=new ch,ie=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new ca,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new ca,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new ca,x[e]=t),t.getHandSpace()};function ce(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function le(){r.removeEventListener(`select`,ce),r.removeEventListener(`selectstart`,ce),r.removeEventListener(`selectend`,ce),r.removeEventListener(`squeeze`,ce),r.removeEventListener(`squeezestart`,ce),r.removeEventListener(`squeezeend`,ce),r.removeEventListener(`end`,le),r.removeEventListener(`inputsourceschange`,ue);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ie=null,se=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(w.width,w.height,!1),te!==null){let e=te.camera;e.fov=te.fov,e.zoom=te.zoom,e.updateProjectionMatrix(),te=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&_n(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&_n(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ce),r.addEventListener(`selectstart`,ce),r.addEventListener(`selectend`,ce),r.addEventListener(`squeeze`,ce),r.addEventListener(`squeezestart`,ce),r.addEventListener(`squeezeend`,ce),r.addEventListener(`end`,le),r.addEventListener(`inputsourceschange`,ue),_.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?oe:ae,a=_.stencil?ne:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ei(d.textureWidth,d.textureHeight,{format:O,type:v,depthTexture:new ru(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ei(f.framebufferWidth,f.framebufferHeight,{format:O,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ue(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=E.near=T.near=t,D.far=E.far=T.far=n,(ie!==D.near||se!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),ie=D.near,se=D.far),D.layers.mask=e.layers.mask|6,T.layers.mask=D.layers.mask&-5,E.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;de(D,i);for(let e=0;e<a.length;e++)de(a[e],i);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),te===null&&e.isPerspectiveCamera&&(te={camera:e,fov:e.fov,zoom:e.zoom}),fe(e,D,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let pe=null,me=new Th;me.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=re[n];o===void 0&&(o=new eh,o.layers.enable(n),o.viewport=new Tr,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new au,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},Ey=new ri,e2=new ur;e2.set(-1,0,0,0,1,0,0,0,1);function t2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ip(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function n2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?_n(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):_n(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i2=null;function a2(){return i2===null&&(i2=new yc(r2,16,16,le,ee),i2.name=`DFG_LUT`,i2.minFilter=h,i2.magFilter=h,i2.wrapS=u,i2.wrapT=u,i2.generateMipmaps=!1,i2.needsUpdate=!0),i2}var o2=class{constructor(e={}){let{canvas:t=pn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([de,ue,ce]),g=new Set([v,C,x,ne,te,T]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,re=[],D=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,ae=!1,oe=null,se=null,le=null,fe=null;this._outputColorSpace=tn;let pe=0,me=0,he=null,ge=-1,_e=null,ve=new Tr,ye=new Tr,be=null,xe=new pa(0),Se=0,Ce=t.width,we=t.height,Te=1,Ee=null,et=null,tt=new Tr(0,0,Ce,we),nt=new Tr(0,0,Ce,we),rt=!1,it=new al,at=new sl,ot=!1,st=!1,ct=new ri,lt=new M,ut=new Tr,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return he===null?Te:1}let k=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,A,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,nn,rn,an,on,sn,cn,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yn,!1),t.addEventListener(`webglcontextrestored`,xn,!1),t.addEventListener(`webglcontextcreationerror`,Sn,!1),k===null){let t=`webgl2`;if((k=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,yn,!1),t.removeEventListener(`webglcontextrestored`,xn,!1),t.removeEventListener(`webglcontextcreationerror`,Sn,!1),vn(`WebGLRenderer: `+e.message),e}function mn(){ht=new s_(k),ht.init(),un=new xy(k,ht),gt=new yg(k,ht,e,un),A=new yy(k,ht),gt.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),se=k.createFramebuffer(),le=k.createFramebuffer(),fe=k.createFramebuffer(),_t=new u_(k),vt=new Ev,yt=new by(k,ht,A,vt,gt,un,_t),bt=new o_(O),xt=new Eh(k),dn=new _g(k,xt),St=new c_(k,xt,_t,dn),Ct=new f_(k,St,xt,dn,_t),on=new d_(k,gt,yt),nn=new bg(vt),wt=new Tv(O,bt,ht,gt,dn,nn),Tt=new t2(O,vt),Et=new ry,en=new uy(ht),an=new gg(O,bt,A,Ct,p,s),rn=new vy(O,Ct,gt),fn=new n2(k,_t,gt,A),sn=new vg(k,ht,_t),cn=new l_(k,ht,_t),_t.programs=wt.programs,O.capabilities=gt,O.extensions=ht,O.properties=vt,O.renderLists=Et,O.shadowMap=rn,O.state=A,O.info=_t}m!==1009&&(ie=new m_(m,t.width,t.height,o,r,i));let gn=new Ty(O,k);this.xr=gn,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&e!==Te&&(Te=e,this.setSize(Ce,we,!1))},this.getSize=function(e){return e.set(Ce,we)},this.setSize=function(e,n,r=!0){gn.isPresenting?_n(`WebGLRenderer: Can't change size while VR device is presenting.`):(Ce=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Ce*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Ce=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)vn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){_n(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ve)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),A.viewport(ve.copy(tt).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),A.scissor(ye.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){A.setScissorTest(rt=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(he!==null){let t=he.texture.format;e=h.has(t)}if(e){let e=he.texture.type,t=g.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,k.clearBufferuiv(k.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,k.clearBufferiv(k.COLOR,0,b))}else r|=k.COLOR_BUFFER_BIT}t&&(r|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&k.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yn,!1),t.removeEventListener(`webglcontextrestored`,xn,!1),t.removeEventListener(`webglcontextcreationerror`,Sn,!1),ie!==null&&ie.dispose(),an.dispose(),Et.dispose(),en.dispose(),yt.dispose(),vt.dispose(),bt.dispose(),Ct.dispose(),St.dispose(),dn.dispose(),fn.dispose(),wt.dispose(),gn.dispose(),gn.removeEventListener(`sessionstart`,En),gn.removeEventListener(`sessionend`,er),tr.stop()};function yn(e){e.preventDefault(),hn(`WebGLRenderer: Context Lost.`),ae=!0}function xn(){hn(`WebGLRenderer: Context Restored.`),ae=!1;let e=_t.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;mn(),_t.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function Sn(e){vn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Cn(e){let t=e.target;t.removeEventListener(`dispose`,Cn),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),vt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dr(e,t,n,r,i);A.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=St.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dn.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=xt.get(c),(g=cn).setIndex(h)),i.isMesh)r.wireframe===!0?(A.setLineWidth(r.wireframeLinewidth*pt()),g.setMode(k.LINES)):g.setMode(k.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),A.setLineWidth(e*pt()),i.isLineSegments?g.setMode(k.LINES):i.isLineLoop?g.setMode(k.LINE_LOOP):g.setMode(k.LINE_STRIP)}else i.isPoints?g.setMode(k.POINTS):i.isSprite&&g.setMode(k.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xt.get(c).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(k,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function wn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),ot===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sr(e,t,r),e.side=0,e.needsUpdate=!0,sr(e,t,r),e.side=2):sr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),E=en.get(n),E.init(t),D.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),oe!==null&&oe.updateLights(E.state.lightsArray),st=this.localClippingEnabled,(ot=nn.init(this.clippingPlanes,st))===!0&&nn.setGlobalState(this.clippingPlanes,t),oe!==null&&rn.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wn(o,n,t,e),r.add(o)}else wn(i,n,t,e),r.add(i)}}),E=D.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tn=null;function En(){tr.stop()}function er(){tr.start()}let tr=new Th;tr.setAnimationLoop(function(e){Tn&&Tn(e)}),typeof self<`u`&&tr.setContext(self),this.setAnimationLoop=function(e){Tn=e,gn.setAnimationLoop(e),e===null?tr.stop():tr.start()},gn.addEventListener(`sessionstart`,En),gn.addEventListener(`sessionend`,er),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){vn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=gn.enabled===!0&&gn.isPresenting===!0,r=ie!==null&&(he===null||n)&&ie.begin(O,he);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gn.enabled===!0&&gn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(gn.cameraAutoUpdate===!0&&gn.updateCamera(t),t=gn.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,he),E=en.get(e,D.length),E.init(t),E.state.textureUnits=yt.getTextureUnits(),D.push(E),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,ln,t.reversedDepth),st=this.localClippingEnabled,ot=nn.init(this.clippingPlanes,st),w=Et.get(e,re.length),w.init(),re.push(w),this.info.render.frame++,gn.enabled===!0&&gn.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&nr(e,t,-1/0,O.sortObjects)}nr(e,t,0,O.sortObjects),w.finish(),oe!==null&&oe.updateLights(E.state.lightsArray),O.sortObjects===!0&&w.sort(Ee,et),(ft=gn.enabled===!1||gn.isPresenting===!1||gn.hasDepthSensing()===!1)&&an.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&nn.beginShadows();let i=E.state.shadowsArray;if(rn.render(i,e,t),ot===!0&&nn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ir(n,r,e,i[t]);ft&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rr(w,e,n,n.viewport)}}else r.length>0&&ir(n,r,e,t),ft&&an.render(e),rr(w,e,t)}he!==null&&me===0&&(yt.updateMultisampleRenderTarget(he),yt.updateRenderTargetMipmap(he)),r&&ie.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),dn.resetDefaultState(),ge=-1,_e=null,D.pop(),D.length>0?(E=D[D.length-1],yt.setTextureUnits(E.state.textureUnits),ot===!0&&nn.setGlobalState(O.clippingPlanes,E.state.camera)):E=null,re.pop(),w=re.length>0?re[re.length-1]:null,oe!==null&&oe.renderEnd()};function nr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=Ct.update(e),a=e.material;a.visible&&w.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,ut.z,s,t)}}else a.visible&&w.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nr(i[e],t,n,r)}function rr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),ot===!0&&nn.setGlobalState(O.clippingPlanes,n),r&&A.viewport(ve.copy(r)),i.length>0&&ar(i,t,n),a.length>0&&ar(a,t,n),o.length>0&&ar(o,t,n),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ir(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new ei(1,1,{generateMipmaps:!0,type:e?ee:v,minFilter:_,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mr.workingColorSpace})}let a=E.state.transmissionRenderTarget[r.id],o=r.viewport||ve;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(xe),(Se=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),ft&&an.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),ot===!0&&nn.setGlobalState(O.clippingPlanes,r),ar(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,or(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(xe,Se),d!==void 0&&(r.viewport=d),O.toneMapping=u}function ar(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&or(o,t,n,s,l,c)}}function or(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function j(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sr(e,t,n){t.isScene!==!0&&(t=dt);let r=vt.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Cn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ur(e,s),d}else s.uniforms=wt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,O),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),ur(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=j(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cr(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function lr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=C0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ur(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dr(e,t,n,r,i){t.isScene!==!0&&(t=dt),yt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=he===null?O.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:mr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=bt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=vt.get(r),y=E.state.lights;if(ot===!0&&(st===!0||e!==_e)){let t=e===_e&&r.id===ge;nn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nn.numPlanes||v.numIntersection!==nn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===j(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?cr(r,t,i,s,h):sr(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,C,v));let w=!1,ee=!1,te=!1,T=C.getUniforms(),ne=v.uniforms;if(A.useProgram(C.program)&&(te=ee=w=!0),r.id!==ge&&(ge=r.id,ee=!0),w||_e!==e){A.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(k,`projectionMatrix`,e.projectionMatrix),T.setValue(k,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(k,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&T.setValue(k,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(k,`isOrthographic`,e.isOrthographicCamera===!0),_e!==e&&(_e=e,te=ee=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(k,`sunShadowMap`,y.state.sunShadowMap,yt),y.state.directionalShadowMap.length>0&&T.setValue(k,`directionalShadowMap`,y.state.directionalShadowMap,yt),y.state.spotShadowMap.length>0&&T.setValue(k,`spotShadowMap`,y.state.spotShadowMap,yt),y.state.pointShadowMap.length>0&&T.setValue(k,`pointShadowMap`,y.state.pointShadowMap,yt)),i.isSkinnedMesh){T.setOptional(k,i,`bindMatrix`),T.setOptional(k,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(k,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(T.setOptional(k,i,`batchingTexture`),T.setValue(k,`batchingTexture`,i._matricesTexture,yt),T.setOptional(k,i,`batchingIdTexture`),T.setValue(k,`batchingIdTexture`,i._indirectTexture,yt),T.setOptional(k,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(k,`batchingColorTexture`,i._colorsTexture,yt));let re=n.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&on.update(i,n,C),(ee||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(k,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ne.envMapIntensity.value=t.environmentIntensity),ne.dfgLUT!==void 0&&(ne.dfgLUT.value=a2()),ee){if(T.setValue(k,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&fr(ne,te),a&&r.fog===!0&&Tt.refreshFogUniforms(ne,a),Tt.refreshMaterialUniforms(ne,r,Te,we,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ne.probesSH.value=e.textures,ne.probesMin.value=e.min,ne.probesMax.value=e.max,ne.probesResolution.value=e.resolution,ne.probesIntensity.value=e.intensity}C0.upload(k,lr(v),ne,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(C0.upload(k,lr(v),ne,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(k,`center`,i.center),T.setValue(k,`modelViewMatrix`,i.modelViewMatrix),T.setValue(k,`normalMatrix`,i.normalMatrix),T.setValue(k,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,C),fn.bind(n,C)}}return C}function fr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){he=e,pe=t,me=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(k.FRAMEBUFFER,o.__webglFramebuffer),ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest,A.viewport(ve),A.scissor(ye),A.setScissorTest(be),ge=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest}else ve.copy(tt).multiplyScalar(Te).round(),ye.copy(nt).multiplyScalar(Te).round(),be=rt;if(n!==0&&(r=se),A.bindFramebuffer(k.FRAMEBUFFER,r)&&A.drawBuffers(e,r),A.viewport(ve),A.scissor(ye),A.setScissorTest(be),i){let r=vt.get(e.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=vt.get(e.textures[t]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=vt.get(e.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,t.__webglTexture,n)}ge=-1};function pr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){vn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=A.getBoundFramebuffer(k.READ_FRAMEBUFFER);A.bindFramebuffer(k.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+s);let u=pr(o);if(u.__formatReadable===!1){vn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){vn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&k.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{A.bindFramebuffer(k.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=A.getBoundFramebuffer(k.READ_FRAMEBUFFER);A.bindFramebuffer(k.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+s);let f=pr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,p),k.bufferData(k.PIXEL_PACK_BUFFER,a.byteLength,k.STREAM_READ),k.readPixels(t,n,r,i,un.convert(u),un.convert(d),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),A.bindFramebuffer(k.READ_FRAMEBUFFER,o);let m=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await bn(k,m,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,p),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,a),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(p),k.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),A.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,n,0,0,o,s,i,a),A.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=k.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=k.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=k.TEXTURE_2D),A.activeTexture(k.TEXTURE0),A.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,t.flipY),A.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),A.pixelStorei(k.UNPACK_ALIGNMENT,t.unpackAlignment);let y=A.getParameter(k.UNPACK_ROW_LENGTH),b=A.getParameter(k.UNPACK_IMAGE_HEIGHT),x=A.getParameter(k.UNPACK_SKIP_PIXELS),S=A.getParameter(k.UNPACK_SKIP_ROWS),C=A.getParameter(k.UNPACK_SKIP_IMAGES);A.pixelStorei(k.UNPACK_ROW_LENGTH,h.width),A.pixelStorei(k.UNPACK_IMAGE_HEIGHT,h.height),A.pixelStorei(k.UNPACK_SKIP_PIXELS,l),A.pixelStorei(k.UNPACK_SKIP_ROWS,u),A.pixelStorei(k.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,ee=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);A.bindFramebuffer(k.READ_FRAMEBUFFER,h.__webglFramebuffer),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),k.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,k.DEPTH_BUFFER_BIT,k.NEAREST);A.bindFramebuffer(k.READ_FRAMEBUFFER,null),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);A.bindFramebuffer(k.READ_FRAMEBUFFER,le),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,fe);for(let e=0;e<c;e++)w?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,n.__webglTexture,i),ee?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,r.__webglTexture,a),i===0?ee?k.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):k.copyTexSubImage2D(v,a,f,p,l,u,o,s):k.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,k.COLOR_BUFFER_BIT,k.NEAREST);A.bindFramebuffer(k.READ_FRAMEBUFFER,null),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ee?e.isDataTexture||e.isData3DTexture?k.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?k.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):k.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):k.texSubImage2D(k.TEXTURE_2D,a,f,p,o,s,g,_,h);A.pixelStorei(k.UNPACK_ROW_LENGTH,y),A.pixelStorei(k.UNPACK_IMAGE_HEIGHT,b),A.pixelStorei(k.UNPACK_SKIP_PIXELS,x),A.pixelStorei(k.UNPACK_SKIP_ROWS,S),A.pixelStorei(k.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&k.generateMipmap(v),A.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),A.unbindTexture()},this.resetState=function(){pe=0,me=0,he=null,A.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mr._getDrawingBufferColorSpace(e),t.unpackColorSpace=mr._getUnpackColorSpace()}},s2={tier:2},P={},F=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),c2=(e,t,n)=>e+(t-e)*n,l2=(e,t,n)=>(n=F((n-e)/(t-e)))*n*(3-2*n),I=(e,t,n,r)=>c2(e,t,1-Math.exp(-n*r)),u2=(e,t)=>{let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n};function d2(e){let t=e>>>0||1;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var L=d2(77),f2=(e=0,t=0,n=0)=>({value:new M(e,t,n)}),R={uTime:{value:0},uPlan:{value:0},uNight:{value:0},uWet:{value:0},uRain:{value:0},uSnow:{value:0},uWind:{value:.4},uWindDir:{value:new j(.8,.6)},uPool:{value:.8},uFogD:{value:.0011},uExpo:{value:1},uSunDir:f2(.4,.6,.4),uSunCol:f2(1,1,1),uZen:f2(.2,.4,.8),uHor:f2(.7,.8,.9),uGlow:f2(1,.7,.4),uCloud:{value:.35},uCam:f2(),uSpring:{value:0},uAutumn:{value:0},uWinter:{value:0},uLens:{value:0},uFoot:{value:new Tr},uMapN:{value:null},uMapL:{value:null},uMapW:{value:new Tr},uHgt:{value:null},uNoise:{value:null},uCS:{value:1},uSat:{value:1},uEnvI:{value:.62},uAge:{value:1}},p2=`
uniform float uTime,uPlan,uNight,uWet,uRain,uSnow,uWind,uPool,uFogD,uExpo,uCloud,uSpring,uAutumn,uWinter,uLens,uCS,uSat,uEnvI,uAge;
uniform vec2 uWindDir; uniform vec3 uSunDir,uSunCol,uZen,uHor,uGlow,uCam; uniform vec4 uMapW,uFoot;
uniform sampler2D uMapN,uMapL,uHgt,uNoise;
${typeof location<`u`&&/cold=(\d+)/.test(location.search)?`const float cold_=`+RegExp.$1+`.;`:`const float cold_=0.;`}
vec2 mapUV(vec2 xz){ return (vec2(xz.x,-xz.y)-uMapW.xy)*uMapW.zw; }
float hash1(vec2 p){ p=fract(p*vec2(123.34+cold_*.0001,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec3 skyCol(vec3 d){
  float h=clamp(d.y+cold_*1e-9,0.,1.); float mu=max(dot(d,uSunDir),0.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-h,3.2));
  c+=uGlow*(pow(mu,5.)*.32+pow(mu,48.)*.55)*(1.-.75*uCloud)*pow(1.-h,1.6);
  if(d.y<0.) c=mix(c,uHor*vec3(.62,.66,.6),smoothstep(0.,-.35,d.y));
  return c; }
float cloudN(vec2 p){ return texture2D(uNoise,p).r*.6+texture2D(uNoise,p*2.7+.31).g*.28+texture2D(uNoise,p*7.3).b*.12; }
float cloudShadow(vec3 w){ vec2 p=(w.xz+uSunDir.xz/max(uSunDir.y,.2)*420.)*.00042+uTime*uWindDir*.0009; float n=cloudN(p); float cv=mix(.80,.26,clamp(uCloud,0.,1.)); return 1.-uCS*smoothstep(cv-.02,cv+.13,n)*.66; }
vec3 ambEnv(vec3 n){ vec3 s=mix(uHor,uZen,.42); s=mix(s,vec3(dot(s,vec3(.25,.5,.25))),.42); s=mix(s,uHor*.8,smoothstep(.4,1.05,uCloud)*.6); vec3 g=vec3(.10,.13,.06)*(uSunCol*max(uSunDir.y,0.)*.5+uHor*.6); float k=n.y*.5+.5; return mix(mix(g,uHor*.55,.35),s,smoothstep(0.,1.,k))*uEnvI; }
vec3 aerial(vec3 col,vec3 w){ vec3 r=w-uCam; float d=length(r); vec3 dir=r/max(d,.001); float hh=exp(-max(w.y,0.)*.004); float f=1.-exp(-pow(d*uFogD,1.25)*hh); vec3 s=skyCol(normalize(vec3(dir.x,max(dir.y,.02)+.03,dir.z))); s*=mix(vec3(1.),vec3(.74,.84,.95),smoothstep(300.,3200.,d)*(1.-uNight)); return mix(col,s,clamp(f,0.,1.)*mix(1.,.80,smoothstep(500.,4000.,d)*(1.-clamp(uCloud,0.,1.)))*(1.-uPlan)); }
vec3 grade(vec3 c){
  c*=uExpo; // ACES-like filmic curve with a soft shoulder, then a small print-like grade
  mat3 m1=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777); mat3 m2=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
  c=m1*c; vec3 a=c*(c+.0245786)-.000090537; vec3 b=c*(.983729*c+.4329510)+.238081; c=clamp(m2*(a/b),0.,1.);
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uSat); float gr=smoothstep(.0,.16,c.g-max(c.r,c.b)); c=mix(c,l*vec3(1.04,1.05,.66),gr*.34*(1.-uPlan)); return c; }
`,m2=`varying vec3 vWPos;`;function h2(e,t={}){e.fog=!1,e.toneMapped=!1,e.onBeforeCompile=n=>{Object.assign(n.uniforms,R,t.uniforms||{});let r=n.vertexShader,i=n.fragmentShader;r=r.replace(`#include <common>`,`#include <common>
`+p2+m2+(t.vHead||``)),t.vNormal&&(r=r.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+t.vNormal)),r=r.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(t.vBegin||``)),r=r.replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        wp_=instanceMatrix*wp_;
      #endif
      vWPos=(modelMatrix*wp_).xyz; }`+(t.vPost||``)),i=i.replace(`#include <common>`,`#include <common>
`+p2+m2+(t.fHead||``)),i=i.replace(`#include <color_fragment>`,`#include <color_fragment>
`+(t.fColor||``)),t.fNormal&&(i=i.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+t.fNormal)),t.fRough&&(i=i.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+t.fRough)),t.fMetal&&(i=i.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
`+t.fMetal)),i=i.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+(t.fEmis||``)),i=i.replace(`#include <lights_fragment_begin>`,eg.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=cloudShadow(vWPos)*`+(t.sunMul||`1.`)+`;`)),e.isMeshLambertMaterial&&(i=i.replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse+=diffuseColor.rgb*ambEnv(inverseTransformDirection(normal,viewMatrix));
#include <aomap_fragment>`)),t.fAO&&(i=i.replace(`#include <aomap_fragment>`,`float ao_=`+t.fAO+`; reflectedLight.indirectDiffuse*=ao_; reflectedLight.indirectSpecular*=ao_;`)),i=i.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      ${t.fEnd||``}
      gl_FragColor.rgb=aerial(gl_FragColor.rgb,vWPos);
      ${t.fPlan||``}`),i=i.replace(`#include <tonemapping_fragment>`,P.direct?`gl_FragColor.rgb=mix(grade(gl_FragColor.rgb),gl_FragColor.rgb,uPlan);`:`gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(60.));`),t.post&&([r,i]=t.post(r,i)),n.vertexShader=r,n.fragmentShader=i,e.userData.shader=n};let n=(t.key||Math.random().toString(36))+(P.direct?`d`:`p`);return e.customProgramCacheKey=()=>n,e}function g2(e,t={}){let n=new fp({depthPacking:en,side:2,...t});n.onBeforeCompile=t=>{Object.assign(t.uniforms,R,e.uniforms||{}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+p2+m2+(e.vHead||``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(e.vNormalD||``)+(e.vBegin||``)),e.dHead&&(t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+p2+m2+e.dHead)),e.dFrag&&(t.fragmentShader=t.fragmentShader.replace(`#include <map_fragment>`,e.dFrag))};let r=`depth`+(e.key||Math.random());return n.customProgramCacheKey=()=>r,n}function _2(){let e=new Uint8Array(262144),t=d2(5);for(let n=0;n<4;n++){let r=new Float32Array(65536),i=1;for(let e=4;e<=128;e*=2){let n=new Float32Array(e*e).map(()=>t());for(let t=0;t<256;t++)for(let a=0;a<256;a++){let o=a/256*e,s=t/256*e,c=o|0,l=s|0,u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=n[l%e*e+c%e],p=n[l%e*e+(c+1)%e],m=n[(l+1)%e*e+c%e],h=n[(l+1)%e*e+(c+1)%e];r[t*256+a]+=i*(f+(p-f)*u+(m-f)*d+(f-p-m+h)*u*d)}i*=.52}let a=1e9,o=-1e9;for(let e of r)e<a&&(a=e),e>o&&(o=e);for(let t=0;t<65536;t++)e[t*4+n]=(r[t]-a)/(o-a)*255}let n=new yc(e,256,256,O);return n.wrapS=n.wrapT=l,n.magFilter=h,n.minFilter=_,n.generateMipmaps=!0,n.needsUpdate=!0,n}var v2=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},y2={},b2=(function(e,t,n,r){var i=new Worker(y2[t]||(y2[t]=URL.createObjectURL(new Blob([e+`;addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})`],{type:`text/javascript`}))));return i.onmessage=function(e){var t=e.data,n=t.$e$;if(n){var i=Error(n[0]);i.code=n[1],i.stack=n[2],r(i,null)}else r(null,t)},i.postMessage(n),i}),x2=Uint8Array,S2=Uint16Array,C2=Int32Array,w2=new x2([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),T2=new x2([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),E2=new x2([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),e4=function(e,t){for(var n=new S2(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new C2(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},t4=e4(w2,2),n4=t4.b,r4=t4.r;n4[28]=258,r4[258]=28;var i4=e4(T2,0),a4=i4.b;i4.r;for(var o4=new S2(32768),s4=0;s4<32768;++s4){var c4=(s4&43690)>>1|(s4&21845)<<1;c4=(c4&52428)>>2|(c4&13107)<<2,c4=(c4&61680)>>4|(c4&3855)<<4,o4[s4]=((c4&65280)>>8|(c4&255)<<8)>>1}for(var l4=(function(e,t,n){for(var r=e.length,i=0,a=new S2(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new S2(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new S2(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[o4[d]>>c]=l}else for(s=new S2(r),i=0;i<r;++i)e[i]&&(s[i]=o4[o[e[i]-1]++]>>15-e[i]);return s}),u4=new x2(288),s4=0;s4<144;++s4)u4[s4]=8;for(var s4=144;s4<256;++s4)u4[s4]=9;for(var s4=256;s4<280;++s4)u4[s4]=7;for(var s4=280;s4<288;++s4)u4[s4]=8;for(var d4=new x2(32),s4=0;s4<32;++s4)d4[s4]=5;var f4=l4(u4,9,1),p4=l4(d4,5,1),m4=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},h4=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},g4=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},_4=function(e){return(e+7)/8|0},v4=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new x2(e.subarray(t,n))},y4=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],b4=function(e,t,n){var r=Error(t||y4[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,b4),!n)throw r;return r},x4=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new x2(0):n.subarray(0,t.b||0);s&&(n=new x2(i*3));var _=function(e){var t=n.length;if(e>t){var r=new x2(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=h4(e,d,1);var v=h4(e,d+1,3);if(d+=3,!v){var y=_4(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&b4(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=f4,m=p4,h=9,g=5;else if(v==2){var S=h4(e,d,31)+257,C=h4(e,d+10,15)+4,w=S+h4(e,d+5,31)+1;d+=14;for(var ee=new x2(w),te=new x2(19),T=0;T<C;++T)te[E2[T]]=h4(e,d+T*3,7);d+=C*3;for(var ne=m4(te),E=(1<<ne)-1,re=l4(te,ne,1),T=0;T<w;){var D=re[h4(e,d,E)];d+=D&15;var y=D>>4;if(y<16)ee[T++]=y;else{var ie=0,O=0;for(y==16?(O=3+h4(e,d,3),d+=2,ie=ee[T-1]):y==17?(O=3+h4(e,d,7),d+=3):y==18&&(O=11+h4(e,d,127),d+=7);O--;)ee[T++]=ie}}var ae=ee.subarray(0,S),oe=ee.subarray(S);h=m4(ae),g=m4(oe),p=l4(ae,h,1),m=l4(oe,g,1)}else b4(1);if(d>o){c&&b4(0);break}}l&&_(f+131072);for(var se=(1<<h)-1,ce=(1<<g)-1,le=d;;le=d){var ie=p[g4(e,d)&se],ue=ie>>4;if((d+=ie&15)>o){c&&b4(0);break}if(ie||b4(2),ue<256)n[f++]=ue;else if(ue==256){le=d,p=null;break}else{var de=ue-254;if(ue>264){var T=ue-257,fe=w2[T];de=h4(e,d,(1<<fe)-1)+n4[T],d+=fe}var pe=m[g4(e,d)&ce],me=pe>>4;pe||b4(3),d+=pe&15;var oe=a4[me];if(me>3){var fe=T2[me];oe+=g4(e,d)&(1<<fe)-1,d+=fe}if(d>o){c&&b4(0);break}l&&_(f+131072);var he=f+de;if(f<oe){var ge=a-oe,_e=Math.min(oe,he);for(ge+f<0&&b4(3);f<_e;++f)n[f]=r[ge+f]}for(;f<he;++f)n[f]=n[f-oe]}}t.l=p,t.p=le,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?v4(n,0,f):n.subarray(0,f)},S4=new x2(0),C4=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},w4=function(e,t,n){for(var r=e(),i=e.toString(),a=i.slice(i.indexOf(`[`)+1,i.lastIndexOf(`]`)).replace(/\s+/g,``).split(`,`),o=0;o<r.length;++o){var s=r[o],c=a[o];if(typeof s==`function`){t+=`;`+c+`=`;var l=s.toString();if(s.prototype){if(l.indexOf(`[native code]`)!=-1){var u=l.indexOf(` `,8)+1;t+=l.slice(u,l.indexOf(`(`,u))}else for(var d in t+=l,s.prototype)t+=`;`+c+`.prototype.`+d+`=`+s.prototype[d].toString()}else t+=l}else n[c]=s}return t},T4=[],E4=function(e,t,n,r,i){if(!T4[r]){for(var a=``,o={},s=0;s<e.length;++s)a=w4(e[s],a,o);T4[r]={c:a,e:o}}var c=C4({},T4[r].e);return b2(T4[r].c+`;$x$=`+n.toString()+`;onmessage=function(e){for(var k in e.data)self[k]=e.data[k];`+t+`}`,r,c,i)},e3=function(){return[x2,S2,C2,w2,T2,E2,n4,a4,f4,p4,o4,y4,l4,m4,h4,g4,_4,v4,b4,x4,s3,n3,r3]},t3=function(){return[a3,o3]},n3=function(e){return postMessage(e,[e.buffer])},r3=function(e){return e&&{out:e.size&&new x2(e.size),dictionary:e.dictionary}},i3=function(e,t,n,r,i,a){var o=E4(n,`onmessage=$x$`,r,i,function(e,t){o.terminate(),a(e,t)});return o.postMessage([e,t],t.consume?[e.buffer]:[]),function(){o.terminate()}},a3=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&b4(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},o3=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function s3(e,t){return x4(e,{i:2},t&&t.out,t&&t.dictionary)}function c3(e,t){var n=a3(e),r=e.length-n-8,i=o3(e);return(r<0||i>r*1032)&&b4(6,`invalid gzip data`),x4(e.subarray(n,-8),{i:2},t&&t.out||new x2(i),t&&t.dictionary)}var l3=typeof TextDecoder<`u`&&new TextDecoder;try{l3.decode(S4,{stream:!0})}catch{}var z={},u3=`./data/`,d3=0,f3=0;async function p3(e,t,n){let r=await fetch(u3+e+`.gz?v=4fff3ee0`);if(!r.ok)throw Error(`Could not load `+e);let i=r.body.getReader(),a=[],o=0;for(;;){let{done:e,value:t}=await i.read();if(e)break;a.push(t),o+=t.length,f3+=t.length,n(F(f3/d3))}let s=new Uint8Array(o),c=0;for(let e of a)s.set(e,c),c+=e.length;return s[0]!==31||s[1]!==139?s.buffer.byteLength===s.length?s.buffer:s.slice().buffer:new Promise((e,t)=>function(e,t,n){return n||(n=t,t={}),typeof n!=`function`&&b4(7),i3(e,t,[e3,t3,function(){return[c3]}],function(e){return n3(c3(e.data[0],e.data[1]))},3,n)}(s,(n,r)=>n?t(n):e(r.buffer.byteLength===r.length?r.buffer:r.slice().buffer)))}var m3=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=u3+e+`?v=4fff3ee0`});async function h3(e){let t=await(await fetch(`./data/manifest.json?v=4fff3ee0`)).json();d3=Object.values(t).reduce((e,t)=>e+t,0);let[n,r,i,a,o,s,c,l,u,d,p,m,g]=await Promise.all([m3(`tex_a.webp`),m3(`tex_n.webp`),...[`world.json`,`ground.bin`,`props.bin`,`buildings.bin`,`solids.bin`,`trees.bin`,`plants.bin`,`map.bin`,`height.bin`,`light.bin`,`nav.bin`].map(n=>p3(n,t[n],e))]);z.world=JSON.parse(new TextDecoder().decode(i)),z.ground=a,z.props=o,z.build=s,z.ta=n,z.tn=r,[z.X0,z.Y0,z.X1,z.Y1]=z.world.bounds;let _=new DataView(d),v=_.getUint32(0,!0),y=_.getUint32(4,!0);z.ms=_.getFloat32(8,!0),z.mw=v,z.mh=y;let b=v*y;z.mat=new Uint8Array(d,12,b),z.veg=new Uint8Array(d,12+b,b);for(let e of[z.mat,z.veg])for(let t=v;t<b;t++)e[t]+=e[t-v];let x=v>>1,S=y>>1,C=e=>{let t=new Uint8Array(d,e,x*S);for(let e=0,n=0;e<S;e++)for(let r=0,i=0;r<x;r++,n++)i=i+t[n]&255,t[n]=i+(e?t[n-x]:0);return t},w=C(12+2*b),te=C(12+2*b+x*S);_=new DataView(m);let T=_.getUint32(0,!0),ne=_.getUint32(4,!0),E=new Uint8Array(m,12),re=new Uint8Array(b*2);for(let e=0;e<b;e++)re[e*2]=z.mat[e],re[e*2+1]=z.veg[e];let D=new yc(re,v,y,le);D.magFilter=D.minFilter=f,D.unpackAlignment=1,D.needsUpdate=!0,R.uMapN.value=D;let ie=new Uint8Array(x*S*4);for(let e=0;e<S;e++)for(let t=0;t<x;t++){let n=e*x+t;ie[n*4]=w[n],ie[n*4+1]=te[n];let r=Math.min(T-1,t*T/x|0),i=Math.min(ne-1,e*ne/S|0);ie[n*4+2]=E[i*T+r],ie[n*4+3]=255}let ae=new yc(ie,x,S,O);ae.magFilter=h,ae.minFilter=h,ae.needsUpdate=!0,R.uMapL.value=ae,R.uMapW.value.set(z.X0,z.Y0,1/(z.X1-z.X0),1/(z.Y1-z.Y0)),_=new DataView(p),z.hw=_.getUint32(0,!0),z.hh=_.getUint32(4,!0),z.hs=_.getFloat32(8,!0);let oe=new Uint16Array(p,12);z.h=new Float32Array(oe.length);let ce=new Uint16Array(oe.length);for(let e=0;e<oe.length;e++)z.h[e]=oe[e]/2e3-4,ce[e]=Sh.toHalfFloat(z.h[e]);let ue=new yc(ce,z.hw,z.hh,se,ee);ue.magFilter=ue.minFilter=h,ue.unpackAlignment=1,ue.needsUpdate=!0,R.uHgt.value=ue,_=new DataView(l);let de=_.getUint32(0,!0);z.nSheet=_.getUint32(4,!0);let fe=new Uint16Array(l.slice(8,8+de*2)),pe=new Uint16Array(l.slice(8+de*2,8+de*4)),me=new Uint8Array(l,8+de*4,de),he=new Uint8Array(l,8+de*5,de);z.trees=[];for(let e=0;e<de;e++){let t=fe[e]/20+z.X0,n=-(pe[e]/20+z.Y0);z.trees.push({x:t,z:n,y:g3(t,n),s:me[e],d:he[e]/10,i:e})}de=new DataView(u).getUint32(0,!0),fe=new Uint16Array(u.slice(8,8+de*2)),pe=new Uint16Array(u.slice(8+de*2,8+de*4)),me=new Uint8Array(u,8+de*4,de),he=new Uint8Array(u,8+de*5,de),z.plants=[];for(let e=0;e<de;e++){let t=fe[e]/30+z.X0,n=-(pe[e]/30+z.Y0);z.plants.push({x:t,z:n,y:g3(t,n),s:me[e],d:he[e]/50,i:e})}let ge=new Uint32Array(g,0,4),_e=16,ve=(e,t)=>{let n=new e(g.slice(_e,_e+t*e.BYTES_PER_ELEMENT));return _e+=t*e.BYTES_PER_ELEMENT,n},ye=(e,t)=>{let n={n:e.length/2,x:new Float32Array(e.length/2),z:new Float32Array(e.length/2),adj:[]};for(let t=0;t<n.n;t++)n.x[t]=e[t*2],n.z[t]=-e[t*2+1],n.adj.push([]);for(let e=0;e<t.length;e+=2)n.adj[t[e]].push(t[e+1]),n.adj[t[e+1]].push(t[e]);return n},be=ve(Float32Array,ge[0]*2),xe=ve(Uint16Array,ge[1]*2),Se=ve(Float32Array,ge[2]*2),Ce=ve(Uint16Array,ge[3]*2);z.walk=ye(be,xe),z.cycle=ye(Se,Ce);let we=new DataView(c).getUint32(0,!0),Te=new Uint8Array(c,4,we);_e=4+we+(4-we%4)%4;let Ee=new Float32Array(c.slice(_e,_e+we*8));_e+=we*8;let et=new Float32Array(c.slice(_e));z.solids=[];let tt=0;for(let e=0;e<we;e++){let t=new Float32Array(Te[e]*2),n=1e9,r=-1e9,i=1e9,a=-1e9;for(let o=0;o<Te[e];o++){let e=et[tt++],s=-et[tt++];t[o*2]=e,t[o*2+1]=s,n=Math.min(n,e),r=Math.max(r,e),i=Math.min(i,s),a=Math.max(a,s)}z.solids.push({p:t,lo:Ee[e*2],hi:Ee[e*2+1],x0:n,x1:r,z0:i,z1:a})}}function g3(e,t){let n=F((e-z.X0)/z.hs-.25,0,z.hw-1.01),r=F((-t-z.Y0)/z.hs-.25,0,z.hh-1.01),i=n|0,a=r|0,o=n-i,s=r-a,c=a*z.hw+i;return(z.h[c]*(1-o)+z.h[c+1]*o)*(1-s)+(z.h[c+z.hw]*(1-o)+z.h[c+z.hw+1]*o)*s}var _3=(e,t)=>{let n=F((e-z.X0)/z.ms|0,0,z.mw-1),r=F((-t-z.Y0)/z.ms|0,0,z.mh-1);return z.mat[r*z.mw+n]};function B(e,t){let n=_3(e,t),r=g3(e,t);return n===11?r+=.07:n===18?r-=.62:n===19&&(r-=2),r}var v3=6,y3=new Map,b3=(e,t)=>e*100003+t;function x3(){for(let e of z.solids)S3(e);for(let e of z.trees){let t=e.s===0?.3:.12+e.d*.022,n=b3(Math.floor(e.x/v3),Math.floor(e.z/v3));y3.has(n)||y3.set(n,{s:[],t:[]}),y3.get(n).t.push({x:e.x,z:e.z,r:t})}}function S3(e){for(let t=Math.floor(e.x0/v3);t<=Math.floor(e.x1/v3);t++)for(let n=Math.floor(e.z0/v3);n<=Math.floor(e.z1/v3);n++){let r=b3(t,n);y3.has(r)||y3.set(r,{s:[],t:[]}),y3.get(r).s.push(e)}}function C3(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i),l=new Float32Array(8);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([i,a],o)=>{l[o*2]=e+s*i*n-c*a*r,l[o*2+1]=t+c*i*n+s*a*r});let u=[l[0],l[2],l[4],l[6]],d=[l[1],l[3],l[5],l[7]],f={p:l,lo:a,hi:o,x0:Math.min(...u),x1:Math.max(...u),z0:Math.min(...d),z1:Math.max(...d)};return S3(f),f}function w3(e,t,n){let r=!1;for(let i=0,a=e.length,o=a-2;i<a;o=i,i+=2){let a=e[i+1],s=e[o+1];a>n!=s>n&&t<(e[o]-e[i])*(n-a)/(s-a)+e[i]&&(r=!r)}return r}function T3(e,t,n,r=.45){let i=B(e,t),a=y3.get(b3(Math.floor(e/v3),Math.floor(t/v3)));if(a)for(let o of a.s)!o.off&&o.hi>i&&o.hi<=n+r&&e>=o.x0&&e<=o.x1&&t>=o.z0&&t<=o.z1&&w3(o.p,e,t)&&(i=o.hi);return i}var E3=[0,0,0];function e6(e,t,n,r,i=1.6,a=.45){let o=0;for(let s=0;s<2;s++){let s=Math.floor((e-n)/v3),c=Math.floor((e+n)/v3),l=Math.floor((t-n)/v3),u=Math.floor((t+n)/v3);for(let d=s;d<=c;d++)for(let s=l;s<=u;s++){let c=y3.get(b3(d,s));if(c){for(let r of c.t){let i=e-r.x,a=t-r.z,s=Math.hypot(i,a),c=n+r.r;s<c&&s>1e-4&&(e=r.x+i/s*c,t=r.z+a/s*c,o=1)}for(let s of c.s){if(s.off||s.hi<=r+a||s.lo>=r+i||e+n<s.x0||e-n>s.x1||t+n<s.z0||t-n>s.z1)continue;let c=s.p,l=w3(c,e,t),u=1e9,d=0,f=0;for(let n=0,r=c.length,i=r-2;n<r;i=n,n+=2){let r=c[n]-c[i],a=c[n+1]-c[i+1],o=F(((e-c[i])*r+(t-c[i+1])*a)/(r*r+a*a||1)),s=c[i]+r*o,l=c[i+1]+a*o,p=(e-s)**2+(t-l)**2;p<u&&(u=p,d=s,f=l)}if(u=Math.sqrt(u),!l&&u>=n||(o=1,u<1e-5))continue;let p=(l?-1:1)*n/u;e=d+(e-d)*p,t=f+(t-f)*p}}}}return E3[0]=e,E3[1]=t,E3[2]=o,E3}function t6(e,t,n){let r=y3.get(b3(Math.floor(e/v3),Math.floor(n/v3)));if(!r)return!1;for(let i of r.s)if(!i.off&&t<i.hi&&t>i.lo&&e>=i.x0&&e<=i.x1&&n>=i.z0&&n<=i.z1&&w3(i.p,e,n))return!0;return!1}function n6(e,t,n){let r=Math.floor((e-n)/v3),i=Math.floor((e+n)/v3),a=Math.floor((t-n)/v3),o=Math.floor((t+n)/v3),s=null,c=n;for(let n=r;n<=i;n++)for(let r=a;r<=o;r++){let i=y3.get(b3(n,r));if(i)for(let n of i.t){let r=Math.hypot(n.x-e,n.z-t);r<c&&(c=r,s=n)}}return s}var V={mx:0,my:0,run:!1,jump:!1,jumpHit:!1,use:!1,alt:!1,bell:!1,up:0,dx:0,dy:0,zoom:0,key:new Set,hit:new Set,touch:!1,any:0,click:!1,down:!1,cx:0,cy:0,joy:{x:0,y:0,on:!1}},r6=[];function i6(){let e=V.key,t=(...t)=>+!!t.some(t=>e.has(t)),n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`);V.run=!!t(`ShiftLeft`,`ShiftRight`),V.jump=!!t(`Space`)||!!V.tJump,V.up=t(`KeyR`)-t(`KeyF`),V.jumpHit=V.hit.has(`Space`)||!!V.tJumpHit,V.use=V.hit.has(`KeyE`)||V.hit.has(`Enter`)||!!V.tUse,V.bell=V.hit.has(`KeyB`)||!!V.tBell,V.tUse=V.tJumpHit=V.tBell=!1,V.joy.on&&(n=V.joy.x,r=-V.joy.y,Math.hypot(n,r)>.93&&(V.run=!0));let i=navigator.getGamepads?.()[0];if(i){let e=e=>Math.abs(e)<.14?0:e,t=e(i.axes[0]||0),a=e(i.axes[1]||0);(t||a)&&(n=t,r=-a),V.dx+=e(i.axes[2]||0)*16,V.dy+=e(i.axes[3]||0)*11;let o=i.buttons.map(e=>e.pressed),s=e=>o[e]&&!r6[e];o[0]&&(V.jump=!0),s(0)&&(V.jumpHit=!0),(s(2)||s(3))&&(V.use=!0),s(1)&&V.hit.add(`Escape`),s(5)&&(V.bell=!0),(o[7]||o[10])&&(V.run=!0),s(8)&&V.hit.add(`KeyM`),s(9)&&V.hit.add(`Tab`),o.forEach((e,t)=>r6[t]=e)}let a=Math.hypot(n,r);a>1&&(n/=a,r/=a),V.mx=n,V.my=r}var a6=(e,t=document)=>t.querySelector(e),o6=()=>a6(`#ui`),H=(e,t)=>P.lang===`tr`?t:e,s6=e=>Array.isArray(e)?H(...e):e,U={open:null},c6=e=>{let t=document.createElement(`div`);return t.innerHTML=e.trim(),t.firstElementChild},l6={hoop:`<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5.8c4 3.4 4 9 0 12.4M18.5 5.8c-4 3.4-4 9 0 12.4"/>`,racket:`<ellipse cx="14.5" cy="8.5" rx="5.5" ry="6.2" transform="rotate(35 14.5 8.5)"/><path d="M10.6 13.4 4 20.5M11 6l7 5M14 3.4l-2.4 9.4"/>`,bike:`<circle cx="5.5" cy="16" r="4"/><circle cx="18.5" cy="16" r="4"/><path d="M5.5 16 9 8h6l3.5 8M9 8l4 8H5.5M13 16l3-8M14 5h3"/>`,flag:`<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>`,plane:`<path d="M21 4 3 11l6 3 3 7z"/><path d="M9 14 21 4"/>`,sim:`<path d="M12 3v18M3 11h18M8 20h8M12 3c2 2 2 5 0 8-2-3-2-6 0-8z"/>`,music:`<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.500" cy="16" r="2.500"/>`,board:`<path d="M3 4h18v12H3zM7 16l-2 5M17 16l2 5M7 12l3-4 3 3 2-2 2 3"/>`,water:`<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>`,jump:`<path d="M3 18c4 3 14 3 18 0M12 13V3M8 7l4-4 4 4"/>`,swing:`<path d="M4 21 7 3h10l3 18M9 3v11M15 3v11M7.500 14h9"/>`,ball:`<circle cx="12" cy="12" r="9"/><path d="m12 7 4.500 3.300-1.700 5.200H9.200L7.500 10.300z"/>`,kite:`<path d="M14 2 6 9l3 8 9-7zM9 17c-3 0-1 3-4 5M14 2 9 17M6 9l12 1"/>`,cam:`<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.600"/>`,brush:`<path d="M20 3 10 13M10 13c-4 0-3 5-7 6 5 3 10 1 10-3z"/>`,leaf:`<path d="M4 20C4 9 10 4 20 4c0 10-5 16-16 16zM4 20 14 10"/>`,basket:`<path d="M3 10h18l-2 10H5zM8 10l3-7M16 10l-3-7"/>`,valve:`<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="2"/>`,tea:`<path d="M8 4h8c0 4-2 5-2 8s2 4 2 8H8c0-4 2-5 2-8S8 8 8 4zM5 21h14"/>`,cat:`<path d="M5 20V8l4 3h6l4-3v12c-3 2-11 2-14 0zM9 14.500v.5M15 14.500v.5M11 17.500h2"/>`,paper:`<path d="M2 12 22 4l-7 16-4-6z"/>`,star:`<path d="M4 17 9 8l6 4 5-8"/><circle cx="4" cy="17" r="1.500"/><circle cx="9" cy="8" r="1.500"/><circle cx="15" cy="12" r="1.500"/><circle cx="20" cy="4" r="1.500"/>`,stork:`<path d="M4 6c3-2 5 0 5 3s2 5 6 5l5-2c0 4-4 6-8 6M4 6 1 9M12 18v4M14 17.500V22"/>`,door:`<path d="M6 21V4h12v17M3 21h18M14.500 12v1"/>`,map:`<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>`,book:`<path d="M4 4h7a1 1 0 0 1 1 1v15H4zM20 4h-7a1 1 0 0 0-1 1v15h8z"/>`,plan:`<path d="M3 3h18v18H3zM3 9h7v12M10 14h11M15 3v6h6"/>`,gear:`<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>`,up:`<path d="M12 20V5M6 11l6-6 6 6"/>`,bell:`<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>`,bench:`<path d="M3 9h18M3 13h18M5 13v6M19 13v6"/>`},u6=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${l6[e]||``}</svg>`,d6=(e,t,n=1)=>{let r=t?`#b94a48`:`#c4c1b6`;return`<svg viewBox="0 0 100 100" style="transform:rotate(${t?n*37%19-9:0}deg)"><circle cx="50" cy="50" r="47" fill="none" stroke="${r}" stroke-width="${t?2.6:1.4}" ${t?``:`stroke-dasharray="3 4"`}/>${t?`<circle cx="50" cy="50" r="41" fill="none" stroke="${r}" stroke-width="1"/><path d="M12 50h9M79 50h9" stroke="${r}" stroke-width="2"/><text x="50" y="81" text-anchor="middle" font-family="Helvetica,Arial" font-weight="700" font-size="8.500" fill="${r}">RUNWAY PARK</text><text x="50" y="24" text-anchor="middle" font-family="Helvetica,Arial" font-size="7.500" fill="${r}">BURSA</text>`:``}<g transform="translate(29 29) scale(1.75)" fill="none" stroke="${r}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round">${l6[e]}</g></svg>`},W=(()=>{var e,t,n,r,i,a;let o={};try{o=JSON.parse(localStorage.getItem(`runwaypark`)||`{}`)}catch{}return(e=o).st||(e.st={}),(t=o).best||(t.best={}),(n=o).cats||(n.cats=[]),(r=o).doors||(r.doors=[]),(i=o).sp||(i.sp=[]),(a=o).boards||(a.boards=[]),o})(),f6=()=>{try{localStorage.setItem(`runwaypark`,JSON.stringify(W))}catch{}};P.lang=new URLSearchParams(location.search).get(`lang`)||W.lang||(/^tr/i.test(navigator.language||``)?`tr`:`en`),U.lang=()=>{document.documentElement.lang=P.lang,a6(`#quit`).innerHTML=H(`Leave`,`Çık`)+`<kbd>Esc</kbd>`;let e=Object.keys(W.st).length;a6(`#btns`).innerHTML=[[`map`,`map`,`M`,H(`Map`,`Harita`)],[`book`,`pass`,`Tab`,H(`Park passport`,`Park pasaportu`)],[`sun`,`sky`,`T`,H(`Time and weather`,`Saat ve hava`)],[`plan`,`plan`,`P`,H(`Drawing / park`,`Çizim / park`)],[`cam`,`photo`,`C`,H(`Photo mode`,`Fotoğraf`)],[`gear`,`set`,`O`,H(`Settings`,`Ayarlar`)]].map(([t,n,r,i])=>`<button class="ic" data-a="${n}" title="${i}" aria-label="${i}">${u6(t)}<i>${r}</i>${n===`pass`&&e?`<em>${e}</em>`:``}</button>`).join(``);for(let e of a6(`#btns`).children)e.onclick=()=>{P.audio?.click?.(),U.h.act(e.dataset.a)}},U.hud=e=>a6(`#hud`).classList.toggle(`hide`,!e);var p6=``,m6=``;U.place=(e,t)=>{let n=e+t;n!==p6&&(p6=n,a6(`#place b`).textContent=e,a6(`#place span`).textContent=t)},U.prompt=(e,t=``)=>{let n=e?e+`|`+t:``;if(n===m6)return;m6=n;let r=a6(`#prompt`),i=a6(`#tA`);r.classList.toggle(`hide`,!e),i.classList.toggle(`hide`,!e),e&&(r.lastChild.innerHTML=e+(t?`<small>${t}</small>`:``),i.textContent=e)};var h6=``;U.task=(e,t=``)=>{let n=e===null?``:e+`|`+t;if(n===h6)return;h6=n;let r=a6(`#task`);r.classList.toggle(`hide`,!n),n&&(r.firstChild.textContent=e,r.lastChild.textContent=t)},U.toast=(e,t=2600)=>{let n=c6(`<div>${e}</div>`),r=a6(`#toast`);r.children.length>2&&r.firstChild.remove(),r.appendChild(n),setTimeout(()=>n.remove(),t)},U.cap=(e,t=``)=>{let n=a6(`#cap`);n.classList.toggle(`hide`,!e),e&&(n.innerHTML=e+(t?`<small>${t}</small>`:``))},U.bars=e=>a6(`#seq`).classList.toggle(`bars`,e),U.frame=e=>a6(`#frame`).style.opacity=+!!e,U.instr=e=>{let t=a6(`#instr`);t.classList.toggle(`hide`,!e),e&&(t.innerHTML=e.map(([e,t])=>`<div><b>${e}</b><span>${t}</span></div>`).join(``))},U.bikeBtn=(e,t=`bell`,n=null)=>{U.tb2=n;let r=a6(`#tB`);r.classList.toggle(`hide`,!e),r.innerHTML=u6(t)},U.dip=(e,t=420)=>{let n=a6(`#dip`);n.style.opacity=1,setTimeout(()=>{e(),setTimeout(()=>n.style.opacity=0,160)},t)},U.stamp=(e,t,n)=>{let r=a6(`#stampFx`);r.innerHTML=`<div class="st">${d6(e.ic,!0,3)}</div><b>${s6(e.nm)}</b><span>${H(`Passport stamp`,`Pasaport damgası`)} ${t} / ${n}</span>`,r.classList.remove(`hide`),clearTimeout(U.stT),U.stT=setTimeout(()=>r.classList.add(`hide`),2900),U.lang()};var g6=new M,_6=[];U.tags=(e,t)=>{let n=a6(`#tags`);for(;_6.length<e.length;){let e=c6(`<div class="tag"><b></b><i></i></div>`);n.appendChild(e),_6.push({e,t:``})}_6.forEach((n,r)=>{let i=e[r];if(!i){n.on!==0&&(n.e.style.opacity=0,n.on=0);return}if(g6.set(i.x,i.y,i.z).project(t),g6.z>1){n.e.style.opacity=0,n.on=0;return}let a=Math.round((g6.x*.5+.5)*innerWidth),o=Math.round((-g6.y*.5+.5)*innerHeight);n.e.style.transform=`translate(${a}px,${o}px)`,n.on!==i.o&&(n.e.style.opacity=i.o,n.on=i.o),n.t!==i.t&&(n.t=i.t,n.e.firstChild.innerHTML=i.t);let s=i.d?`tag d`:`tag`;n.e.className!==s&&(n.e.className=s)})};var v6=[];U.say=(e,t,n=3)=>{let r=v6.find(t=>t.a===e);r&&(r.e.remove(),v6.splice(v6.indexOf(r),1)),v6.length>3&&(v6[0].e.remove(),v6.shift());let i=c6(`<div class="say">${t}</div>`);a6(`#tags`).appendChild(i),v6.push({a:e,e:i,t:n})},U.updateSays=(e,t)=>{for(let n=v6.length-1;n>=0;n--){let r=v6[n];r.t-=e,r.t<=0?(r.e.remove(),v6.splice(n,1)):(g6.set(r.a.x,(r.a.y||0)+(r.a.k===`sit`?1.45:1.95*(r.a.sc||1)),r.a.z).project(t),r.e.style.opacity=g6.z>1?0:Math.min(1,r.t*3),r.e.style.transform=`translate(${(g6.x*.5+.5)*innerWidth-20|0}px,${(-g6.y*.5+.5)*innerHeight-r.e.offsetHeight-8|0}px)`)}},U.close=()=>{if(!U.open)return;let e=U.open,t=U.onClose;U.open=null,U.onClose=null,e.classList.add(`hide`),setTimeout(()=>e.remove(),240),P.freeMouse=U.fm0,t?.()},U.panel=(e,t,n=`sheet`)=>{U.close(),document.exitPointerLock?.(),U.fm0=P.freeMouse||!1,P.freeMouse=!0;let r=c6(`<div class="panel on" id="${e}"><div class="${n}" role="dialog" aria-modal="true"><button class="x" aria-label="${H(`Close`,`Kapat`)}">×</button>${t}</div></div>`);return a6(`#panels`).appendChild(r),a6(`.x`,r).onclick=()=>{P.audio?.click?.(),U.close()},r.addEventListener(`click`,e=>{e.target===r&&U.close()}),r.addEventListener(`touchmove`,e=>e.stopPropagation()),U.open=r,r};function y6(e,t,n,r,i={}){if(!e||!e.isConnected)return{};let a=Math.min(e.clientWidth/n,e.clientHeight/r),o=a,s=(e.clientWidth-n*a)/2,c=(e.clientHeight-r*a)/2,l=()=>{t.style.transform=`translate(${s}px,${c}px) scale(${a})`,i.on?.(a)},u=(e,t,n)=>{let r=F(a*e,o*.9,4);s=t-(t-s)*r/a,c=n-(n-c)*r/a,a=r,l()};e.addEventListener(`wheel`,t=>{t.preventDefault();let n=e.getBoundingClientRect();u(Math.exp(-t.deltaY*.0022),t.clientX-n.left,t.clientY-n.top)},{passive:!1});let d=new Map;e.addEventListener(`pointerdown`,e=>{d.set(e.pointerId,[e.clientX,e.clientY])}),e.addEventListener(`pointermove`,t=>{let n=d.get(t.pointerId);if(n){if(d.size===1)s+=t.clientX-n[0],c+=t.clientY-n[1],l();else{let r=[...d.entries()].find(([e])=>e!==t.pointerId)[1],i=e.getBoundingClientRect(),a=Math.hypot(n[0]-r[0],n[1]-r[1]),o=Math.hypot(t.clientX-r[0],t.clientY-r[1]);u(o/a,(t.clientX+r[0])/2-i.left,(t.clientY+r[1])/2-i.top)}d.set(t.pointerId,[t.clientX,t.clientY])}});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,e=>d.delete(e.pointerId));return l(),{center:(t,n,r)=>{a=Math.max(o,r),s=e.clientWidth/2-t*a,c=e.clientHeight/2-n*a,l()}}}var b6=1925,x6=1715,S6=e=>(e+1080)/1760*b6,C6=e=>(e+812)/1568*x6;U.map=(e,t,n)=>{let r=U.panel(`map`,`<div id="mapw"><div id="mapi"><img src="./boards/map.webp?v=4fff3ee0" alt="${H(`Plan of Runway Park`,`Runway Park planı`)}" width="1925" height="1715">${e.map((e,t)=>`<div class="pin ${W.st[e.id]?`k`:``}" style="left:${S6(e.x)}px;top:${C6(e.z)}px"><button data-i="${t}" aria-label="${s6(e.nm)}">${u6(e.ic)}</button></div>`).join(``)}<div id="me" style="left:${S6(t.x)}px;top:${C6(t.z)}px;transform:rotate(${180-t.yaw*57.3}deg)"></div></div></div><div id="mapf"><div><b>${H(`Choose a place`,`Bir yer seçin`)}</b><br><span>${H(`The map is the project plan at 1:1000. Red pins are already in your passport.`,`Harita, projenin 1:1000 planıdır. Kırmızı noktalar pasaportunuzda.`)}</span></div></div>`),i=y6(a6(`#mapw`),a6(`#mapi`),b6,x6,{on:e=>{for(let t of r.querySelectorAll(`.pin`))t.style.scale=F(1/e,.3,3);a6(`#me`).style.scale=F(1/e,.3,3)}});innerWidth<760?i.center(S6(t.x),C6(t.z),.55):i.center(S6(-170),C6(40),a6(`#mapw`).clientWidth/b6);for(let t of r.querySelectorAll(`.pin button`))t.onclick=()=>{let r=e[t.dataset.i];P.audio?.click?.(),a6(`#mapf`).innerHTML=`<div><b>${s6(r.nm)}</b><br><span>${s6(r.ds)}</span></div><button class="go">${H(`Go there`,`Oraya git`)}</button>`,a6(`#mapf .go`).onclick=()=>{U.close(),n(r)}}},U.pass=(e,t)=>{let n=e.filter(e=>W.st[e.id]).length,r=U.panel(`pass`,`<h2>${H(`Park passport`,`Park pasaportu`)}</h2><p>${n===e.length?H(`Every programme of the plan has been used. The park is yours.`,`Plandaki her program kullanıldı. Park sizin.`):H(`${n} of ${e.length} programmes used. Choose one to go there.`,`${e.length} programdan ${n} tanesi kullanıldı. Gitmek için birini seçin.`)}</p><div class="stamps">${e.map((e,t)=>`<button class="stamp" data-i="${t}"><div class="st">${d6(e.ic,W.st[e.id],t+1)}</div><b>${s6(e.nm)}</b><span>${W.best[e.id]?H(`Best`,`En iyi`)+` `+W.best[e.id]:s6(e.ds)}</span></button>`).join(``)}</div>`);for(let n of r.querySelectorAll(`.stamp`))n.onclick=()=>{U.close(),t(e[n.dataset.i])}};var w6=(e,t,n)=>`<div class="row" data-n="${e}">${t.map(([e,t])=>`<button class="opt ${e==n?`s`:``}" data-v="${e}">${t}</button>`).join(``)}</div>`,T6=(e,t)=>e.querySelectorAll(`.row`).forEach(e=>e.querySelectorAll(`.opt`).forEach(n=>n.onclick=()=>{P.audio?.click?.(),e.querySelectorAll(`.opt`).forEach(e=>e.classList.toggle(`s`,e===n)),t(e.dataset.n,n.dataset.v)})),E6=e=>String(Math.floor(e)).padStart(2,`0`)+`:`+String(Math.floor(e%1*60)).padStart(2,`0`);U.hm=E6,U.sky=(e,t)=>{let n=U.panel(`sky`,`<h2>${H(`Time and weather`,`Saat ve hava`)}</h2><p>${H(`The sun follows its real path over Bursa, 40.2° north.`,`Güneş, Bursa’nın (40,2° kuzey) gerçek yolunu izler.`)}</p><h3>${H(`Time`,`Saat`)} <span id="hh">${E6(e.hour)}</span></h3><input id="hr" type="range" min="0" max="23.98" step="0.02" value="${e.hour}" aria-label="${H(`Time`,`Saat`)}">${w6(`speed`,[[0,H(`Hold`,`Durdur`)],[1/60,H(`Normal`,`Normal`)],[.25,H(`Fast`,`Hızlı`)],[1.2,H(`Time lapse`,`Hızlandırılmış`)]],e.speed)}<h3>${H(`Season`,`Mevsim`)}</h3>${w6(`season`,[[0,H(`Spring`,`İlkbahar`)],[1,H(`Summer`,`Yaz`)],[2,H(`Autumn`,`Sonbahar`)],[3,H(`Winter`,`Kış`)]],e.season)}<h3>${H(`Years since planting`,`Dikimden bu yana`)}</h3>${w6(`age`,[[.2,H(`1 year`,`1 yıl`)],[.45,H(`5 years`,`5 yıl`)],[.74,H(`15 years`,`15 yıl`)],[1,H(`30 years, as drawn`,`30 yıl, çizildiği gibi`)]],e.age??1)}<h3>${H(`Weather`,`Hava`)}</h3>${w6(`weather`,[[`clear`,H(`Clear`,`Açık`)],[`cloudy`,H(`Cloudy`,`Bulutlu`)],[`rain`,e.season===3?H(`Snow`,`Kar`):H(`Rain`,`Yağmur`)],[`mist`,H(`Mist`,`Sis`)],[`storm`,H(`Storm`,`Fırtına`)]],e.weather)}`);n.style.background=`rgba(36,39,36,.12)`,n.style.alignItems=`flex-end`,a6(`#hr`,n).oninput=e=>{t(`hour`,+e.target.value),a6(`#hh`,n).textContent=E6(+e.target.value)},T6(n,t)},U.set=(e,t)=>{T6(U.panel(`set`,`<h2>${H(`Settings`,`Ayarlar`)}</h2><div class="cols"><div><h3>${H(`Language`,`Dil`)}</h3>${w6(`lang`,[[`en`,`English`],[`tr`,`Türkçe`]],P.lang)}<h3>${H(`Picture`,`Görüntü`)}</h3>${w6(`tier`,[[0,H(`Low`,`Düşük`)],[1,H(`Medium`,`Orta`)],[2,H(`High`,`Yüksek`)],[3,H(`Ultra`,`Ultra`)]],s2.tier)}<h3>${H(`Sound`,`Ses`)}</h3>${w6(`sound`,[[1,H(`On`,`Açık`)],[0,H(`Off`,`Kapalı`)]],+!!P.audio.on)}<h3>${H(`Music`,`Müzik`)}</h3>${w6(`music`,[[1,H(`On`,`Açık`)],[0,H(`Off`,`Kapalı`)]],+!!P.audio.music)}<h3>${H(`Look speed`,`Bakış hızı`)}</h3>${w6(`sens`,[[.6,H(`Slow`,`Yavaş`)],[1,H(`Normal`,`Normal`)],[1.6,H(`Fast`,`Hızlı`)]],P.sens||1)}<h3>${H(`Visitor`,`Ziyaretçi`)}</h3>${w6(`look`,[0,1,2,3,4].map(e=>[e,e+1]),e.look)}</div><div><h3>${H(`Controls`,`Kontroller`)}</h3><p class="tch">${H(`Left thumb moves, right thumb looks, two fingers zoom. The red button does what it says.`,`Sol başparmak yürütür, sağ başparmak baktırır, iki parmakla yakınlaştırın. Kırmızı düğme üzerinde yazanı yapar.`)}</p><div class="keys">${[[`W A S D`,H(`Walk or ride`,`Yürü, sür`)],[`Shift`,H(`Run, pedal harder`,`Koş, hızlı sür`)],[`Space`,H(`Jump`,`Zıpla`)],[`E`,H(`Use what the label names`,`Etikette yazanı yap`)],[`B`,H(`Bicycle bell, wave`,`Bisiklet zili, el salla`)],[`M`,H(`Plan map`,`Plan haritası`)],[`Tab`,H(`Passport`,`Pasaport`)],[`P`,H(`Turn the park into the drawing`,`Parkı çizime dönüştür`)],[`C`,H(`Photo mode`,`Fotoğraf modu`)],[`T`,H(`Time and weather`,`Saat ve hava`)],[`Wheel`,H(`Camera distance, first person`,`Kamera mesafesi, birinci şahıs`)],[`Esc`,H(`Leave an activity`,`Etkinlikten çık`)]].map(([e,t])=>`<kbd>${e}</kbd><span>${t}</span>`).join(``)}</div><div class="row" style="margin-top:12px"><button class="opt" id="tour">${H(`Play the jury tour`,`Jüri turunu başlat`)}</button></div></div></div>`),t),a6(`#tour`).onclick=()=>{U.close(),U.h.act(`tour`)}},U.info=(e,t,n,r,i)=>{let a=U.panel(`info`,`<h2>${e}</h2><p>${t}</p><dl class="dl">${n.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>${r?`<div style="margin-top:22px"><button class="go">${r}</button></div>`:``}`);a6(`.sheet`,a).style.width=`min(640px,100%)`,r&&(a6(`.go`,a).onclick=()=>{U.close(),i()})},U.board=(e,t)=>{U.close(),document.exitPointerLock?.(),U.fm0=P.freeMouse||!1,P.freeMouse=!0;let n=c6(`<div class="panel on" id="board"><div id="bw"><img alt="${t}" src="./boards/${e}.webp?v=4fff3ee0"></div><button class="x">×</button><div class="cap">${t}</div></div>`);a6(`#panels`).appendChild(n),U.open=n,a6(`.x`,n).onclick=U.close;let r=a6(`img`,n);r.draggable=!1,r.onload=()=>y6(a6(`#bw`),r,r.naturalWidth,r.naturalHeight)};var G={hour:10.2,speed:1/60,season:0,weather:`clear`,cloud:.3,rain:0,fog:0,snow:0,wind:.4,wet:0,pool:.75,thunder:0,flash:0,paused:!1},eb={clear:{cloud:.4,rain:0,fog:0,wind:.35},cloudy:{cloud:.72,rain:0,fog:.15,wind:.55},rain:{cloud:.98,rain:1,fog:.5,wind:.8},mist:{cloud:.5,rain:0,fog:2.6,wind:.12},storm:{cloud:1.05,rain:1.5,fog:.8,wind:1.35}},tb,nb,rb,ib,ab,ob,sb,cb,lb,ub=1e9,db=new M,fb=new pa,pb=[8,22,-9,-22],mb=e=>new pa(e),hb=[[-18,mb(`#0c1732`),mb(`#24365c`),mb(`#000000`),mb(`#8fa6d8`),.1,.16],[-9,mb(`#101f45`),mb(`#33466f`),mb(`#2a1c1a`),mb(`#8fa6d8`),.1,.24],[-5.5,mb(`#152a55`),mb(`#6b6480`),mb(`#7a3a2c`),mb(`#8fa6d8`),.02,.34],[-2.5,mb(`#27457c`),mb(`#cf8e6c`),mb(`#d8602c`),mb(`#ff9a5c`),0,.42],[2,mb(`#47689f`),mb(`#f5a878`),mb(`#ff7a30`),mb(`#ff8a3c`),2.9,.66],[9,mb(`#4a80c0`),mb(`#f6cd9c`),mb(`#ff9a48`),mb(`#ffae62`),4.6,.82],[22,mb(`#3a82cc`),mb(`#dfe2de`),mb(`#b88a56`),mb(`#ffd9a6`),4.8,.95],[60,mb(`#2b7acb`),mb(`#c6deee`),mb(`#5a5448`),mb(`#fff4e2`),4.8,1.08]],gb=p2+`
varying vec3 vD; uniform float uDirect; uniform vec3 uMoon; uniform float uEnv;
float fb(vec2 p){ return cloudN(p); }
void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d); float mu=max(dot(d,uSunDir),0.);
  if(uEnv<.5){
    if(d.y>0.){ // stars + milky band
      if(uNight>.02){ vec3 a=abs(d); vec2 sp=d.xz/(1.+d.y)*92.; vec2 id=floor(sp); float h=hash1(id); vec2 o=vec2(hash1(id+3.1),hash1(id+7.7)); float s=smoothstep(.09,.0,length(fract(sp)-.2-.6*o))*step(.93,h); float tw=.65+.35*sin(uTime*3.+h*90.); c+=s*tw*uNight*(1.-uCloud)*vec3(1.,.96,.88)*1.1*smoothstep(0.,.25,d.y); float bd=smoothstep(.35,0.,abs(dot(d,normalize(vec3(.5,.35,-.6))))); c+=bd*texture2D(uNoise,d.xz*.8).g*vec3(.05,.055,.085)*uNight*(1.-uCloud); }
      c+=smoothstep(.99955,.9997,mu)*uSunCol*9.*(1.-smoothstep(.75,1.,uCloud));
      float m=dot(d,uMoon); if(m>.9995&&uNight>.02){ float q=smoothstep(.9995,.99958,m); c=mix(c,vec3(.95,.95,.88)*(.75+.35*texture2D(uNoise,d.xy*22.).r)*1.6,q*uNight*(1.-uCloud*.8)); } c+=pow(max(m,0.),220.)*.12*uNight;
      vec2 p=d.xz/(d.y+.09); float den=0.; vec2 q=p*.085+uTime*uWindDir*.0011; float n=cloudN(q)*.72+cloudN(q*3.1+.2)*.28; float cov=mix(.80,.26,clamp(uCloud,0.,1.)); den=smoothstep(cov,cov+.20,n)*smoothstep(.0,.16,d.y);
      vec2 l=normalize(uSunDir.xz+1e-4)*.016; float n2=cloudN(q+l)*.72+cloudN((q+l)*3.1+.2)*.28; float lit=clamp(.5+(n-n2)*4.6,0.,1.); 
      vec3 cc=mix(mix(uZen,uHor,.55)*.86,uSunCol*.235+uHor*.62,lit*(1.-.55*smoothstep(.6,1.05,uCloud))); cc+=uGlow*pow(mu,9.)*.9*(1.-den*.6); cc=mix(cc,uHor*.62,smoothstep(.7,1.05,uCloud)*.55*den);
      float ci=smoothstep(.52,.95,texture2D(uNoise,vec2(p.x*.05+p.y*.02,p.y*.012)+uTime*.0002).r)*.30*smoothstep(.05,.3,d.y)*(1.-uCloud*.8); c=mix(c,uSunCol*.16+uHor*.8,ci*.6);
      c=mix(c,cc,den*.94);
    }
  } else if(d.y<0.) c=mix(uHor*.5,vec3(.10,.13,.06)*(uSunCol*max(uSunDir.y,0.)*.5+uHor*.6),smoothstep(0.,-.25,d.y)); else { c=mix(c,vec3(dot(c,vec3(.25,.5,.25))),.42); c=mix(c,uHor*.8,smoothstep(.4,1.05,uCloud)*.6); }
  c=mix(c,vec3(.945,.941,.925),uPlan*(1.-uEnv)); gl_FragColor=vec4(uDirect>.5?mix(grade(c),c,uPlan):c,1.);
  #include <colorspace_fragment>
}`;function _b(e,t,n){tb=e,nb=t,rb=new rh(0xffffff,4),rb.castShadow=s2.tier>0||!0;let r=[1024,2048,4096,4096][s2.tier];rb.shadow.mapSize.set(r,r),rb.shadow.bias=-6e-4,rb.shadow.normalBias=.035,rb.shadow.radius=2.2;let i=rb.shadow.camera;i.near=1,i.far=460,nb.add(rb,rb.target),ib=new hm(0xffffff,6715204,1),nb.add(ib),P.sun=rb,P.hemi=ib;let a={...R,uDirect:{value:+!!P.direct},uMoon:{value:new M(0,1,0)},uEnv:{value:0}},o=e=>{let t=new gc(new Tf(1,32,20),new cp({uniforms:e,side:1,depthWrite:!1,depthTest:!1,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*10.,1.); gl_Position=p.xyww; }`,fragmentShader:gb}));return t.frustumCulled=!1,t.renderOrder=-100,t};ab=o(a),nb.add(ab),P.sky=ab,ob=new ha,sb=o({...a,uEnv:{value:1},uDirect:{value:0},uPlan:{value:0}}),ob.add(sb),cb=new n_(tb)}function vb(e,t,n){let r=40.24*Math.PI/180,i=(pb[t]??8)*Math.PI/180,a=(e-13.05)*15*Math.PI/180,o=Math.asin(Math.sin(r)*Math.sin(i)+Math.cos(r)*Math.cos(i)*Math.cos(a)),s=Math.acos(F((Math.sin(i)-Math.sin(o)*Math.sin(r))/(Math.cos(o)*Math.cos(r)),-1,1));return a>0&&(s=Math.PI*2-s),n.set(Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)),o*180/Math.PI}var yb=[0,1,2,3].map(()=>new pa),bb=99,xb=9;function Sb(e){G.season=e,P.onSeason?.forEach(t=>t(e)),ub=1e9}function Cb(e,t,n){G.paused||(G.hour=(G.hour+e*G.speed)%24);let r=eb[G.weather],i=G.season===3&&r.rain>0,a=.35;G.cloud=I(G.cloud,r.cloud,a,e),G.rain=I(G.rain,i?0:r.rain,a,e),G.snow=I(G.snow,+!!i,a,e),G.fog=I(G.fog,r.fog,a,e),G.wind=I(G.wind,r.wind,a,e),G.wet=F(G.wet+e*(G.rain>.2?.05*G.rain:-.012)),G.pool=F(G.pool+e*(G.rain>.2?.012:G.valve?.02:-4e-4),.12,1);let o=G.season;R.uSpring.value=I(R.uSpring.value,+(o===0),1.5,e),R.uAutumn.value=I(R.uAutumn.value,+(o===2),1.5,e),R.uWinter.value=I(R.uWinter.value,+(o===3),1.5,e);{let t=G.age??1,n=t-R.uAge.value;R.uAge.value=Math.abs(n)<.002?t:R.uAge.value+Math.sign(n)*Math.min(Math.abs(n),e*.22)}G.lay=F((G.lay||0)+e*(G.snow>.3?.07:-.006)),R.uSnow.value=G.lay*+(o===3);let s=vb(G.hour,G.season,R.uSunDir.value),c=R.uSunDir.value;G.el=s;let l=0;for(;l<hb.length-2&&s>hb[l+1][0];)l++;let u=hb[l],d=hb[l+1],f=F((s-u[0])/(d[0]-u[0]));for(let e=0;e<4;e++)yb[e].copy(u[e+1]).lerp(d[e+1],f);let p=c2(u[5],d[5],f),m=c2(u[6],d[6],f),h=F(G.cloud),g=yb[1].r*.3+yb[1].g*.5+yb[1].b*.2,_=l2(.45,1,h);fb.setRGB(g*.62,g*.68,g*.75),yb[0].lerp(fb,_*.92),fb.setRGB(g*.86,g*.9,g*.94),yb[1].lerp(fb,_*.85),yb[2].multiplyScalar(1-_*.9),p*=1-_*.9,m*=1-_*.12,G.weather===`storm`&&Math.random()<e*.12&&(G.flash=1,P.audio?.thunder()),G.flash=Math.max(0,G.flash-e*3.2);let v=G.flash*G.flash*1.6*(Math.sin(R.uTime.value*60)>-.4?1:.3);v>.01&&(yb[1].addScalar(v*.35),m+=v),yb[0].multiplyScalar(1+.25*l2(0,14,s)),yb[1].multiplyScalar(1+.32*l2(0,14,s)),R.uZen.value.set(yb[0].r,yb[0].g,yb[0].b),R.uHor.value.set(yb[1].r,yb[1].g,yb[1].b),R.uGlow.value.set(yb[2].r,yb[2].g,yb[2].b),R.uSunCol.value.set(yb[3].r*p,yb[3].g*p,yb[3].b*p).multiplyScalar(1);let y=l2(1,-7,s);R.uNight.value=y,P.night=y,R.uCloud.value=h,R.uCS.value=l2(3,14,s)*(1-_*.6),R.uWet.value=G.wet,R.uRain.value=G.rain,R.uWind.value=G.wind,R.uPool.value=G.pool,R.uFogD.value=(42e-5+.00125*G.fog+35e-5*l2(12,-2,s))*(1-.55*l2(20,120,n)),R.uSat.value=1.07-_*.16,R.uExpo.value=c2(1.3,2.1,y)*(P.expo||1)*(1+_*.12)*(1+.22*l2(14,3,s)*(1-y));let b=db.copy(c);s<-3?(b.set(-c.x*.6+.2,.75,-c.z*.6+.1).normalize(),rb.color.setRGB(.55,.66,1),rb.intensity=+l2(-3,-9,s)*(1-h*.7)):(rb.color.copy(yb[3]),rb.intensity=p*l2(-1,2.5,s)),ab.material.uniforms.uMoon.value.set(.35,.62,.62).normalize(),ib.color.copy(yb[0]).lerp(yb[1],.55),ib.groundColor.setRGB(.16,.18,.09).multiplyScalar(.4+1.2*F(s/30)),ib.intensity=P.envMap?m*.55:m*2.1;let x=(P.shadowR||[32,42,62,72][s2.tier])*(1+F(n/26,0,6)),S=rb.shadow.camera;Math.abs(S.right-x)>x*.08&&(S.left=S.bottom=-x,S.right=S.top=x,S.updateProjectionMatrix(),rb.shadow.normalBias=.02+x*9e-4);let C=2*S.right/rb.shadow.mapSize.x;b.y<.09&&(b.y=.09,b.normalize()),rb.target.position.copy(t),rb.position.copy(t).addScaledVector(b,230),rb.target.updateMatrixWorld(),rb.updateMatrixWorld();let w=new ri().lookAt(rb.position,t,rb.up),ee=w.clone().invert(),te=t.clone().applyMatrix4(ee);if(te.x=Math.round(te.x/C)*C,te.y=Math.round(te.y/C)*C,te.applyMatrix4(w),rb.target.position.copy(te),rb.position.copy(te).addScaledVector(b,230),ub+=e,G.dirty||Math.abs(s-bb)>5&&ub>.12||Math.abs(s-bb)>1.6&&ub>(s2.tier>1?2:6)||Math.abs(h-xb)>.12&&ub>1.2||ub>1e8){G.dirty=!1,bb=s,xb=h,ub=0;let e=cb.fromScene(ob,0,.1,100);lb?.dispose(),lb=e,nb.environment=e.texture,P.envMap=e.texture}nb.environmentIntensity=R.uEnvI.value=c2(.62,2.1,y)*(1+_*.25)}var wb=class{constructor(e){this.r=e,this.q=new gc(new Cf(2,2)),this.q.frustumCulled=!1,this.sc=new ha,this.sc.add(this.q),this.cam=new Cm,this.lv=s2.tier>1?5:4;let t=(e,t)=>new cp({uniforms:e,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1});this.dn=t({t:{value:null},px:{value:new j},first:{value:0}},`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(24.)); return c; } void main(){ vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625; if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.1,2.6,l); } gl_FragColor=vec4(c,1.); }`),this.up=t({t:{value:null},px:{value:new j},k:{value:1}},`uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) c+=texture2D(t,vUv+vec2(i,j)*px).rgb*float((2-abs(i))*(2-abs(j))); gl_FragColor=vec4(c/16.*k,1.); }`),this.up.blending=2,this.up.transparent=!0,this.ao=t({d:{value:null},px:{value:new j},P:{value:new ri},iP:{value:new ri}},`uniform sampler2D d; uniform vec2 px; uniform mat4 P,iP; vec3 vp(vec2 u){ float z=texture2D(d,u).r; vec4 p=iP*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
      void main(){ float z=texture2D(d,vUv).r; if(z>.99999){ gl_FragColor=vec4(1.); return; } vec3 p=vp(vUv); vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,e=p-vp(vUv-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e)); float R=.9; float rs=R*P[1][1]/-p.z*.5; float an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float o=0.; 
      for(int i=0;i<9;i++){ float t=(float(i)+.5)/9.; float g=an+float(i)*2.39996; vec2 u=vUv+vec2(cos(g),sin(g))*rs*t*vec2(px.x/px.y,1.); vec3 q=vp(u)-p; float l=length(q); o+=max(dot(q/max(l,1e-4),n)-.12,0.)*smoothstep(R*1.6,R*.3,l); } o=1.-clamp(o/9.*2.1,0.,1.); gl_FragColor=vec4(vec3(mix(o,1.,smoothstep(60.,130.,-p.z))),1.); }`),this.bl=t({t:{value:null},d:{value:null},px:{value:new j}},`uniform sampler2D t,d; uniform vec2 px; void main(){ float z=texture2D(d,vUv).r; float s=0.,w=0.; for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){ vec2 u=vUv+(vec2(i,j)+.5)*px; float k=exp(-abs(texture2D(d,u).r-z)*9000.); s+=texture2D(t,u).r*k; w+=k; } gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.); }`),this.fin=t({...R,t:{value:null},b:{value:null},ao:{value:null},useAO:{value:0},asp:{value:1},vig:{value:.26},dip:{value:0},uw:{value:0},px:{value:new j}},p2+`uniform sampler2D t,b,ao; uniform float useAO,asp,vig,dip,uw; uniform vec2 px; void main(){ vec2 u=vUv; vec4 s=texture2D(t,u); vec3 c=s.rgb; vec3 n=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25; c=max(c+clamp(c-n,-.25,.25)*.28*(1.-uPlan),0.); if(useAO>.5){ float a=texture2D(ao,u).r; c*=mix(vec3(1.),vec3(mix(.16,1.,a),mix(.18,1.,a),mix(.24,1.,a)),1.-uPlan); }
      c+=texture2D(b,u).rgb*(.055+.075*uNight)*(1.-uPlan); vec2 q=(vUv-.5)*vec2(min(asp,1.4),1.); float vg=1.-vig*dot(q,q)*1.5*(1.-uPlan); vec3 g=grade(c*vg); 
      float l=dot(g,vec3(.3,.6,.1)); g=mix(g,g*mix(vec3(.94,.99,1.05),vec3(1.035,1.0,.955),smoothstep(.12,.75,l)),.75); g=mix(g,c,uPlan); g+=(hash1(vUv*913.+fract(uTime))-.5)*.030*sqrt(max(g,vec3(.0004)))*(1.-uPlan)*.6; g*=1.-dip; gl_FragColor=vec4(g,1.);
      #include <colorspace_fragment>
      }`),this.size(1,1)}size(e,t){this.w=e,this.h=t,[this.rt,this.a1,this.a2,...this.ch||[]].forEach(e=>e?.dispose());let n={type:ee,depthBuffer:!1};if(this.rt=new ei(e,t,{type:ee,samples:s2.tier>1?4:2}),this.useAO=s2.tier>1,this.useAO){this.rt.depthTexture=new ru(e,t,C);let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.a1=new ei(n,r,{depthBuffer:!1}),this.a2=new ei(n,r,{depthBuffer:!1})}this.ch=[];let r=e,i=t;for(let e=0;e<this.lv;e++)r=Math.max(1,r>>1),i=Math.max(1,i>>1),this.ch.push(new ei(r,i,n))}pass(e,t,n=!0){this.q.material=e,this.r.setRenderTarget(t),this.r.autoClear=n,this.r.render(this.sc,this.cam)}render(e,t,n=null){let r=this.r;r.setRenderTarget(this.rt),r.autoClear=!0,r.render(e,t);let i=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1,this.useAO&&R.uPlan.value<.9&&(this.ao.uniforms.d.value=this.rt.depthTexture,this.ao.uniforms.px.value.set(1/this.w,1/this.h),this.ao.uniforms.P.value.copy(t.projectionMatrix),this.ao.uniforms.iP.value.copy(t.projectionMatrixInverse),this.pass(this.ao,this.a1),this.bl.uniforms.t.value=this.a1.texture,this.bl.uniforms.d.value=this.rt.depthTexture,this.bl.uniforms.px.value.set(2/this.w,2/this.h),this.pass(this.bl,this.a2));let a=this.rt;this.ch.forEach((e,t)=>{let n=this.dn.uniforms;n.t.value=a.texture,n.px.value.set(1/a.width,1/a.height),n.first.value=+(t===0),this.pass(this.dn,e),a=e});for(let e=this.ch.length-1;e>0;e--){let t=this.up.uniforms;t.t.value=this.ch[e].texture,t.px.value.set(1/this.ch[e].width,1/this.ch[e].height),t.k.value=.9,this.pass(this.up,this.ch[e-1],!1)}let o=this.fin.uniforms;o.t.value=this.rt.texture,o.b.value=this.ch[0].texture,o.ao.value=this.a2?.texture||null,o.useAO.value=+!!this.useAO,o.asp.value=this.w/this.h,o.px.value.set(1/this.w,1/this.h),this.pass(this.fin,n),r.autoClear=!0,r.shadowMap.autoUpdate=i,r.setRenderTarget(null)}},Tb={},Eb=e=>{let t=new pa(e);return[t.r,t.g,t.b]},e8=[[`#b3b0a4`],[`#80953f`,`#8a9646`,`#7c8a45`,`#7a8252`],[`#86944c`,`#9d9852`,`#94884c`,`#8c8258`],[`#87865f`,`#8d7c78`,`#87755c`,`#82775c`],[`#a39a5c`,`#b8a565`,`#a98f55`,`#97885e`],[`#90a04c`,`#a5a154`,`#a08c4a`,`#8f8656`],[`#5c7d38`,`#66803a`,`#73753a`,`#6e7148`],[`#6f8b44`,`#7d8f45`,`#94834a`,`#97895c`],[`#d3c4a4`],[`#cdb393`],[`#cfcabc`],[`#a67d57`],[`#9a9b95`],[`#636564`],[`#757674`],[`#a8463f`],[`#4d7fa6`],[`#eeece2`],[`#5a6a58`],[`#5a6a5a`],[`#dcc79c`],[`#7f8a4a`,`#928b4c`,`#957c45`,`#83794f`],[`#d8b85a`],[`#b9b7ad`],[`#7f9257`,`#90945a`,`#90855a`,`#847f60`],[`#ffffff`]],t8=[0,1,2,3].map(e=>e8.map(t=>Eb(t[e]||t[0]))),n8={value:e8.map((e,t)=>new M(...t8[0][t]))};Tb.uCol=n8;var r8=[[7,3,.95,.6],[0,2.1,.95,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.2,.97,1],[2,1.7,.95,.8],[3,2,.86,.8],[4,2.6,.74,.6],[5,2.4,.72,.9],[6,8,.9,.8],[7,2,.93,.8],[7,2.6,.92,.7],[7,1.6,.88,.45],[7,1.6,.88,.45],[7,2,.7,.3],[2,2,.9,.8],[2,3,.9,.8],[8,2.4,.97,.8],[9,2.4,.97,1],[4,.8,.8,.8],[11,3,.85,.6],[1,2.4,.97,1],[7,1.2,.82,.35]];function i8(e){let t=e.height/512,n=document.createElement(`canvas`);n.width=512,n.height=512;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=new Uint8Array(1048576*t);for(let n=0;n<t;n++)r.drawImage(e,0,-n*512),i.set(r.getImageData(0,0,512,512).data,n*512*512*4);let a=new ti(i,512,512,t);return a.format=O,a.wrapS=a.wrapT=l,a.magFilter=h,a.minFilter=_,a.generateMipmaps=!0,a.anisotropy=[2,4,8,16][s2.tier],a.needsUpdate=!0,a}var a8={uTA:{value:null},uTN:{value:null}},o8=`precision highp sampler2DArray; uniform sampler2DArray uTA,uTN;`,s8=[[.112,.146,.036],[.14,.128,.045],[.375,.33,.235],[.6,.435,.28],[.68,.65,.56],[.29,.14,.058],[.38,.385,.355],[.15,.157,.148],[.77,.605,.356],[.147,.108,.038],[.37,.186,.082],[.79,.77,.71]];function c8(e){a8.uTA.value=i8(z.ta),a8.uTN.value=i8(z.tn);let t=new DataView(z.ground),n=t.getUint32(0,!0),r=12,i=new Uint8Array(z.ground),a=e=>{let t=new(e>196605?Uint32Array:Uint16Array)(e);for(let n=0;n<e;n++)t[n]=i[r+n]|i[r+e+n]<<8;return r+=e*2,t},o=e=>{let t=new Uint16Array(e),n=0;for(let a=0;a<e;a++){let o=i[r+a]|i[r+e+a]<<8;t[a]=n=n+(o>>1^-(o&1))&65535}return r+=e*2,t},s={...a8,uCol:n8,uPar:{value:r8.map(e=>new Tr(...e))},uMean:{value:s8.map(e=>new M(...e))}},c=h2(new up({side:0}),{key:`ground`,uniforms:s,vHead:`attribute vec4 aM; attribute float aA; flat varying float vM; varying vec3 vPlan; flat varying float vA;`,vBegin:`vM=aM.x; vPlan=pow(aM.yzw/255.,vec3(2.2)); vA=aA/57.29578;`,vNormal:`objectNormal=vec3(0.,1.,0.);`,fHead:`precision highp sampler2DArray; uniform sampler2DArray uTA,uTN;flat varying float vM; varying vec3 vPlan; flat varying float vA; uniform vec3 uCol[26]; uniform vec4 uPar[26]; uniform vec3 uMean[12]; float steep; vec3 gN; float gR,gAO,gLamp; float gPud;
    vec3 gnd(int m,vec2 w){ vec4 p=uPar[m]; float a=m==11||m==9||m==10?vA:0.; float ca=cos(a),sa=sin(a); vec2 q=vec2(w.x,-w.y); q=mat2(ca,-sa,sa,ca)*q; vec2 uv=q/p.y; int L=int(p.x); vec3 t=texture(uTA,vec3(uv,p.x)).rgb; t*=t; vec3 nn=texture(uTN,vec3(uv,p.x)).rgb; float hh=nn.z;
      vec3 c=uCol[m]*mix(vec3(1.),t/uMean[L],m==0||m==14?.30:m==12||m==13||m==15||m==16?.45:m==25?.22:.92); if(m==25) c*=vPlan*.72; else if(m==10) c*=mix(vec3(1.),clamp(vPlan/vec3(.80,.72,.60),.55,1.2),.8);
      vec4 nz=texture2D(uNoise,w*.0047); vec4 n2=texture2D(uNoise,w*.031);
      bool veg=(m>=1&&m<=7)||m==21||m==24;
      if(veg){ ${s2.tier?`vec3 t2=texture(uTA,vec3(uv*.19+.37,p.x)).rgb; c*=mix(vec3(1.),t2*t2/uMean[L],.35);`:``} float dr=smoothstep(.35,.8,nz.r*.65+n2.g*.35); c*=mix(vec3(.80,.90,.78),vec3(1.22,1.12,.98),dr); if(m==1) c*=.94+.12*step(.5,fract(w.x*.0625+w.y*.004))*(1.-smoothstep(200.,600.,distance(w,uCam.xz))); }
      else { c*=.88+.24*nz.g; c*=.93+.14*n2.r; if(m==12){ float st=smoothstep(.45,.9,texture2D(uNoise,vec2(w.x*.006,w.y*.05)).r); c*=1.-.16*st; float tuft=smoothstep(.68,.86,n2.b*.6+nz.b*.5); c=mix(c,vec3(.10,.13,.045),tuft*.30); } if(m==15) c=mix(c,vec3(.36,.10,.085),.25); }
      gN=vec3((nn.xy*2.-1.)*p.w,1.); gN.xy=mat2(ca,sa,-sa,ca)*gN.xy; gR=p.z; 
      float hd=(m>=8&&m<=17)||m==22||m==23||m==25?1.:0.; gPud=0.; if(uWet>.01){ float pd=smoothstep(.56,.66,texture2D(uNoise,w*.045).g*.6+texture2D(uNoise,w*.011).b*.5-hh*.05); gPud=hd*pd*smoothstep(.25,.9,uWet)*(m==8||m==11?.35:1.); c*=mix(1.,hd>.5?.58:.78,uWet); gR=mix(gR,hd>.5?.42:.85,uWet); gR=mix(gR,.03,gPud); gN.xy*=1.-gPud; c*=1.-.35*gPud; if(uRain>.05&&gPud>.1){ vec2 g=w*5.; vec2 id=floor(g); float r=hash1(id); float ph=fract(uTime*1.5+r); vec2 f=fract(g)-.5; float dd=length(f); gN.xy+=normalize(f+.001)*sin((dd-ph*.5)*50.)*smoothstep(.08,.0,abs(dd-ph*.5))*(1.-ph)*.5*gPud; } }
      if(uSnow>.01){ float sn=smoothstep(.75,.25,texture2D(uNoise,w*.06).r*.6+hh*.25+(1.-uSnow)*.7)*(hd>.5?.55:1.); c=mix(c,vec3(.86,.90,.96),sn*uSnow); gR=mix(gR,.7,sn); }
      return c; }`,fColor:`int mi=int(vM+.5); vec2 wxz=vWPos.xz; vec3 gg=normalize(cross(dFdx(vWPos),dFdy(vWPos))); steep=smoothstep(.75,.45,abs(gg.y)); if(steep>.02&&distance(vWPos,uCam)<160.){ vec2 sw=abs(gg.x)>abs(gg.z)?vec2(vWPos.z,vWPos.y):vec2(vWPos.x,vWPos.y); vec2 cu=sw/vec2(1.2,.34); cu.x+=.5*mod(floor(cu.y),2.); vec2 cf=fract(cu); float jt=smoothstep(.0,.035,cf.x)*smoothstep(1.,.965,cf.x)*smoothstep(0.,.09,cf.y)*smoothstep(1.,.91,cf.y); vec3 st=vec3(.42,.39,.33)*(.78+.44*hash1(floor(cu)))*(.8+.4*texture2D(uNoise,sw*.35).r)*mix(.45,1.,jt); float wl=smoothstep(.22,-.35,vWPos.y-texture2D(uHgt,mapUV(wxz)).r+.42-.46*uPool); st=mix(st,st*vec3(.40,.46,.30),wl*.8); diffuseColor.rgb=mix(gnd(mi,wxz),st,steep); } else diffuseColor.rgb=gnd(mi,wxz); vec4 lm=texture2D(uMapL,mapUV(wxz)); float dc=distance(vWPos,uCam); float far=smoothstep(30.,70.,dc); gAO=1.-lm.r*mix(.34,.62,far)-lm.g*.42; gLamp=lm.b;
      if(dc<4.) diffuseColor.rgb*=1.; `,fNormal:`vec3 wn=inverseTransformDirection(normal,viewMatrix); float nf=1.-smoothstep(30.,110.,distance(vWPos,uCam)); if(wn.y>.5){ normal=normalize((viewMatrix*vec4(normalize(wn+vec3(gN.x,0.,-gN.y)*nf*vec3(1.,1.,1.)),0.)).xyz); }`,fRough:`roughnessFactor=mix(gR,.85,steep);`,fAO:`clamp(gAO,.2,1.)`,sunMul:`mix(1.,1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.72,smoothstep(38.,66.,distance(vWPos.xz,uCam.xz)))`,fEmis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.28)*gLamp*gLamp*uNight*2.6;`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vPlan,uPlan);`});Tb.mat=c;let l=new oa,u=[],d=[],f=[],p=0;for(let e=0;e<n;e++){let e=t.getInt32(r,!0),n=t.getInt32(r+4,!0),s=t.getUint32(r+8,!0),m=t.getUint32(r+12,!0),h=t.getUint32(r+16,!0),g=t.getUint32(r+20,!0);r+=24;let _=o(s),v=o(s),y=o(s),b=new Float32Array(s*3),x=new Uint8Array(s*4),S=new Uint8Array(s),C=z.X0+e*64,w=z.Y0+n*64;for(let e=0;e<s;e++)b[e*3]=C+_[e]/500,b[e*3+1]=y[e]/500-8,b[e*3+2]=-(w+v[e]/500);for(let e=0;e<4;e++){let t=0;for(let n=0;n<s;n++)x[n*4+e]=t=t+i[r++]&255}for(let e=0,t=0;e<s;e++)S[e]=t=t+i[r++]&255;let ee=a(m*3);for(let e=0,t=0;e<ee.length;e++){let n=ee[e];ee[e]=t-n,n||t++}let te=new ps;te.setAttribute(`position`,new Co(b,3)),te.setAttribute(`aM`,new Co(x,4)),te.setAttribute(`aA`,new Co(S,1));let T=new Float32Array(s*3);for(let e=0;e<s;e++){let t=b[e*3],n=b[e*3+2],r=g3(t+.8,n)-g3(t-.8,n),i=g3(t,n+.8)-g3(t,n-.8),a=Math.hypot(r/1.6,1,i/1.6);T[e*3]=-r/1.6/a,T[e*3+1]=1/a,T[e*3+2]=-i/1.6/a}te.setAttribute(`normal`,new Co(T,3)),te.setIndex(new Co(ee,1)),te.computeBoundingSphere();let ne=new gc(te,c);ne.receiveShadow=!0,ne.matrixAutoUpdate=!1,l.add(ne);let E=o(h),re=o(h),D=a(h),ie=o(g);for(let e=0;e<h;e++){let t=C+E[e]/1e3,n=-(w+re[e]/1e3);u.push(t,g3(t,n),n),f.push(+(D[e]===19))}for(let e of ie)d.push(e+p);p+=h}e.add(l),Tb.group=l,z.ground=null;for(let[e,t,n,r,i,a]of z.world.tanks)if(e===`basin`){let e=g3(t,-n)+2.35,o=Math.cos(a),s=Math.sin(a);for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let l=a*(r/2-.3),d=c*(i/2-.3);u.push(t+l*o-d*s,e,-(n+l*s+d*o)),f.push(1)}d.push(p,p+1,p+2,p,p+2,p+3),p+=4}let m=new ps;m.setAttribute(`position`,new Eo(u,3)),m.setAttribute(`aK`,new Eo(f,1)),m.setIndex(d),m.computeBoundingSphere(),Tb.water=h2(new up({color:2902594,roughness:.06,metalness:0,transparent:!0}),{key:`water`,vHead:`attribute float aK; varying float vK;`,vBegin:`vK=aK; transformed.y+=mix(-.60+.46*uPool,-1.35,aK);`,vNormal:`objectNormal=vec3(0.,1.,0.);`,fHead:`varying float vK; vec3 wN(vec2 p,float k){ vec2 a=texture2D(uNoise,p*.11+uTime*uWindDir*.012).rg-.5,b=texture2D(uNoise,p*.27-uTime*uWindDir.yx*.017+.4).gb-.5,c=texture2D(uNoise,p*.9+uTime*.03*uWindDir).br-.5; vec2 n=(a*.6+b*.45+c*.25)*(.12+.22*uWind)*k; return vec3(n.x,1.,n.y); }`,fColor:`float dc=distance(vWPos,uCam); diffuseColor.rgb=mix(mix(vec3(.030,.060,.045),vec3(.075,.105,.070),uPool*.4),vec3(.035,.085,.080),vK); `,fNormal:`vec3 wn2=wN(vWPos.xz+vec2(0.,uTime*.55)*vK,1.-smoothstep(60.,300.,distance(vWPos,uCam))*.8); if(uRain>.03){ for(int i=0;i<2;i++){ vec2 g=vWPos.xz*(3.+float(i)*2.3)+float(i)*7.; vec2 id=floor(g); float r=hash1(id); float ph=fract(uTime*(1.1+r*.5)+r*7.); vec2 f=fract(g)-.5-(vec2(hash1(id+1.3),hash1(id+4.1))-.5)*.5; float dd=length(f); wn2.xz+=normalize(f+.0001)*sin((dd-ph*.45)*46.)*smoothstep(.09,.0,abs(dd-ph*.45))*(1.-ph)*.8*min(uRain,1.); } }
      vec2 fr=vWPos.xz-uFoot.xy; float fd=length(fr); wn2.xz+=normalize(fr+.0001)*sin(fd*9.-uTime*11.)*exp(-fd*.9)*uFoot.z*.55; normal=normalize((viewMatrix*vec4(normalize(wn2),0.)).xyz);`,fEnd:`vec3 V=normalize(uCam-vWPos); vec3 Nw=normalize(wn2); float fz=.03+.97*pow(1.-max(dot(V,Nw),0.),5.); vec3 rd=reflect(-V,Nw); rd.y=abs(rd.y); vec3 sk=skyCol(rd); float tr=smoothstep(.34,.06,rd.y+(texture2D(uNoise,vWPos.xz*.012+rd.xz*.12).r-.5)*.34); sk=mix(sk,uHor*vec3(.13,.19,.10)+uSunCol*.012,tr*.72*(1.-.5*uCloud)); float sp=pow(max(dot(rd,uSunDir),0.),900.)*14.+pow(max(dot(rd,uSunDir),0.),90.)*.35; float sh=cloudShadow(vWPos); vec3 lp=vec3(1.,.6,.25)*texture2D(uMapL,mapUV(vWPos.xz+Nw.xz*14.)).b*uNight*.9; vec3 body=diffuseColor.rgb*(uHor*.9+uSunCol*.22*sh); gl_FragColor.rgb=mix(body,sk,fz)+uSunCol*sp*sh*.6+lp*fz*4.; gl_FragColor.a=mix(mix(.80,.93,vK),1.,fz);`,fPlan:`gl_FragColor=mix(gl_FragColor,vec4(mix(vec3(.407,.604,.625),vec3(.45,.61,.6),vK),1.),uPlan);`});let h=new gc(m,Tb.water);h.renderOrder=2,h.receiveShadow=!0,e.add(h),Tb.waterMesh=h;let g=[],_=[],v=0;for(let[e,t,n,r]of z.world.dashes){let i=Math.hypot(n-e,r-t),a=-(r-t)/i*.06,o=(n-e)/i*.06;for(let[i,s]of[[e+a,t+o],[n+a,r+o],[n-a,r-o],[e-a,t-o]])g.push(i,g3(i,-s)+.012,-s);_.push(v,v+2,v+1,v,v+3,v+2),v+=4}let y=new ps;y.setAttribute(`position`,new Eo(g,3)),y.setAttribute(`normal`,new Eo(new Float32Array(g.length).map((e,t)=>+(t%3==1)),3)),y.setIndex(_);let b=new gc(y,h2(new dp({color:0xe9e6da,side:2,polygonOffset:!0,polygonOffsetFactor:-2}),{key:`dash`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.99,.93),uPlan);`}));b.receiveShadow=!0,e.add(b),u8(e),(P.onSeason||(P.onSeason=[])).push(e=>{Tb.season=e})}function l8(e){let t=Tb.season||0,n=1-Math.exp(-e*1.2);for(let e=0;e<25;e++){let r=t8[t][e],i=n8.value[e];i.x+=(r[0]-i.x)*n,i.y+=(r[1]-i.y)*n,i.z+=(r[2]-i.z)*n}}function u8(e){let t=new ps,n=[],r=[];d2(9);let i=(e,t)=>{let n=0,r=t,i=1;for(let t=0;t<6;t++)n+=i*(1-Math.abs(Math.sin(e*r+t*1.7+Math.sin(e*r*.43+t)*1.3))),r*=2.03,i*=.5;return n/2};for(let e=0;e<=260;e++)for(let t=0;t<=26;t++){let r=e/260*Math.PI*2,a=t/26,o=c2(5200,14500,a),s=Math.sin(r)*o,c=Math.cos(r)*o,l=r>Math.PI?r-Math.PI*2:r,u=Math.exp(-(((l+.12)/.62)**2)),d=.5+.5*Math.sin(r*3+1),f=Math.sin(Math.min(1,a*1.25)*Math.PI/2)**1.7,p=i(r*5.2+a*.35,1)*.62+i(r*13+a*1.2,1.3)*.3+i(r*31-a*2.4,1.7)*.14,m=-40+f*(u*(1900+720*p)*(.72+.28*Math.cos((l+.12)*1.7))+(120+330*d*p))+(i(r*40+a*9,1)-.5)*90*f*u;n.push(s,m,c)}for(let e=0;e<260;e++)for(let t=0;t<26;t++){let n=e*27+t;r.push(n,n+1,n+26+1,n+1,n+26+2,n+26+1)}t.setAttribute(`position`,new Eo(n,3)),t.setIndex(r),t.computeVertexNormals();let a=new gc(t,h2(new dp({side:2}),{key:`far`,fHead:`float gH;`,fColor:`gH=vWPos.y; float n=texture2D(uNoise,vWPos.xz*.00031).r*.6+texture2D(uNoise,vWPos.xz*.0013).g*.4; vec3 fo=mix(vec3(.050,.085,.032),vec3(.10,.125,.05),n); fo=mix(fo,vec3(.17,.10,.035),uAutumn*.5*n); vec3 rk=vec3(.27,.25,.22)*(.7+.6*n); vec3 c=mix(fo,rk,smoothstep(1150.,1750.,gH+n*420.)); float sl=mix(2050.,900.,uWinter)-uSpring*320.+uAutumn*120.+260.*(1.-uSpring)*(1.-uWinter)*(1.-uAutumn); c=mix(c,vec3(.88,.91,.96),smoothstep(sl,sl+260.,gH+n*380.-190.)); diffuseColor.rgb=c;`,sunMul:`1.`,fEnd:``,post:(e,t)=>[e,t.replace(`gl_FragColor.rgb=aerial(gl_FragColor.rgb,vWPos);`,`float fd=1.-exp(-distance(vWPos,uCam)*(.000095+uFogD*.085))*mix(1.,.62,smoothstep(200.,2300.,vWPos.y)); vec3 rr=normalize(vWPos-uCam); gl_FragColor.rgb=mix(gl_FragColor.rgb,skyCol(normalize(vec3(rr.x,max(rr.y,.03)+.02,rr.z))),clamp(fd+smoothstep(.75,1.05,uCloud)*.35,0.,1.));`)],fPlan:`if(uPlan>.02) discard;`}));a.frustumCulled=!1,e.add(a),Tb.far=a;let o=new gc(new wf(1,7e3,64,1),h2(new dp({}),{key:`skirt`,fColor:`if(max(abs(vWPos.x+160.)-924.,abs(vWPos.z)-764.)<0.) discard; vec2 q=vWPos.xz; float n=texture2D(uNoise,q*.0011).r; float n2=texture2D(uNoise,q*.0060).g; vec2 c=floor(q/vec2(150.,110.)); float h=hash1(c+.5); vec3 f=mix(vec3(.13,.20,.07),vec3(.28,.25,.10),h); f=mix(f,vec3(.35,.33,.29),step(.62,n2)*.75*step(.4,n)); diffuseColor.rgb=f*(.7+.6*n2);`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.888,.88,.84),uPlan);`}));o.rotation.x=-Math.PI/2,o.position.y=-.35,o.receiveShadow=!1,e.add(o)}var d8={boards:[],tramp:[],jets:[],swings:[]};function f8(e){let t=0,n=0,r=e.map(({g:e,color:r,mt:i=1,m:a,emis:o=0})=>(e=e.index?e:(()=>{let t=e.clone();return t.setIndex([...Array(e.attributes.position.count).keys()]),t})(),a&&(e=e.clone()).applyMatrix4(a),t+=e.attributes.position.count,n+=e.index.count,{g:e,c:new pa(r),mt:i,emis:o})),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Uint8Array(t*4),s=t>65535?new Uint32Array(n):new Uint16Array(n),c=0,l=0;for(let{g:e,c:t,mt:n}of r){let r=e.attributes.position.count;i.set(e.attributes.position.array,c*3),a.set(e.attributes.normal.array,c*3);for(let e=0;e<r;e++)o[(c+e)*4]=t.getHex(tn)>>16,o[(c+e)*4+1]=t.getHex(tn)>>8&255,o[(c+e)*4+2]=t.getHex(tn)&255,o[(c+e)*4+3]=n;for(let t=0;t<e.index.count;t++)s[l+t]=e.index.array[t]+c;c+=r,l+=e.index.count}let u=new ps;return u.setAttribute(`position`,new Co(i,3)),u.setAttribute(`normal`,new Co(a,3)),u.setAttribute(`aC`,new Co(o,4)),u.setIndex(new Co(s,1)),u}var K=(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=1,c=1)=>new ri().compose(new M(e,t,n),new sr().setFromEuler(new pi(i,r,a,`YXZ`)),new M(o,s,c)),p8=(e,t,n)=>new ou(e,t,n),m8=(e,t,n,r=12,i=!1)=>new cu(e,t,n,r,1,i),h8=e=>({key:`props`+e,uniforms:a8,vHead:`attribute vec4 aC; varying vec4 vC; varying vec3 vOp;`,vBegin:`vC=vec4(pow(aC.rgb/255.,vec3(2.2)),aC.a); vOp=position;`,fHead:o8+`varying vec4 vC; varying vec3 vOp;`,fColor:`int mt=int(vC.a+.5); vec3 pc=vC.rgb; float pr=.75,pm=0.; vec4 pn=texture2D(uNoise,vWPos.xz*.9+vWPos.y*.7); if(mt==1){ float s=texture2D(uNoise,vec2(vWPos.x*.8+vWPos.z*1.1,vWPos.y*3.+vWPos.x*2.4-vWPos.z*1.7)).g; pc*=.72+.55*s; pr=.62; } else if(mt==2){ pr=.42; pm=.55; pc*=.9+.2*pn.r; } else if(mt==3){ vec3 t=texture(uTA,vec3(vWPos.xz*.4+vWPos.y*.4,11.)).rgb; pc*=t*t*1.25; pr=.85; } else if(mt==4){ pr=.9; pc*=.95+.1*pn.g; } else if(mt==7){ pr=.95; } 
    if(uWet>.01&&mt!=4){ pc*=1.-.35*uWet; pr*=1.-.55*uWet; } diffuseColor.rgb=pc;`,fRough:`roughnessFactor=pr;`,fMetal:`metalnessFactor=pm;`,fAO:`(1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.35)`,fEmis:`float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.28)*lp*uNight*.8*smoothstep(6.,0.,vWPos.y); if(mt==6) totalEmissiveRadiance+=vC.rgb*(.05+uNight*7.);`,fEnd:`#ifdef FLAT_SNOW
#endif
if(uSnow>.02){ vec3 wn=inverseTransformDirection(normal,viewMatrix); float sn=smoothstep(.6,.95,wn.y)*uSnow; gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.8,.86,.95)*(uHor*.8+uSunCol*.18),sn*.8); }`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vC.rgb*1.15,uPlan);`}),g8=(e=!1,t={})=>h2(new up({flatShading:e,side:2,...t}),h8(e));function _8(e){P.scene=e,d8.mat=g8(!1),d8.matFlat=g8(!0);{let t=new DataView(z.props),n=t.getUint32(0,!0),r=8,i=new Uint8Array(z.props),a=e=>{let t=new Uint16Array(z.props.slice(r,r+e*2));return r+=e*2,t};d8.props=new oa;for(let e=0;e<n;e++){let e=t.getInt32(r,!0),n=t.getInt32(r+4,!0),o=t.getUint32(r+8,!0),s=t.getUint32(r+12,!0);r+=16;let c=a(o),l=a(o),u=a(o),d=new Float32Array(o*3),f=new Uint8Array(o*4);for(let t=0;t<o;t++){d[t*3]=c[t]/600-16+e*64+z.X0,d[t*3+1]=u[t]/1e3-8,d[t*3+2]=-(l[t]/600-16+n*64+z.Y0);for(let e=0;e<4;e++)f[t*4+e]=i[r+e*o+t]}r+=o*4;let p=new Uint32Array(z.props.slice(r,r+s*4));r+=s*4;let m=new ps;m.setAttribute(`position`,new Co(d,3)),m.setAttribute(`aC`,new Co(f,4)),m.setIndex(new Co(p,1)),m.setAttribute(`normal`,new Co(new Float32Array(o*3).fill(0).map((e,t)=>+(t%3==1)),3)),m.computeBoundingSphere();let h=new gc(m,d8.matFlat);h.castShadow=h.receiveShadow=!0,h.matrixAutoUpdate=!1,d8.props.add(h)}e.add(d8.props),z.props=null}{let t=h2(new up({roughness:.8}),{key:`facade`,uniforms:a8,vHead:`attribute vec3 aF; attribute vec2 aK; varying vec3 vF; flat varying vec2 vK; varying vec3 vON;`,vBegin:`vF=aF; vK=aK; vON=normal;`,fHead:o8+`varying vec3 vF; flat varying vec2 vK; varying vec3 vON; float gR,gM,gGl; vec3 gE;
    vec3 room(vec2 uv,vec2 sz,vec3 V,vec3 N,float seed,out float lit){ vec2 id=floor(uv/sz); vec2 f=fract(uv/sz)*sz; vec3 T=vec3(N.z,0.,-N.x); T=-T; vec3 d=vec3(dot(V,T),V.y,max(-dot(V,N),.05)); float dep=4.6; vec3 t=vec3(((d.x>0.?sz.x:0.)-f.x)/(abs(d.x)<1e-3?1e-3:d.x),((d.y>0.?sz.y:0.)-f.y)/(abs(d.y)<1e-3?1e-3:d.y),dep/d.z); float tm=min(t.x,min(t.y,t.z)); vec3 p=vec3(f,0.)+d*tm; float h=hash1(id+seed*.37); lit=step(.42,h); 
      vec3 c; float sh=1.-.45*p.z/dep; if(tm==t.z){ c=mix(vec3(.62,.58,.50),vec3(.50,.36,.24),step(.6,hash1(id+9.))); c*=step(.12,abs(p.x-sz.x*.5))*.3+.7; float shelf=step(p.y,sz.y*.52)*step(.08,fract(p.x*1.6))*step(.1,fract(p.y*2.6)); vec3 bk=mix(vec3(.5,.2,.14),vec3(.2,.3,.36),hash1(floor(p.xy*vec2(9.,2.6))+id)); c=mix(c,bk,shelf*step(.45,hash1(id+2.))*.8); } else if(tm==t.y){ c=d.y>0.?vec3(.78)+1.6*step(abs(p.x-sz.x*.5),.10)*step(.5,fract(p.z*.5)):vec3(.36,.27,.19); } else c=vec3(.66,.64,.59);
      return c*sh; }`,fColor:`int k=int(vK.x+.5); float sd=vK.y; vec3 c; gR=.85; gM=0.; gE=vec3(0.); gGl=0.; vec3 Vd=normalize(vWPos-uCam); vec3 N0=normalize(vON); vec4 nz=texture2D(uNoise,vWPos.xz*.05+vWPos.y*.05);
      float h1=hash1(vec2(sd,1.)),h2=hash1(vec2(sd,2.));
      if(k==0){ // neighbourhood
        c=h1<.35?vec3(.80,.74,.63):h1<.55?vec3(.82,.80,.76):h1<.7?vec3(.73,.56,.42):h1<.84?vec3(.66,.67,.62):vec3(.78,.64,.46); c*=c*1.05; c*=.86+.25*nz.r; c*=1.-.18*smoothstep(1.2,0.,vF.y);
        float nb=max(1.,floor(vF.z/2.9)); float bw=vF.z/nb; vec2 q=vec2(vF.x/bw,vF.y/3.1); vec2 id=floor(q),f=fract(q); if(vF.z>2.2&&vF.y>0.){ float hh=hash1(id+sd); vec2 a=abs(f-vec2(.5,.52)); float wd=.24; float win=step(a.x,wd)*step(a.y,.24); float fr=step(a.x,wd+.03)*step(a.y,.27)-win; c=mix(c,vec3(.75),fr); float bal=step(.55,hash1(vec2(id.x,sd)))*step(1.,id.y); if(win>.5){ float lt; vec3 r=room(vec2(vF.x,vF.y),vec2(bw,3.1),Vd,N0,sd,lt); float cu=step(.5,hash1(id+4.)); c=mix(vec3(.03,.04,.05),r*.25,.5); gE=mix(r*vec3(1.,.72,.42),vec3(.85,.55,.3)*(.6+.4*f.y),cu)*step(.55,hh)*uNight*1.5; gR=.08; gGl=1.; } if(bal>.5&&f.y<.30&&f.y>.03&&a.x<.42){ c=vec3(.72,.70,.66)*(.55+.45*step(.5,fract(vF.x*7.))); gR=.8; gE=vec3(0.); gGl=0.; } } }
      else if(k==1||k==2){
        float fl=k==1?3.6:9.; vec3 pl=texture(uTA,vec3(vF.xy*.33,11.)).rgb; vec3 plaster=pl*pl*vec3(.98,.97,.94); vec3 wd=texture(uTA,vec3(vF.yx*vec2(.42,.42),10.)).rgb; wd=wd*wd*vec3(1.25,1.18,1.05);
        float nb=max(1.,floor(vF.z/4.8+.5)); float bw=vF.z/nb; float bi=floor(vF.x/bw); float bx=vF.x-bi*bw; float fy=floor(vF.y/fl); float y=vF.y-fy*fl; float r=hash1(vec2(bi+floor(vF.z*3.),sd+fy*7.)); c=plaster;
        if(k==1&&vF.z>1.8){ bool gl=(fy<.5?r<.74:r<.52)&&y>.10&&y<3.05; if(gl){ float mx=bw/max(1.,floor(bw/1.2+.5)); float m=min(mod(vF.x,mx),mx-mod(vF.x,mx)); float edge=min(min(bx,bw-bx),min(y-.10,3.05-y)); if(edge<.07||m<.028){ c=vec3(.055,.052,.045); gR=.4; gM=.6; } else { float lt; vec3 rm=room(vec2(vF.x,vF.y),vec2(bw,fl),Vd,N0,sd,lt); c=vec3(.02,.028,.028)+rm*.10; gE=rm*(uHor*.13*(1.-uNight)+vec3(1.,.70,.40)*uNight*(.25+1.35*lt)); gR=.05; gGl=1.; } }
          else if(r>.84||(fy<.5&&r>.74)){ c=wd; float s=fract(vF.x*7.); c*=.45+.55*smoothstep(.0,.18,s)*smoothstep(1.,.82,s); gR=.75; } }
        if(k==2&&vF.z>1.8){ float s=fract(vF.x*4.2); c=mix(plaster,wd*.95,step(.45,h1)); c*=.62+.38*smoothstep(0.,.14,s)*smoothstep(1.,.86,s); float top=vF.y; if(top>3.9&&top<5.0){ float mx=fract(vF.x/1.4); if(mx>.05){ float lt; vec3 rm=room(vF.xy,vec2(bw,9.),Vd,N0,sd,lt); c=vec3(.03,.04,.04); gE=rm*(uHor*.1*(1.-uNight)+vec3(1.,.72,.42)*uNight*1.2); gR=.06; gGl=1.; } else c=vec3(.05); } else if(top<3.5&&r>.62&&bx>.5&&bx<bw-.5){ c=vec3(.33,.10,.075)*(.8+.2*step(.5,fract(vF.y*2.2))); gR=.6; } }
        if(vF.y<.32){ c=vec3(.42,.41,.38)*pl*pl; gR=.9; } c*=1.-.16*smoothstep(.9,.25,vF.y); }
      else if(k==10){ float r=fract(vF.y*2.6),t=fract(vF.x*4.); c=mix(vec3(.42,.145,.07),vec3(.56,.23,.12),nz.g)*(.55+.45*smoothstep(0.,.3,r))*(.75+.25*sin(t*3.1416)); c*=.8+.4*hash1(floor(vF.xy*vec2(4.,2.6))); gR=.85; }
      else if(k==11){ c=vec3(.80,.79,.76)*(.92+.1*nz.r); if(vF.y<1.) c=vec3(.6); }
      else if(k==12){ vec3 wd=texture(uTA,vec3(vWPos.xz*.42,10.)).rgb; c=wd*wd*1.35; gE=c*vec3(1.,.66,.34)*uNight*.55; }
      else if(k==13){ vec3 g=texture(uTA,vec3(vWPos.xz*.5,2.)).rgb; c=g*g*vec3(1.45,1.45,1.42)*(.85+.3*nz.r); gR=.95; }
      else if(k==14){ c=vec3(.10,.13,.13); gR=.07; gE=vec3(1.,.74,.45)*uNight*.5; gGl=1.; }
      else { vec2 q=vWPos.xz; c=vec3(.012,.02,.045); vec2 g=abs(fract(q*vec2(1.,.62))-.5); c=mix(c,vec3(.35),step(.475,max(g.x,g.y))); gR=.18; gM=.4; }
      if(uWet>.01){ c*=1.-.22*uWet; } if(uSnow>.02&&(k==10||k==13)) c=mix(c,vec3(.86,.9,.96),uSnow*.92*smoothstep(.2,.5,nz.r+uSnow*.3)); diffuseColor.rgb=c;`,fRough:`roughnessFactor=gR;`,fMetal:`metalnessFactor=gM;`,fEmis:`totalEmissiveRadiance+=gE; float lpp=texture2D(uMapL,mapUV(vWPos.xz+N0.xz*1.5)).b; totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.28)*lpp*uNight*1.1*exp(-max(vWPos.y-.3,0.)*.42)*(1.-gGl);`,fEnd:`if(gGl>.5){ vec3 V=normalize(uCam-vWPos); float fz=.04+.96*pow(1.-max(dot(V,N0),0.),5.); vec3 rd=reflect(-V,N0); vec3 sk=skyCol(rd); sk=mix(sk,uHor*vec3(.16,.21,.12),smoothstep(.25,.02,rd.y+(texture2D(uNoise,rd.xz*.7+vWPos.xz*.01).r-.5)*.25)*.75); gl_FragColor.rgb+=sk*fz*.55; }`,fAO:`(.55+.45*smoothstep(-.2,2.4,vF.y))`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.995,.985)*(k==13||k==10?1.:.72),uPlan);`}),n=new DataView(z.build),r=n.getUint32(0,!0),i=8,a=e=>{let t=new Float32Array(z.build.slice(i,i+e*4));return i+=e*4,t};for(let o=0;o<r;o++){i+=8;let r=n.getUint32(i,!0),o=n.getUint32(i+4,!0);i+=8;let s=a(r*3),c=a(r*3),l=new Float32Array(r*3),u=new Float32Array(r*3),d=new Uint8Array(r*2),f=new Int8Array(r*3);for(let e=0;e<r;e++)l[e*3]=s[e],l[e*3+1]=s[e+2*r],l[e*3+2]=-s[e+r],u[e*3]=c[e],u[e*3+1]=c[e+r],u[e*3+2]=c[e+2*r];let p=new Uint8Array(z.build,i,r*2);i+=r*2;let m=new Int8Array(z.build,i,r*3);i+=r*3;for(let e=0;e<r;e++)d[e*2]=p[e],d[e*2+1]=p[e+r],f[e*3]=m[e],f[e*3+1]=m[e+2*r],f[e*3+2]=-m[e+r];i+=(4-r*5%4)%4;let h=new Uint32Array(z.build.slice(i,i+o*4));i+=o*4;let g=new ps;g.setAttribute(`position`,new Co(l,3)),g.setAttribute(`normal`,new Co(f,3,!0)),g.setAttribute(`aF`,new Co(u,3)),g.setAttribute(`aK`,new Co(d,2)),g.setIndex(new Co(h,1)),g.computeBoundingSphere();let _=new gc(g,t);_.castShadow=_.receiveShadow=!0,_.matrixAutoUpdate=!1,_.customDepthMaterial=v8,e.add(_)}z.build=null}b8(e)}var v8=g2({key:`fac`,vBegin:``},{side:0}),y8={};function b8(e){let t=z.world,n=[],r=(e,t,r,i)=>n.push({g:e,color:t,mt:r,m:i}),i=([e,t,n,r,i])=>({x:e,z:-t,a:n,b:r,r:i}),a=(e,t)=>B(e,t);t.stalls.map(i).forEach((e,t)=>{let n=a(e.x,e.z),i=K(e.x,n,e.z,e.r),o=(e,t,n,...a)=>r(e,t,n,i.clone().multiply(K(...a))),s=Math.max(e.a,2.2),c=Math.max(e.b,1.4);o(p8(s*.92,.06,c*.7),`#c79a6a`,1,0,.86,0),o(p8(s*.9,.8,.04),`#8f5f3d`,1,0,.44,c*.33),o(p8(s*.9,.8,.04),`#8f5f3d`,1,0,.44,-c*.33);for(let e of[-1,1])for(let t of[-1,1])o(m8(.03,.03,2.4,6),`#3a3c38`,2,e*s*.46,1.2,t*c*.46);for(let e=0;e<8;e++)for(let n of[-1,1])o(p8(s/8,.03,c*.62),e%2?`#f1ece0`:[`#b9493f`,`#4d7b53`,`#c98a2e`,`#3f6b8a`][t%4],4,(e+.5)/8*s-s/2,2.5,n*c*.28,0,n*.32);let l=[[`#e8823c`,.055],[`#5d2447`,.045],[`#d9b13b`,.05],[`#7aa03c`,.05],[`#c43b34`,.045],[`#7d4a2a`,.035]],u=d2(t+3);for(let e=0;e<6;e++){let n=l[(e+t)%6],r=(e%3-1)*s*.29,i=(e<3?-1:1)*c*.17;o(p8(s*.26,.09,c*.3),`#a97a4c`,1,r,.93,i);for(let e=0;e<16;e++)o(new Sf(n[1],1),n[0],0,r+(u()-.5)*s*.2,1+u()*.05,i+(u()-.5)*c*.24)}C3(e.x,e.z,s/2,c*.36,-e.r,n-1,n+.95)}),t.parasols.forEach(([e,t],n)=>{let i=-t,o=a(e,i);r(m8(.03,.03,2.6,6),`#d8d2c4`,2,K(e,o+1.3,i)),r(new lu(1.65,.55,8,1,!0),n%2?`#efe7d6`:`#c4574c`,4,K(e,o+2.45,i)),r(m8(.28,.3,.08,12),`#555`,3,K(e,o+.04,i))});for(let[e,n,i]of t.lights){let t=-n,o=a(e,t);i===0?(r(p8(.12,.55,.12),`#3b3d39`,2,K(e,o+.27,t)),r(p8(.13,.09,.13),`#ffca80`,6,K(e,o+.5,t))):i===1?r(p8(.34,.04,.16),`#ffd9a0`,6,K(e,o+.03,t)):r(p8(.3,.06,.3),`#ffd9a0`,6,K(e,o+2.9,t))}for(let e of t.tanks){let[t,n,i,o,s,c]=e,l=-i,u=a(n,l);if(t===`tank`){let e=(o+s)/4;r(m8(e,e,4,40),`#b9c3c0`,2,K(n,u+2,l)),r(m8(e*.97,e+.15,.5,40),`#dfe5df`,0,K(n,u+4.2,l));for(let t=0;t<14;t++){let i=t/14*6.283;r(p8(.12,4,.3),`#8fa3a3`,2,K(n+Math.cos(i)*(e+.06),u+2,l+Math.sin(i)*(e+.06),-i+Math.PI/2))}}}for(let e of t.play.map(i)){let t=a(e.x,e.z);if(e.b>.8){let n=Math.max(1,e.a*.85);r(m8(n+.16,n+.22,.16,28),`#c98a4a`,1,K(e.x,t+.08,e.z)),r(m8(n,n,.18,28),`#2f3a46`,7,K(e.x,t+.09,e.z)),d8.tramp.push({x:e.x,z:e.z,r:n,y:t+.18})}else{r(p8(e.a,.16,.22),`#c08a55`,1,K(e.x,t+.42,e.z,e.r));for(let n of[-1,1])r(p8(.16,.4,.3),`#8a5c38`,1,K(e.x+Math.cos(e.r)*n*e.a*.4,t+.2,e.z-Math.sin(e.r)*n*e.a*.4,e.r));C3(e.x,e.z,e.a/2,.14,-e.r,t-1,t+.5)}}{let e=-228.6,t=a(e,-67);y8.swing={x:e,z:-67,h:t};for(let n of[-2.6,2.6])for(let i of[-1,1])r(m8(.07,.09,3.1,8),`#b17d4e`,1,K(e+n,t+1.48,-67+i*.7,0,i*.42));r(m8(.07,.07,5.6,8),`#b17d4e`,1,K(e,t+2.92,-67,0,0,Math.PI/2));let n=d2(4);for(let e=0;e<9;e++){let i=e*.7,o=-239.79999999999998+e*.76,s=-66.7+Math.sin(i)*1.3,c=.2+n()*.35;r(m8(.24,.27,c,10),`#b98a5a`,1,K(+o,a(o,s)+c/2,s)),C3(o,s,.22,.22,0,t-1,a(o,s)+c)}}{let e=t.labels.find(e=>e[0]===`Games lawn`),n=e[1]+1.5,i=-(e[2]-.5);y8.lawn={x:n,z:i};for(let e of[-1,1]){let t=n+e*19,a=i,o=g3(t,a);for(let e of[-1.6,1.6])r(p8(.09,1.7,.09),`#eee8da`,0,K(t,o+.85,a+e));r(p8(.09,.09,3.29),`#eee8da`,0,K(t,o+1.7,a));for(let n of[-1.6,1.6])r(p8(1.05,.05,.05),`#cfc8b8`,0,K(t+e*.5,o+.04,a+n));for(let n=0;n<9;n++)r(p8(.012,1.95,.012),`#f7f4ec`,4,K(t+e*.5,o+.84,a-1.6+n*.4,0,0,e*.56));for(let n=0;n<6;n++)r(p8(.012,.012,3.2),`#f7f4ec`,4,K(t+e*(.05+n*.19),o+1.66-n*.32,a))}}y8.easel=[[-58.5,-45.2],[-54.5,-45.2],[-62.5,-45.2]].map(([e,t])=>{let n=a(e,t);for(let[i,a]of[[-.28,.12],[.28,.12],[0,-.42]])r(m8(.018,.022,1.75,5),`#a97747`,1,K(e+i,n+.85,t+a,0,a>0?-.12:.22));return r(p8(.95,.72,.03),`#f4efe2`,5,K(e,n+1.25,t+.13,0,-.12)),{x:e,z:t,h:n}});{let e=t.theatre.stage,n=e[0],i=-e[1],o=a(n,i)+.45;y8.stage={x:n,z:i,h:o};let s=K(n-4.2,o,i-1.2,.5),c=(e,t,n,...i)=>r(e,t,n,s.clone().multiply(K(...i)));{let e=new sd;e.moveTo(-.76,-.3),e.lineTo(.76,-.3),e.lineTo(.76,.42),e.bezierCurveTo(.76,.95,.22,.85,.16,1.3),e.bezierCurveTo(.12,1.72,-.3,1.82,-.56,1.74),e.quadraticCurveTo(-.76,1.68,-.76,1.4),e.closePath();let t=t=>{let n=new yf(e,{depth:t,bevelEnabled:!1,curveSegments:10});return n.rotateX(-Math.PI/2),n};c(t(.05),`#1b1917`,2,0,.6,0),c(t(.27),`#1f1c1a`,2,0,.65,-.22),c(t(.012),`#b98d3e`,2,0,.925,-.23,0,0,0,.95,1,.95);{let e=s.clone().multiply(K(-.76,.945,-.22)).multiply(K(0,0,0,0,0,.62)).multiply(K(.76,0,0));r(t(.03),`#1b1917`,2,e)}c(m8(.012,.012,.66,6),`#b98d3e`,2,.52,1.22,-.62,0,0,.16);for(let[e,t]of[[-.62,.16],[.62,.16],[-.38,-1.45]])c(m8(.055,.035,.6,10),`#1b1917`,2,e,.3,t),c(m8(.03,.03,.05,8),`#b98d3e`,2,e,.03,t);c(p8(.3,.42,.03),`#1b1917`,2,0,.34,.02),c(p8(1.36,.03,.15),`#f6f2e8`,5,0,.685,.2);for(let e=0;e<24;e++)[2,6].includes(e%7)||c(p8(.026,.03,.09),`#111`,0,-.65+e*.055,.702,.165);c(p8(.72,.26,.015),`#f1ede1`,5,0,1.08,-.05,0,-.25)}c(m8(.18,.18,.06,14),`#7a4a30`,4,0,.48,.75),c(m8(.03,.05,.46,8),`#222`,2,0,.23,.75),y8.piano={x:n-4.2,z:i-1.2,h:o,ry:.5},C3(n-4.2-.33,i-1.2-.61,.8,.95,-.5,o-1,o+1.2);for(let e of[-1,1])r(p8(.6,1.7,.5),`#22221f`,0,K(n+e*8.1,o+.85,i+2.2)),r(m8(.2,.2,.04,18),`#0f0f0f`,7,K(n+e*8.1,o+1.2,i+2.47,0,Math.PI/2)),r(m8(.2,.2,.04,18),`#0f0f0f`,7,K(n+e*8.1,o+.6,i+2.47,0,Math.PI/2))}if([`plan`,`campus`,`sections`,`rooms`,`courts`,`junctions`,`gates`,`before`].forEach((t,r)=>{let i=-532.2+r*5;S8(e,n,t,i,-134.7,0)}),S8(e,n,`plan`,353.5,-69.5,0),t.windsock){let[n,i]=t.windsock,o=-i,s=a(n,o);r(m8(.05,.07,6,8),`#e9e5da`,2,K(n,s+3,o)),y8.sock={x:n,z:o,h:s+5.9};let c=new cu(.42,.2,2.4,14,8,!0);c.rotateZ(Math.PI/2),c.translate(1.2,0,0);let l=new gc(c,h2(new dp({side:2}),{key:`sock`,vBegin:`float sx=position.x/2.4; transformed.y+=sin(uTime*7.-sx*5.)*.13*sx*(.4+uWind)-sx*sx*1.3*max(0.,.7-uWind); vSx=sx;`,vHead:`varying float vSx;`,fHead:`varying float vSx;`,fColor:`diffuseColor.rgb=mix(vec3(.62,.09,.06),vec3(.9,.88,.82),step(.5,fract(vSx*2.5)));`,fPlan:``}));l.position.set(n,s+5.9,o),l.castShadow=!0,e.add(l),d8.sock=l}y8.valves=[[t.valve[0],-t.valve[1]],[208,243.5]].map(([t,n])=>{let i=a(t,n);r(m8(.22,.28,.9,12),`#52642c`,2,K(t,i+.45,n));let o=new gc(f8([{g:new Ef(.36,.035,8,24),color:`#c0463b`,mt:2},...[0,1,2].map(e=>({g:p8(.7,.035,.035),color:`#c0463b`,mt:2,m:K(0,0,0,0,0,e*Math.PI/3)}))]),d8.mat);return o.position.set(t,i+1.05,n),o.rotation.x=-Math.PI/2.6,o.castShadow=!0,e.add(o),{x:t,z:n,h:i,m:o}});let o=new gc(f8(n),d8.mat);o.castShadow=o.receiveShadow=!0,e.add(o);for(let t of[-1.1,1.1]){let n=new gc(f8([{g:p8(.5,.05,.2),color:`#2f3a46`,mt:7,m:K(0,-2.4,0)},...[-.22,.22].map(e=>({g:m8(.012,.012,2.4,4),color:`#777`,mt:2,m:K(e,-1.2,0)}))]),d8.mat);n.castShadow=!0,n.position.set(y8.swing.x+t,y8.swing.h+2.9,y8.swing.z),e.add(n),d8.swings.push({m:n,a:.1,v:0,busy:!1})}d8.rills=[[-227,51.5,-226.2,43],[-221.7,48.8,-221.2,41.4],[-216.2,48,-215.4,38.6]],w8(e)}var x8=new pm;function S8(e,t,n,r,i,a){let o=B(r,i),s=1.9,c=s*1.414,l=K(r,o,i,a),u=(e,n,r,...i)=>t.push({g:e,color:n,mt:r,m:l.clone().multiply(K(...i))});for(let e of[-1,1])u(p8(.07,2.75,.07),`#3a3c38`,2,e*1.4033,1.37,0);u(p8(2.7866,2,.05),`#d9b184`,1,0,1.62,-.03);let d=h2(new dp({color:0xf2f1ec}),{key:`board`,fEmis:`totalEmissiveRadiance+=diffuseColor.rgb*(uNight*.55);`,fPlan:``}),f=new gc(new Cf(c,s),d);f.position.set(r+Math.sin(a)*.012,o+1.62,i+Math.cos(a)*.012),f.rotation.y=a,f.receiveShadow=!0,e.add(f),d8.boards.push({n,x:r,z:i,m:f,loaded:!1,ry:a}),C3(r,i,c/2,.08,-a,o-1,o+2.7)}function C8(e){for(let t of d8.boards)!t.loaded&&Math.hypot(t.x-e.x,t.z-e.z)<110&&(t.loaded=!0,x8.load(`./boards/`+t.n+`.webp?v=4fff3ee0`,e=>{e.colorSpace=tn,e.anisotropy=8,t.m.material.color.set(0xffffff),t.m.material.map=e,t.m.material.needsUpdate=!0}))}function w8(e){let t=z.world.buildings.filter(e=>e.n),[n,r]=v2(1024,1280);r.fillStyle=`#fff`,r.font=`600 44px "Helvetica Neue",Helvetica,Arial,sans-serif`,r.textBaseline=`middle`;let i={};t.forEach((e,t)=>{let n=t%2,a=t>>1;r.fillText(e.n,n*512+6,a*64+34),i[e.n]=[n,a,Math.min(500,r.measureText(e.n).width+12)]});let a=new nu(n);a.anisotropy=8;let o=[],s=[],c=[],l=[],u=0;for(let e of t){let[t,n,r,a,d]=e.o,[f,p,m]=i[e.n],h=m/64*.62;for(let r of[1,-1]){let i=-Math.sin(d)*r,g=Math.cos(d)*r,_=a/2+(e.k===1&&e.a>120?.9:.42),v=t+i*_,y=n+g*_,b=-g,x=i,S=g3(t,-n)+e.h+.42;for(let[e,t]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])o.push(v+b*e*h*1,S+t*.62,-(y+x*e*h*1)),s.push((f*512+(e+.5)*m)/1024,1-(p*64+(1-t)*64)/1280),c.push(i,0,-g);l.push(u,u+1,u+2,u,u+2,u+3),u+=4}}let d=new ps;d.setAttribute(`position`,new Eo(o,3)),d.setAttribute(`uv`,new Eo(s,2)),d.setAttribute(`normal`,new Eo(c,3)),d.setIndex(l);let f=new gc(d,h2(new dp({color:3485738,alphaMap:a,alphaTest:.4}),{key:`sign`,fEmis:`totalEmissiveRadiance+=vec3(1.,.72,.4)*uNight*1.4;`,fPlan:`if(uPlan>.5) discard;`}));f.castShadow=!1,e.add(f)}var T8={},E8=Math.PI*2;function ex(){let[e,t]=v2(1024,512),n=d2(21),r=(e,n)=>{t.save(),t.beginPath(),t.rect(e%4*256+1,(e>>2)*256+1,254,254),t.clip(),t.translate(e%4*256+128,(e>>2)*256+128),n(),t.restore()},i=(e,n,r,i,a,o)=>{t.save(),t.translate(e,n),t.rotate(a),t.fillStyle=`rgb(${o*.97|0},${o|0},${o*.82|0})`,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(r*.45,-i,r,0),t.quadraticCurveTo(r*.45,i,0,0),t.fill(),t.strokeStyle=`rgba(0,0,0,.16)`,t.lineWidth=1,t.beginPath(),t.moveTo(0,0),t.lineTo(r*.9,0),t.stroke(),t.restore()},a=(e,r,a,o)=>{t.strokeStyle=`rgb(92,74,54)`;for(let e=0;e<9;e++){t.lineWidth=3;let e=n()*E8;t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(e)*r*.8,Math.sin(e)*r*.8),t.stroke()}for(let t=0;t<e;t++){let s=t/e,c=n()*E8,l=Math.sqrt(n())*r*(1-.12*s);i(Math.cos(c)*l,Math.sin(c)*l,a*(.7+n()*.6),o*(.7+n()*.6),c+(n()-.5)*2.4,95+130*s+n()*28)}};r(0,()=>a(330,104,30,10)),r(1,()=>a(150,106,34,12)),r(2,()=>{for(let e=0;e<46;e++){let r=n()*E8,i=Math.sqrt(n())*84,a=Math.cos(r)*i,o=Math.sin(r)*i,s=88+e/46*120;for(let e=0;e<30;e++){let e=n()*E8,r=24+n()*20;t.strokeStyle=`rgb(${s*.9+n()*20|0},${s+n()*24|0},${s*.72|0})`,t.lineWidth=2.1,t.beginPath(),t.moveTo(a,o),t.lineTo(a+Math.cos(e)*r,o+Math.sin(e)*r),t.stroke()}}}),r(3,()=>{a(50,92,22,8);for(let e=0;e<210;e++){let e=n()*E8,r=Math.sqrt(n())*108,i=Math.cos(e)*r,a=Math.sin(e)*r,o=7+n()*5,s=205+n()*50;for(let e=0;e<5;e++)t.fillStyle=`rgb(255,${s*.8|0},${s*.92|0})`,t.beginPath(),t.arc(i+Math.cos(e*1.256)*o*.6,a+Math.sin(e*1.256)*o*.6,o*.55,0,E8),t.fill();t.fillStyle=`rgb(244,170,176)`,t.beginPath(),t.arc(i,a,1.7,0,E8),t.fill()}}),r(4,()=>{for(let e=0;e<26;e++){let e=n()*E8,r=Math.sqrt(n())*88,i=Math.cos(e)*r,a=Math.sin(e)*r;t.strokeStyle=`rgb(150,165,110)`,t.lineWidth=2,t.beginPath(),t.moveTo(0,40),t.lineTo(i,a),t.stroke();for(let e=0;e<26;e++){let e=n()*E8,r=Math.sqrt(n())*17;t.fillStyle=n()<.8?`rgb(250,${246-n()*14|0},${226-n()*30|0})`:`rgb(222,214,170)`,t.beginPath(),t.arc(i+Math.cos(e)*r,a+Math.sin(e)*r*.75,3.6,0,E8),t.fill()}}});let o=(e,r,i)=>{for(let a=0;a<3;a++)for(let o=0;o<r;o++){let s=o/r*E8+a*.4,c=(108-a*32)*(.86+n()*.2);t.fillStyle=e[(o+a)%e.length],t.beginPath(),t.ellipse(Math.cos(s)*c*.55,Math.sin(s)*c*.55,c*.46,i*(1-a*.15),s,0,E8),t.fill()}};r(5,()=>{o([`#b2527f`,`#c86a96`,`#9c4370`,`#d98bb0`],26,9),t.fillStyle=`#8a3a62`,t.beginPath(),t.arc(0,0,18,0,E8),t.fill()}),r(6,()=>{o([`#8f86c8`,`#a79fdb`,`#7c74b8`,`#b9b2e6`],15,17);for(let e=0;e<60;e++){let e=n()*E8,r=Math.sqrt(n())*26;t.fillStyle=n()<.5?`#ece6f6`:`#cfc6ec`,t.beginPath(),t.arc(Math.cos(e)*r,Math.sin(e)*r,4,0,E8),t.fill()}}),r(7,()=>{for(let e=0;e<520;e++){let e=n(),r=118-e*236,i=Math.sin(Math.min(1,e*1.15)*Math.PI)*26+3,a=200+n()*50;t.strokeStyle=`rgba(${a|0},${a*.92|0},${a*.72|0},.9)`,t.lineWidth=2,t.beginPath(),t.moveTo((n()-.5)*i*.4,r),t.lineTo((n()-.5)*i*2,r-14-n()*12),t.stroke()}});let s=t.getImageData(0,0,e.width,e.height),c=s.data;for(let t=0;t<c.length;t+=4)if(c[t+3]<8){let n=[[130,140,105],[140,150,112],[110,122,80],[240,185,210],[235,232,205],[180,85,128],[150,142,205],[215,198,155]][(((t/4|0)/e.width|0)>=256?4:0)+(t/4%e.width/256|0)];c[t]=n[0],c[t+1]=n[1],c[t+2]=n[2]}t.putImageData(s,0,0);let l=new yc(new Uint8Array(s.data.buffer),e.width,e.height,O);return l.flipY=!1,l.colorSpace=tn,l.magFilter=h,l.minFilter=_,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var tx=class{constructor(){this.p=[],this.n=[],this.u=[],this.t=[],this.i=[]}v(e,t,n,r,i,a,o,s,c,l,u,d){return this.p.push(e,t,n),this.n.push(r,i,a),this.u.push(o,s),this.t.push(c,l,u,d),this.p.length/3-1}tube(e,t,n,r,i=5,a=0,o=0,s=.8){let c=t.clone().sub(e).normalize(),l=(Math.abs(c.y)>.9?new M(1,0,0):new M(0,1,0)).cross(c).normalize(),u=c.clone().cross(l),d=this.p.length/3;for(let c=0;c<=i;c++){let d=c/i*E8,f=Math.cos(d),p=Math.sin(d),m=l.x*f+u.x*p,h=l.y*f+u.y*p,g=l.z*f+u.z*p;this.v(e.x+m*n,e.y+h*n,e.z+g*n,m,h,g,c/i,0,0,a,s,.5),this.v(t.x+m*r,t.y+h*r,t.z+g*r,m,h,g,c/i,1,0,o,s,.5)}for(let e=0;e<i;e++){let t=d+e*2;this.i.push(t,t+2,t+1,t+1,t+2,t+3)}}card(e,t,n,r,i,a,o,s,c,l=1,u=1,d=!1){let f=t.clone().normalize(),p=(Math.abs(f.y)>.95?new M(1,0,0):new M(0,1,0)).cross(f).normalize(),m=f.clone().cross(p),h=Math.cos(c),g=Math.sin(c),_=p.clone().multiplyScalar(h).addScaledVector(m,g).multiplyScalar(n/2),v=m.clone().multiplyScalar(h).addScaledVector(p,-g).multiplyScalar(n/2*u),y=r%4/4,b=(r>>2)/2,x=this.p.length/3,S=.004;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.v(e.x+_.x*t+v.x*n,e.y+_.y*t+v.y*n,e.z+_.z*t+v.z*n,i.x,i.y,i.z,y+(t<0?S:.246),b+(n>0?S:.496),l,s,a,o);this.i.push(x,x+1,x+2,x,x+2,x+3)}blade(e,t,n,r,i,a,o,s=1){let c=Math.cos(n),l=Math.sin(n),u=-l*i,d=c*i,f=this.p.length/3;for(let n=0;n<3;n++){let i=n/2,f=a*i*i,p=1-i*.9;this.v(e+c*f+u*p,r*i,t+l*f+d*p,c*.3,1,l*.3,0,i,2,i,s*(.45+.55*i),o),this.v(e+c*f-u*p,r*i,t+l*f-d*p,c*.3,1,l*.3,0,i,2,i,s*(.45+.55*i),o)}this.i.push(f,f+1,f+2,f+1,f+3,f+2,f+2,f+3,f+4,f+3,f+5,f+4)}geo(){let e=new ih;return e.setAttribute(`position`,new Eo(this.p,3)),e.setAttribute(`normal`,new Eo(this.n,3)),e.setAttribute(`uv`,new Eo(this.u,2)),e.setAttribute(`aT`,new Eo(this.t,4)),e.setIndex(this.i),e}},nx=(e,t,n)=>new M(e,t,n);function rx(e,t,n,r,i,a,o,s,c=1){let l=t.map(e=>e.r*e.r),u=l.reduce((e,t)=>e+t,0);for(let d=0;d<r;d++){let f=(d+.5)/r*u,p=0;for(;f>l[p];)f-=l[p++];let m=t[p],h=1-2*o(),g=o()*E8,_=Math.sqrt(1-h*h),v=nx(_*Math.cos(g),h*c,_*Math.sin(g)),y=m.r*(.72+.3*o()),b=nx(m.x+v.x*y,m.y+v.y*y*(m.sy||1),m.z+v.z*y),x=b.clone().sub(n),S=v.clone().multiplyScalar(.55).add(x.clone().normalize().multiplyScalar(.75)).add(nx(0,.28,0)).normalize(),C=F(.3+.55*F(x.length()/m.R)+.28*(b.y-n.y)/m.R,.22,1),w=v.clone().add(nx((o()-.5)*1.1,(o()-.5)*1.1,(o()-.5)*1.1));e.card(b,w,i*(.8+.45*o()),a[o()*a.length|0],S,C,o(),s,o()*E8)}}function ix(e,t,n){let r=new tx,i=d2(t),a=[[330,105,30],[420,120,30]][+(e===0)][n],o=[[.17,.3,.56],[.155,.27,.5]][+(e===0)][n];if(e===0){let e=1.16,t=nx((i()-.5)*.1,0,(i()-.5)*.1),s=nx(0,-.03,0),c=.031;for(let e=1;e<=4;e++){let a=nx(t.x*e*e/9+(i()-.5)*.02,.696*e/4,t.z*e*e/9+(i()-.5)*.02);r.tube(s,a,c,c*.86,n?5:8,0,.02*e),s=a,c*=.86}let l=[];for(let t=0;t<11;t++){let a=t/10*E8,o=t===10?0:.3+.06*i(),u={x:Math.cos(a)*o+s.x,y:e*(.835+.05*i())+(t===10?.055:0),z:Math.sin(a)*o+s.z,r:t===10?.24:.165+.03*i(),sy:.56,R:.42};if(l.push(u),n<2){let e=nx(c2(s.x,u.x,.55),c2(s.y,u.y,.45),c2(s.z,u.z,.55));r.tube(s,e,c*.6,c*.36,4,.06,.1,.6),r.tube(e,nx(u.x,u.y-.03,u.z),c*.36,c*.12,3,.1,.16,.55)}}rx(r,l,nx(s.x,e*.78,s.z),a,o,[2],i,.16,1)}else{let t=[null,{H:1.22,tr:.34,N:10,s:.3,r:.22,rr:.27,sy:.92},{H:1.12,tr:.3,N:11,s:.33,r:.21,rr:.29,sy:.85},{H:1.36,tr:.36,N:10,s:.26,r:.21,rr:.23,sy:1.15},{H:.98,tr:.2,N:9,s:.3,r:.2,rr:.27,sy:.8},{H:1.75,tr:.32,N:11,s:.22,r:.19,rr:.17,sy:1.6}][e],s=t.H*.64,c=t.H*.36,l=e===4?3:1,u=[];for(let e=0;e<t.N;e++){let n=1-2*((e+.5)/t.N),r=e*2.39996+i(),a=Math.sqrt(Math.max(0,1-n*n));u.push({x:Math.cos(r)*a*t.rr*(.85+.3*i()),y:s+n*(c-t.r*.75),z:Math.sin(r)*a*t.rr*(.85+.3*i()),r:t.r*(.82+.36*i()),sy:.92,R:.5})}for(let e=0;e<l;e++){let a=l>1?e*2.1:0,o=l>1?Math.cos(a)*.025:0,s=l>1?Math.sin(a)*.025:0,c=nx(o,-.03,s),d=l>1?.014:.026,f=nx(o*5+(i()-.5)*.05,t.H*t.tr,s*5+(i()-.5)*.05),p=c.clone().lerp(f,.5).add(nx((i()-.5)*.03,0,(i()-.5)*.03));r.tube(c,p,d*1.25,d,n?5:8,0,.02),r.tube(p,f,d,d*.8,n?5:8,.02,.05),n<2&&u.forEach((t,a)=>{if(a%l!==e)return;let o=nx(t.x,t.y,t.z),s=f.clone().lerp(o,.5).add(nx((i()-.5)*.05,.05,(i()-.5)*.05));if(r.tube(f,s,d*.55,d*.34,4,.05,.12,.6),r.tube(s,o,d*.34,d*.1,3,.12,.2,.55),n===0)for(let e=0;e<3;e++){let t=o.clone().add(nx((i()-.5)*.22,(i()-.3)*.2,(i()-.5)*.22));r.tube(s.clone().lerp(o,.5+e*.15),t,d*.15,d*.04,3,.16,.24,.6)}})}rx(r,u,nx(0,s-.04,0),a,o*(e===4?.86:1),e===4?[3,1,3]:[0,0,1],i,.22)}return r.geo()}function ax(e,t){let n=new tx,r=d2(e),i=[];for(let e=0;e<6;e++){let t=e*1.2,a=e?.2:0;i.push({x:Math.cos(t)*a,y:.34+r()*.14+(e?0:.1),z:Math.sin(t)*a,r:.2+r()*.06,sy:.9,R:.46}),n.tube(nx(0,-.02,0),nx(Math.cos(t)*a,.36,Math.sin(t)*a),.018,.006,3,0,.1,.5)}return rx(n,i,nx(0,.26,0),t,.3,[0,1],r,.1),n.geo()}function ox(e){let t=new tx,n=d2(100+e),r=[0,0,0,0,.55,.62,.6,.85,.55][e],i=[0,0,0,0,40,22,26,38,26][e];for(let a=0;a<i;a++){let i=n()*E8,a=n()*.16;t.blade(Math.cos(i)*a,Math.sin(i)*a,i+(n()-.5),r*(.6+.5*n())*(e===7?.8:1),.013+.008*n(),.18+.25*n(),e===4?.15:e===7?.55:.3+n()*.2)}let a=[0,0,0,0,0,9,9,13,14][e],o=[0,0,0,0,0,4,6,7,5][e],s=[0,0,0,0,0,.27,.12,.34,.11][e];for(let i=0;i<a;i++){let c=i*2.4,l=.05+.3*Math.sqrt(i/a),u=r*(.95+.5*n()),d=Math.cos(c)*l,f=Math.sin(c)*l;t.tube(nx(d*.3,0,f*.3),nx(d,u,f),.006,.004,3,0,1,.8),e===7?(t.card(nx(d*1.08,u+.1,f*1.08),nx(Math.cos(c+1.3),.1,Math.sin(c+1.3)),s,7,nx(0,1,0),1,n(),1,0,3),t.card(nx(d*1.08,u+.1,f*1.08),nx(Math.cos(c+2.9),.1,Math.sin(c+2.9)),s,7,nx(0,1,0),1,n(),1,0,3)):(t.card(nx(d,u+.01,f),nx(Math.cos(c)*.35,1,Math.sin(c)*.35),s,o,nx(0,1,0),1,n(),1,n()*6,3),e!==5&&t.card(nx(d,u,f),nx(Math.cos(c),.25,Math.sin(c)),s*.9,o,nx(0,1,0),.9,n(),1,0,3))}return t.geo()}var sx={vHead:`attribute vec4 aT; attribute vec4 iP; attribute vec4 iR; varying vec4 vT; varying vec2 vUv2; varying vec4 vI; varying vec3 vCr;`,vNormal:`float cR=cos(iR.x),sR=sin(iR.x); objectNormal=vec3(cR*objectNormal.x+sR*objectNormal.z,objectNormal.y,-sR*objectNormal.x+cR*objectNormal.z);`,vNormalD:`float cR=cos(iR.x),sR=sin(iR.x);`,vBegin:`vT=aT; vUv2=uv; vI=iR; float gr=iP.w*(1.-smoothstep(.0,.92,uPlan)); if(uAge<.999&&abs(iP.x)<600.&&abs(iP.z)<425.){ float ag=clamp(uAge+(iR.y-.5)*.22*(1.-uAge),.05,1.); gr*=iP.w>2.?ag:min(1.,.18+ag*1.3); } vec3 q=position*vec3(1.,iR.z,1.)*gr; q=vec3(cR*q.x+sR*q.z,q.y,-sR*q.x+cR*q.z); vec3 wp0=iP.xyz; float ga=texture2D(uNoise,wp0.xz*.0055-uTime*uWindDir*.022).r; float sw=aT.y*uWind*(.35+1.5*ga*ga); vec2 off=uWindDir*sw*(iP.w>2.?iP.w*.16:.55)*(.55+.45*sin(uTime*(1.4+iR.y)+iR.y*40.+q.y*.4)); off+=vec2(sin(uTime*4.3+q.x*3.+iR.y*9.),cos(uTime*3.7+q.z*3.))*sw*(iP.w>2.?.10:.06); q.xz+=off*(iP.w>2.?1.:q.y); vCr=q/max(iP.w,.01); transformed=wp0+q;`},cx=e=>({fHead:`uniform sampler2D uAt; varying vec4 vT; varying vec2 vUv2; varying vec4 vI; varying vec3 vCr; float gK;`,fColor:`gK=vT.x; vec4 tx=vec4(1.); vec3 col; float sp=floor(vI.w+.01); float rr=vI.y;
    if(gK<.5){ float nt=distance(vWPos,uCam); if(nt<1.8&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(.8,1.8,nt)) discard; float n=texture2D(uNoise,vec2(vCr.y*3.,vUv2.x)).r; col=sp<.5&&${e?`true`:`false`}?mix(vec3(.13,.075,.05),vec3(.30,.17,.11),n):mix(vec3(.09,.075,.06),vec3(.23,.20,.165),n); diffuseColor.a=1.; }
    else { float nd=distance(vWPos,uCam); if(nd<3.&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(1.3,3.,nd)) discard; // leaves dissolve in front of the lens
      if(gK<1.5||gK>2.5){ tx=texture2D(uAt,vUv2); }
      ${e?`
      if(sp>.5){ float keep=1.-uWinter*.93-uAutumn*.18; if(vT.w>keep) discard; }
      vec3 g0=sp<.5?mix(vec3(.10,.17,.045),vec3(.17,.25,.065),rr):sp<2.5||sp>4.5?mix(mix(vec3(.14,.24,.045),vec3(.23,.33,.07),rr),vec3(.27,.37,.09),uSpring*.6):sp<3.5?vec3(.21,.29,.09):mix(vec3(.21,.33,.07),vec3(.30,.38,.09),rr);
      vec3 au=sp<.5?g0:sp<3.5&&sp>2.5?mix(vec3(.50,.09,.05),vec3(.60,.22,.05),vT.w):mix(mix(vec3(.62,.38,.07),vec3(.58,.21,.045),rr),vec3(.30,.30,.07),step(.62,fract(rr*7.))*.6);
      col=mix(g0,au,uAutumn*.88); 
      if(sp>2.5&&sp<4.5){ float isB=step(.75,vUv2.x)*step(vUv2.y,.5); if(uSpring>.01&&isB>.5){ if(sp>3.5||rr<.42) tx.rgb=vec3(dot(tx.rgb,vec3(.25,.5,.25)))*vec3(1.,.99,.95); col=mix(col,vec3(.98,.93,.97),uSpring); } else if(isB>.5) { tx.rgb=vec3(dot(tx.rgb,vec3(.3))); col*=1.5; } }`:`
      if(gK>1.5&&gK<2.5){ vec3 a=mix(vec3(.12,.20,.045),vec3(.30,.33,.10),vT.w*1.3); a=mix(a,vec3(.42,.33,.13),uAutumn*.6+uWinter*.75); col=a*(.35+.9*vUv2.y); }
      else if(gK>2.5){ float fl=1.-uWinter*.9; if(vT.w>fl+.1) discard; col=mix(vec3(1.),vec3(.55,.40,.25),uAutumn*.55+uWinter*.7); if(vUv2.x>.75) col=mix(col,vec3(1.05,.95,.78),.5); }
      else { col=sp<.5?vec3(.12,.21,.05):sp<1.5?vec3(.16,.24,.06):sp<2.5?vec3(.24,.30,.10):vec3(.18,.27,.09); col*=.85+.4*rr; col=mix(col,vec3(.45,.20,.07),uAutumn*.55*step(.4,rr)); if(uWinter>.5&&vT.w>.45) discard; if(uSpring>.01&&sp<1.5&&vT.w>.42){ tx.rgb=mix(tx.rgb,vec3(1.),.6*uSpring); col=mix(col,vec3(.95,.93,.88),uSpring); } }`}
      col*=mix(vec3(1.),tx.rgb*1.75,gK>1.5&&gK<2.5?0.:1.)*(.28+.88*vT.z);
      if(uSnow>.02) col=mix(col,vec3(.82,.88,.95),uSnow*smoothstep(.55,1.,vT.z)*.75);
      diffuseColor.a=tx.a; }
    diffuseColor.rgb=col;`});function lx(e,t,n){let r={...sx,...cx(e),uniforms:{uAt:t},key:n,fNormal:`vec3 vn=vNormal; if(gK>.5) normal=normalize(vn);`,fAO:`(gK>.5?.45+.55*vT.z:.55+.45*vT.z)`,sunMul:`(gK>.5?.55+.45*vT.z:1.)`,fRough:`roughnessFactor=gK<.5?.95:.68;`,fEnd:`if(gK>.5){ vec3 Vv=normalize(uCam-vWPos); float bk=pow(max(dot(-Vv,uSunDir),0.),2.5); gl_FragColor.rgb+=diffuseColor.rgb*uSunCol*vec3(1.05,1.05,.45)*(bk*.30+.035)*vT.z*(1.-uCloud*.6)*step(0.,uSunDir.y); } float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.6,.26)*lp*uNight*1.7*exp(-max(vWPos.y-uCam.y+2.,0.)*.12);`,fPlan:``},i=h2(new dp({side:2,alphaTest:.42,alphaToCoverage:s2.tier>0&&!P.direct}),r);return i.userData.o=r,i}var ux=(e,t)=>g2({...sx,key:t,uniforms:{uAt:e},dHead:`uniform sampler2D uAt; varying vec4 vT; varying vec2 vUv2; varying vec4 vI;`,dFrag:`if(vT.x>.5&&(vT.x<1.5||vT.x>2.5)&&texture2D(uAt,vUv2).a<.45) discard; if(vI.w>.5&&vT.x>.5&&vT.w>1.-uWinter*.93-uAutumn*.18) discard;`}),dx=class{constructor(e,t,n,r,i,a){this.g=t,this.a=new bc(new Float32Array(i*4),4).setUsage(cn),this.b=new bc(new Float32Array(i*4),4).setUsage(cn),t.setAttribute(`iP`,this.a),t.setAttribute(`iR`,this.b),this.max=i,this.n=0,this.m=new gc(t,n),this.m.frustumCulled=!1,this.m.castShadow=a,this.m.receiveShadow=!0,r&&(this.m.customDepthMaterial=r),e.add(this.m)}add(e){if(this.n>=this.max)return;let t=this.n++*4,n=this.a.array,r=this.b.array;n[t]=e.x,n[t+1]=e.y,n[t+2]=e.z,n[t+3]=e.sc,r[t]=e.r,r[t+1]=e.q,r[t+2]=e.hs,r[t+3]=e.s}flush(){this.g.instanceCount=this.n,this.m.visible=this.n>0,this.a.clearUpdateRanges?.(),this.a.addUpdateRange?.(0,this.n*4),this.b.clearUpdateRanges?.(),this.b.addUpdateRange?.(0,this.n*4),this.a.needsUpdate=this.b.needsUpdate=!0}};function fx(e){let t={value:ex()};T8.at=t;let n=d2(8),r=lx(!0,t,`tree`),i=ux(t,`tree`),a=lx(!1,t,`plant`),o=ux(t,`plant`);T8.TM=r,T8.arch=[[0,3],[0,14],[1,5],[2,6],[3,7],[4,8],[5,9]].map(([t,n])=>[0,1,2].map(a=>new dx(e,ix(t,n,a),r,i,a===0?260:a===1?1200:3300,a<2)));for(let e of z.trees){let t=n();e.q=t,e.r=n()*E8,e.sc=e.d*.98,e.hs=.92+n()*.2;let r=e.s===0?t<.5?0:1:e.s===3?5:e.s===4?t<.5?4:5:e.s===5&&t<.22?6:2+(t*3|0);e.a=r,e.s===4&&r===5&&(e.s=4),r===6&&(e.sc*=.7),e.s===0&&(e.hs=1+n()*.12)}T8.pl=[0,1,2,3].map(t=>new dx(e,ax(40+t,s2.tier>1?74:44),a,o,900,s2.tier>0)).concat([4,5,6,7,8].map(t=>new dx(e,ox(t),a,o,1700,s2.tier>1)));for(let e of z.plants)e.q=n(),e.r=n()*E8,e.sc=e.s<4?Math.max(.7,e.d*.95):F(e.d*.95,.55,1.4),e.hs=e.s<4?.85+n()*.5:.8+n()*.5;T8.cells=new Map;for(let e of z.plants){let t=Math.floor(e.x/24)*1009+Math.floor(e.z/24);(T8.cells.get(t)||T8.cells.set(t,[]).get(t)).push(e)}_x(e),vx(e),T8.last=new M(1e9,0,0),T8.acc=9}var px=new al,mx=new ri,hx=new rs;function gx(e,t){T8.acc+=e;let n=t.position;if(T8.acc<(P.fastCam?.06:.14))return;T8.acc=0,mx.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),px.setFromProjectionMatrix(mx);let r=[.55,.75,1,1.35][s2.tier]*(P.lodK||1),i=34*r,a=120*r,o=P.sun?P.sun.shadow.camera.right*1.15:60,s=P.focus?.x||n.x,c=P.focus?.z||n.z,l=[520,800,2600,4e3][s2.tier]*(n.y>60?2:1),u=R.uPlan.value>.93;for(let e of T8.arch)for(let t of e)t.n=0;if(!u)for(let e of z.trees){let t=e.x-n.x,r=e.z-n.z,u=n.y-e.y-e.sc*.6,d=Math.sqrt(t*t+r*r+u*u);if(d>l)continue;let f=Math.abs(e.x-s)<o&&Math.abs(e.z-c)<o;!f&&(hx.center.set(e.x,e.y+e.sc*.6,e.z),hx.radius=e.sc*.95,!px.intersectsSphere(hx))||T8.arch[e.a][d<i?0:d<a||f&&d<a*1.6?1:2].add(e)}for(let e of T8.arch)for(let t of e)t.flush();for(let e of T8.pl)e.n=0;let d=[34,48,78,110][s2.tier]*(P.lodK||1),f=d*1.9;if(!u&&n.y<90){let e=Math.ceil(f/24),t=Math.floor(n.x/24),r=Math.floor(n.z/24);for(let i=-e;i<=e;i++)for(let a=-e;a<=e;a++){let e=T8.cells.get((t+i)*1009+r+a);if(e)for(let t of e){let e=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);e>(t.s<4?f:d)||(hx.center.set(t.x,t.y+.4,t.z),hx.radius=t.sc*1.2,e>14&&!px.intersectsSphere(hx))||T8.pl[t.s].add(t)}}}for(let e of T8.pl)e.flush();T8.grass.visible=T8.flowers.visible=n.y<40&&!u}function _x(e){let t=[16e3,42e3,13e4,23e4][s2.tier],n=[13,19,32,42][s2.tier],r=d2(3);T8.R0=n;let i=new ih,a=[],o=[],s=s2.tier>1?3:2;for(let e=0;e<=s;e++){let t=e/s;e===s?a.push(0,t,0):a.push(-1+t*.35,t,0,1-t*.35,t,0)}for(let e=0;e<s;e++){let t=e*2;e===s-1?o.push(t,t+1,t+2):o.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`position`,new Eo(a,3)),i.setAttribute(`normal`,new Eo(a.map((e,t)=>+(t%3==1)),3)),i.setIndex(o);let c=new Float32Array(t*4);for(let e=0;e<t;e++)c[e*4]=r()*2*n,c[e*4+1]=r()*2*n,c[e*4+2]=r(),c[e*4+3]=r();i.setAttribute(`iO`,new bc(c,4)),i.instanceCount=t;let l=`attribute vec4 iO; varying vec3 vG; varying float vY; uniform float uR; uniform vec3 uCol[26];`,u=`vec2 c0=uCam.xz; vec2 pw=mod(iO.xy-c0+uR,2.*uR)-uR+c0; vec2 mu_=mapUV(pw); vec4 mp=texture2D(uMapN,mu_); int mi=int(mp.r*255.+.5); float dd=length(pw-c0)/uR; bool ok=((mi>=1&&mi<=7)||mi==21||mi==24)&&mu_.x>0.&&mu_.x<1.&&mu_.y>0.&&mu_.y<1.; float ed=mp.g*4.25;`,d={key:`grass`,uniforms:{uR:{value:n},uCol:{value:null}},vHead:l,vBegin:`${u} float fade=1.-smoothstep(.62,1.,dd+iO.z*.25); float H=mi==1?.075:mi==7?1.05:mi==21?.24:mi==24?.40:mi==6?.38:mi==4?.36:mi==5?.46:mi==3?.34:.34; float n_=texture2D(uNoise,pw*.021).g; H*=.55+.9*iO.w; H*=.65+.8*n_; if(mi==1) H=min(H,.13); if(mi==21&&iO.z>.45) ok=false; H*=smoothstep(.0,.6,ed+.12)*(1.-uWinter*.35); float s=ok?fade:0.; s*=1.-smoothstep(0.,.3,uPlan); 
      float an=iO.z*43.98; float ca=cos(an),sa=sin(an); float t=position.y; float W=(mi==1?.0065:.0085)*(1.+dd*2.6)*(mi==7?1.5:1.); vec3 q=vec3(position.x*W,t*H,0.); float ln=(.25+.55*iO.w)*H; float ga=texture2D(uNoise,pw*.0075-uTime*uWindDir*.03).r; vec2 wd=uWindDir*uWind*(ga*ga*1.7+.1)*(.75+.25*sin(uTime*3.+iO.z*30.)); q=vec3(ca*q.x,q.y,sa*q.x); vec2 bend=(vec2(-sa,ca)*ln+wd*H*1.1)*t*t; vec2 fv=pw-uFoot.xy; float fd=length(fv); bend+=fv/max(fd,.05)*smoothstep(.75,.0,fd)*.34*t; q.xz+=bend; q.y*=1.-.32*clamp(length(bend)/max(H,.05),0.,1.)-.55*smoothstep(.55,.05,fd); q*=s;
      float gh=texture2D(uHgt,mu_).r; transformed=vec3(pw.x,gh-.01,pw.y)+q; vY=t; vec3 cc=uCol[mi]; if(mi==3) cc=uCol[2]*mix(1.,.9,iO.w); cc*=.62+.75*iO.w; cc=mix(cc,cc*vec3(1.35,1.2,.7),step(.8,fract(iO.z*7.))*(mi==1?.25:.8)); cc*=mix(vec3(.80,.90,.78),vec3(1.22,1.12,.98),smoothstep(.35,.8,texture2D(uNoise,pw*.0047).r*.65+texture2D(uNoise,pw*.031).g*.35)); if(uSnow>.02) cc=mix(cc,vec3(.75,.8,.86),uSnow*.6); vG=cc; if(!ok) transformed=vec3(0.,-50.,0.);`,fHead:`varying vec3 vG; varying float vY;`,fColor:`diffuseColor.rgb=vG*mix(.50,1.32,vY);`,fNormal:`normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`,fRough:`roughnessFactor=.8;`,fAO:`((1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.34)*(.6+.4*vY))`,fEnd:`vec3 Vv=normalize(uCam-vWPos); float bk=pow(max(dot(-Vv,uSunDir),0.),3.); gl_FragColor.rgb+=diffuseColor.rgb*uSunCol*bk*.28*vY*step(0.,uSunDir.y)*(1.-uCloud*.6)*(1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.7); float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.62,.28)*lp*lp*uNight*2.4;`,fPlan:``};T8.grassO=d;let f=new gc(i,h2(new dp({side:2}),d));f.frustumCulled=!1,f.receiveShadow=!0,e.add(f),T8.grass=f;let p=[900,2400,7500,13e3][s2.tier],m=n*1.25,h=new ih,g=new Float32Array(p*4);for(let e=0;e<p;e++)g[e*4]=r()*2*m,g[e*4+1]=r()*2*m,g[e*4+2]=r(),g[e*4+3]=r();let _=new tx;_.card(nx(0,1,0),nx(.25,1,.1),1,0,nx(0,1,0),1,0,1,0,3),_.card(nx(0,.98,0),nx(.2,.35,1),.9,0,nx(0,1,0),1,0,1,0,3);let v=_.p.length/3;_.v(-.04,0,0,0,1,0,0,0,0,0,1,0),_.v(.04,0,0,0,1,0,0,0,0,0,1,0),_.v(0,1,0,0,1,0,0,1,0,1,1,0),_.i.push(v,v+1,v+2);let y=_.geo();for(let e of[`position`,`normal`,`uv`,`aT`])h.setAttribute(e,y.attributes[e]);h.setIndex(y.index),h.setAttribute(`iO`,new bc(g,4)),h.instanceCount=p;let b={key:`flower`,uniforms:{uR:{value:m},uCol:{value:null},uAt:T8.at},vHead:l+`attribute vec4 aT; varying vec2 vU; varying float vK; varying vec3 vTi;`,vBegin:`${u} float fade=1.-smoothstep(.7,1.,dd); float r=iO.z; float cell=-1.; float sz=.05,H=.4; vTi=vec3(1.); if(mi==3&&r<.95){ cell=r<.62?5.:r<.80?6.:4.; sz=cell==4.?.16:.052; H=.42; } else if(mi==4&&r<.5){ cell=r<.28?6.:4.; sz=cell==4.?.14:.05; H=.40; if(r<.12){ vTi=vec3(1.9,1.35,.12); cell=6.; sz=.035; H=.28; } } else if(mi==5&&r<.30){ cell=7.; sz=.20; H=.62; } else if(mi==2&&r<.13){ cell=r<.06?4.:5.; sz=.05; H=.34; } else if(mi==1&&r<.05){ cell=6.; vTi=vec3(1.5,1.6,1.3); sz=.028; H=.075; } else if(mi==6&&r<.10){ cell=4.; sz=.10; H=.42; }
      float bloom=mi==3?uSpring*.55+(1.-uSpring)*(1.-uAutumn*.35):uSpring*.8+(1.-uSpring)*(1.-uAutumn*.5); bloom*=1.-uWinter; float s=(ok&&cell>=0.&&ed>.25&&iO.w<bloom+.02)?fade:0.; s*=1.-smoothstep(0.,.3,uPlan); H*=.75+.6*iO.w; float ga=texture2D(uNoise,pw*.0075-uTime*uWindDir*.03).r; vec2 wd=uWindDir*uWind*(ga*ga*1.7+.1)*H*.9+vec2(sin(uTime*2.6+iO.z*50.),cos(uTime*2.2+iO.w*50.))*.012; vec3 q; float an=iO.w*50.; if(aT.x<.5){ q=vec3(position.x*.05,position.y*H,0.); q.xz+=wd*position.y*position.y; } else { vec3 l=(position-vec3(0.,1.,0.))*sz; if(cell==7.) l=vec3(l.x*.5,(position.z>.3||position.z<-.3?0.:0.)+(uv.y<.5&&uv.y>.25?-1.:1.)*sz*.5,l.z); l=vec3(cos(an)*l.x+sin(an)*l.z,l.y,-sin(an)*l.x+cos(an)*l.z); q=l+vec3(wd.x,H,wd.y); } vec2 fv=pw-uFoot.xy; float fd=length(fv); q.xz+=fv/max(fd,.05)*smoothstep(.75,0.,fd)*.3*q.y; q.y*=1.-.5*smoothstep(.55,.05,fd); q*=s; vU=vec2(uv.x+mod(max(cell,0.),4.)*.25,uv.y+floor(max(cell,0.)/4.)*.5); vK=aT.x; transformed=vec3(pw.x,texture2D(uHgt,mu_).r,pw.y)+q; vG=vec3(0.); vY=position.y; if(s<=0.) transformed=vec3(0.,-50.,0.);`,fHead:`uniform sampler2D uAt; varying vec2 vU; varying float vK; varying vec3 vTi;`,fColor:`if(vK<.5) diffuseColor=vec4(.13,.20,.05,1.); else { vec4 t=texture2D(uAt,vU); diffuseColor=vec4(t.rgb*vTi*1.05,t.a); }`,fNormal:`normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`,fEnd:`float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.62,.28)*lp*lp*uNight*1.4;`,fPlan:``},x=new gc(h,h2(new dp({side:2,alphaTest:.4}),b));x.frustumCulled=!1,x.receiveShadow=!0,e.add(x),T8.flowers=x,T8.flO=b}function vx(e){let[t,n]=v2(512,256),r=d2(6),i=(e,t,i,a,o,s)=>{n.save(),n.translate(e+128,128),n.beginPath();for(let e=0;e<=160;e++){let r=e/160*E8,i=108+Math.abs(Math.sin(r*t/2+.3))*14-7+Math.sin(r*23)*2;n.lineTo(Math.cos(r)*i,Math.sin(r)*i)}n.closePath(),n.fillStyle=a,n.fill(),n.strokeStyle=o,n.lineWidth=s,n.stroke(),n.lineWidth=s*.8;for(let e=0;e<i;e++){let t=e/i*E8+r()*.2;n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(Math.cos(t+.1)*50,Math.sin(t+.1)*50,Math.cos(t)*(70+r()*30),Math.sin(t)*(70+r()*30)),n.stroke()}n.restore()};i(0,9,11,`#afbc91`,`#6c7153`,3),i(256,14,18,`#b6c39e`,`#59684f`,3);let a=new nu(t);a.anisotropy=4;let o=z.trees.slice(0,z.nSheet),s=z.plants,c=o.length+s.length,l=new ih;l.setAttribute(`position`,new Eo([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),l.setAttribute(`uv`,new Eo([0,0,1,0,1,1,0,1],2)),l.setIndex([0,2,1,0,3,2]);let u=new Float32Array(c*4),d=new Float32Array(c*4),f=[`#86966e`,`#939e6d`,`#a6ae7d`,`#83935e`,`#93a06f`,`#eee0b8`,`#cdc49b`,`#a6ae7d`,`#a1768a`].map(e=>{let t=new pa(e);return[t.r,t.g,t.b]});s.forEach((e,t)=>{u.set([e.x,e.y+.3,e.z,e.d*.5],t*4),d.set([...f[e.s],e.s>3?2:0],t*4)}),o.forEach((e,t)=>{t+=s.length,u.set([e.x,e.y+1.2,e.z,e.d*.55],t*4),d.set([1,1,1,+(e.s===0)],t*4)}),l.setAttribute(`iP`,new bc(u,4)),l.setAttribute(`iC`,new bc(d,4)),l.instanceCount=c;let p=new gc(l,new cp({uniforms:{...R,t:{value:a}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 iP,iC; varying vec2 u; varying vec4 c; uniform float uPlan; void main(){ u=uv; c=iC; float a=iP.x*7.; vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xz; float s=iP.w*smoothstep(.35,.95,uPlan); gl_Position=projectionMatrix*viewMatrix*vec4(iP.x+p.x*s,iP.y,iP.z+p.y*s,1.); }`,fragmentShader:`uniform sampler2D t; uniform float uPlan; varying vec2 u; varying vec4 c; void main(){ vec4 q=texture2D(t,vec2(u.x*.5+(c.a>.5&&c.a<1.5?.5:0.),u.y)); if(c.r<.99||c.a>1.5){ vec3 b=c.rgb; if(c.a>1.5){ float d=length(u-.5); float a=atan(u.y-.5,u.x-.5); q.a=step(d,.16+.3*abs(sin(a*2.5))); q.rgb=b; } else q.rgb*=b/vec3(.43,.50,.28)*1.0; } if(q.a<.2) discard; gl_FragColor=vec4(q.rgb,q.a*smoothstep(.4,.9,uPlan)*.94);
#include <colorspace_fragment>
}`}));p.material.uniforms.t.value.colorSpace=tn,p.frustumCulled=!1,p.renderOrder=20,p.visible=!1,e.add(p),T8.sym=p}var q={agents:[],seats:[],cats:[]},yx=Math.PI*2,bx=e=>{let t=new pa(e);return Math.round(t.r*255)*65536+Math.round(t.g*255)*256+Math.round(t.b*255)},xx=class e{constructor(){this.p=[],this.a=[],this.i=[]}add(t,n,r,i,a=0,o=0,s=0,c=!0){e.lo&&(n=Math.max(4,Math.round(n*.46)));let l=this.p.length/3;for(let[e,c,l,u=0,d=0]of t)for(let t=0;t<n;t++){let f=t/n*yx;this.p.push(o+u+Math.cos(f)*c,e,s+d+Math.sin(f)*l),this.a.push(r,i,a)}let u=t.length;for(let e=0;e<u-1;e++)for(let t=0;t<n;t++){let r=l+e*n+t,i=l+e*n+(t+1)%n;this.i.push(r,r+n,i,i,r+n,i+n)}if(c)for(let e of[0,u-1]){let c=t[e];this.p.push(o+(c[3]||0),c[0],s+(c[4]||0)),this.a.push(r,i,a);let u=this.p.length/3-1;for(let t=0;t<n;t++){let r=l+e*n+t,i=l+e*n+(t+1)%n;e?this.i.push(r,u,i):this.i.push(r,i,u)}}return this}ell(t,n,r,i,a,o,s,c,l=0,u=9,d=6,f=[0,1]){if(e.lo){if(Math.max(i,o)<.034)return this;d=Math.max(2,Math.round(d*.5))}let p=[];for(let e=0;e<=d;e++){let t=c2(f[0],f[1],e/d)*Math.PI,r=Math.max(.02,Math.sin(t));p.push([n-Math.cos(t)*a,i*r,o*r])}return this.add(p,u,s,c,l,t,r)}tube(t,n,r,i,a,o,s,c,l,u,d=0,f=6){if(e.lo){if(Math.max(s,c)<.006&&l!==0)return this;f=3}let p=this.p.length/3,m=new M(i-t,a-n,o-r).normalize(),h=(Math.abs(m.y)>.9?new M(1,0,0):new M(0,1,0)).cross(m).normalize(),g=m.clone().cross(h);for(let[e,p,m,_]of[[t,n,r,s],[i,a,o,c]])for(let t=0;t<f;t++){let n=t/f*yx,r=Math.cos(n)*_,i=Math.sin(n)*_;this.p.push(e+h.x*r+g.x*i,p+h.y*r+g.y*i,m+h.z*r+g.z*i),this.a.push(l,u,d)}for(let e=0;e<f;e++){let t=p+e,n=p+(e+1)%f;this.i.push(t,n,t+f,n,n+f,t+f)}return this}ring(e,t,n,r,i,a,o,s=20,c=`x`){let l=new Ef(r,i,5,s);c===`x`&&l.rotateY(Math.PI/2),l.translate(e,t,n);let u=this.p.length/3;this.p.push(...l.attributes.position.array);for(let e=0;e<l.attributes.position.count;e++)this.a.push(a,o,0);for(let e of l.index.array)this.i.push(u+e);return this}tri(e,t,n,r=0){let i=this.p.length/3;for(let i of e)this.p.push(...i),this.a.push(t,n,r);for(let t=1;t<e.length-1;t++)this.i.push(i,i+t,i+t+1);return this}geo(){let e=new ih;return e.setAttribute(`position`,new Eo(this.p,3)),e.setAttribute(`aP`,new Eo(this.a,3)),e.setIndex(this.i),e.computeVertexNormals(),e}};function Sx(){let e=new xx;e.add([[.8,.1,.085],[.84,.15,.108],[.9,.158,.112],[.965,.152,.108]],12,0,2),e.add([[.93,.15,.108],[1,.148,.104],[1.1,.138,.096],[1.22,.153,.102,0,.004],[1.33,.17,.106,0,.004],[1.39,.17,.098],[1.43,.14,.086],[1.462,.085,.066],[1.48,.058,.055]],12,0,1),e.add([[1.44,.056,.055],[1.55,.048,.05,0,.006]],8,1,0),e.ell(0,1.625,.012,.079,.112,.095,1,0,0,14,9),e.ell(0,1.612,.104,.0105,.019,.013,1,0,0,8,5);for(let t of[-1,1])e.ell(t*.031,1.638,.0965,.0085,.0115,.007,1,5,0,8,5),e.ell(t*.08,1.62,.008,.012,.026,.018,1,0,0,6,4),e.tube(t*.018,1.665,.101,t*.046,1.667,.088,.0045,.0035,1,4);for(let t of[-1,1])e.tube(0,1.5705,.0985,t*.013,1.573,.0965,.0042,.0042,1,6),e.tube(t*.013,1.573,.0965,t*.025,1.58,.0915,.0042,.0028,1,6);e.ell(0,1.648,-.006,.092,.105,.108,1,4,1,14,6,[.46,1]),e.ell(0,1.62,-.03,.088,.085,.085,1,4,1,12,5,[.2,.7]),e.ell(0,1.648,-.008,.095,.108,.11,1,4,2,14,6,[.46,1]),e.add([[1.36,.06,.025,0,-.095],[1.45,.092,.045,0,-.078],[1.56,.095,.062,0,-.048],[1.66,.092,.075,0,-.034]],12,1,4,2),e.ell(0,1.648,-.008,.094,.106,.11,1,4,3,14,6,[.46,1]),e.ell(0,1.745,-.055,.045,.042,.045,1,4,3),e.ell(0,1.62,-.032,.086,.08,.083,1,4,3,10,4,[.25,.7]),e.ell(0,1.64,-.014,.1,.125,.112,1,7,4,14,7,[.3,1]),e.add([[1.38,.135,.105,0,.004],[1.46,.1,.088],[1.53,.078,.078,0,-.01],[1.6,.092,.085,0,-.03]],12,1,7,4),e.ell(0,1.66,-.002,.097,.108,.112,1,7,9,14,5,[.55,1]),e.tri([[-.075,1.7,.09],[.075,1.7,.09],[.05,1.692,.175],[-.05,1.692,.175]],1,7,9),e.add([[1.05,.1,.055,0,-.15],[1.12,.125,.075,0,-.155],[1.34,.12,.07,0,-.155],[1.41,.08,.04,0,-.14]],10,0,8,5),e.add([[.56,.2,.19],[.72,.185,.165],[.9,.155,.115],[.95,.14,.1]],14,0,2,6,0,0,!1);for(let t of[1,-1]){let n=t>0?2:4,r=t>0?6:8;e.add([[.9,.083,.088],[.78,.082,.086],[.62,.066,.07],[.5,.055,.058]].reverse().map(e=>[...e,t*.083]),9,n,2),e.ell(t*.083,.5,0,.055,.055,.058,n,2,0,8,4),e.add([[.07,.034,.038],[.16,.04,.043],[.34,.054,.058,0,-.006],[.5,.054,.056]].map(e=>[e[0],e[1],e[2],t*.083,e[4]||0]),9,n+1,9),e.ell(t*.083,.045,.042,.044,.045,.118,n+1,3,0,9,5),e.add([[0,.046,.122],[.016,.046,.122]].map(e=>[...e,t*.083,.042]),9,n+1,6),e.ell(t*.168,1.392,0,.05,.046,.05,r,1,0,8,5),e.add([[1.13,.036,.037,t*.206],[1.27,.041,.043,t*.196],[1.36,.046,.048,t*.182],[1.41,.034,.038,t*.16]],8,r,1),e.ell(t*.21,1.13,0,.037,.037,.038,r,10,0,7,4),e.add([[.885,.024,.026],[1,.031,.033],[1.13,.036,.037]].map(e=>[...e,t*.21]),8,r+1,10),e.ell(t*.21,.845,.006,.022,.055,.032,r+1,0,0,7,5),e.ell(t*.198,.868,.03,.012,.026,.014,r+1,0,0,5,3)}let t=[];for(let e=0;e<=4;e++){let n=e/4*1.12;t.push([2.02+Math.cos(n)*.42-.2,Math.max(.01,Math.sin(n)*.64),Math.max(.01,Math.sin(n)*.64),-.13,.12])}return e.add(t.reverse(),10,0,8,7,0,0,!1),e.tube(-.17,1.1,.27,-.13,2.24,.12,.009,.009,0,5,7),e.add([[1.09,.026,.026],[1.17,.034,.034]],8,10,6,8,-.21,.3),e.add([[1.06,.1,.03],[1.1,.1,.035]],8,10,5,10,0,.36),e.tube(.05,1.1,.36,.05,1.34,.4,.004,.003,10,6,10),e.geo()}var Cx={vHead:`attribute vec3 aP; attribute vec4 iA,iB,iC,iJ0,iJ1,iJ2; varying vec3 vC; flat varying float vS;
  vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; }
  void rx(inout vec3 p,inout vec3 n,vec2 piv,float f){ float c=cos(f),s=sin(f); vec2 q=p.yz-piv; p.yz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+piv; n.yz=vec2(n.y*c+n.z*s,-n.y*s+n.z*c); }
  void rz(inout vec3 p,inout vec3 n,vec2 piv,float a){ float c=cos(a),s=sin(a); vec2 q=p.xy-piv; p.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+piv; n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c); }
  void ry(inout vec3 p,inout vec3 n,float a){ float c=cos(a),s=sin(a); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); }
  void body(inout vec3 p,inout vec3 n){ float a=aP.x; float fl=iB.w; float vr=aP.z; if(vr>.5&&mod(floor(fl/exp2(vr)),2.)<.5){ p=vec3(0.,.9,0.); }
    if(a>1.5&&a<5.5){ float s=a<3.5?1.:-1.; float h=a<3.5?iJ0.x:iJ0.y; if(a==3.) rx(p,n,vec2(.5,0.),-iJ0.z); if(a==5.) rx(p,n,vec2(.5,0.),-iJ0.w); rx(p,n,vec2(.88,0.),h); }
    else { if(a>5.5&&a<9.5){ bool lf=a<7.5; if(a==7.) rx(p,n,vec2(1.13,0.),iJ1.z); if(a==9.) rx(p,n,vec2(1.13,0.),iJ1.w); float sd=lf?1.:-1.; rz(p,n,vec2(.19*sd,1.4),iJ2.w*sd); rx(p,n,vec2(1.4,0.),lf?iJ1.x:iJ1.y); }
      if(a==1.){ p.xyz=vec3(0.,1.52,0.)+(p-vec3(0.,1.52,0.))*iB.z; ry(p,n,iJ2.z); }
      rx(p,n,vec2(.92,0.),-iJ2.x); }
    p.y+=iJ2.y; p*=iB.y; ry(p,n,iA.w); p+=iA.xyz; }`,vNormal:`vec3 hp=position; body(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); body(hp,hn);`,vBegin:`transformed=hp; float sl=aP.y; vS=sl; float fl2=iB.w; bool sh=mod(floor(fl2/2048.),2.)>.5; bool ts=mod(floor(fl2/4096.),2.)>.5; vec3 sk=mix(vec3(.86,.62,.46),vec3(.55,.33,.21),fract(iC.w)); sk*=sk*1.05; vec3 hr=mod(floor(iC.w),4.)<.5?vec3(.018,.014,.012):mod(floor(iC.w),4.)<1.5?vec3(.055,.028,.014):mod(floor(iC.w),4.)<2.5?vec3(.17,.09,.035):vec3(.40,.38,.36);
    vec3 tp=up(iC.x),bt=up(iC.y),ac=up(iC.z); vC=sl<.5?sk:sl<1.5?tp:sl<2.5?bt:sl<3.5?vec3(.80,.78,.72):sl<4.5?hr:sl<5.5?vec3(.012):sl<6.5?vec3(.62,.30,.24):sl<7.5?ac:sl<8.5?ac:sl<9.5?(sh?sk:bt):(ts?sk:tp);`},wx={fHead:`varying vec3 vC; flat varying float vS;`,fColor:`diffuseColor.rgb=vC*(vS>.5&&vS<2.5?.86+.28*texture2D(uNoise,gl_FragCoord.xy*.0+vWPos.xy*vec2(1.3,2.1)+vWPos.z).r:1.);`,fPlan:`if(uPlan>.75) discard;`,fEnd:`float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.66,.34)*lp*uNight*1.6; vec3 Vv=normalize(uCam-vWPos); gl_FragColor.rgb+=(uHor*.10+uSunCol*.035*max(uSunDir.y,0.))*pow(1.-abs(dot(normalize(inverseTransformDirection(normal,viewMatrix)),Vv)),3.)*(.25+vC);`},Tx=class{constructor(e,t,n,r,i,a={}){this.at={},this.max=r,this.g=t;for(let[e,n]of Object.entries(i)){let i=new bc(new Float32Array(r*n),n).setUsage(cn);t.setAttribute(e,i),this.at[e]=i}this.n=0;let o=new gc(t,h2(new(a.std?up:dp)({side:2}),n));o.customDepthMaterial=g2({...n,dHead:void 0}),o.frustumCulled=!1,o.castShadow=!0,o.receiveShadow=!0,e.add(o),this.m=o}put(e,t,...n){this.at[e].array.set(n,t*this.at[e].itemSize)}flush(e=this.n){this.g.instanceCount=e,this.m.visible=e>0;for(let t of Object.values(this.at))t.clearUpdateRanges(),t.addUpdateRange(0,e*t.itemSize),t.needsUpdate=!0}};function Ex(e,t,n,r=1,i=0,a=0){if(e.fill(0),e[11]=.06,t===`move`){let t=Math.sin(n),o=Math.cos(n),s=F((r-1.1)/1.2),c=Math.min(r,1)*.46+s*.36;e[0]=t*c+s*.12,e[1]=-t*c+s*.12,e[2]=.06+Math.max(0,o)*(.75*Math.min(r,1)+s*.75),e[3]=.06+Math.max(0,-o)*(.75*Math.min(r,1)+s*.75),e[4]=-t*c*.85,e[5]=t*c*.85,e[6]=e[7]=.16+.22*Math.min(r,1)+s*1.15,e[8]=.03*r+s*.11,e[9]=-.82*(1-Math.cos(c*Math.abs(t)))*.7+s*.03*Math.abs(o),r<.05&&(e[8]=Math.sin(i*1.3+a)*.01,e[10]=Math.sin(i*.31+a*7)*.5,e[4]=.04+Math.sin(i*.9+a)*.02,e[6]=e[7]=.16)}else if(t===`sit`)e[0]=e[1]=1.42,e[2]=e[3]=1.4+.12*Math.sin(a*9),e[1]+=.1*Math.sin(a*5),e[4]=e[5]=.42,e[6]=e[7]=.92,e[8]=.03+.02*Math.sin(i*.8+a),e[9]=-.36,e[10]=Math.sin(i*.27+a*11)*.6,e[11]=0;else if(t===`cycle`){let t=Math.sin(n),r=Math.cos(n);e[0]=.86+.4*t,e[1]=.86-.4*t,e[2]=1.12+.42*r+.3*t,e[3]=1.12-.42*r-.3*t,e[8]=.52,e[4]=e[5]=1.3,e[6]=e[7]=.22,e[9]=.075,e[11]=0}else if(t===`coast`)e[0]=1.02,e[1]=.66,e[2]=1.35,e[3]=.86,e[8]=.48,e[4]=e[5]=1.28,e[6]=e[7]=.22,e[9]=.075,e[11]=0;else if(t===`clap`)e[4]=e[5]=.95,e[6]=e[7]=.95,e[11]=-.12+.2*Math.abs(Math.sin(i*9+a*6)),r>1&&(e[0]=e[1]=1.42,e[2]=e[3]=1.4,e[9]=-.36);else if(t===`cheer`)e[4]=2.7+.25*Math.sin(i*8+a),e[5]=2.7-.25*Math.sin(i*8+a),e[6]=e[7]=.3,e[11]=.2,e[9]=.05*Math.abs(Math.sin(i*7+a));else if(t===`control`)e[4]=e[5]=.42,e[6]=e[7]=1.15,e[11]=-.17,e[8]=-.03;else if(t===`phone`)e[5]=.75,e[7]=1.7,e[4]=.1,e[6]=.3,e[8]=.04,e[11]=.02;else if(t===`wave`)e[5]=2.5,e[7]=.35,e[11]=.12+.28*Math.sin(i*10),e[4]=.05,e[6]=.2,e[11]=.15,e[5]+=.22*Math.sin(i*9);else if(t===`air`)e[0]=.55,e[1]=.15,e[2]=.8,e[3]=.5,e[4]=e[5]=-.1,e[11]=.9,e[6]=e[7]=.4,e[8]=.06;else if(t===`swing`)e[0]=e[1]=1.35+.3*r,e[2]=e[3]=1.3-r,e[4]=e[5]=1.55,e[6]=e[7]=.7,e[8]=-.28*r,e[9]=-.36;else if(t===`crouch`)e[0]=e[1]=1.7,e[2]=e[3]=2.2,e[8]=.75,e[9]=-.52,e[4]=e[5]=.9,e[6]=e[7]=.3;else if(t===`paint`)e[5]=1.15+.12*Math.sin(i*3),e[7]=.5+.12*Math.cos(i*2.3),e[4]=.5,e[6]=1.4;else if(t===`dance`){let t=Math.sin(i*5.2+a);e[0]=.12*t,e[1]=-.12*t,e[2]=.2+.2*t,e[3]=.2-.2*t,e[4]=1.2+.6*t,e[5]=1.2-.6*t,e[6]=e[7]=1.2,e[9]=-.03+.02*Math.abs(t),e[11]=.3}else if(t===`ground`)e[0]=1.5,e[1]=1.62+.1*Math.sin(a),e[2]=.1,e[3]=.35+.3*Math.sin(a*3),e[8]=-.1,e[9]=-.8,e[4]=-.3,e[5]=.55+.25*Math.sin(i*.7+a),e[6]=.1,e[7]=1.1+.35*Math.sin(i*.9+a*2),e[10]=Math.sin(i*.4+a*7)*.6,e[11]=.12;else if(t===`stretch`){let t=(i*.16+a)%1,n=.5-.5*Math.cos(t*6.283);e[4]=e[5]=.1+2.8*n,e[6]=e[7]=.15,e[11]=.12+.5*n*(1-n)*4,e[0]=t>.5?-.5*Math.sin((t-.5)*6.283):0,e[1]=t>.5?.7*Math.sin((t-.5)*6.283):0,e[3]=t>.5?.8*Math.sin((t-.5)*6.283):0,e[9]=t>.5?-.1*Math.sin((t-.5)*6.283):0}else t===`lie`?e[0]=e[1]=0:t===`umb`&&(e[5]=.55,e[7]=1.5);return e}var e5={SHORT:2,LONG:4,BUN:8,SCARF:16,PACK:32,SKIRT:64,UMB:128,CUP:256,CAP:512,CTRL:1024,SHORTS:2048,TEE:4096},t5=[`#c9493f`,`#e8e2d3`,`#2f4858`,`#d9a441`,`#7d9a6c`,`#8c6a9e`,`#f1ede4`,`#34506b`,`#b9674b`,`#9fb7c4`,`#424649`,`#d8c4a5`,`#5f7f73`,`#c98f9c`],n5=[`#2c3440`,`#4b4a45`,`#6d7480`,`#c4b69b`,`#3b4a63`,`#7a6a58`,`#23262b`],r5=[`#c9493f`,`#2f4858`,`#d9a441`,`#d7d0c0`,`#7d9a6c`,`#b98aa8`],i5=(e,t=L)=>e[t()*e.length|0];function a5(e=L,t=!1){let n=e(),r=n<.48?e5.SHORT:n<.7?e5.LONG:n<.84?e5.BUN:e5.SCARF;r!==e5.SCARF&&e()<.14&&(r|=e5.CAP),e()<.25&&(r|=e5.PACK),r&(e5.LONG|e5.BUN|e5.SCARF)&&e()<.28&&(r|=e5.SKIRT),P.night,P.seasonNow===1&&!(r&e5.SCARF)?r|=(e()<.55?e5.SHORTS:0)|(e()<.8?e5.TEE:0):P.seasonNow===0&&e()<.4&&!(r&e5.SCARF)&&(r|=e5.TEE),t&&(r|=e5.SHORTS);let i=e()<.55?0:e()<.7?1:e()<.7?2:3;return{fl:r,top:bx(i5(t5,e)),bot:bx(i5(n5,e)),acc:bx(i5(r5,e)),sk:i+F(e()*.75+.05,0,.95)}}function o5(e){let t={iA:4,iB:4,iC:4,iJ0:4,iJ1:4,iJ2:4};q.people=new Tx(e,Sx(),{...Cx,...wx,key:`human`},420,t),xx.lo=1,q.peopleLo=new Tx(e,Sx(),{...Cx,...wx,key:`human`},420,t),xx.lo=0,q.nh=q.nl=0,q.cx=q.cz=0,v5(e),b5(e),c5(),q.pop=[34,60,120,190][s2.tier],q.cyc=[5,8,16,24][s2.tier],q.R=[75,95,150,190][s2.tier],q.ng=new Map,z.walk.x.forEach((e,t)=>{let n=Math.floor(e/20)*1009+Math.floor(z.walk.z[t]/20);(q.ng.get(n)||q.ng.set(n,[]).get(n)).push(t)})}function s5(e,t,n){let r=(t.x-q.cx)**2+(t.z-q.cz)**2>[81,196,676,1600][s2.tier],i=r?q.peopleLo:q.people,a=r?q.nl++:q.nh++;i.put(`iA`,a,t.x,t.y,t.z,t.yaw),i.put(`iB`,a,0,t.sc||1,t.hd||1,t.fl),i.put(`iC`,a,t.top,t.bot,t.acc,t.sk),i.put(`iJ0`,a,n[0],n[1],n[2],n[3]),i.put(`iJ1`,a,n[4],n[5],n[6],n[7]),i.put(`iJ2`,a,n[8],n[9],n[10],n[11])}function c5(){let e=(e,t,n,r,i)=>q.seats.push({x:e,z:t,y:n,yaw:r,tag:i,who:null});for(let t of z.solids){let n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2,i=B(n,r),a=t.hi-i;if(a<.36||a>.56||t.lo>i+.4)continue;let o=t.p,s=0,c=0,l=0;for(let e=0;e<o.length;e+=2){let t=(e+2)%o.length,n=Math.hypot(o[t]-o[e],o[t+1]-o[e+1]);l+=n,n>s&&(s=n,c=e)}if(l>90||s>26||o.length>24)continue;let u=(c+2)%o.length,d=(o[u]-o[c])/s,f=(o[u+1]-o[c+1])/s,p=Math.abs((t.x1-t.x0)*f)+Math.abs((t.z1-t.z0)*d);if(p>6.5&&s>2)continue;let m=-1e9,h=0;for(let e of[1,-1]){let a=-f*e,o=d*e,s=0;for(let e of[1,1.8,3]){let c=_3(n+a*e,r+o*e);(c>=8&&c<=12||c===20)&&(s+=2),c===18&&(s+=3),T3(n+a*e,r+o*e,i+2,0)>t.hi+.15&&(s-=5)}s>m&&(m=s,h=Math.atan2(a,o))}let g=s<1?1:Math.min(8,Math.floor(s/.8));for(let i=0;i<g;i++){let a=(i+.5)/g,l=o[c]+d*s*a,u=o[c+1]+f*s*a,m=Math.min(p,.55)/2,_=n-l,v=r-u,y=_*-f+v*d;e(l+-f*Math.sign(y)*m,u+d*Math.sign(y)*m,t.hi,h,`bench`)}}for(let[t,n]of[[z.world.theatre,`theatre`],[z.world.forum,`forum`]])for(let[r,i]of t.rows){let a=Math.floor(yx*r/.72);for(let o=0;o<a;o++){let s=o/a*yx,c=t.center[0]+Math.cos(s)*r,l=-t.center[1]+Math.sin(s)*r,u=B(c,l),d=T3(c,l,u+9,0);d-u>i+.3&&d-u<i+.6&&e(c,l,d,Math.atan2(t.center[0]-c,-t.center[1]-l),n)}}q.sg=new Map,q.seats.forEach(e=>{let t=Math.floor(e.x/20)*1009+Math.floor(e.z/20);(q.sg.get(t)||q.sg.set(t,[]).get(t)).push(e)})}function l5(e,t,n,r,i){let a=Math.ceil(r/20),o=Math.floor(t/20),s=Math.floor(n/20);for(let t=-a;t<=a;t++)for(let n=-a;n<=a;n++){let r=e.get((o+t)*1009+s+n);if(r)for(let e of r)i(e)}}function u5(e,t,n=2.2){let r=null,i=n;return l5(q.sg,e,t,n,n=>{if(n.who)return;let a=Math.hypot(n.x-e,n.z-t);a<i&&(i=a,r=n)}),r}function d5(e,t,n=30){let r=-1,i=n;return l5(q.ng,e,t,n,n=>{let a=Math.hypot(z.walk.x[n]-e,z.walk.z[n]-t);a<i&&(i=a,r=n)}),r}var f5=new Float32Array(12);function p5(e,t,n){let r=z.walk;for(let i=0;i<12;i++){let i=L()*yx,a=q.R*(n?Math.sqrt(L()):.82+L()*.15),o=d5(e+Math.cos(i)*a,t+Math.sin(i)*a,14);if(o<0||!r.adj[o].length)continue;let s=L()<.1,c=!s&&L()<.12,l={...a5(L,s),k:`walk`,x:r.x[o]+(L()-.5),z:r.z[o]+(L()-.5),y:0,yaw:L()*yx,from:-1,to:o,off:(L()-.5)*1.3,sp:c?2.7+L()*.5:1.05+L()*.5,v:0,ph:L()*6,sc:s?.64+L()*.1:.95+L()*.11,hd:s?1.22:1,h:L(),wait:0,kid:s,jog:c,pose:L()<.06?`phone`:null};if(c?l.fl=l.fl&~(e5.PACK|e5.SKIRT)|e5.TEE|e5.SHORTS:L()<.1&&(l.fl|=e5.CUP),!s&&!c&&L()<.085&&(l.dog={x:l.x+.6,z:l.z,yaw:0,ph:0,c:i5([[`#c79a63`,`#f1e6d2`],[`#3a302a`,`#6b4a33`],[`#e9e2d4`,`#8f7f6b`],[`#8a6240`,`#33271f`]]),sc:.75+L()*.45}),q.agents.push(l),!s&&L()<.22){let e={...l,...a5(),off:l.off+.75,h:L(),dog:null,mate:l,ph:L()*6,sc:L()<.3?.66:.95+L()*.1};e.sc<.8&&(e.hd=1.22,e.kid=!0),q.agents.push(e)}return l}}function m5(e,t){let n=z.cycle;for(let r=0;r<30;r++){let r=L()*n.n|0,i=Math.hypot(n.x[r]-e,n.z[r]-t);if(i<40||i>q.R*2.2||!n.adj[r].length)continue;let a=a5();a.fl&=~(e5.SKIRT|e5.UMB|e5.CUP),q.agents.push({...a,k:`cyc`,x:n.x[r],z:n.z[r],y:0,yaw:0,from:-1,to:n.adj[r][L()*n.adj[r].length|0],sp:3.6+L()*2.2,v:3,ph:0,sc:1,hd:1,h:L(),w:0,bc:bx(i5([`#c9493f`,`#f0ece2`,`#2f4858`,`#d9a441`,`#5f7f73`,`#23262b`]))});return}}function h5(e,t){let n=e.adj[t.to];if(!n.length)return t.from;let r=-1,i=-1e9,a=t.from<0?Math.sin(t.yaw):e.x[t.to]-e.x[t.from],o=t.from<0?Math.cos(t.yaw):e.z[t.to]-e.z[t.from],s=Math.hypot(a,o)||1;for(let c of n){if(c===t.from&&n.length>1)continue;let l=e.x[c]-e.x[t.to],u=e.z[c]-e.z[t.to],d=Math.hypot(l,u)||1,f=(a*l+o*u)/s/d+(t.k===`cyc`?.9:1.3)*L();f>i&&(i=f,r=c)}return r}function g5(e,t,n,r){q.nh=q.nl=0,q.cx=r.position.x,q.cz=r.position.z;let i=q.agents,a=n.x,o=n.z,s=R.uRain.value>.25,c=q.R*1.12;P.seasonNow=P.E.season;let l=P.E.hour>7&&P.E.hour<21.5?1:P.E.hour>5.5&&P.E.hour<23.8?.5:.16,u=q.pop*l*(s?.55:1);for(let e=i.length-1;e>=0;e--){let t=i[e];if(t.keep)continue;let n=t.k===`cyc`?q.R*2.4:c;(Math.hypot(t.x-a,t.z-o)>n||t.dead)&&(t.seat&&(t.seat.who=null),i[e]=i[i.length-1],i.pop())}let d=0,f=0;for(let e of i)e.k===`cyc`?f++:e.hide||e.keep||d++;if(!q.booted||Math.hypot(a-q.lx,o-q.lz)>60){q.booted=!0;for(let e=d;e<u;e++)p5(a,o,!0);_5(a,o,l)}else d<u&&p5(a,o,!1);f<q.cyc*l*(s?.4:1)&&m5(a,o),q.lx=a,q.lz=o;let p=q.bikes,m=q.parkedDraw(r,p),h=0,g=0,_=R.uPlan.value<.75;for(let r of i){if(r.hide)continue;let i=Math.hypot(r.x-n.x,r.z-n.z);if(r.k===`walk`){if(r.wait>0)r.wait-=e,r.v=I(r.v,0,8,e),r.wait<=0&&r.pose===`wave`&&(r.pose=null);else{let t=z.walk,a=t.x[r.to],o=t.z[r.to],c=a-r.x,l=o-r.z,u=Math.hypot(c,l)||1;a+=-l/u*r.off,o+=c/u*r.off;let d=a-r.x,f=o-r.z;if(Math.hypot(d,f)<1.1||u<1+Math.abs(r.off)){let e=h5(t,r);if(r.from=r.to,r.to=e,!r.jog&&!r.dog&&!r.mate&&L()<.012*!s){let e=u5(r.x,r.z,7);e&&e.tag===`bench`&&(r.k=`toSeat`,r.seat=e,e.who=r)}else!r.jog&&L()<.004&&(r.wait=3+L()*6,r.pose=L()<.5?`phone`:null)}let p=Math.atan2(d,f),m=r.sp*(s?1.3:1);if(i<1.7&&!n.bike){let e=u2(p,Math.atan2(n.x-r.x,n.z-r.z));Math.abs(e)<1.2&&(p-=+Math.sign(e||1),m*=.7)}if(n.bike&&i<6&&n.speed>2){let e=Math.atan2(n.x-r.x,n.z-r.z);i<2.4&&(p=e+Math.PI,m=2.4),P.bell>0&&(p=e+Math.PI/2)}r.yaw+=u2(r.yaw,p)*Math.min(1,e*5),r.v=I(r.v,m,4,e),r.x+=Math.sin(r.yaw)*r.v*e,r.z+=Math.cos(r.yaw)*r.v*e;let h=_3(r.x,r.z);(h===18||h===19)&&(r.x-=Math.sin(r.yaw)*r.v*e*2,r.z-=Math.cos(r.yaw)*r.v*e*2,r.yaw+=1.6,r.off=0)}i<2.6&&!r.greet&&P.mode===`walk`&&L()<e*.7&&(r.greet=1,L()<.55&&!r.jog&&(r.wait=1.8,r.pose=`wave`,r.face=1,P.say?.(r))),r.pose===`wave`&&r.wait>0&&(r.yaw+=u2(r.yaw,Math.atan2(n.x-r.x,n.z-r.z))*Math.min(1,e*7)),r.ph+=r.v*e*(r.kid?5.8:4.15-(r.jog?.9:0)),r.y=I(r.y||B(r.x,r.z),B(r.x,r.z),14,e)}else if(r.k===`toSeat`){let n=r.seat,i=n.x+Math.sin(n.yaw)*.35-r.x,a=n.z+Math.cos(n.yaw)*.35-r.z,o=Math.hypot(i,a);r.yaw+=u2(r.yaw,Math.atan2(i,a))*Math.min(1,e*6),r.v=I(r.v,r.sp,4,e),r.x+=i/o*r.v*e,r.z+=a/o*r.v*e,r.ph+=r.v*e*4.1,r.y=B(r.x,r.z),o<.3&&(r.k=`sit`,r.till=t+20+L()*60,r.x=n.x,r.z=n.z,r.yaw=n.yaw,r.y=n.y),o>14&&(r.k=`walk`,n.who=null,r.seat=null)}else if(r.k===`sit`){if(r.till<t&&!r.fix){r.k=`walk`,r.x+=Math.sin(r.yaw)*.5,r.z+=Math.cos(r.yaw)*.5,r.y=B(r.x,r.z),r.seat.who=null,r.seat=null;let e=d5(r.x,r.z,25);e<0?r.dead=!0:(r.to=e,r.from=-1)}}else if(r.k===`cyc`){let t=z.cycle,a=t.x[r.to]-r.x,o=t.z[r.to]-r.z,s=Math.hypot(a,o)||1,c=-o/s*.65,l=a/s*.65;if(s<2.2){let e=h5(t,r);r.from=r.to,r.to=e}let u=r.sp;i<7&&Math.abs(u2(r.yaw,Math.atan2(n.x-r.x,n.z-r.z)))<.6&&(u=Math.min(u,n.bike?n.speed:.6));let d=Math.atan2(a+c,o+l),f=u2(r.yaw,d);r.yaw+=f*Math.min(1,e*3.2),r.v=I(r.v,u*(1-Math.min(.5,Math.abs(f)*.4)),1.5,e),r.x+=Math.sin(r.yaw)*r.v*e,r.z+=Math.cos(r.yaw)*r.v*e,r.y=B(r.x,r.z),r.ph+=r.v*e*1.25,r.w+=r.v*e/.34,r.lean=I(r.lean||0,F(-f*.5,-.25,.25),5,e),_&&m<p.max&&y5(m++,r.x,r.y,r.z,r.yaw,r.w,r.ph,f*.5,r.lean,r.bc)}else r.k===`ghost`&&_&&m<p.max&&y5(m++,r.x,r.y,r.z,r.yaw,r.w,r.ph,0,0,r.bc);if(r.fn&&r.fn(r,e,t),!_||h>=415)continue;let a=r.fl;if(s&&r.k!==`cyc`&&!r.kid&&!r.fix&&(r.fl|=e5.UMB),r.J?f5.set(r.J):r.k===`sit`?Ex(f5,r.act||`sit`,r.ph,2,t,r.h*9):r.k===`cyc`||r.k===`ghost`?Ex(f5,`cycle`,r.ph):r.k===`still`?Ex(f5,r.act||`move`,r.ph,0,t,r.h*9):(Ex(f5,`move`,r.ph,r.v/(r.kid?1:1.35),t,r.h*9),r.wait>0&&r.pose?Ex(f5,r.pose,r.ph,1,t,r.h*9):r.pose===`phone`&&(f5[5]=.75,f5[7]=1.7),r.fl&e5.UMB?(f5[5]=.55,f5[7]=1.45):r.fl&e5.CUP&&(f5[5]=.1,f5[7]=1.35)),s5(h++,r.k===`cyc`?{...r,y:r.y}:r,f5),r.fl=a,r.dog){let n=r.dog,i=r.x-Math.cos(r.yaw)*.7+Math.sin(r.yaw)*.5,a=r.z+Math.sin(r.yaw)*.7+Math.cos(r.yaw)*.5,o=i-n.x,s=a-n.z,c=Math.hypot(o,s);if(c>.15){n.yaw+=u2(n.yaw,Math.atan2(o,s))*Math.min(1,e*6);let t=Math.min(c*2.2,3.4);n.x+=o/c*t*e,n.z+=s/c*t*e,n.ph+=t*e*9,n.v=t}else n.v=0;x5(g++,n.x,B(n.x,n.z),n.z,n.yaw,n.ph,Math.min(1,n.v*.7),0,n.sc,n.c,0,t)}}n.show&&_&&s5(h++,n.body,n.J),n.bike&&_&&y5(m++,n.x,n.y,n.z,n.yaw,n.wheel,n.crank,n.steer,n.lean,n.bikeCol,n.pitch||0),q.people.flush(q.nh),q.peopleLo.flush(q.nl),p.flush(m),C5(e,t,n,r,g,_)}function _5(e,t,n=1,r,i){l5(q.sg,e,t,r?60:q.R,e=>{if(e.who||r&&e.tag!==r||q.agents.length>380)return;let t=i??(e.tag===`theatre`?P.E.hour>17&&P.E.hour<22.5?.16:.05:(e.tag,.1))*n*(R.uRain.value>.3?.1:1);if(L()>t)return;let a=L()<.1,o={...a5(L,a),k:`sit`,x:e.x,z:e.z,y:e.y,yaw:e.yaw,seat:e,sp:1.2,v:0,ph:0,from:-1,to:-1,sc:a?.72:.95+L()*.1,hd:a?1.2:1,h:L(),till:P.t+40+L()*160,off:0,wait:0,tag:e.tag,kid:a};o.fl&=~e5.PACK,e.who=o,q.agents.push(o)})}function v5(e){let t=new xx,n=.34,r=-.5,i=.54,a=(e,n,r,i=0,a=0)=>t.tube(0,e[0],e[1],0,n[0],n[1],r,r,a,i,0,6);for(let[e,a]of[[r,1],[i,2]]){t.ring(0,n,e,.318,.022,a,1,26),t.ring(0,n,e,.29000000000000004,.01,a,2,22);for(let r=0;r<9;r++){let i=r/9*yx;t.tube(0,n,e,0,n+Math.cos(i)*.29000000000000004,e+Math.sin(i)*.29000000000000004,.0035,.0035,a,2,0,3)}t.tube(-.05,n,e,.05,n,e,.025,.025,a,2)}a([.3,-.06],[.8,-.2],.018),a([.3,-.06],[.72,.36],.021),a([.74,-.19],[.84,.33],.017);for(let e of[-.035,.035])t.tube(e,.3,-.06,e,n,r,.01,.01,0,0),t.tube(e,.74,-.18,e,n,r,.009,.009,0,0),t.tube(e,.7,.37,e,n,i,.012,.01,4,0);a([.68,.375],[.92,.3],.019,0,4),a([.8,-.2],[.93,-.235],.013,2),t.ell(0,.955,-.25,.065,.03,.135,0,1,0,9,5),t.tube(-.27,1,.27,.27,1,.27,.012,.012,4,2),a([.92,.3],[1,.28],.014,2,4);for(let e of[-1,1])t.tube(e*.27,1,.27,e*.3,.985,.16,.017,.017,4,1);t.ring(0,.3,-.06,.085,.008,3,2,16);for(let e of[1,-1])t.tube(e*.06,.3,-.06,e*.06,.3+e*.165,-.06,.012,.012,3,2),t.tube(e*.06,.3+e*.165,-.06,e*.15,.3+e*.165,-.06,.018,.018,3,1);for(let e of[-.16,.16])t.tube(e,.86,.4,e,.86,.62,.005,.005,4,2),t.tube(e,.7,.42,e,.7,.6,.005,.005,4,2),t.tube(e,.7,.42,e,.86,.4,.005,.005,4,2),t.tube(e,.7,.6,e,.86,.62,.005,.005,4,2);for(let e of[.4,.62])t.tube(-.16,.86,e,.16,.86,e,.006,.006,4,2);for(let e=0;e<5;e++)t.tube(-.16+e*.08,.7,.42,-.16+e*.08,.7,.6,.004,.004,4,2),t.tube(-.16+e*.08,.7,.61,-.16+e*.08,.86,.62,.004,.004,4,2);t.ell(0,.8,.655,.035,.035,.03,4,3),t.ell(0,.72,-.62,.022,.03,.015,0,4);for(let[e,a,o,s]of[[r,0,-.5,2],[i,4,-.9,1.1]])for(let r=0;r<7;r++){let i=c2(o,s,r/7),c=c2(o,s,(r+1)/7),l=.375;t.tri([[-.028,n+Math.cos(i)*l,e-Math.sin(i)*l],[.028,n+Math.cos(i)*l,e-Math.sin(i)*l],[.028,n+Math.cos(c)*l,e-Math.sin(c)*l],[-.028,n+Math.cos(c)*l,e-Math.sin(c)*l]],a,0)}q.bikes=new Tx(e,t.geo(),{key:`bike`,vHead:`attribute vec3 aP; attribute vec4 iA,iB; attribute vec2 iD; varying vec3 vC; flat varying float vS; vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; } void spin(inout vec3 p,inout vec3 n,vec2 c0,float a){ float c=cos(a),s=sin(a); vec2 q=p.yz-c0; p.yz=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+c0; n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c); } void bk(inout vec3 p,inout vec3 n){ float a=aP.x; if(a==1.) spin(p,n,vec2(.34,-.5),iB.x); if(a==2.) spin(p,n,vec2(.34,.54),iB.x); if(a==3.) spin(p,n,vec2(.30,-.06),iB.y); if(a==2.||a==4.){ float s=sin(iB.z),c=cos(iB.z); vec2 q=p.xz-vec2(0.,.36); p.xz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+vec2(0.,.36); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); } { float s=sin(iD.y),c=cos(iD.y); vec2 q=p.yz-vec2(0.,-.5); p.yz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+vec2(0.,-.5); } { float s=sin(iB.w),c=cos(iB.w); p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c); n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c); } { float s=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); } p+=iA.xyz; }`,vNormal:`vec3 hp=position; bk(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); bk(hp,hn);`,vBegin:`transformed=hp; float sl=aP.y; vS=sl; vC=sl<.5?up(iD.x):sl<1.5?vec3(.025):sl<2.5?vec3(.55,.56,.57):sl<3.5?vec3(1.,.95,.8):vec3(.8,.05,.03);`,...wx,fColor:`diffuseColor.rgb=vC;`,fRough:`roughnessFactor=vS>1.5?.3:vS<.5?.35:.8;`,fMetal:`metalnessFactor=vS>1.5&&vS<2.5?.8:0.;`,fEmis:`if(vS>2.5) totalEmissiveRadiance+=vC*uNight*4.;`},260,{iA:4,iB:4,iD:2},{std:1});let o=d2(12),s=z.world;q.parked=[];for(let[e,t,n,r,i]of s.docks)q.parked.push({x:e,z:-t,yaw:-i+(n<r?Math.PI/2:0)+Math.PI/2,c:bx(`#c9493f`),dock:!0});for(let[e,t,n,r,i]of s.racks)o()<.5&&q.parked.push({x:e+.16,z:-t,yaw:-i+(o()<.5?0:Math.PI)+Math.PI/2,c:bx(i5([`#2f4858`,`#f0ece2`,`#d9a441`,`#5f7f73`,`#23262b`,`#9fb7c4`],o))});for(let e of q.parked)e.y=B(e.x,e.z);q.parkedDraw=(e,t)=>{let n=0,r=[50,80,130,200][s2.tier];for(let t of q.parked)t.gone||n>180||Math.hypot(t.x-e.position.x,t.z-e.position.z)<r&&y5(n++,t.x,t.y,t.z,t.yaw,t.x,1,.12,t.dock?0:.07,t.c);return n}}function y5(e,t,n,r,i,a,o,s,c,l,u=0){let d=q.bikes;d.put(`iA`,e,t,n,r,i),d.put(`iB`,e,a,o,s,c),d.put(`iD`,e,l,u)}function b5(e){let t=new xx;t.ell(0,.33,0,.095,.1,.25,0,0,0,10,6),t.ell(0,.35,.15,.092,.11,.12,0,0,0,10,5),t.tube(0,.37,.2,0,.5,.3,.06,.055,5,0),t.ell(0,.53,.33,.068,.066,.078,5,0,0,9,6),t.ell(0,.505,.405,.035,.032,.055,5,1,0,7,5),t.ell(0,.515,.455,.014,.012,.01,5,2,0,5,3);for(let e of[-1,1]){t.ell(e*.032,.55,.39,.01,.012,.008,5,2,0,5,3),t.tri([[e*.028,.58,.32],[e*.066,.572,.31],[e*.054,.655,.305]],5,0),t.tri([[e*.036,.582,.325],[e*.058,.577,.318],[e*.052,.635,.312]],5,1);for(let[n,r]of[[.17,e>0?1:2],[-.17,e>0?2:1]])t.tube(e*.055,.32,n,e*.058,.15,n,.036,.022,r,0),t.tube(e*.058,.16,n,e*.058,.015,n+.008,.021,.019,r,1),t.ell(e*.058,.018,n+.02,.024,.018,.034,r,1,0,6,3)}t.tube(0,.38,-.22,0,.46,-.36,.022,.018,6,0),t.tube(0,.46,-.36,0,.6,-.44,.018,.012,6,0),t.tube(0,.6,-.44,0,.69,-.43,.012,.01,6,1),q.quad=new Tx(e,t.geo(),{key:`quad`,vHead:`attribute vec3 aP; attribute vec4 iA,iB,iC; varying vec3 vC; flat varying float vS; vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; } void rx(inout vec3 p,inout vec3 n,vec2 v,float f){ float c=cos(f),s=sin(f); vec2 q=p.yz-v; p.yz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+v; n.yz=vec2(n.y*c+n.z*s,-n.y*s+n.z*c); } void qd(inout vec3 p,inout vec3 n){ float a=aP.x,cat=iC.w,sit=iB.z; if(a==1.) rx(p,n,vec2(.32,p.z>0.?.17:-.17),sin(iB.x)*.55*iB.y); if(a==2.) rx(p,n,vec2(.32,p.z>0.?.17:-.17),-sin(iB.x)*.55*iB.y); if(a==6.){ float w=sin(uTime*(cat>.5?1.7:9.)+iA.x)*(cat>.5?.16:.30)*clamp((p.y-.38)*4.,0.,1.); p.x+=w*.5; } if(a==5.){ p.xyz+=vec3(0.); if(cat>.5) p.z=mix(p.z,.33,p.z>.38?.45:0.); } if(cat>.5&&aP.y<1.5&&a==5.&&p.y>.6) p.y+=0.; if(sit>.01&&a<5.5){ if(a<4.5&&a>0.){ p.y=mix(p.y,p.y*.25,sit*(p.z>0.?.85:1.)); } } if(sit>.01) p.y-=sit*(.20)*step(.10,p.y+.0)*(a>0.&&a<4.5?0.:1.); p*=iB.w; if(cat>.5) p*=vec3(.8,1.,.95); float s=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); p+=iA.xyz; }`,vNormal:`vec3 hp=position; qd(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); qd(hp,hn);`,vBegin:`float tb=iC.z*step(.5,sin(position.z*52.+sin(position.y*20.)))*(aP.x==0.||aP.x>4.5?1.:0.); transformed=hp; vS=aP.y; vC=aP.y<.5?up(iC.x)*(1.-.45*tb):aP.y<1.5?up(iC.y):vec3(.015);`,...wx,fColor:`diffuseColor.rgb=vC;`},60,{iA:4,iB:4,iC:4});let n=[[`#c98142`,`#f4e6cf`,1,`Mandalina`],[`#23211f`,`#f3eee4`,0,`Duman`],[`#efe7d8`,`#d9b48c`,0,`Pamuk`],[`#8d8272`,`#e9e0d0`,1,`Tekir`],[`#2a2726`,`#2a2726`,0,`Kömür`],[`#b98d5f`,`#fbf3e4`,1,`Simit`],[`#6f6a66`,`#f2ede4`,0,`Uludağ`]];[[-446,-147.5],[57.9,362],[-235,9],[-486,-186],[-60,-45],[212,262],[-305,-109]].forEach(([e,t],r)=>{let i=e,a=t;for(let n=0;n<60;n++){let r=n*2.4,o=Math.sqrt(n)*1.1,s=e+Math.cos(r)*o,c=t+Math.sin(r)*o,l=_3(s,c),u=B(s,c);if(l>=8&&l<=12&&T3(s,c,u+3,0)-u<.05){i=s,a=c;break}}q.cats.push({x:i,z:a,y:B(i,a),yaw:r*1.3,c:n[r],name:n[r][3],i:r,sit:1,st:`loaf`,ph:0,hx:i,hz:a,v:0,t:5+r})});let r=new xx;r.ell(0,0,0,.055,.05,.2,0,0,0,7,5),r.ell(0,.02,.21,.036,.036,.05,0,0,0,6,4),r.tri([[-.012,.02,.25],[.012,.02,.25],[0,.008,.36]],0,2),r.tri([[-.035,0,-.17],[.035,0,-.17],[.075,0,-.36],[0,0,-.32],[-.075,0,-.36]],0,1);for(let e of[-1,1])r.tri([[e*.04,.02,.1],[e*.3,.03,.13],[e*.3,.03,-.05],[e*.04,.02,-.1]],e>0?1:2,0),r.tri([[e*.3,.03,.13],[e*.62,.03,0],[e*.52,.03,-.05],[e*.3,.03,-.05]],e>0?3:4,1),r.tube(e*.015,-.01,-.12,e*.015,-.02,-.45,.008,.005,5,2);q.birds=new Tx(e,r.geo(),{key:`bird`,vHead:`attribute vec3 aP; attribute vec4 iA,iB,iC; varying vec3 vC; flat varying float vS; vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; } void bd(inout vec3 p,inout vec3 n){ float a=aP.x; if(a==5.&&iC.w<.5) p=vec3(0.); float fl=iB.x; if(a>.5&&a<4.5){ float s=p.x>0.?1.:-1.; float x=abs(p.x)-.04; float an=fl; float ex=max(x-.26,0.); float x1=min(x,.26); vec2 q=vec2(x1*cos(an),x1*sin(an)); q+=ex*vec2(cos(an*1.5-.12),sin(an*1.5-.12)); if(iB.w>.5){ q=vec2(.02,-.0)+vec2(x*.10,0.); p.z-=x*.75; } p.x=s*(.04+q.x); p.y+=q.y; n=vec3(-s*sin(an),cos(an),0.); } float cp=cos(iB.y),sp=sin(iB.y); p.yz=vec2(p.y*cp+p.z*sp,-p.y*sp+p.z*cp); float cr=cos(iB.z),sr=sin(iB.z); p.xy=vec2(p.x*cr-p.y*sr,p.x*sr+p.y*cr); p*=iC.z; float s=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); p+=iA.xyz; }`,vNormal:`vec3 hp=position; bd(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); bd(hp,hn);`,vBegin:`transformed=hp; vS=aP.y; vC=aP.y<.5?up(iC.x):aP.y<1.5?up(iC.y):iC.w>.5?vec3(.75,.10,.03):vec3(.06,.05,.04);`,...wx,fColor:`diffuseColor.rgb=vC;`},160,{iA:4,iB:4,iC:4});let i=new xx;for(let e of[-1,1]){let t=i.p.length/3;for(let[t,n]of[[0,.5],[1,.5],[1,-.5],[0,-.5]])i.p.push(e*t,0,n),i.a.push(e>0?1:2,t,n+.5);i.i.push(t,t+1,t+2,t,t+2,t+3)}i.tube(0,0,.28,0,0,-.25,.035,.02,0,5);let[a,o]=[document.createElement(`canvas`),null];a.width=640,a.height=128;let s=a.getContext(`2d`);[[`#5b7fd6`,`#22305c`,`#f4f0e6`],[`#f3f0e4`,`#3b3a36`,`#d9d2b8`],[`#e88a2c`,`#2b1b12`,`#f8e2a8`],[`#f2d24a`,`#1e1b18`,`#7f9ad6`],[`#8a4630`,`#f0c98a`,`#3c63b8`]].forEach(([e,t,n],r)=>{s.save(),s.translate(r*128,0);let i=(n,r,i,a,o)=>{s.save(),s.translate(n,r),s.rotate(o),s.fillStyle=t,s.beginPath(),s.ellipse(0,0,i,a,0,0,yx),s.fill(),s.fillStyle=e,s.beginPath(),s.ellipse(-3,0,i*.84,a*.8,0,0,yx),s.fill(),s.restore()};i(58,86,56,28,.42),i(42,38,38,28,-.35),s.strokeStyle=t,s.lineWidth=1.5;for(let e=0;e<6;e++)s.beginPath(),s.moveTo(2,64),s.lineTo(105,118-e*20),s.stroke();s.fillStyle=n;for(let e=0;e<5;e++)s.beginPath(),s.arc(92-e*5,112-e*11,3.4,0,yx),s.arc(66-e*9,22+e*6,2.8,0,yx),s.fill();s.restore()});let c=new nu(a);c.colorSpace=tn,c.flipY=!1,q.bfly=new Tx(e,i.geo(),{key:`bfly`,uniforms:{tB:{value:c}},vHead:`attribute vec3 aP; attribute vec4 iA,iB; varying vec2 vB; varying float vK; void bf(inout vec3 p,inout vec3 n){ float a=aP.x; if(a>.5){ float an=iB.x; float s=a<1.5?1.:-1.; float x=abs(p.x); p.x=s*x*cos(an); p.y=x*sin(an); n=vec3(-s*sin(an),cos(an),0.); } p*=iB.y; float sn=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*sn,-p.x*sn+p.z*c); p+=iA.xyz; }`,vNormal:`vec3 hp=position; bf(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); bf(hp,hn);`,vBegin:`transformed=hp; vK=aP.x; vB=vec2((iB.z+clamp(aP.y,.01,.99))/5.,1.-aP.z);`,fHead:`uniform sampler2D tB; varying vec2 vB; varying float vK;`,fColor:`if(vK<.5) diffuseColor=vec4(.03,.025,.02,1.); else { diffuseColor=texture2D(tB,vB); if(diffuseColor.a<.5) discard; }`,fPlan:`if(uPlan>.6) discard;`,fEnd:`gl_FragColor.rgb+=diffuseColor.rgb*uSunCol*.10;`},80,{iA:4,iB:4}),q.bf=[];let l=[-236,63.8];for(let e=0;e<34;e++){let t=e<24,n=l[0]+(L()-.5)*(t?34:200),r=l[1]+(L()-.5)*(t?26:160);q.bf.push({sp:e<10?0:1+e%4,hx:n,hz:r,x:n,z:r,y:0,yaw:L()*6,ph:L()*9,s:e<10?.042:.055+L()*.02,rest:0,tx:n,tz:r,ty:.7})}q.fl=[];let u=bx(`#1d232d`);bx(`#e8e4da`);for(let e=0;e<22;e++)q.fl.push({k:`swift`,a:L()*6,r:18+L()*45,h:14+L()*22,w:.25+L()*.3,ph:L()*6,c:u,d:u,s:.55});q.pig=[];for(let[e,t]of[[-373,-196],[-470,-150],[57,352],[-120,-243],[-300,-106],[464,-70]])for(let n=0;n<7;n++){let n=e+(L()-.5)*9,r=t+(L()-.5)*9;q.pig.push({hx:n,hz:r,x:n,z:r,y:B(n,r),yaw:L()*6,fly:0,t:L()*5,ph:L()*6,s:.62+L()*.06,c:bx(i5([`#6f7682`,`#8a8f98`,`#e9e4da`,`#54585f`])),d:bx(`#3d424b`)})}q.duck=[],q.stork={x:-125,z:12,y:0,st:`stand`,yaw:1,t:0,ph:0,met:!1}}function x5(e,t,n,r,i,a,o,s,c,l,u,d){let f=q.quad;e>=f.max||(f.put(`iA`,e,t,n,r,i),f.put(`iB`,e,a,o,s,c),f.put(`iC`,e,bx(l[0]),bx(l[1]),l[2]||0,u))}function S5(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=q.birds;p.put(`iA`,e,t,n,r,i),p.put(`iB`,e,a,o,s,c),p.put(`iC`,e,l,u,d,f)}function C5(e,t,n,r,i,a){for(let r of q.cats){let o=Math.hypot(r.x-n.x,r.z-n.z);if(!(o>120)){if(r.t-=e,r.st===`follow`){let t=n.x-r.x,i=n.z-r.z;if(o>1.6){let n=Math.min(3.2,o*.9);r.yaw+=u2(r.yaw,Math.atan2(t,i))*Math.min(1,e*6),r.x+=Math.sin(r.yaw)*n*e,r.z+=Math.cos(r.yaw)*n*e,r.ph+=n*e*11,r.v=n,r.sit=I(r.sit,0,8,e)}else r.v=0,r.sit=I(r.sit,.9,2,e);r.t<0&&(r.st=`loaf`),r.y=B(r.x,r.z)}else r.v=0,r.sit=I(r.sit,o<5?.15:1,3,e),o<5&&(r.yaw+=u2(r.yaw,Math.atan2(n.x-r.x,n.z-r.z))*Math.min(1,e*3));a&&x5(i++,r.x,r.y,r.z,r.yaw,r.ph,Math.min(1,r.v),r.sit,.62,[r.c[0],r.c[1],r.c[2]],1,t)}}q.quad.flush(Math.min(i,60));let o=0,s=P.night<.5&&R.uRain.value<.4;if(a&&s)for(let r of q.fl){r.a+=r.w*e;let i=n.x+Math.sin(t*.05)*20,a=n.z+Math.cos(t*.04)*20,s=i+Math.cos(r.a)*r.r+Math.sin(r.a*2.3)*7,c=a+Math.sin(r.a)*r.r*.8,l=r.h+Math.sin(r.a*3+r.ph)*4,u=Math.sin(t*13+r.ph*3)*(Math.sin(t*.7+r.ph)>0?.7:.12);S5(o++,s,g3(s,c)+l,c,-r.a,u,0,.45,0,r.c,r.d,r.s,0)}if(a)for(let r of q.pig){let i=Math.hypot(r.x-n.x,r.z-n.z);if(i>90)continue;let a=i<(n.speed>3?7:3.4);if(r.fly<=0&&a&&(r.fly=5+L()*4,r.dir=Math.atan2(r.x-n.x,r.z-n.z)+(L()-.5),!P.pigT||t-P.pigT>1.2)&&(P.pigT=t,P.audio?.flutter()),r.fly>0){r.fly-=e;let n=B(r.x,r.z),i=r.fly>2.2;i?(r.yaw+=u2(r.yaw,r.dir)*e*5,r.dir+=e*.5,r.y+=e*3.2*F(1-(r.y-n)/12),r.x+=Math.sin(r.yaw)*7*e,r.z+=Math.cos(r.yaw)*7*e):(r.x=I(r.x,r.hx,1.6,e),r.z=I(r.z,r.hz,1.6,e),r.y=I(r.y,B(r.hx,r.hz),1.7,e),r.y-n>.3&&(r.fly=Math.max(r.fly,.2)),r.yaw=Math.atan2(r.hx-r.x,r.hz-r.z)),S5(o++,r.x,r.y+.12,r.z,r.yaw,Math.sin(t*26+r.ph)*.95,i?-.35:.1,0,0,r.c,r.d,r.s,0),r.fly<=0&&(r.y=B(r.x,r.z))}else{r.t-=e,r.t<0&&(r.t=.6+L()*3,r.yaw+=(L()-.5)*2.4,r.go=L()<.6?.35:0);let n=r.go*e;Math.hypot(r.x+Math.sin(r.yaw)*n-r.hx,r.z+Math.cos(r.yaw)*n-r.hz)<4&&(r.x+=Math.sin(r.yaw)*n,r.z+=Math.cos(r.yaw)*n),r.y=B(r.x,r.z),S5(o++,r.x,r.y+.085,r.z,r.yaw,0,r.go?Math.max(0,Math.sin(t*9+r.ph))*.25:Math.max(0,Math.sin(t*3+r.ph))*.8,0,1,r.c,r.d,r.s,0)}if(o>90)break}o=w5(e,t,n,o,a),q.birds.flush(o);let c=0;if(P.night<.35&&R.uRain.value<.2&&R.uWinter.value<.5&&a)for(let i of q.bf){let a=Math.hypot(i.x-n.x,i.z-n.z);if(Math.hypot(i.x-r.position.x,i.z-r.position.z)>70)continue;i.rest-=e;let o=a<1.1&&n.speed>1.7;if(i.rest>0&&!o){let e=.25+.55*Math.abs(Math.sin(t*1.3+i.ph));q.bfly.put(`iA`,c,i.x,i.y,i.z,i.yaw),q.bfly.put(`iB`,c,e,i.s,i.sp,0),c++;continue}o&&(i.rest=0);let s=i.tx-i.x,l=i.tz-i.z;(Math.hypot(s,l)<.25||o)&&(!o&&L()<.5&&(i.rest=2+L()*5,i.y=g3(i.x,i.z)+.42),i.tx=i.hx+(L()-.5)*14,i.tz=i.hz+(L()-.5)*14,i.ty=.5+L()*.9),i.yaw+=u2(i.yaw,Math.atan2(s,l)+Math.sin(t*3+i.ph)*.9)*Math.min(1,e*4),i.x+=Math.sin(i.yaw)*1.15*e,i.z+=Math.cos(i.yaw)*1.15*e,i.y=I(i.y,g3(i.x,i.z)+i.ty+Math.sin(t*5+i.ph)*.16,3,e),q.bfly.put(`iA`,c,i.x,i.y,i.z,i.yaw),q.bfly.put(`iB`,c,.25+.95*Math.abs(Math.sin(t*15+i.ph)),i.s,i.sp,0),c++}q.bfly.flush(c)}function w5(e,t,n,r,i){let a=q.stork;if(!i||P.night>.6||R.uWinter.value>.5)return r;let o=Math.hypot(a.x-n.x,a.z-n.z);if(o>260)return r;a.t-=e;let s=B(a.x,a.z);if(a.st===`stand`)a.y=s+.62,a.t<0&&(a.t=2+L()*4,a.yaw+=L()-.5),o<4&&n.speed>2.4&&(a.st=`fly`,a.t=14,a.a=Math.atan2(a.x-n.x,a.z-n.z)),S5(r++,a.x,a.y,a.z,a.yaw,0,.05+Math.max(0,Math.sin(t*.8))*.3,0,1,bx(`#f2eee4`),bx(`#16171b`),1.45,1),q.legs=[a.x,s,a.z,a.yaw];else{let n=a.t;a.a+=e*.42,a.x+=Math.sin(a.a)*9*e,a.z+=Math.cos(a.a)*9*e,a.y=I(a.y,n>4?s+16:s+1,.7,e),S5(r++,a.x,a.y,a.z,a.a,Math.sin(t*5.5)*.55,-.05,-.25,0,bx(`#f2eee4`),bx(`#16171b`),1.45,1),n<0&&(a.st=`stand`,a.x=-125,a.z=12)}return r}var T5={},E5=2600,e7,t7=0;function n7(e){let t=E5;e7={x:new Float32Array(t*3),v:new Float32Array(t*3),l:new Float32Array(t),L:new Float32Array(t),k:new Uint8Array(t),c:new Float32Array(t*4),s:new Float32Array(t)};let n=new ps;n.setAttribute(`position`,new Co(e7.x,3).setUsage(cn)),n.setAttribute(`c`,new Co(e7.c,4).setUsage(cn)),n.setAttribute(`s`,new Co(e7.s,1).setUsage(cn));let r=+!!P.direct,i=new cp({uniforms:{...R,uPx:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 c; attribute float s; varying vec4 vc; uniform float uPx; void main(){ vc=c; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(s*uPx/max(-q.z,.1),160.); }`,fragmentShader:p2+`varying vec4 vc; void main(){ vec2 q=gl_PointCoord-.5; float r=length(q); if(r>.5||vc.a<.01) discard; vec3 c=vc.rgb; float a=vc.a*smoothstep(.5,.22,r); c=c*(${r}==1?1.:1.); gl_FragColor=vec4(${r}==1?grade(c):c,a*(1.-uPlan)); 
${r?`#include <colorspace_fragment>`:``}
}`});T5.m=i;let a=new El(n,i);a.frustumCulled=!1,a.renderOrder=6,e.add(a),T5.g=n,T5.pts=a;let o=[1200,3e3,7e3,12e3][s2.tier],s=new ih;s.setAttribute(`position`,new Eo([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);let c=new Float32Array(o*4);for(let e=0;e<o*4;e++)c[e]=L();s.setAttribute(`o`,new bc(c,4)),s.instanceCount=o,T5.rm=new cp({uniforms:{...R,uAmt:{value:0},uSn:{value:0}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 o; uniform vec3 uCam; uniform vec2 uWindDir; uniform float uTime,uAmt,uSn,uWind; varying float a; varying vec2 u; void main(){ vec3 B=vec3(26.,16.,26.); float sp=mix(11.,1.5,uSn)*(.8+.4*o.w); vec3 w=vec3(uWindDir.x,0.,uWindDir.y)*uWind*mix(3.4,1.4,uSn); vec3 q=o.xyz*B+vec3(0.,-uTime*sp,0.)+w*uTime; q.xz+=uSn*vec2(sin(uTime*1.3+o.w*40.),cos(uTime*1.1+o.x*40.))*.35; vec3 c=mod(q-uCam+B*.5,B)-B*.5+uCam; vec3 vd=normalize(uCam-c); vec3 dir=normalize(vec3(w.x,-sp,w.z)); vec3 sd=normalize(cross(dir,vd)); vec3 pp; if(uSn>.5){ vec3 r=normalize(cross(vec3(0.,1.,0.),vd)); vec3 up=cross(vd,r); pp=c+(r*position.x+up*(position.y*2.-1.))*.021*(.6+o.w); } else pp=c+sd*position.x*.0042+dir*position.y*(.34+.25*o.w); u=vec2(position.x,position.y*2.-1.); a=step(o.w,uAmt)*smoothstep(13.,8.,distance(c,uCam)); gl_Position=projectionMatrix*viewMatrix*vec4(pp,1.); }`,fragmentShader:p2+`uniform float uSn; varying float a; varying vec2 u; void main(){ if(a<.01) discard; float k=uSn>.5?smoothstep(1.,.3,length(u))*.9:.26*(1.-abs(u.x)); vec3 c=uHor*(uSn>.5?1.05:.95)+vec3(1.,.7,.4)*uNight*.05; gl_FragColor=vec4(`+(r?`grade(c)`:`c`)+`,k*a);`+(r?`
#include <colorspace_fragment>
`:``)+`}`}),T5.rain=new gc(s,T5.rm),T5.rain.frustumCulled=!1,T5.rain.renderOrder=7,e.add(T5.rain)}function r7(e,t,n,r,i,a,o,s,c,l,u,d,f=1){let p=t7=(t7+1)%E5,m=p*3;e7.x[m]=t,e7.x[m+1]=n,e7.x[m+2]=r,e7.v[m]=i,e7.v[m+1]=a,e7.v[m+2]=o,e7.l[p]=e7.L[p]=s,e7.k[p]=e,e7.s[p]=c,e7.c.set([l,u,d,f],p*4)}function i7(e,t,n,r=1,i=16){let a=.35+.9*(1-P.night);for(let o=0;o<i;o++){let i=L()*6.28,o=(.5+L()*1.6)*r;r7(0,e+Math.cos(i)*.12,t,n+Math.sin(i)*.12,Math.cos(i)*o,1.4+L()*2.8*r,Math.sin(i)*o,.7+L()*.4,.035+L()*.05,.75*a,.85*a,.92*a,.7)}}function a7(e,t,n,r=90){let i=[[.9,.16,.12],[.95,.85,.3],[.2,.45,.75],[.35,.65,.3],[1,1,.95]];for(let a=0;a<r;a++){let r=L()*6.28,a=1+L()*4,o=i[L()*5|0];r7(3,e,t,n,Math.cos(r)*a,4+L()*5,Math.sin(r)*a,3+L()*2,.07+L()*.05,...o,1)}}function o7(e,t,n,r=[.6,.52,.4]){r7(2,e+(L()-.5)*.2,t+.04,n+(L()-.5)*.2,(L()-.5)*.5,.3+L()*.3,(L()-.5)*.5,.7,.28,...r,.22)}var s7=0;function c7(e,t,n,r){let i=e7.v,a=e7.x,o=R.uWindDir.value,s=R.uWind.value;for(s7+=e;s7>.05;){s7-=.05;let e=r.position.x+(L()-.5)*22*2,t=r.position.z+(L()-.5)*22*2,n=g3(e,t);if(r.position.y-n<25&&R.uPlan.value<.1){let r=R.uSpring.value>.5,i=R.uAutumn.value>.5;if(r&&L()<.2||i&&L()<.55){let i=_3(e,t);i!==14&&i!==0&&r7(1,e,n+2.5+L()*4,t,o.x*s*2,-.5,o.y*s*2,7,r?.055:.1,...r?[1,.8,.88]:L()<.5?[.75,.36,.06]:[.62,.16,.05],1)}if(P.night>.6&&R.uWinter.value<.5&&!i&&L()<.8){let r=_3(e,t);r>=1&&r<=7&&r7(4,e,n+.4+L()*1.4,t,0,0,0,3+L()*3,.11,1.6,2,.35,0)}}}for(let n=0;n<E5;n++){if(e7.l[n]<=0){e7.c[n*4+3]&&(e7.c[n*4+3]=0);continue}let r=n*3,c=e7.k[n];e7.l[n]-=e;let l=e7.l[n]/e7.L[n];if(c===0)i[r+1]-=9.8*e,e7.c[n*4+3]=.7*Math.min(1,l*3),a[r+1]<g3(a[r],a[r+2])-.02&&i[r+1]<0&&_3(a[r],a[r+2])!==18&&(e7.l[n]=0);else if(c===1||c===3){let u=c===3?1.6:1;i[r+1]=Math.max(i[r+1]-9*e,-.75*u),i[r]+=(o.x*s*1.6+Math.sin(t*2+n)*.5-i[r])*e*1.6,i[r+2]+=(o.y*s*1.6+Math.cos(t*1.7+n)*.5-i[r+2])*e*1.6,a[r+1]<g3(a[r],a[r+2])+.03&&(i[r]=i[r+1]=i[r+2]=0,e7.l[n]-=e),e7.c[n*4+3]=Math.min(1,l*4)}else c===2?(e7.s[n]+=e*.5,e7.c[n*4+3]=.22*l):c===4?(i[r]=Math.sin(t*.9+n)*.35,i[r+1]=Math.sin(t*1.3+n*2)*.22,i[r+2]=Math.cos(t*.8+n*3)*.35,e7.c[n*4+3]=Math.max(0,Math.sin(t*2.6+n*1.7))*Math.min(1,l*4,(1-l)*6)):c===6?(i[r+1]=.5,e7.c[n*4+3]=Math.min(1,l*2)):(i[r+1]-=3*e,e7.c[n*4+3]=l);a[r]+=i[r]*e,a[r+1]+=i[r+1]*e,a[r+2]+=i[r+2]*e}for(let e of[`position`,`c`,`s`])T5.g.attributes[e].needsUpdate=!0;T5.m.uniforms.uPx.value=(P.H||800)*.5*r.projectionMatrix.elements[5];let c=P.E.snow>.1;T5.rm.uniforms.uSn.value=+!!c;let l=c?P.E.snow:R.uRain.value;T5.rm.uniforms.uAmt.value=F(l*.75),T5.rain.visible=l>.03&&R.uPlan.value<.3}var J={x:-470,y:0,z:-110,yaw:0,vx:0,vz:0,vy:0,speed:0,ground:!0,ph:0,bike:!1,wheel:0,crank:0,steer:0,lean:0,pitch:0,bikeCol:0xc9493f,show:!0,J:new Float32Array(12),body:{x:0,y:0,z:0,yaw:0,sc:1.02,hd:1,fl:0,top:0,bot:0,acc:0,sk:.22},act:null,dist:0,air:0,km:0},Y={yaw:0,pitch:.16,dist:4.6,want:4.6,fp:!1,tx:0,ty:0,tz:0,cut:1,shake:0,fov:62},l7=[{top:0xc9493f,bot:2896960,acc:0xe8e2d3,sk:.22,fl:e5.LONG|e5.PACK},{top:0xe8e2d3,bot:3428459,acc:0xc9493f,sk:1.3,fl:e5.SHORT|e5.PACK},{top:3098712,bot:0xc4b69b,acc:0xd9a441,sk:.15,fl:e5.SCARF|e5.PACK},{top:0xd9a441,bot:4934213,acc:3098712,sk:2.6,fl:e5.BUN|e5.PACK|e5.TEE},{top:8231532,bot:0xd7d0c0,acc:0xc9493f,sk:1.75,fl:e5.SHORT|e5.CAP|e5.TEE|e5.SHORTS}];function u7(e){let t=l7[e%l7.length];J.look=e;let n=J.body;n.top=bx(t.top),n.bot=bx(t.bot),n.acc=bx(t.acc),n.sk=t.sk,n.fl0=t.fl}function d7(e,t,n=0){J.x=e,J.z=t,J.y=T3(e,t,B(e,t)+.3,.3),J.yaw=n,Y.yaw=n,J.vx=J.vz=J.vy=J.speed=0,J.act=null,J.ground=!0,Y.cut=1,P.mode!==`walk`&&(P.mode=`walk`)}var f7=e=>e===15||e===13||e===14||e===16||e===12?1:e===9||e===10||e===23||e===11||e===17||e===22||e===25?.92:e===8?.78:e===18?.25:e===20?.35:.56,p7=(e,t,n)=>_3(e,t)===19&&n<g3(e,t)+.3;function m7(e,t){J.bike=e,e?(J.speed=Math.max(0,J.speed),J.steer=J.lean=0,t&&(J.bikeCol=t)):J.speed=0,P.onMount?.(e)}var h7=null,g7=0;function _7(){let e=z.cycle,t=-1,n=36;for(let r=0;r<e.n;r++){let i=(e.x[r]-J.x)**2+(e.z[r]-J.z)**2;i<n*n&&i<1600&&(n=Math.sqrt(i),t=r)}if(t<0)return null;let r=null,i=1e9,a=new Set([t,...e.adj[t]]);for(let t of a)for(let n of e.adj[t]){let a=e.x[n]-e.x[t],o=e.z[n]-e.z[t],s=Math.hypot(a,o)||1,c=F(((J.x-e.x[t])*a+(J.z-e.z[t])*o)/s/s),l=e.x[t]+a*c,u=e.z[t]+o*c,d=Math.hypot(l-J.x,u-J.z),f=Math.atan2(a,o);Math.abs(u2(J.yaw,f))>Math.PI/2&&(f+=Math.PI);let p=d+Math.abs(u2(J.yaw,f))*1.6;p<i&&(i=p,r={x:l,z:u,y:f,d})}return r}function v7(e,t){let n=P.mode===`walk`&&!P.lock,r=n?V.mx:0,i=n?V.my:0,a=J.ph,o=_3(J.x,J.z),s=o===18&&J.y<g3(J.x,J.z)-.2;if(J.inW=s,J.act){J.act.pose(e,t),y7(e,t,o);return}if(J.bike){let t=f7(o);J.wind=V.run&&i>.1&&J.speed>2?Math.max(0,(J.wind??1)-e*.085):Math.min(1,(J.wind??1)+e*.11),J.sprint=V.run&&J.wind>.02&&(i>.05||V.touch);let a=(J.sprint?11.4:7)*t,s=i,c=0;if(Math.hypot(r,i)>.1){if(V.touch||V.joy.on){let e=Y.yaw+Math.atan2(-r,i);c=F(u2(J.yaw,e)*1.4,-1,1),i<-.6&&J.speed>.5&&(c=0)}else c=-r}let l=s>.05||V.touch&&Math.hypot(r,i)>.15&&i>-.6?V.touch?Math.hypot(r,i):s:0;if(l){let t=a*l,n=J.sprint?3.1:2.3;J.speed=J.speed<t?Math.min(t,J.speed+n*(1.12-.85*J.speed/Math.max(t,.1))*e*(J.speed<2?1.5:1)):J.speed+(t-J.speed)*e*.35}else J.speed=i<-.05?J.speed>.1?Math.max(0,J.speed-(R.uWet.value>.5?5:7.5)*-i*e):Math.max(-1.1,J.speed-2*e):I(J.speed,0,.07+(1-t)*.8,e);let u=(g3(J.x+Math.sin(J.yaw),J.z+Math.cos(J.yaw))-g3(J.x-Math.sin(J.yaw),J.z-Math.cos(J.yaw)))/2;J.speed-=u*7*e,(g7-=e)<0&&(g7=.12,(h7=o===15||o===25||h7?_7():null)&&h7.d>3.2&&(h7=null));let d=0;if(h7&&Math.abs(c)<.12&&J.speed>1.5&&P.assist!==!1){let e=Math.cos(h7.y),t=-Math.sin(h7.y),n=(J.x-h7.x)*e+(J.z-h7.z)*t,r=u2(J.yaw,h7.y-F(n*.3,-.5,.5));Math.abs(r)<1&&(d=F(r*1.7,-.8,.8)*l2(1.5,4,J.speed))}let f=.66/(1+Math.abs(J.speed)*.165),p=(c+d*(1-Math.min(1,Math.abs(c)*8)))*f;J.steer=I(J.steer,p,c*J.steer<0?11:6.5,e);let m=J.speed/1.04*Math.tan(J.steer),h=(o===8||o<=7?5.4:8.2)*(R.uWet.value>.5?.72:1),g=Math.abs(m*J.speed);g>h&&(m*=h/g);let _=J.ground&&i<-.55&&J.speed>3.2?1:0;J.skid=I(J.skid||0,_,_?9:5,e),J.skid>.2&&J.speed>1&&(m+=J.steer*3.2*J.skid,J.skT=(J.skT||0)-e,J.skT<0&&(J.skT=.06,P.audio.skid?.(Math.min(1,J.speed/8)*J.skid),o7(J.x-Math.sin(J.yaw)*.5,J.y,J.z-Math.cos(J.yaw)*.5))),J.tn=m,J.yaw+=m*e,J.lean=I(J.lean,F(-m*J.speed/9.8,-.66,.66)+(J.sprint&&J.speed>3&&J.speed<11?Math.sin(J.crank)*.07:0),7.5,e),J.pitch=I(J.pitch,J.ground?0:F(J.vy*.06,-.25,.4),8,e),V.jumpHit&&n&&J.ground&&(J.vy=3.9,J.ground=!1,P.audio.pop?.()),J.vx=Math.sin(J.yaw)*J.speed,J.vz=Math.cos(J.yaw)*J.speed,J.wheel+=J.speed*e/.34,l?(J.crank+=Math.max(J.speed,.6)*e*(J.speed>7.5?.95:J.speed>4.5?1.1:1.35),J.coast=!1):(J.coast=!0,J.rt=(J.rt||0)-e*J.speed,J.rt<0&&J.speed>1&&(J.rt=.42,P.audio.ratchet?.())),J.coast||(J.rt=0),J.speed>5&&o===8&&L()<e*14&&o7(J.x-Math.sin(J.yaw)*.5,J.y,J.z-Math.cos(J.yaw)*.5),R.uWet.value>.5&&J.speed>4&&L()<e*20&&r7(0,J.x-Math.sin(J.yaw)*.8,J.y+.1,J.z-Math.cos(J.yaw)*.8,-J.vx*.1,1.8,-J.vz*.1,.5,.03,.7,.8,.85,.6),P.audio.roll?.(J.ground?J.speed:0,o)}else{V.hit.has(`KeyQ`)&&n&&(J.auto=!J.auto),(i<-.2||!n)&&(J.auto=!1);let t=J.auto?1:i,a=Math.min(1,Math.hypot(r,t));J.runT=V.run&&a>.5&&J.ground?Math.min(1,(J.runT||0)+e*.45):Math.max(0,(J.runT||0)-e*2);let c=(P.slow&&J.ground?1.2:V.run?5.4+1.7*l2(0,1,J.runT):2.55)*Math.min(1,a*1.05);s&&(c*=.5),o===20&&(c*=.8),(o===5||o===6||o===7)&&(c*=.9);let l=0,u=0;if(a>.06){let n=Y.yaw+Math.atan2(-r,t),i=u2(J.yaw,n);if(c*=1-.35*l2(1.2,2.8,Math.abs(i))*Math.min(1,J.speed/3),l=Math.sin(n)*c,u=Math.cos(n)*c,J.fy==null){let t=i*Math.min(1,e*(J.speed>4?7.5:11));J.yaw+=t,J.turn=I(J.turn||0,t/Math.max(e,.004),8,e)}}else J.turn=I(J.turn||0,0,8,e);J.fy!=null&&(J.yaw+=u2(J.yaw,J.fy)*Math.min(1,e*12));let d=J.ground?a>.06?J.speed<c?6.5:8:10:2.2;J.coy=J.ground?.12:Math.max(0,(J.coy||0)-e),J.jb=V.jumpHit?.14:Math.max(0,(J.jb||0)-e),!J.ground&&!V.jump&&J.vy>2.2&&!J.tr&&J.jv&&(J.vy-=16*e),J.vx=I(J.vx,l,d,e),J.vz=I(J.vz,u,d,e),J.speed=Math.hypot(J.vx,J.vz),(J.jb>0||V.jump&&J.tr)&&(J.ground||J.coy>0)&&n&&!P.noJump&&(J.vy=4.7+Math.min(.5,J.speed*.07),J.ground=!1,J.air=0,J.jb=J.coy=0,J.jv=1,P.audio.step?.(o,.8)),P.audio.roll?.(0,0)}let c=J.x,l=J.z,u=J.x+J.vx*e,d=J.z+J.vz*e,f=J.bike?.42:.26,p=J.bike?.22:.36,m=e6(u,d,f,J.y,1.6,p);if(m[2]){let t=m[0]-u,n=m[1]-d;if(J.bike){let r=Math.hypot(t,n)/Math.max(e,.004);r>3?(J.speed*=.35,Y.shake=Math.min(.5,r*.05),P.audio.kick?.()):J.speed*=1-Math.min(.8,r*e*3)}if(u=m[0],d=m[1],!J.bike){J.vx=(u-c)/e,J.vz=(d-l)/e;let t=Math.hypot(J.vx,J.vz);t>6&&(J.vx*=6/t,J.vz*=6/t)}}(p7(u,d,J.y)||u<-1040||u>720||d<-720||d>720)&&(u=c,d=l,J.speed*=J.bike?.2:1),J.x=u,J.z=d;let h=Math.hypot(u-c,d-l);J.dist+=h,J.bike&&(J.km+=h);let g=T3(J.x,J.z,J.y,p);if(J.tr=null,!J.bike)for(let e of d8.tramp)Math.hypot(e.x-J.x,e.z-J.z)<e.r*.92&&(J.tr=e);let _=J.tr?Math.max(g,J.tr.y):g;if(J.ground)J.y-_>.45?(J.ground=!1,J.vy=0):J.y=J.y>_?I(J.y,_,16,e):I(J.y,_,22,e),J.tr&&V.jump&&(J.vy=5.2,J.ground=!1);else if(J.vy-=11.5*e,J.y+=J.vy*e,J.air+=e,J.top=Math.max(J.top||0,J.y-_),J.y<=_&&J.vy<=0){J.y=_;let e=-J.vy;if(J.tr){let t=V.jump;J.vy=t?Math.min(10.4,e*.97+1.15):e*.55,J.vy<1.3&&(J.vy=0,J.ground=!0),P.audio.boing?.(e/10),P.onBounce?.(J.top,t),J.top=0}else J.ground=!0,J.vy=0,J.top=0,J.jv=0,J.land=F(e*.16,0,1),e>2&&P.audio.step?.(o,Math.min(2,e*.25)),e>7&&(Y.shake=.2),_3(J.x,J.z)===18&&(i7(J.x,J.y+.3,J.z,1.2,26),P.audio.splash?.(1))}s?(J.speed>.5&&L()<e*9&&i7(J.x,J.y+.35,J.z,.5,4),R.uFoot.value.z=I(R.uFoot.value.z,F(J.speed*.5+.15),4,e)):R.uFoot.value.z=I(R.uFoot.value.z,0,2,e),J.bike||(J.ph+=J.speed*e*(J.speed>3?2.75:4.05),J.ground&&Math.floor(J.ph/Math.PI+.5)!==Math.floor(a/Math.PI+.5)&&J.speed>.4&&(P.audio.step?.(o,J.speed>3?1.5:1),J.speed>3.5&&(o===8||o===20)&&o7(J.x,J.y,J.z))),y7(e,t,o)}function y7(e,t,n){let r=J.body,i=J.J;if(r.x=J.x,r.y=J.y,r.z=J.z,r.yaw=J.yaw,r.fl=r.fl0|(R.uRain.value>.3&&!J.act&&!J.bike?e5.UMB:0),R.uFoot.value.x=J.x,R.uFoot.value.y=J.z,!J.act){if(J.bike){if(Ex(i,J.coast?`coast`:`cycle`,J.crank),J.up=I(J.up||0,J.sprint&&!J.coast&&J.speed>2.5?1:0,5,e),J.up>.02&&(i[8]+=.16*J.up,i[9]+=.1*J.up,i[0]-=.22*J.up,i[1]-=.22*J.up,i[2]-=.34*J.up,i[3]-=.34*J.up,i[4]+=.12*J.up,i[5]+=.12*J.up),J.coast&&Math.abs(J.lean)>.2){let e=+(J.lean<0);i[+!!e]=1.25,i[e?3:2]=1.6}r.x-=Math.cos(J.yaw)*-Math.sin(J.lean)*-0,i[10]=-J.steer}else J.ground?(Ex(i,`move`,J.ph,J.speed/1.9,t,1),J.land>.02&&(J.land*=Math.exp(-e*7),i[9]-=.13*J.land,i[0]+=.5*J.land,i[1]+=.5*J.land,i[2]+=.95*J.land,i[3]+=.95*J.land,i[8]+=.2*J.land),J.speed>3&&(i[8]+=Math.min(.1,Math.abs(J.turn||0)*.02)),J.emote&&J.emote.t>0?(J.emote.t-=e,Ex(i,J.emote.k,0,1,t,0)):r.fl&e5.UMB&&(i[5]=.55,i[7]=1.45)):Ex(i,`air`,0);J.over?.(i,e,t)}}function b7(e,t=`sit`){P.mode=`seat`,e.who=J,J.ret=[J.x,J.z],J.x=e.x,J.z=e.z,J.y=e.y,J.yaw=e.yaw,J.vx=J.vz=J.speed=0,J.act={seat:e,pose:(e,n)=>{Ex(J.J,J.sitPose||t,0,2,n,0),J.J[10]=F(u2(J.yaw,Y.yaw),-1,1)*.7},end:()=>{e.who=null,J.x+=Math.sin(J.yaw)*.55,J.z+=Math.cos(J.yaw)*.55,J.y=T3(J.x,J.z,B(J.x,J.z)+.5,.3)}}}function x7(){J.act?.end?.(),J.act=null,J.sitPose=null,P.mode=`walk`,J.ground=!0,J.vy=0}var S7=new M;function C7(e){let t=(V.touch?.0031:.0024)*(P.sens||1);Y.yaw-=V.dx*t,Y.pitch=F(Y.pitch+V.dy*t*.8*(P.invY?-1:1),-.75,1.35),Y.want=F(Y.want+V.zoom*(.5+Y.want*.14),.3,16),Y.idle=Math.abs(V.dx)+Math.abs(V.dy)>1?0:(Y.idle||0)+e}function w7(e,t,n){C7(e);let r=innerHeight>innerWidth,i=Y.want<.7;Y.fp=i,J.bike&&J.speed>1.2&&Y.idle>.6&&!i?(Y.yaw+=u2(Y.yaw,J.yaw+F((J.tn||0)*.22,-.35,.35))*Math.min(1,e*(1.6+J.speed*.16)),V.touch||(Y.pitch=I(Y.pitch,.13,.5,e))):!J.bike&&!V.touch&&J.speed>2&&Y.idle>1.6&&Math.abs(V.mx)>.2&&V.my>-.2?Y.yaw+=u2(Y.yaw,J.yaw)*Math.min(1,e*.7):V.touch&&V.joy.on&&J.speed>1&&Y.idle>.6&&(Y.yaw+=u2(Y.yaw,J.yaw)*Math.min(1,e*.75)),i&&J.bike&&(Y.yaw+=u2(Y.yaw,J.yaw)*Math.min(1,e*(Y.idle>.5?3:0)));let a=J.act?P.mode===`seat`?.82:1.2:J.bike?1.55:1.52;Y.cut||1-Math.exp(-e*16);let o=Y.cut?1:1-Math.exp(-e*(J.tr?7:10));Y.tx=J.x,Y.tz=J.z,Y.ty+=(J.y+a-Y.ty)*o,Y.cut=0;let s=i?Y.pitch:Y.pitch<.02?.02+(Y.pitch-.02)*.18:Y.pitch,c=Y.pitch-(Y.tilt||0),l=Math.cos(s),u=Math.sin(s),d=Math.sin(Y.yaw),f=Math.cos(Y.yaw),p=Y.want+(J.bike?.5+J.speed*.13:Math.max(0,J.speed-3)*.1);if(i&&(p=0),i)J.show=!1,n.position.set(J.x+d*.12,J.y+(J.act?.78:J.bike?1.62:1.66)+(J.ground&&!J.bike?Math.abs(Math.sin(J.ph))*.035*Math.min(1,J.speed/2):0),J.z+f*.12);else{J.show=!0;let t=F((p-1.2)*.1,0,.42)*(r?.3:1),i=Y.tx-f*t,a=Y.tz+d*t,o=p;for(let e=1;e<=14;e++){let t=p*e/14+.2,n=i-d*l*t,r=a-f*l*t,s=Y.ty+u*t;if(s<B(n,r)+.22||t6(n,s,r)){o=Math.max(.7,p*(e-1)/14-.1);break}}Y.dist=o<Y.dist?I(Y.dist,o,22,e):I(Y.dist,o,4,e),o=Y.dist,n.position.set(i-d*l*o,Y.ty+u*o,a-f*l*o);let s=B(n.position.x,n.position.z)+.18;n.position.y<s&&(n.position.y=s)}let m=i?0:.06;if(S7.set(d*Math.cos(c),-Math.sin(c)+m,f*Math.cos(c)).add(n.position),Y.shake>.001&&(Y.shake*=Math.exp(-e*7),n.position.x+=(L()-.5)*Y.shake*.3,n.position.y+=(L()-.5)*Y.shake*.3),n.up.set(0,1,0),n.lookAt(S7),J.bike&&(n.rotateZ(-J.lean*.16),J.ground&&!i)){let e=_3(J.x,J.z),r=(e===8||e<=7?.012:e===9||e===10?.005:.0015)*Math.min(1,J.speed/7);n.position.y+=Math.sin(t*47)*r+Math.sin(t*31)*r}let h=(r?72:60)+(J.bike?F(J.speed-3.5,0,9)*1.9:F(J.speed-3,0,4.2)*1.5);Y.fov=I(Y.fov,P.fovSet||h,4,e),Math.abs(n.fov-Y.fov)>.02&&(n.fov=Y.fov,n.updateProjectionMatrix())}var T7=[],E7,e9,t9,n9=0,r9=0,i9=[0,1,4,5,7,null,5,4,5,4,1,4,0,null,null,null,7,8,10,8,7,null,5,7,5,4,1,0,1,null,0,null,12,null,10,8,7,8,5,7,4,5,1,4,0,null,1,4,5,7,4,5,1,4,0,1,-2,0,1,4,0,null,null,null],a9=[0,7,0,7,0,7,0,7,-5,2,-5,7,-2,5,0,7],o9=(e,t,n,r,i={})=>{let a={x:e,z:t,from:n,to:r,on:!1,a:[],m:[],R:230,...i};return T7.push(a),a},s9=(e,t,n,r,i,a,o={})=>{let s=a5(L,!!a),c={...s,fl:s.fl&~e5.PACK,k:`still`,act:i,x:t,z:n,y:T3(t,n,B(t,n)+.5,.3),yaw:r,sc:a?.62+L()*.12:.96+L()*.09,hd:a?1.22:1,h:L(),v:0,ph:0,kid:a,keep:!0,fix:!0,hide:!0,...o};return e.a.push(c),q.agents.push(c),c},c9=(e,t)=>(t.visible=!1,e.m.push(t),E7.add(t),t);function l9(e,t,n,r=[1,2]){for(let i=0;i<160;i++){let a=i*2.4,o=Math.sqrt(i)*1.6,s=e+Math.cos(a)*o,c=t+Math.sin(a)*o,l=!0;for(let e=0;e<9&&l;e++){let t=e*.785,i=e?n:0,a=s+Math.cos(t)*i,o=c+Math.sin(t)*i,u=B(a,o);(!r.includes(_3(a,o))||T3(a,o,u+3,0)-u>.06)&&(l=!1)}if(l&&z.trees.every(e=>Math.abs(e.x-s)>2.2||Math.abs(e.z-c)>2.2))return[s,c]}return null}var u9=(e,t,n,r,i)=>{let a=t-e.x,o=n-e.z,s=Math.hypot(a,o);return e.wait=1e9,e.k=`walk`,e.v=I(e.v,s>.3?r:0,5,i),s>.05&&(e.yaw+=u2(e.yaw,Math.atan2(a,o))*Math.min(1,i*7),e.x+=a/s*Math.min(s,e.v*i),e.z+=o/s*Math.min(s,e.v*i)),s};function d9(e,t,n){E7=e;let r=d8.mat;{let e=t.jets,n=e.reduce((t,n)=>[t[0]+n.x/e.length,t[1]+n.z/e.length],[0,0]),r=o9(n[0],n[1],9.5,19.5,{warm:!0});for(let t=0;t<5;t++){let n=e[L()*e.length|0];s9(r,n.x+1,n.z+1,0,`move`,!0,{fn(n,r){(!n.g||(n.w-=r)<0)&&(n.g=e[L()*e.length|0],n.w=2+L()*4,n.cheer=+(L()<.4));let i=u9(n,n.g.x+Math.sin(t*2)*.5,n.g.z+Math.cos(t*2)*.5,2.1+t*.2,r);n.pose=i<.7&&n.cheer?`cheer`:null,i<.7&&n.v>.8&&L()<r*8&&Math.hypot(n.x-J.x,n.z-J.z)<40&&r7(0,n.x,n.y+.1,n.z,(L()-.5)*2,1.6,(L()-.5)*2,.5,.04,.8,.9,1,.7)}})}for(let[e,t]of[[-7,-5],[-6.2,-4.4],[8,4]]){let i=n[0]+e,a=n[1]+t;_3(i,a)<18&&s9(r,i,a,Math.atan2(-e,-t),e>0?`phone`:`move`)}}{let e=[...d8.tramp].sort((e,t)=>e.r-t.r).filter((e,t,n)=>t<n.length-1).slice(0,2);if(e.length){let t=o9(e[0].x,e[0].z,10,19.5);e.forEach((e,n)=>s9(t,e.x,e.z,n*2,`air`,!0,{fn(t,r,i){let a=.95+n*.13,o=(i+n*.4)%a/a,s=5*o*(1-o);t.y=e.y+s,t.act=s>.35?Math.floor((i+n*.4)/a)%3?`air`:`cheer`:`move`,t.yaw+=r*.5}}))}}{let e=d8.swings[1],t=o9(e.m.position.x,e.m.position.z,9,20,{flip:t=>e.busy=t}),n=new Float32Array(12);s9(t,e.m.position.x,e.m.position.z,0,`move`,!0,{J:n,fn(t,r,i){e.a=Math.sin(i*2.02)*.62,e.v=Math.cos(i*2.02)*1.25;let a=2.4;t.x=e.m.position.x,t.y=e.m.position.y-Math.cos(e.a)*a+.03-.47*t.sc,t.z=e.m.position.z+Math.sin(e.a)*a,t.yaw=0,Ex(n,`swing`,0,Math.max(-.8,Math.min(.8,e.v*.5)),i)}})}let i=[`#c9493f`,`#34506b`,`#d9a441`,`#7d9a6c`,`#b98aa8`,`#e8e2d3`];[[-361,-20],[-340,-52],[-350,96],[-392,150],[-300,150],[-150,118],[-205,95],[20,-60]].forEach(([e,t],n)=>{let a=l9(e,t,2.4);if(!a)return;let o=o9(a[0],a[1],11,20,{warm:!0,R:190}),s=B(...a),c=i[n%6],l=[{g:p8(1.9,.02,1.6),color:c,mt:4,m:K(0,.1,0)}];for(let e=-2;e<=2;e++)l.push({g:p8(1.9,.004,.1),color:`#f1ede4`,mt:4,m:K(0,.113,e*.34)});l.push({g:p8(.42,.24,.28),color:`#a87848`,mt:1,m:K(.6,.23,.42,.4)},{g:m8(.05,.05,.26,8),color:`#5f7f73`,mt:0,m:K(.2,.24,.45)},{g:m8(.13,.13,.02,12),color:`#f1ede4`,mt:0,m:K(-.1,.12,.35)},{g:new Sf(.05,1),color:`#c8382a`,mt:0,m:K(-.12,.17,.36)});let u=c9(o,new gc(f8(l),r));u.castShadow=u.receiveShadow=!0,u.position.set(a[0],s,a[1]),u.rotation.y=n;let d=2+n%3;for(let e=0;e<d;e++){let t=n+e*6.28/d+.4,r=s9(o,a[0]+Math.sin(t)*.72,a[1]+Math.cos(t)*.72,t+Math.PI+(e%2?.3:-.2),`ground`,e===2);r.y=s+.1}});{n.stars;let e=o9(-287,115,7,10.8),t=[-286,111.6];for(let n=0;n<7;n++)s9(e,n?-289.6+(n-1)%3*2.2:t[0],n?115+((n-1)/3|0)*2:t[1],n?Math.PI:0,`stretch`,!1,{h:n*.01,fl:e5.TEE|e5.BUN})}{let e=l9(-370,-119,1.6,[9,10,8,11])||[-370,-119],t=o9(e[0],e[1],17.5,22.5,{tune:!0});e9=e;for(let n=0;n<6;n++){let r=n*1.047;s9(t,e[0]+Math.sin(r)*1.9,e[1]+Math.cos(r)*1.9,0,`dance`,!1,{h:n*.7,fn(t,n,i){let a=r+i*.35;t.x=e[0]+Math.sin(a)*1.9,t.z=e[1]+Math.cos(a)*1.9,t.yaw=a+Math.PI/2+Math.sin(i*1.3)*.5,t.y=B(t.x,t.z)+Math.abs(Math.sin(i*5.2+t.h))*.05}})}}{let e=e9,t=3.3,n=[0,1,2,3].map(t=>{let n=.6+t*Math.PI/2;return[e[0]+Math.sin(n)*4.1,e[1]+Math.cos(n)*4.1]}),i=[],a=[];for(let[e,r]of n){let n=B(e,r);i.push({g:m8(.035,.045,t,8),color:`#1d1f21`,mt:2,m:K(e,n+t/2,r)})}for(let[e,r]of[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]]){let[i,o]=n[e],[s,c]=n[r],l=B(i,o)+t,u=B(s,c)+t,d=[];for(let e=0;e<=14;e++){let t=e/14;d.push(new M(i+(s-i)*t,l+(u-l)*t-Math.sin(t*Math.PI)*.42,o+(c-o)*t)),e&&e<14&&e%2&&a.push(d[e])}let f=new gl(new ps().setFromPoints(d),new cl({color:1908513}));E7.add(f)}let o=new gc(f8(i),r);o.castShadow=!0,E7.add(o);let s=new Ts({color:0xffffff}),c=new tl(new Tf(.055,8,6),s,a.length);a.forEach((e,t)=>c.setMatrixAt(t,new ri().makeTranslation(e.x,e.y-.06,e.z))),c.computeBoundingSphere(),E7.add(c);let l=document.createElement(`canvas`);l.width=l.height=64;let u=l.getContext(`2d`),d=u.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,`rgba(255,190,110,1)`),d.addColorStop(.5,`rgba(255,170,90,.42)`),d.addColorStop(1,`rgba(255,150,70,0)`),u.fillStyle=d,u.fillRect(0,0,64,64);let f=new Cf(13,13,14,14).rotateX(-Math.PI/2),p=f.attributes.position;for(let t=0;t<p.count;t++)p.setY(t,T3(e[0]+p.getX(t),e[1]+p.getZ(t),B(e[0],e[1])+1,0)+.025);let m=new gc(f,new Ts({map:new nu(l),transparent:!0,blending:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));m.position.set(e[0],0,e[1]),E7.add(m),t9=()=>{let e=R.uNight.value,t=1-R.uPlan.value;s.color.setRGB(.5+2.6*e,.46+1.5*e,.4+.55*e),m.material.opacity=.34*e*t,m.visible=e*t>.02}}if(n.easel?.[1]){let e=n.easel[1];s9(o9(e.x,e.z,8.5,19),e.x+.15,e.z+.85,Math.PI,`paint`,!1,{fl:e5.CAP})}{let e=l9(-395,190,3)||l9(-68,235,3);if(e){let t=o9(e[0],e[1],10,19.5,{R:600}),n=R.uWindDir.value,r=Math.atan2(n.x,n.y),i=s9(t,e[0],e[1],r,`control`,!0),a=new ps;a.setAttribute(`position`,new Eo([0,1.3,0,-.85,.25,0,0,.25,.14,.85,.25,0,0,-1.3,0],3)),a.setAttribute(`color`,new Eo([.95,.65,.1,.1,.32,.55,.95,.9,.8,.95,.65,.1,.1,.32,.55],3)),a.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);let o=c9(t,new gc(a,new Ts({vertexColors:!0,side:2})));o.scale.setScalar(1.3);let s=new ps().setFromPoints(Array.from({length:10},()=>new M)),c=c9(t,new gl(s,new cl({color:0xf4f1e8,transparent:!0,opacity:.6})));c.frustumCulled=!1,i.fn=(e,t,n)=>{let i=r+Math.sin(n*.37)*.35,a=.85+Math.sin(n*.53)*.14;o.position.set(e.x+Math.sin(i)*Math.cos(a)*30,e.y+Math.sin(a)*30,e.z+Math.cos(i)*Math.cos(a)*30),o.lookAt(e.x,e.y,e.z),o.rotateZ(Math.cos(n*.37)*.4+Math.sin(n*5)*.04),e.yaw=i;let c=s.attributes.position;for(let t=0;t<10;t++){let n=t/9;c.setXYZ(t,e.x+(o.position.x-e.x)*n,e.y+1+(o.position.y-e.y-1)*n-Math.sin(n*3.14)*1.2,e.z+(o.position.z-e.z)*n)}c.needsUpdate=!0}}}t.scenes=T7}function f9(e,t){let n=Math.max(0,1-Math.hypot(e.x-J.x,e.z-J.z)/48)**2;if(P.tune=n,n<.01||P.cur||!P.audio?.C||(n9-=t)>0)return;n9=Math.max(0,n9+.25);let r=e=>293.66*2**(e/12),i=i9[r9%i9.length];i!==null&&P.audio.piano(r(i),.13*n,.7),r9%2==0&&P.audio.piano(r(a9[(r9>>1)%a9.length]-24),.11*n,.5),r9++}function p9(e){t9?.(),P.tune=0;let t=P.E,n=R.uRain.value>.2||t.snow>.2;for(let r of T7){let i=Math.hypot(r.x-J.x,r.z-J.z),a=t.hour>r.from&&t.hour<r.to&&!n&&!(r.warm&&t.season===3)&&i<r.R*(P.mode===`walk`?1:2)&&R.uPlan.value<.5;if(a!==r.on){r.on=a,r.flip?.(a);for(let e of r.a)e.hide=!a;for(let e of r.m)e.visible=a}a&&r.tune&&f9(r,e)}}function m9(){let e=`#f2ede0`,t=`#b94a48`,n=`#2a2c2e`,r=[],i=(e,t,n,...i)=>r.push({g:e,color:t,mt:n,m:K(...i)});i(m8(.075,.1,.62,10),e,0,0,0,.1,0,Math.PI/2),i(m8(.1,.035,.72,10),e,0,0,.005,-.56,0,-Math.PI/2+Math.PI),i(p8(1.62,.022,.27),t,0,0,.115,.08),i(p8(.5,.024,.272),e,0,0,.116,.08),i(p8(.56,.016,.15),t,0,0,.03,-.84),i(p8(.016,.22,.17),t,0,0,.13,-.85),i(p8(.12,.09,.22),`#9fc0cf`,0,0,.075,.12);for(let e of[-1,1])i(m8(.045,.045,.03,12),n,7,e*.17,-.17,.17,0,0,Math.PI/2),i(p8(.012,.14,.03),n,2,e*.11,-.1,.17,0,0,e*.8),i(p8(.012,.15,.02),n,2,e*.35,.05,.1,0,0,e*1.05);i(m8(.025,.025,.02,10),n,7,0,-.055,-.88,0,0,Math.PI/2),i(m8(.028,.001,.07,10),t,0,0,0,.46,0,Math.PI/2);let a=new oa,o=new gc(f8(r),d8.mat);o.castShadow=!0,a.add(o);let s=new gc(f8([{g:p8(.4,.03,.008),color:n,mt:0}]),d8.mat);s.position.z=.44,a.add(s),a.userData.prop=s;let c=new gc(new su(.2,20),new Ts({color:0x999999,transparent:!0,opacity:.16,side:2,depthWrite:!1}));return c.position.z=.445,a.add(c),a.userData.disc=c,a}var h9=class{constructor(e,t,n){this.R=n,this.i=0,this.g=new oa,this.r=t.map((e,r)=>{let i=new gc(new Ef(n,n*.035,8,40),new Ts({color:0xffffff,transparent:!0,opacity:.85}));i.position.set(e[0],e[1],e[2]);let a=t[r+1]||t[r],o=t[r-1]||t[r];return i.rotation.y=e[3]??Math.atan2(a[0]-o[0],a[2]-o[2]),this.g.add(i),i}),e.add(this.g),this.sc=e}update(e,t){this.r.forEach((t,n)=>{t.visible=n>=this.i&&n<this.i+3,t.material.color.set(n===this.i?0xd9443c:0xffffff),t.material.opacity=n===this.i?.95:.4,n===this.i&&t.scale.setScalar(1+Math.sin(e*4)*.03)});let n=this.r[this.i];return n&&n.position.distanceTo(t)<this.R*1.2?(this.i++,P.audio.ring(),!0):!1}get done(){return this.i>=this.r.length}dispose(){this.sc.remove(this.g)}};new M;var g9=new sr,_9=new pi(0,0,0,`YXZ`),v9=class{constructor(e){Object.assign(this,{x:0,y:0,z:0,yaw:0,pitch:0,roll:0,v:0,th:0,ground:!0,vmin:7,vmax:17,...e}),this.vy=0,this.t=0}step(e){let t=null;this.t+=e;let n=V.mx,r=V.my*(P.invY?-1:1),i=this.big,a=V.jump?1:V.run?.16:this.ground&&!this.rolling||this.ground?0:.62;V.jump&&(this.rolling=!0),V.run&&this.ground&&(this.rolling=!1),this.th=I(this.th,a,2.4,e);let o=B(this.x,this.z)+this.gear,s=(i?9:8.5)*this.th,c=y9(this)*this.v*this.v;if(this.v=Math.max(0,this.v+(s-c-9.8*Math.sin(this.pitch)*(this.ground?0:.55)-(this.ground?.35+(V.run?4.5:0)+(_3(this.x,this.z)<8?2.5:0):0)*Math.sign(this.v))*e),this.ground)this.yaw-=n*e*F(this.v*.25)*1.1,this.roll=I(this.roll,0,8,e),this.pitch=I(this.pitch,0,5,e),this.y=I(this.y,o,20,e),(this.v>this.vmin*1.12&&r>.1||this.v>this.vmin*1.75&&r>-.2&&this.rolling&&V.jump)&&(this.ground=!1,this.vy=1.7,this.pitch=.1,this.air=0,this.y=o+.06);else{let t=F(this.v/this.vmin,.3,1.15);this.roll=I(this.roll,n*(i?.85:1),i?1.7:3,e);let a=r*(i?.34:.5),o=F((this.vmin-this.v)/3);a=c2(a,-.55,o),V.run&&(a-=.06),this.pitch=I(this.pitch,a,(i?1.5:2.6)*t,e),this.yaw-=9.8*Math.tan(F(this.roll,-1.2,1.2))/Math.max(this.v,5)*e*(i?1.6:.8),this.air+=e;let s=o*5+Math.abs(Math.sin(this.roll))*.6;this.vy=I(this.vy,Math.sin(this.pitch)*this.v-s,5,e),this.air<.7&&(this.vy=Math.max(this.vy,1.1)),this.y+=this.vy*e;let c=R.uWind.value;this.y+=Math.sin(this.t*1.7)*c*.12*e}let l=Math.cos(this.pitch);if(this.x+=Math.sin(this.yaw)*l*this.v*e,this.z+=Math.cos(this.yaw)*l*this.v*e,!this.ground&&this.air>.5&&this.y<=o){if(this.y=o,this.vy<(i?-5.5:-3.6)||Math.abs(this.roll)>.6||[18,19].includes(_3(this.x,this.z)))t=`crash`;else{this.ground=!0,this.rolling=!1,this.vyl=this.vy,this.vy=0,this.air>4&&(t=`land`),P.audio.step(13,2);for(let e=0;e<6;e++)r7(2,this.x,this.y,this.z,L()-.5,.4,L()-.5,.6,.3,.7,.68,.6,.3)}}this.v>2&&(t6(this.x,this.y,this.z)?t=`crash`:i||n6(this.x,this.z,.9)&&this.y-B(this.x,this.z)<7&&(t=`crash`));let u=i?1300:260,d=i?-100:55,f=i?0:-320;return Math.hypot(this.x-d,this.z-f)>u?(this.yaw+=u2(this.yaw,Math.atan2(d-this.x,f-this.z))*e*1.5,this.far=!0):this.far=!1,this.y>(i?700:110)&&(this.y=I(this.y,i?700:110,2,e)),t}quat(){return g9.setFromEuler(_9.set(-this.pitch,this.yaw,this.roll))}},y9=e=>(e.big?9:8.5)/(e.vmax*e.vmax)*.92,b9=Math.PI*2,x9=9.8,S9,C9=new M,w9=new M,X={hoops:[],goals:[],courts:[],c:[0,0],fc:[0,0],poly:[],amb:null},T9=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),a=e[1]-t,o=e[2];e[1]=a*r+o*i+t,e[2]=-a*i+o*r};function E9(e,t,n,r,i,a=-1){let o=a<0,s=[.21*a,n,r];T9(s,1.13,o?t[7]:t[6]);{let e=t[11]*a,n=Math.cos(e),r=Math.sin(e),i=s[0]-.19*a,o=s[1]-1.4;s[0]=i*n-o*r+.19*a,s[1]=i*r+o*n+1.4}T9(s,1.4,o?t[5]:t[4]),T9(s,.92,-t[8]),s[1]+=t[9];let c=e.sc||1,l=Math.cos(e.yaw),u=Math.sin(e.yaw),d=s[0]*c,f=s[2]*c;return i.set(d*l+f*u+e.x,s[1]*c+e.y,-d*u+f*l+e.z)}var eS=new M,tS=new M,nS=new M,rS=new M,iS=new ri;function aS(e,t,n){E9(t,n,.85,.02,eS),E9(t,n,.55,.02,tS),E9(t,n,.85,.32,nS),tS.sub(eS).normalize(),nS.sub(eS).normalize(),rS.crossVectors(tS,nS).normalize(),nS.crossVectors(rS,tS),iS.makeBasis(rS,tS,nS),e.position.copy(eS),e.quaternion.setFromRotationMatrix(iS)}var oS=(e,t,n,r,i)=>{let a=a5(L,!1),o={...a,fl:a.fl&(e5.SHORT|e5.BUN|e5.LONG)|e5.SHORTS|e5.TEE,top:bx(e),bot:bx(`#24272a`),k:`still`,act:`move`,x:t,z:n,y:B(t,n),yaw:r,sc:i?.8:.97,hd:1,h:L(),v:0,ph:0,keep:!0,fix:!0,J:new Float32Array(12),vx:0,vz:0,sw:9};return q.agents.push(o),o},sS=e=>{S9.remove(e),e.traverse?.(e=>{e.geometry?.dispose(),e.material&&e.material!==d8.mat&&e.material!==tC&&e.material!==oC&&e.material.dispose()})},cS=e=>{e.keep=!1,e.dead=!0};function lS(e,t,n,r){let i=Math.hypot(e.vx,e.vz);return e.ph+=i*n*(i>3?2.9:4),Ex(t,`move`,e.ph,i/1.9,r,e.h||0),i<.6&&(t[0]=t[1]=.28,t[2]=t[3]=.55,t[9]=-.05,t[8]=.12),i}var uS,dS=[];function fS(e,t,n,r,i,a){let o=new ps;return o.setAttribute(`position`,new Eo([...e,...t,...n,...r],3)),o.setAttribute(`uv`,new Eo([0,0,i,0,i,a,0,a],2)),o.setIndex([0,1,2,0,2,3]),o.computeVertexNormals(),o}function pS(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.strokeStyle=`rgba(255,255,255,1)`,t.lineWidth=7,t.strokeRect(0,0,64,64);let n=new nu(e);return n.wrapS=n.wrapT=l,n.colorSpace=tn,n.anisotropy=4,new dp({map:n,transparent:!0,side:2,depthWrite:!1})}var mS=e=>{let t=[],n=[],r=[],i=[],a=0;for(let o of e){t.push(...o.attributes.position.array),n.push(...o.attributes.normal.array),r.push(...o.attributes.uv.array);for(let e of o.index.array)i.push(e+a);a+=o.attributes.position.count}let o=new ps;return o.setAttribute(`position`,new Eo(t,3)),o.setAttribute(`normal`,new Eo(n,3)),o.setAttribute(`uv`,new Eo(r,2)),o.setIndex(i),o},hS=[`#c9493f`,`#34608f`,`#e0b23c`],gS=()=>[H(`Red`,`Kırmızı`),H(`Blue`,`Mavi`),H(`Yellow`,`Sarı`)];function _S(e){S9=e;let t=z.world.sports,n=[],r=(e,t,r,i)=>n.push({g:e,color:t,mt:r,m:i});uS=pS();let i=t.courts[0];X.c=[i[0],-i[1]];for(let e of[[`Tennis`,-34.5,-586],[`North entrance`,58,618],[`South entrance`,58,-604],[`West entrance`,-962,72],[`Neighbourhood plots`,-608,-9],[`Forest play`,-602,290],[`Orchard play`,-5,-480]])z.world.labels.some(t=>t[0]===e[0])||z.world.labels.push(e);t.rim.forEach((e,n)=>{t.hoop[n];let i=e[0],a=-e[1],o=Math.hypot(X.c[0]-i,X.c[1]-a),s=(X.c[0]-i)/o,c=(X.c[1]-a)/o,l=Math.atan2(s,c),u=B(i,a),d=i-s*1.32,f=a-c*1.32,p=u+3.05,m=i-s*.39,h=a-c*.39;r(m8(.085,.1,3.5,12),`#2b2f31`,2,K(d,u+1.75,f)),r(m8(.17,.17,1.8,14),`#b94a48`,4,K(d,u+.95,f));for(let e of[3.05,3.4])r(p8(.07,.07,.95),`#2b2f31`,2,K(i-s*.88,u+e+.1,a-c*.88,l));r(p8(1.8,1.05,.04),`#f4f1e8`,5,K(m,p+.4,h,l));for(let[e,t,n,i]of[[.63,.05,0,.5],[.63,.05,0,.06],[.05,.45,-.29,.28],[.05,.45,.29,.28]])r(p8(e,t,.05),`#b94a48`,0,K(m,p,h,l).multiply(K(n,i,0)));for(let[e,t,n,i]of[[1.86,.05,0,.925],[1.86,.05,0,-.125],[.05,1.1,-.92,.4],[.05,1.1,.92,.4]])r(p8(e,t,.06),`#2b2f31`,2,K(m,p,h,l).multiply(K(n,i,0)));r(new Ef(.232,.012,8,28),`#d2452f`,2,K(i,p,a,0,Math.PI/2)),r(p8(.14,.02,.16),`#d2452f`,2,K(i-s*.3,p-.01,a-c*.3,l)),C3(d,f,.16,.16,-l,u-1,u+3.5);let g=[];for(let e=0;e<12;e++){let t=e/12*b9,n=(e+1)/12*b9,r=(e,t,n)=>[Math.cos(e)*t,n,Math.sin(e)*t];g.push(fS(r(t,.225,0),r(n,.225,0),r(n,.15,-.24),r(t,.15,-.24),1,2),fS(r(t,.15,-.24),r(n,.15,-.24),r(n,.125,-.44),r(t,.125,-.44),1,2))}let _=new gc(mS(g),uS);_.position.set(i,p,a),S9.add(_),X.hoops.push({x:i,z:a,y:p,dx:s,dz:c,a:l,nm:_,w:0,gy:u,bX:m,bZ:h})}),X.poly=t.futsal.map(([e,t])=>[e,-t]);{let e=0,t=0;for(let n of X.poly)e+=n[0]/X.poly.length,t+=n[1]/X.poly.length;X.fc=[e,t]}if(t.goal.forEach((e,t)=>{let n=e[0],i=-e[1],a=Math.hypot(X.fc[0]-n,X.fc[1]-i),o=(X.fc[0]-n)/a,s=(X.fc[1]-i)/a,c=Math.atan2(o,s),l=B(n,i),u=n+o*.42,d=i+s*.42,f=K(u,l,d,c),p=(...e)=>f.clone().multiply(K(...e));for(let e of[-1.5,1.5])r(m8(.045,.045,2,8),`#f4f1e8`,2,p(e,1,0)),r(p8(.05,.05,.95),`#8e938f`,2,p(e,.03,-.45)),r(p8(.04,.04,1.42),`#8e938f`,2,p(e,1.12,-.72,0,1.02));r(p8(3.09,.09,.09),hS[t],2,p(0,2,0)),r(p8(3.05,.05,.05),`#8e938f`,2,p(0,.03,-.92));let m=(e,t,n)=>C9.set(e,t,n).applyMatrix4(f).toArray();dS.push(fS(m(-1.5,2,-.05),m(1.5,2,-.05),m(1.5,.02,-.92),m(-1.5,.02,-.92),24,17));for(let e of[-1.5,1.5])dS.push(fS(m(e,2,-.02),m(e,0,0),m(e,0,-.92),m(e,.02,-.92),16,7));C3(n-o*.5,i-s*.5,1.5,.06,-c,l-1,l+1.2);for(let e of[-1.5,1.5])m(e,0,0),C3(C9.x,C9.z,.06,.06,0,l-1,l+2);X.goals.push({x:u,z:d,dx:o,dz:s,a:c,gy:l})}),t.net.forEach((e,t)=>{let n=[e[0],-e[1]],i=[e[2],-e[3]],a=t<2?`badm`:t===2?`mini`:`tennis`,o={badm:1.55,mini:.85,tennis:1}[a],s=a===`badm`?.79:.06,c=B((n[0]+i[0])/2,(n[1]+i[1])/2),l=Math.hypot(i[0]-n[0],i[1]-n[1]),u=Math.atan2(-(i[1]-n[1]),i[0]-n[0]);for(let e=0;e<8;e++){let t=e=>[c2(n[0],i[0],e),c+o-Math.sin(e*Math.PI)*.05,c2(n[1],i[1],e)],a=t(e/8),d=t((e+1)/8);dS.push(fS(a,d,[d[0],c+s,d[2]],[a[0],c+s,a[2]],l/8*11,(o-s)*11)),r(p8(l/8+.02,.06,.02),`#f7f4ec`,4,K((a[0]+d[0])/2,(a[1]+d[1])/2,(a[2]+d[2])/2,u))}X.courts.push(SS(a,(n[0]+i[0])/2,(n[1]+i[1])/2,(i[0]-n[0])/l,(i[1]-n[1])/l,c,o-.03))}),t.tt.forEach(([e,t,n,i,a])=>{let o=-t,s=B(e,o),c=K(e,s,o,a),l=(...e)=>c.clone().multiply(K(...e));r(p8(2.74,.06,1.525),`#4f7a80`,3,l(0,.73,0));for(let[e,t,n,i]of[[2.74,.02,0,.752],[2.74,.02,0,-.752],[.02,1.525,1.36,0],[.02,1.525,-1.36,0],[2.74,.008,0,0]])r(p8(e,.004,t),`#f7f4ec`,0,l(n,.762,i));for(let e of[-.85,.85])r(p8(.34,.7,.9),`#c9c5ba`,3,l(e,.35,0));r(p8(.02,.1525,1.72),`#2b2f31`,2,l(0,.836,0)),r(p8(.03,.015,1.72),`#f7f4ec`,0,l(0,.915,0)),C3(e,o,1.37,.76,-a,s-1,s+.76),X.courts.push(SS(`tt`,e,o,Math.sin(a),Math.cos(a),s,.915))}),d8.sock)for(let[e,n]of t.sock||[]){let t=-n,i=B(e,t);r(m8(.045,.06,5.2,8),`#e9e5da`,2,K(e,i+2.6,t));let a=new gc(d8.sock.geometry,d8.sock.material);a.position.set(e,i+5.1,t),a.scale.setScalar(.85),S9.add(a),(d8.socks||(d8.socks=[])).push(a)}X.flags=[];let a=new Cf(1.7,.24,10,1);a.translate(.85,0,0);let o=[`#c9493f`,`#e0b23c`,`#34608f`,`#f1ede4`,`#7d9a6c`];[...(t.ribbon||[]).map(e=>[...e,3.9,1.25]),...(t.pennant||[]).map(e=>[...e,5.4,1.5])].forEach(([e,t,n,i],s)=>{let c=-t,l=B(e,c);r(m8(.025,.035,n,6),`#e9e5da`,2,K(e,l+n/2,c));let u=new gc(a.clone(),new dp({color:o[s%5],side:2}));u.position.set(e,l+n-.16,c),u.scale.set(i,i,i),u.castShadow=!0,S9.add(u),X.flags.push(u)});{let e=5,n=()=>(e=e*16807%0x7fffffff)/0x7fffffff,i=[[`#5f8f3c`,.2,.9],[`#86a84a`,.15,.7],[`#3f7040`,.26,1.3],[`#7a9c58`,.13,.6],[`#b5523c`,.11,.9]];(t.plot||[]).forEach(([e,t,a,o,s],c)=>{let l=T3(e,-t,B(e,-t)+1,.3),u=Math.cos(s),d=Math.sin(s);for(let s=-1;s<=1;s++){let f=i[(c*2+s+6)%5];for(let i=0;i<9;i++){let c=(i-4)*a*.105,p=s*o*.29,m=e+c*u-p*d,h=t+c*d+p*u,g=f[1]*(.8+n()*.5);r(new Sf(g,0),f[0],0,K(m,l+g*f[2]*.7,-h,n()*6,0,0,1,f[2],1))}}})}{let e=z.walk,t=new Set,n=[[-114.5,58.7,8.8],[...X.c,12.6],[...X.fc,10.4],...X.courts.map(e=>[e.x,e.z,{tennis:14,mini:6.6,badm:6.9,tt:2.6}[e.k]])];for(let r=0;r<e.n;r++)for(let[i,a,o]of n)if(Math.hypot(e.x[r]-i,e.z[r]-a)<o){t.add(r);break}for(let n of t)for(let t of e.adj[n]){let r=e.adj[t],i=r.indexOf(n);i>=0&&r.splice(i,1)}for(let n of t)e.adj[n]=[]}let s=new gc(f8(n),d8.mat);s.castShadow=s.receiveShadow=!0,S9.add(s);let c=new gc(mS(dS),uS);S9.add(c)}var vS=e=>{let t=e===`tt`?[{g:m8(.014,.016,.12,8),color:`#b98a5a`,mt:1,m:K(0,.02,0)},{g:m8(.078,.078,.016,20),color:`#b3352d`,mt:7,m:K(0,.15,0,0,Math.PI/2)}]:[{g:m8(.015,.017,.22,8),color:`#23262b`,mt:7,m:K(0,.05,0)},{g:m8(.008,.008,e===`badm`?.26:.14,6),color:`#d8d3c5`,mt:2,m:K(0,e===`badm`?.28:.22,0)},{g:new Ef(e===`badm`?.105:.135,.01,6,22),color:e===`badm`?`#e8e2d3`:`#c9493f`,mt:2,m:K(0,e===`badm`?.52:.43,0,0,0,0,1,1.22,1)}],n=new oa,r=new gc(f8(t),d8.mat);if(r.castShadow=!0,n.add(r),e!==`tt`){let t=new gc(new su(e===`badm`?.1:.13,18),new Ts({color:0xf4f1e6,transparent:!0,opacity:.38,side:2,depthWrite:!1}));t.position.y=e===`badm`?.52:.43,t.scale.y=1.22,n.add(t)}return S9.add(n),n},yS=e=>{let t;if(e===`badm`)(t=new gc(f8([{g:new Tf(.022,10,8),color:`#ffffff`,mt:0,m:K(0,-.03,0)},{g:new lu(.045,.085,10,1,!0),color:`#ffffff`,mt:0,m:K(0,.02,0,0,Math.PI)}]),d8.mat)).scale.setScalar(1.5);else{let[n,r]={tennis:[.055,0xd9ee3e],mini:[.06,0xe9d13a],tt:[.028,0xffffff]}[e];t=new gc(new Tf(n,14,10),new up({color:r,roughness:.8,emissive:r,emissiveIntensity:.22}))}return t.castShadow=!0,S9.add(t),t},bS=()=>{let e=new gc(new wf(.42,.52,36).rotateX(-Math.PI/2),new Ts({color:0xffffff,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));return e.visible=!1,e.renderOrder=3,S9.add(e),e},xS={tennis:{HL:11.885,HW:4.115,T:1.18,g:9.8,e:.74,reach:1.75,cy:.95,sp:5.9,ai:4.7,back:5.4,up:3.1,base:12.4,r:.05,nm:[`Tennis`,`Tenis`]},mini:{HL:5.485,HW:2.75,T:.98,g:9.8,e:.7,reach:1.3,cy:.8,sp:4.6,ai:3.5,back:5,up:3,base:5.9,r:.05,nm:[`Mini tennis`,`Mini tenis`],to:5},badm:{HL:6.7,HW:2.59,T:1.32,g:9.8,e:0,reach:1.5,cy:1.55,sp:4.8,ai:3.7,back:4.2,up:2.5,base:3.7,r:.03,nm:[`Badminton`,`Badminton`],to:5},tt:{HL:1.37,HW:.76,T:.6,g:9.8,e:.86,reach:.82,cy:1.02,sp:2.6,ai:2.5,back:2.35,up:2.25,base:2.05,r:.028,nm:[`Table tennis`,`Masa tenisi`],to:5,top:.76}},SS=(e,t,n,r,i,a,o)=>({k:e,x:t,z:n,ux:-i,uz:r,g:a,NH:e===`tt`?.915:o,c:xS[e],i:X.courts.length}),CS=class{constructor(e,t,n=`#34608f`,r=`#c9493f`){let i=this.K=e.c;this.C=e,this.human=t;let{ux:a,uz:o}=e;t&&(J.x-e.x)*a+(J.z-e.z)*o>0&&(a=-a,o=-o),this.ux=a,this.uz=o,this.a=Math.atan2(a,o),this.rx=-Math.cos(this.a),this.rz=Math.sin(this.a),this.top=i.top||0,this.pl=[0,1].map(a=>{let o=a?i.base:-i.base,s=t&&!a?J.body:oS(a?n:r,...this.w(o,0),a?this.a+Math.PI:this.a,e.k===`mini`&&a);return{s:o,l:0,vs:0,vl:0,o:s,J:t&&!a?J.J:s.J,m:vS(e.k),sw:9,i:a,bk:0,me:t&&!a}}),this.b=yS(e.k),this.p=new M,this.sc=[0,0],this.srv=t||L()<.5?0:1,this.n=0,this.mark=t?bS():null,this.buf=0,this.state=`serve`,this.t=0,this.sk=.84,this.long=0,this.serve()}w(e,t){return[this.C.x+this.ux*e+this.rx*t,this.C.z+this.uz*e+this.rz*t]}serve(){this.state=`serve`,this.t=0,this.seg=null,this.n=0,this.last=-1;let e=this.K,t=this.pl[this.srv];this.sl=this.C.k===`tt`?.3:(this.sc[0]+this.sc[1])%2?-e.HW*.4:e.HW*.4,t.me||(t.gs=(this.srv?1:-1)*(this.C.k===`badm`?2.6:e.base),t.gl=this.sl*(this.srv?-1:1));let n=this.pl[1-this.srv];n.me||(n.gs=(this.srv?-1:1)*e.base,n.gl=0)}shot(e,t,n,r,i,a){t=Math.min(t,.99);let o=this.K,s=e?-1:1,c=this.p,l=(1-t)**1.4,u=()=>L()+L()-1,d=F(n,-1,1)*o.HW*.74+u()*l*o.HW*1.5,f=s*(r*o.HL+u()*l*o.HL*.55),p=o.T*(1.14-.3*i)*(this.C.k===`tt`&&this.human&&e?.84-.1*F((this.sc[0]-this.sc[1])/5):1);this.C.k===`badm`&&(c.y-this.C.g>1.95&&i>.6?p=.62:r<.5&&(p=.95));let m={s:c.s,l:c.l,y:c.y-this.C.g},h=this.top;if(this.last=e,this.bn=0,this.n++,!a&&L()<Math.max(0,.42-t)*.8)this.seg={a:m,z:{s:-s*.06,l:c2(m.l,d,.5),y:this.C.NH*.62},T:Math.max(.25,Math.abs(m.s)/14),net:1,t:0},this.nx=null;else if(a&&this.C.k===`tt`){let e={s:-s*.75,l:m.l*.6,y:this.top};this.seg={a:m,z:e,T:.26,t:0,own:1,then:()=>this.fly(e,{s:f,l:d,y:h},.52)},this.plan({...e},{s:f,l:d,y:h},.52)}else this.fly(m,{s:f,l:d,y:h},p);let g=this.pl[e];g.sw=0,g.hi=m.y>1.75,g.fh=(m.l-g.l)*s>=-.05,P.audio.tock?.(this.C.k,this.near()*(.55+.5*i))}near(){return this.human?1:F(1.1-Math.hypot(J.x-this.C.x,J.z-this.C.z)/45)**2}solve(e,t,n){let r=n,i=this.K,a=this.C.NH+(this.C.k===`tt`?.05:.12);if(e.s*t.s<0)for(let n=0;n<40;n++){let n=this.ease(-e.s/(t.s-e.s),1)*r,o=(t.y-e.y)/r+i.g*r/2;if(e.y+o*n-i.g*n*n/2>a)break;r+=.04}return{a:e,z:t,T:r,vy:(t.y-e.y)/r+i.g*r/2,t:0}}ease(e,t){return this.C.k===`badm`?t?1-(1-e)**(1/1.55):1-(1-e)**1.55:e}fly(e,t,n){this.seg=this.solve(e,t,n),this.after(this.seg)}plan(e,t,n){this.after(this.solve(e,t,n),.26)}bounce(e){let t=this.K,n=(e.z.s-e.a.s)/e.T,r=(e.z.l-e.a.l)/e.T,i=Math.abs(e.vy-t.g*e.T)*t.e,a=this.C.k===`tt`?.92:.74,o=-e.z.y,s=(i+Math.sqrt(i*i-2*t.g*o))/t.g;return{a:e.z,z:{s:e.z.s+n*a*s,l:e.z.l+r*a*s,y:0},T:s,vy:i,t:0}}inn(e){return Math.abs(e.s)<=this.K.HL+.06&&Math.abs(e.l)<=this.K.HW+.06}at(e,t){let n=this.ease(F(t/e.T));return{s:c2(e.a.s,e.z.s,n),l:c2(e.a.l,e.z.l,n),y:e.a.y+e.vy*t-this.K.g*t*t/2}}after(e,t=0){let n=this.K,r,i;if(this.out=!this.inn(e.z),n.e){let t=this.bounce(e),a=t.vy/n.g,o=t.a.y+t.vy*t.vy/2/n.g;i=o<n.cy?a:a+Math.sqrt(2*(o-n.cy)/n.g),this.C.k===`tt`&&(i=Math.max(a,.24)),i=Math.min(i,t.T*.92),r=this.at(t,i),i+=e.T}else{let t=e.vy*e.vy+2*n.g*(e.a.y-n.cy);i=t>0?(e.vy+Math.sqrt(t))/n.g:e.T*.8,i=Math.min(i,e.T*.95),r=this.at(e,i)}this.nx={...r,tm:i+t,t:0};let a=this.pl[1-this.last];if(a.miss=0,!a.me){let e=a.i?1:-1;a.gs=r.s+e*.45,a.gl=r.l+(a.i?.45:-.45)*(L()<.7?1:-1),this.C.k===`tt`&&(a.gs=e*Math.max(n.HL+.45,Math.abs(a.gs)))}let o=this.pl[this.last];o.me||(o.gs=(o.i?1:-1)*n.base,o.gl=0)}point(e,t){this.state=`dead`,this.t=0,this.dead=e,this.seg=null,this.mark&&(this.mark.visible=!1),this.sc[e]++,this.long=Math.max(this.long,this.n),this.srv=1-e,this.onPoint?.(e,t,this.n)}step(e,t){let n=this.K,r=this.p;this.t+=e,this.nx&&(this.nx.t+=e),this.buf=Math.max(0,this.buf-e);for(let r of this.pl){let i,a;if(r.me){i=V.my*n.sp*(this.C.k===`tt`?.8:1),a=V.mx*n.sp;let e=this.nx;e&&this.last===1&&this.state===`play`&&Math.hypot(V.mx,V.my)<.1&&Math.hypot(e.s-.45-r.s,e.l-r.l)<1.5?(i=F((e.s-.45-r.s)*3,-1.7,1.7),a=F((e.l-.35-r.l)*3,-1.7,1.7)):e&&this.last===1&&this.state===`play`&&e.tm-e.t<.34&&Math.hypot(e.s-r.s,e.l-r.l)<n.reach*.8&&(i*=.12,a*=.12)}else{let e=r.gs-r.s,t=r.gl-r.l,o=Math.hypot(e,t),s=Math.min(n.ai*(this.human?.9+.05*(this.sc[0]-this.sc[1]):1),o*5);i=o>.02?e/o*s:0,a=o>.02?t/o*s:0}r.vs=I(r.vs,i,9,e),r.vl=I(r.vl,a,9,e),r.s+=r.vs*e,r.l+=r.vl*e;let o=r.i?1:-1,s=this.C.k===`tt`?n.HL+.32:.5,c=this.C.k===`tt`?n.HL+1.5:n.HL+(this.C.k===`tennis`?4.2:2.2);r.s=o*F(Math.abs(r.s)*+(Math.sign(r.s)===o)||s,s,c),r.l=F(r.l,-n.HW-1.5,n.HW+1.5),this.show(r,e,t)}let i=this.pl[this.srv];if(this.state===`serve`){if(E9(i.o,i.J,.82,.06,C9,1),r.set(C9.x,C9.y+.05,C9.z),this.t>(i.me?.35:1.1+(this.human?.3:0))&&(!i.me||this.buf>0)){let[e,t]=this.loc(r.x,r.z);r.s=e,r.l=t,r.y=Math.max(r.y,this.C.g+(this.C.k===`tennis`?2.35:this.C.k===`tt`?1.05:1.15)),this.buf=0,this.state=`play`,this.t=0,this.shot(this.srv,.93,i.me?V.mx||L()-.5:(L()-.5)*1.3,this.C.k===`tennis`?.46:.66,this.C.k===`tennis`?.75:.4,!0)}}else if(this.state===`play`&&this.seg){let t=this.seg;t.t+=e;let i=this.at(t,Math.min(t.t,t.T));t.net&&(i.y=c2(t.a.y,t.z.y,F(t.t/t.T))),r.s=i.s,r.l=i.l;let[a,o]=this.w(i.s,i.l);r.set(a,this.C.g+Math.max(i.y,n.r),o);let s=this.pl[1-this.last],c=this.last>=0&&!t.net&&!t.own&&Math.sign(i.s)===(s.i?1:-1)&&(this.bn||this.C.k!==`tt`)&&i.y<2.75&&i.y>.12;if(s.me){let e=Math.hypot(i.s-s.s,(i.l-s.l)*.85);if(c&&this.buf>0&&e<n.reach&&F((n.reach*.62-e)*4+ +(this.buf<.1)+ +(i.s<s.s+.25))>0){let t=1-F((e-n.reach*.55)/(n.reach*.5))*.55-F((.3-this.buf)*1.2)*.35-F(Math.hypot(s.vs,s.vl)/n.sp-.6)*.15;this.buf=0;let r=V.my>.3?1:V.my<-.3?-1:0;this.q=t,this.shot(0,F(t,.15,1),V.mx*1.02,r>0?.86:r<0?.36:.72,r>0?1:r<0?.2:.65),this.onHit?.(t)}}else if(this.nx&&this.nx.t>=this.nx.tm&&c&&!s.miss){let e=Math.hypot(i.s-s.s,i.l-s.l);if(s.miss=1,!(this.out&&L()<.8)){if(e<Math.max(1.2,n.reach+.25)&&L()>.035+this.n*(this.human?this.C.k===`tt`?.005:.01:.004)){let t=F((e-n.reach*.6)/n.reach),r=this.human?F({tennis:.24,mini:.46,badm:.26,tt:.62}[this.C.k]+.15*(this.sc[0]-this.sc[1])+.02*this.n):.1,i=this.pl[1-s.i],a=this.human?(L()<.5+.35*r?-Math.sign(i.l||L()-.5):L()*2-1)*(.35+.45*L()+.32*r):(L()-.5)*1.2,o=this.human&&L()<r*.55;this.shot(s.i,(this.human?this.sk+.08*r:.92)-t*.25+L()*.08,a,o&&L()<.45?.34:.5+L()*(.32+.1*r),o?1.15+.25*r:.25+L()*(this.human?.4+.4*r:.4))}else s.sw=0}}if(this.seg===t&&t.t>=t.T){if(t.net)return P.audio.net?.(this.near()),this.point(1-this.last,`net`);if(t.own)P.audio.tock?.(this.C.k,.4*this.near()),t.then();else if(n.e&&!this.bn){if(!this.inn(t.z))return this.point(1-this.last,`out`);this.bn=1,this.seg=this.bounce(t),P.audio.tock?.(this.C.k===`tt`?`tt`:`floor`,.5*this.near()),this.C.k!==`tt`&&r7(2,r.x,this.C.g+.05,r.z,0,.3,0,.4,.16,.8,.5,.42,.3)}else if(n.e)return this.point(this.last,`in`);else return this.point(this.inn(t.z)?this.last:1-this.last,this.inn(t.z)?`in`:`out`)}}else this.state===`dead`&&(r.y=I(r.y,this.C.g+n.r,6,e),this.t>(this.human?1.5:1.8)&&!this.over&&this.serve());if(this.b.position.copy(r),this.C.k===`badm`){let e=this.last?1:-1;w9.set(this.ux*e,.8*(this.seg?F((this.seg.t/this.seg.T-.45)*3,-1,1):1),this.uz*e).normalize(),this.b.quaternion.setFromUnitVectors(C9.set(0,1,0),w9)}if(this.mark){let e=this.nx,t=this.state===`play`&&this.last===1&&e&&e.t<e.tm+.1;if(this.mark.visible=t,t){let t=this.C.k===`tt`?Math.min(e.s,-n.HL-.4):e.s,[r,i]=this.w(t,e.l);this.mark.position.set(r,this.C.g+.03,i);let a=F((e.tm-e.t)/1.2);this.mark.scale.setScalar((this.C.k===`tt`?.6:1)*(.9+a*1.1)),this.mark.material.color.setHex(this.out?0xff6a5a:a<.18?0xffe06a:0xffffff)}}}loc(e,t){let n=e-this.C.x,r=t-this.C.z;return[n*this.ux+r*this.uz,n*this.rx+r*this.rz]}show(e,t,n){let[r,i]=this.w(e.s,e.l),a=e.o,o=e.J,s=e.i?this.a+Math.PI:this.a;e.me&&(J.x=r,J.z=i,J.y=this.C.g),a.x=r,a.z=i,a.y=this.C.g,e.vx=this.ux*e.vs+this.rx*e.vl,e.vz=this.uz*e.vs+this.rz*e.vl;let c={vx:e.vx,vz:e.vz,ph:e.ph||0,h:0};lS(c,o,t,n),e.ph=c.ph;let l=Math.atan2(this.p.x-r,this.p.z-i),u=s+F(u2(s,l),-.6,.6)*.6;a.yaw=(a.yaw??s)+u2(a.yaw??s,u)*Math.min(1,t*9),e.me&&(J.yaw=a.yaw,J.speed=Math.hypot(e.vs,e.vl)),e.sw+=t;let d=e.sw/.34;if(o[4]=.55,o[6]=.9,o[5]=.75,o[7]=1,o[11]=.16,d<1){let n=d<.28?d/.28:1,r=d<.28?0:(d-.28)/.72;e.hi?(o[5]=c2(2.9,1.1,n)-r*.4,o[7]=c2(1.2,.1,n),o[8]=.2):(o[5]=c2(-.5,1.45,n)+r*.7,o[7]=c2(.5,.25,n)+r*.8,o[11]=c2(.7,.1,n),o[8]=.16,a.yaw+=(e.fh===!1?-1:1)*c2(-.5,.5,Math.min(1,d))*t*9)}else if(this.state===`play`&&this.last===1-e.i&&this.nx&&this.nx.tm-this.nx.t<.45){let e=this.nx.y>1.7;o[5]=e?2.5:-.35,o[7]=e?1.3:.6,o[11]=.55}this.state===`serve`&&this.srv===e.i&&(o[4]=1,o[6]=.5),o[10]=F(u2(a.yaw,l),-.8,.8),aS(e.m,a,o)}dispose(){sS(this.b),this.mark&&sS(this.mark);for(let e of this.pl)sS(e.m),e.me||cS(e.o)}},wS=[`0`,`15`,`30`,`40`];function TS(e){dC();let t=e.c,n=new CS(e,!0),r=e.k,i=0,a=0;P.lock=!0;let o=H(...t.nm),s=new M,c=new M,l=1;X.dbg=n,document.body.classList.add(`court`),U.bikeBtn(!0,`ball`,()=>n.buf=.36);let u=()=>{let[e,t]=n.sc;return r===`tennis`?e>=3&&t>=3?e===t?H(`Deuce`,`Berabere`):e>t?H(`Advantage you`,`Avantaj sende`):H(`Advantage rival`,`Avantaj rakipte`):`${wS[e]} : ${wS[t]}`:`${e} : ${t}`},d=()=>{let[e,i]=n.sc,a=r===`tennis`?4:t.to,o=r===`tennis`?2:1;return e>=a&&e-i>=o?0:i>=a&&i-e>=o?1:-1};J.act={pose(){},end(){}},n.onHit=e=>{e>.86&&(P.audio.pop?.(),r7(6,n.p.x,n.p.y,n.p.z,0,.6,0,.6,.16,1,.85,.4))},n.onPoint=(e,t,a)=>{let s={net:H(`Into the net`,`Filede kaldı`),out:H(`Out`,`Dışarı`),in:``}[t],c=d();a>=8&&P.audio.clap(.35,1.4),e===0?P.audio.good():P.audio.bad?.(),EC(r,n.long,H(`${n.long} shot rally`,`${n.long} vuruşluk ralli`)),c>=0?(i=3.4,n.over=1,U.toast(c===0?H(`You win ${o}`,`${o} maçını kazandın`):H(`Good match. Once more?`,`Güzel maçtı. Bir daha?`),4200),c===0&&(CC(r),P.audio.clap(.8,3),a7(J.x,J.y+2,J.z,90))):U.toast((e===0?H(`Your point`,`Sayı senin`):H(`Their point`,`Sayı rakibin`))+(s?`. `+s:``),1300)},ew({id:`racket`,lockUse:!0,own:!0,update(e,t){if((V.click||V.use||V.jumpHit)&&(n.buf=.36),n.step(e,t),i&&(i-=e)<=0)return tw();a+=e,U.task(u(),n.n>3&&n.state===`play`?`${H(`Rally`,`Ralli`)} ${n.n}`:n.state===`serve`&&n.srv===0?V.touch?H(`Tap to serve`,`Servis için dokun`):H(`Click or Space to serve`,`Servis için tıkla veya Boşluk`):a<26?V.touch?H(`Stand on the ring, tap to hit. The stick aims.`,`Halkada dur, dokunarak vur. Çubuk yön verir.`):H(`Stand on the ring, click or Space to hit. Hold A or D to aim, S for a drop shot.`,`Halkada dur, tıkla veya Boşluk ile vur. A ve D yön verir, S kısa bırakır.`):``)},cam(i){let a=n.pl[0],o=innerHeight>innerWidth?1.25:1,u=(t,r,i,a)=>{let[o,s]=n.w(t,r);return a.set(o,e.g+i,s)};u(Math.min(a.s,-t.HL*.55)-t.back*o,a.l*.62+(r===`tt`?.55:.9),t.up*(o>1?1.15:1),C9),u(t.HL*.3,a.l*.22,r===`tt`?.75:.7,w9),l?(s.copy(C9),c.copy(w9),l=0):(s.lerp(C9,1-Math.exp(-i*6)),c.lerp(w9,1-Math.exp(-i*6)));let d=P.cam;d.position.copy(s),d.up.set(0,1,0),d.lookAt(c);let f=o>1?68:r===`tt`?50:56;return Math.abs(d.fov-f)>.1&&(d.fov=I(d.fov,f,5,i),d.updateProjectionMatrix()),!0},end(){n.dispose(),J.act=null,P.lock=!1,U.bikeBtn(!1),Y.yaw=J.yaw=n.a,Y.cut=1,J.show=!0,document.body.classList.remove(`court`),J.vx=J.vz=J.speed=0}})}var ES=.12,eC=.232,tC,nC=()=>{if(!tC){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#d0682c`,t.fillRect(0,0,256,128),t.strokeStyle=`#2a1a12`,t.lineWidth=4,t.beginPath(),t.moveTo(0,64),t.lineTo(256,64);for(let e of[0,128,256])t.moveTo(e,0),t.lineTo(e,128);t.stroke();for(let e of[64,192])t.beginPath(),t.ellipse(e,64,34,58,0,0,b9),t.stroke();let n=new nu(e);n.colorSpace=tn,tC=new up({map:n,roughness:.75})}let e=new gc(new Tf(ES,20,14),tC);return e.castShadow=!0,S9.add(e),e},rC=class{constructor(){this.m=nC(),this.p=new M,this.v=new M,this.free=!1,this.fl=0}launch(e,t,n){let r=this.p,i=Math.hypot(e.x-r.x,e.z-r.z),a=Math.max(r.y,e.y)+.75+i*.1,o=Math.sqrt(2*x9*(a-r.y)),s=o/x9+Math.sqrt(2*(a-e.y)/x9),c=(i+t)/i;this.v.set((e.x-r.x)/s*c+-e.dz*n/s,o,(e.z-r.z)/s*c+e.dx*n/s),this.free=!0,this.fl=0,this.h=e,this.sc=0,this.touch=0,this.t=0}step(e,t=1){let n=this.p,r=this.v;this.t+=e;let i=Math.max(1,Math.ceil(e/.004)),a=e/i,o=null;for(let e=0;e<i;e++){let e=n.y;r.y-=x9*a,n.addScaledVector(r,a);for(let i of X.hoops){let s=n.x-i.x,c=n.z-i.z,l=Math.hypot(s,c);if(l>1.6||n.y<2.3)continue;let u=s*i.dx+c*i.dz,d=s*i.dz-c*i.dx;if(Math.abs(d)<.95&&n.y>i.y-.2&&n.y<i.y+1){let e=u+.39;if(Math.abs(e)<.13999999999999999){let n=e>=0?1:-1,a=r.x*i.dx+r.z*i.dz;a*n<0&&(r.x-=i.dx*a*1.62,r.z-=i.dz*a*1.62,r.multiplyScalar(.96),this.touch++,P.audio.board?.(t*Math.min(1,Math.abs(a)*.2)))}}if(l>1e-4){let e=i.x+s/l*eC,a=i.z+c/l*eC,o=n.x-e,u=n.y-i.y,d=n.z-a,f=Math.hypot(o,u,d);if(f<.132&&f>1e-5){let s=o/f,c=u/f,l=d/f,p=r.x*s+r.y*c+r.z*l;n.x=e+s*.132,n.y=i.y+c*.132,n.z=a+l*.132,p<0&&(r.x-=s*p*1.5,r.y-=c*p*1.5,r.z-=l*p*1.5,this.touch++,i.w=Math.max(i.w,.3),p<-.6&&P.audio.rim?.(t*Math.min(1,-p*.25)))}}e>=i.y&&n.y<i.y&&l<.202&&r.y<0&&!this.sc&&(this.sc=1,i.w=1,r.x*=.35,r.z*=.35,r.y*=.7,P.audio.swish?.(t),o={score:i,clean:this.touch===0}),this.sc&&n.y<i.y&&n.y>i.y-.45&&l>.1&&(r.x-=s*30*a,r.z-=c*30*a)}let i=X.hoops[0].gy+ES;if(n.y<i&&r.y<0){n.y=i;let e=-r.y;r.y=e>.6?e*.74:0,r.x*=.86,r.z*=.86,this.fl++,e>.8&&P.audio.bounce?.(t*Math.min(1,e*.16)),o||(o={floor:1})}}let s=n.x-X.c[0],c=n.z-X.c[1],l=Math.hypot(s,c);if(l>13.6){let e=(r.x*s+r.z*c)/l;e>0&&(r.x-=s/l*e*1.5,r.z-=c/l*e*1.5),n.x=X.c[0]+s/l*13.6,n.z=X.c[1]+c/l*13.6}return this.spin(e),o}spin(e){this.m.position.copy(this.p);let t=Math.hypot(this.v.x,this.v.z);t>.05&&this.m.rotateOnWorldAxis(w9.set(-this.v.z/t,0,this.v.x/t),t*e*3)}toward(e,t,n=1.1){let r=this.p,i=F(Math.hypot(e-r.x,t-r.z)/7,.45,1.1);this.v.set((e-r.x)/i,(n-r.y)/i+x9*i/2,(t-r.z)/i)}},iC=(e,t)=>{if(t<1){e[4]=c2(.8,2.35,t),e[5]=c2(.8,2.45,t),e[6]=c2(1.5,1.45,t),e[7]=c2(1.5,1.5,t),e[11]=-.05;let n=Math.sin(t*Math.PI);e[0]=e[1]=.35*n,e[2]=e[3]=.7*n,e[9]=-.07*n}else{let n=Math.min(1,(t-1)*5);e[4]=2.5,e[5]=2.75,e[6]=c2(1.45,.7,n),e[7]=c2(1.5,.05,n),e[11]=-.02}};function aC(){let e=new rC,t=c6(`<div id="mtr"><i></i><b></b></div>`);a6(`#panels`).before(t);let n=0,r=0,i=75,a=0,o=0,s=!0,c=0,l=0,u=0,d=X.hoops[0],f=new Set,p=0,m=0,h=0,g=.07;d7(X.c[0],X.c[1],X.hoops[0].a+Math.PI),J.y=X.hoops[0].gy,P.noJump=!0,U.bikeBtn(!1),Y.pitch=.1,Y.want=Math.max(3.6,Math.min(Y.want,5)),document.body.classList.add(`court`),X.dbg={b:e,get has(){return s},get tgt(){return d},get pw(){return n},get sc(){return a},get made(){return m},get ga(){return g}},J.over=(e,t,i)=>{if(c>0)iC(e,1+(1-c));else if(s&&r)iC(e,F(n/.72));else if(s){let t=Math.abs(Math.sin(u));e[5]=.55+.35*t,e[7]=.55+.55*t,e[11]=.12,e[8]=Math.max(e[8],.16)}},ew({id:`hoop`,lockUse:!0,update(_,v){if(h){(h-=_)<=0&&tw();return}l?i-=_:(J.speed>1||r)&&(l=1),c=Math.max(0,c-_*1.8);let y=1e9;if(!r)for(let e of X.hoops){let t=Math.atan2(e.x-J.x,e.z-J.z),n=Math.abs(u2(Y.yaw,t))+Math.hypot(e.x-J.x,e.z-J.z)*.03;n<y&&(y=n,d=e)}let b=Math.hypot(d.x-J.x,d.z-J.z),x=b>=6.75,S=Math.atan2(d.x-J.x,d.z-J.z);g=F(.125-b*.0085,.045,.115);let C=V.down&&!V.touch||V.jump||V.key.has(`KeyE`)||!1;if(P.slow=r?.28:0,s){if(J.fy=r?S:null,C&&c<=0&&(r||(r=1,n=0),n+=_*1.02,Math.abs(V.dx)<2&&(Y.yaw+=u2(Y.yaw,S)*Math.min(1,_*4)),n>1.12&&(n=1.12)),r&&(!C||n>=1.12)){if(n<.16)r=0,n=0;else{let t=n-.72,i=Math.abs(t)<g,a=i?(L()-.5)*.07:F((t-Math.sign(t)*g)*3.1+Math.sign(t)*.1,-1.1,1.3),o=i?(L()-.5)*.05:(L()-.5)*.35;E9(J.body,J.J,.8,.1,e.p),e.p.y=Math.max(e.p.y,J.y+2.05),e.launch(d,a,o),e.three=x,e.d=b,s=!1,r=0,c=1,p++,J.ground&&(J.vy=3,J.ground=!1),P.audio.whoosh?.(),i&&P.audio.pop?.(),n=0}}if(s){if(r)E9(J.body,J.J,.8,.1,C9),E9(J.body,J.J,.8,.1,w9,1),e.p.lerp(C9.add(w9).multiplyScalar(.5).add(w9.set(0,.1,0)),1-Math.exp(-_*25));else{let t=u;u+=_*(6.4+J.speed*.5);let n=Math.abs(Math.sin(u)),r=J.yaw;Math.floor(t/Math.PI)!==Math.floor(u/Math.PI)&&P.audio.bounce?.(.5);let i=.38+J.speed*.05;e.p.set(J.x+Math.sin(r)*i-Math.cos(r)*.3,J.y+ES+n*.72,J.z+Math.cos(r)*i+Math.sin(r)*.3)}e.v.set(J.vx,0,J.vz),e.spin(_)}}else{J.fy=null;let t=e.step(_);if(t?.score){let n=e.three?3:2;m++,o++,a+=n,f.add(t.score),a7(t.score.x,t.score.y-.3,t.score.z,t.clean?34:14);let r=(t.clean?H(`Swish`,`Tam isabet`):H(`Good`,`Sayı`))+` +${n}`;if(f.size===3&&(a+=5,f.clear(),r+=`. ${H(`All three hoops`,`Üç pota tamam`)} +5`,P.audio.clap(.5,1.6)),o>=3){a+=1,r+=`. ${H(`Streak`,`Seri`)} ${o}`;for(let e=0;e<14;e++)r7(5,t.score.x,t.score.y,t.score.z,(L()-.5)*3,1+L()*2,(L()-.5)*3,.8,.1,1,.6,.2)}P.audio.good(),U.toast(`<b>${r}</b>`,1500)}t?.floor&&e.fl===1&&(e.sc||(o=0),e.toward(J.x,J.z));let n=Math.hypot(e.p.x-J.x,e.p.z-J.z);(e.t>.5&&n<.85&&e.p.y-J.y<2.2||e.t>7)&&(s=!0,u=1.2,P.audio.bounce?.(.35))}if(t.style.opacity=+!!r,r){t.firstChild.style.height=Math.min(100,n/1.12*100)+`%`;let e=t.lastChild;e.style.bottom=(.72-g)/1.12*100+`%`,e.style.height=g*2/1.12*100+`%`,t.classList.toggle(`g`,Math.abs(n-.72)<g)}if(U.task(`${a}`,l&&i<66?`${Math.max(0,i).toFixed(0)} s`:V.touch?H(`Hold the jump button, let go in the green`,`Zıplama düğmesini basılı tut, yeşilde bırak`):H(`Hold the mouse or Space, let go in the green`,`Fare veya Boşluk basılı tut, yeşilde bırak`)),U.instr([[b.toFixed(1)+` m`,x?H(`three points`,`üç sayı`):H(`two points`,`iki sayı`)],[`${m} / ${p}`,H(`shots`,`isabet`)],[`${f.size} / 3`,H(`hoops`,`pota`)]]),i<=0&&s){let e=EC(`hoop`,a,a+H(` points`,` sayı`));U.toast(`<b>${a}</b> ${H(`points`,`sayı`)}. ${a>=15?H(`The court applauds`,`Saha alkışlıyor`):H(`Fifteen wins the stamp`,`Damga için on beş gerekli`)}${e?`. `+H(`New best`,`Yeni rekor`):``}`,4500),P.audio.clap(F(a/25,.2,1),2.5),a>=15&&CC(`hoop`),h=2.2}Math.hypot(J.x-X.c[0],J.z-X.c[1])>24&&tw()},target:()=>({x:d.x,y:d.y+1.25,z:d.z,t:f.has(d)?H(`Done`,`Tamam`):H(`Hoop`,`Pota`)}),end(){sS(e.m),t.remove(),J.over=null,J.fy=null,P.noJump=!1,P.slow=0,U.bikeBtn(!1),document.body.classList.remove(`court`)}})}var oC,sC=()=>{if(!oC){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#f7f5ee`,t.fillRect(0,0,256,128),t.fillStyle=`#24272a`;for(let e=0;e<6;e++)for(let n=0;n<3;n++)t.beginPath(),t.arc(e*43+n%2*21+12,n*43+21,9,0,b9),t.fill();let n=new nu(e);n.colorSpace=tn,oC=new up({map:n,roughness:.6})}let e=new gc(new Tf(.14,18,12),oC);return e.castShadow=!0,S9.add(e),e},cC=class{constructor(e){this.human=e;let[t,n]=X.fc;this.cx=t,this.cz=n,this.gy=X.goals[0].gy,this.con=[0,0,0],this.m=sC(),this.b={x:t,z:n,y:1,vx:0,vy:0,vz:0},this.pl=[],X.goals.forEach((t,n)=>{let r=oS(hS[n],t.x+t.dx*.6,t.z+t.dz*.6,t.a);if(this.pl.push({o:r,tm:n,role:`k`,g:t,cd:0,vx:0,vz:0,ph:0}),!(e&&n===0)){let e=oS(hS[n],t.x+t.dx*5,t.z+t.dz*5,t.a);this.pl.push({o:e,tm:n,role:`f`,g:t,cd:0,vx:0,vz:0,ph:0})}}),this.reset()}reset(){let e=L()*6;Object.assign(this.b,{x:this.cx,z:this.cz,y:this.gy+1.8,vx:Math.sin(e)*.6,vy:0,vz:Math.cos(e)*.6}),this.wait=1.1,this.lt=-1}kick(e,t,n,r,i){let a=this.b,o=Math.hypot(e-a.x,t-a.z)||1;a.vx=(e-a.x)/o*n,a.vz=(t-a.z)/o*n,a.vy=r,this.lt=i,P.audio.kick2&&P.audio.kick2(this.vol())}vol(){return this.human?1:F(1.1-Math.hypot(J.x-this.cx,J.z-this.cz)/45)**2}step(e,t){let n=this.b,r=this.gy;this.wait-=e;for(let i of this.pl){let a=i.o,o=i.g;i.cd-=e;let s,c,l,u=-o.dz,d=o.dx;if(i.role===`k`){let e=F((n.x-o.x)*u+(n.z-o.z)*d,-1.25,1.25)*.85,t=F(1.6-Math.hypot(n.x-o.x,n.z-o.z)*.16,.35,1.1);s=o.x+o.dx*t+u*e,c=o.z+o.dz*t+d*e,l=this.human&&i.tm?2:2.9}else{let e=0;for(let t of this.pl)t.role===`f`&&t!==i&&Math.hypot(t.o.x-n.x,t.o.z-n.z)<Math.hypot(a.x-n.x,a.z-n.z)&&e++;let t=this.aim(i),r=n.x-t.x,u=n.z-t.z,d=Math.hypot(r,u)||1;e<2?(s=n.x+r/d*.32,c=n.z+u/d*.32,l=this.human?2.85:2.9):(s=c2(n.x,o.x+o.dx*3.4,.62),c=c2(n.z,o.z+o.dz*3.4,.62),l=2.3)}for(let e of this.pl)if(e!==i){let t=a.x-e.o.x,n=a.z-e.o.z,r=Math.hypot(t,n);r<.75&&r>.01&&(s+=t/r*.5,c+=n/r*.5)}if(this.human){let e=a.x-J.x,t=a.z-J.z,n=Math.hypot(e,t);n<.7&&n>.01&&(a.x=J.x+e/n*.7,a.z=J.z+t/n*.7)}let f=s-a.x,p=c-a.z,m=Math.hypot(f,p),h=this.wait>0||this.over?0:Math.min(l,m*4);i.vx=I(i.vx,m>.03?f/m*h:0,7,e),i.vz=I(i.vz,m>.03?p/m*h:0,7,e),a.x+=i.vx*e,a.z+=i.vz*e;let g=Math.hypot(i.vx,i.vz),_=Math.atan2(n.x-a.x,n.z-a.z);if(a.yaw+=u2(a.yaw,i.role===`k`||g<.8?_:Math.atan2(i.vx,i.vz))*Math.min(1,e*8),lS(i,a.J,e,t),i.role===`k`&&(a.J[4]=a.J[5]=.5,a.J[6]=a.J[7]=.7,a.J[11]=.5),i.cd>.5&&(a.J[1]=1-(i.cd-.5)*2,a.J[3]=.1),this.over&&i.tm===this.win&&Ex(a.J,`cheer`,0,1,t,a.h),Math.hypot(a.x-n.x,a.z-n.z)<.58&&n.y-r<(i.role===`k`?1.9:.9)&&i.cd<0&&this.wait<0){i.cd=i.role===`k`?.55:.8;let e=this.aim(i);if(i.role===`k`)this.kick(this.cx+(L()-.5)*9,this.cz+(L()-.5)*9,6+L()*2.5,2.2,i.tm);else{let t=Math.hypot(e.x-a.x,e.z-a.z),n=(L()-.5)*(t<8?3.4:5);this.kick(e.x-e.dz*n,e.z+e.dx*n,t<8.5?7.5+L()*2.2:4.6,.3+L()*1.3,i.tm)}}}if(n.vy-=x9*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<r+.14){n.y=r+.14,n.vy=n.vy<-1.2?n.vy*-.5:0;let t=Math.exp(-e*.7);n.vx*=t,n.vz*=t}let i=-1,a=X.poly.length;for(let e=0;e<a;e++){let t=X.poly[e],o=X.poly[(e+1)%a],s=o[0]-t[0],c=o[1]-t[1],l=Math.hypot(s,c),u=c/l,d=-s/l;(this.cx-t[0])*u+(this.cz-t[1])*d<0&&(u=-u,d=-d);let f=(n.x-t[0])*u+(n.z-t[1])*d;if(f<.14){let e=-1;if(X.goals.forEach((t,i)=>{Math.abs((n.x-t.x)*-t.dz+(n.z-t.z)*t.dx)<1.44&&Math.hypot(n.x-t.x,n.z-t.z)<1.9&&n.y-r<1.95&&(e=i)}),e>=0){f<-.1&&(i=e);continue}let t=n.vx*u+n.vz*d;t<0&&(n.vx-=u*t*1.7,n.vz-=d*t*1.7,t<-2&&P.audio.board?.(this.vol()*.5)),n.x+=u*(.14-f),n.z+=d*(.14-f)}}this.m.position.set(n.x,n.y,n.z);let o=Math.hypot(n.vx,n.vz);if(o>.05&&this.m.rotateOnWorldAxis(C9.set(n.vz/o,0,-n.vx/o),o*e/.14),i>=0&&!this.over){this.con[i]++;let e=this.lt;return this.reset(),{goal:i,by:e}}return null}aim(e){let t=null,n=1e9;return X.goals.forEach((r,i)=>{if(i===e.tm)return;let a=this.con[i]*2.5+Math.hypot(r.x-e.o.x,r.z-e.o.z);a<n&&(n=a,t=r)}),t}dispose(){sS(this.m),this.pl.forEach(e=>cS(e.o))}};function lC(){dC();let e=X.goals[0],t=new cC(!0),n=t.b,r=t.gy,i=120,a=0,o=0,s=0,c=0;X.dbg=t,d7(e.x+e.dx*4.6,e.z+e.dz*4.6,e.a),U.bikeBtn(!0,`ball`,()=>s=1),Y.want=Math.max(Y.want,5.2),Y.pitch=.26,U.toast(H(`You are red. Three goals, one ball. Concede least.`,`Kırmızısın. Üç kale, bir top. En az golü yiyen kazanır.`),5200),document.body.classList.add(`court`),J.over=e=>{c>0&&(e[1]=1.15*c,e[3]=.1,e[8]=-.08)};let l=()=>{let e=Math.min(...t.con),n=t.con.map((t,n)=>t===e?n:-1).filter(e=>e>=0);t.over=1,t.win=n.length===1?n[0]:-1,a=3.6,n.length===1&&n[0]===0?(U.toast(H(`Red concedes least. You win.`,`En az golü kırmızı yedi. Kazandın.`),4200),P.audio.clap(.8,3),a7(J.x,J.y+2,J.z,90),EC(`futsal`,9-t.con[0],t.con.join(` : `)),CC(`futsal`)):U.toast(n.includes(0)?H(`A draw at the top. Once more?`,`Zirvede beraberlik. Bir daha?`):H(`${gS()[n[0]]} wins. Once more?`,`${gS()[n[0]]} kazandı. Bir daha?`),4200)};ew({id:`futsal`,lockUse:!0,update(e,u){a||(i-=e),o-=e,c=Math.max(0,c-e*4);let d=t.step(e,u);if(d){P.audio.clap(.4,1.4),d.goal===0?P.audio.bad?.():P.audio.good();let e=X.goals[d.goal];a7(e.x,r+1,e.z,40),U.toast(d.goal===0?H(`Your goal is open`,`Kalene gol`):`${H(`Goal against`,`Gol yiyen`)}: ${gS()[d.goal]}`,1700),t.con[d.goal]>=4&&l()}a?(a-=e)<=0&&tw():i<=0&&l();let f=n.x-J.x,p=n.z-J.z,m=Math.hypot(f,p),h=V.click||V.use||s||V.hit.has(`KeyX`);if(s=0,!t.over&&t.wait<0){if(m<.55&&n.y-J.y<1.1&&o<0){let e=Math.max(J.speed*1.12,1.1),r=Math.sin(J.yaw),i=Math.cos(J.yaw),a=J.speed>.6?.65:0,o=c2(f/m,r,a),s=c2(p/m,i,a),c=Math.hypot(o,s)||1;n.vx=c2(n.vx,o/c*e,.7),n.vz=c2(n.vz,s/c*e,.7),t.lt=0}if(h&&(c=1,m<1.45&&n.y-J.y<1.6&&o<0)){o=.32;let e=Y.yaw,r=.42;X.goals.forEach((t,i)=>{if(!i)return;let a=Math.atan2(t.x-n.x,t.z-n.z),o=Math.abs(u2(e,a));o<r&&(r=o,e=Y.yaw+u2(Y.yaw,a)*.6)});let i=V.run?12.5:10;n.vx=Math.sin(e)*i,n.vz=Math.cos(e)*i,n.vy=1+F(-Y.pitch+.35,0,.6)*4,t.lt=0,J.yaw=e,P.audio.kick()}}let g=gS();U.task(`${t.con[0]} : ${t.con[1]} : ${t.con[2]}`,i>108?V.touch?H(`Goals conceded: red, blue, yellow. The ball button shoots.`,`Yenen goller: kırmızı, mavi, sarı. Top düğmesi şut çeker.`):H(`Goals conceded: red, blue, yellow. Click or E shoots where you look.`,`Yenen goller: kırmızı, mavi, sarı. Tıkla veya E, baktığın yere şut çeker.`):`${g[0]}, ${g[1].toLocaleLowerCase(P.lang)}, ${g[2].toLocaleLowerCase(P.lang)}. ${Math.max(0,i).toFixed(0)} s`),Math.hypot(J.x-t.cx,J.z-t.cz)>24&&tw()},target:()=>({x:n.x,y:n.y+.5,z:n.z,t:H(`Ball`,`Top`)}),end(){t.dispose(),J.over=null,U.bikeBtn(!1),document.body.classList.remove(`court`)}})}var uC=class{constructor(e){this.h=X.hoops[e],this.pl=[0,1].map(e=>oS([`#e8e2d3`,`#34506b`][e],this.h.x+this.h.dx*(3+e*2),this.h.z+this.h.dz*(3+e*2),this.h.a+Math.PI)),this.b=new rC,this.t=0,this.k=0,this.st=`hold`,this.spot()}spot(){this.pl.forEach((e,t)=>{let n=this.h.a+(L()-.5)*1.7,r=2.6+L()*4.6;e.gx=this.h.x+Math.sin(n)*r,e.gz=this.h.z+Math.cos(n)*r}),this.t=0}step(e,t){this.t+=e;let n=F(1.1-Math.hypot(J.x-this.h.x,J.z-this.h.z)/40)**2*.8;if(this.pl.forEach((r,i)=>{let a=r.gx-r.x,o=r.gz-r.z,s=Math.hypot(a,o),c=Math.min(2.4,s*3);r.vx=I(r.vx,s>.05?a/s*c:0,6,e),r.vz=I(r.vz,s>.05?o/s*c:0,6,e),r.x+=r.vx*e,r.z+=r.vz*e;let l=lS(r,r.J,e,t),u=i===this.k&&this.st===`hold`;if(r.yaw+=u2(r.yaw,l>.8?Math.atan2(r.vx,r.vz):Math.atan2((u?this.h.x:this.b.p.x)-r.x,(u?this.h.z:this.b.p.z)-r.z))*Math.min(1,e*7),r.sw+=e,u){if(this.t>2.2&&s<.25){let e=(this.t-2.2)/.55;iC(r.J,Math.min(1,e)),E9(r,r.J,.8,.1,this.b.p),this.b.p.y+=.1,e>=1&&(this.b.p.y=Math.max(this.b.p.y,r.y+2),this.b.launch(this.h,(L()-.5)*(L()<.5?.05:.5),(L()-.5)*.12),this.st=`fly`,r.sw=0)}else{let e=Math.abs(Math.sin(t*6.6));this.lq>e&&e<.12&&!this.bq&&(P.audio.bounce?.(.35*n),this.bq=1),e>.5&&(this.bq=0),this.lq=e,r.J[5]=.55+.35*e,r.J[7]=.55+.55*e,this.b.p.set(r.x+Math.sin(r.yaw)*.4-Math.cos(r.yaw)*.28,r.y+ES+e*.7,r.z+Math.cos(r.yaw)*.4+Math.sin(r.yaw)*.28)}this.b.v.set(0,0,0),this.b.spin(e)}else r.sw<.7&&iC(r.J,1.2)}),this.st===`fly`){let t=this.pl[1-this.k];this.b.step(e,n)?.floor&&this.b.fl===1&&this.b.toward(t.x,t.z),(this.b.t>.6&&Math.hypot(this.b.p.x-t.x,this.b.p.z-t.z)<.8||this.b.t>6)&&(this.k=1-this.k,this.st=`hold`,this.spot())}}dispose(){sS(this.b.m),this.pl.forEach(cS)}},dC=()=>{X.amb?.g.dispose(),X.amb=null},fC=()=>X.list||(X.list=[{x:X.c[0],z:X.c[1],mk:()=>new uC(1),k:`hoop`},{x:X.fc[0],z:X.fc[1],mk:()=>new cC(!1),k:`futsal`},...X.courts.filter(e=>[0,2,3,5].includes(e.i)).map(e=>({x:e.x,z:e.z,mk:()=>new CS(e,!1),k:e.i}))]);function pC(e,t){for(let n of X.hoops)if(n.w>.01){n.w*=Math.exp(-e*4.5);let r=Math.sin(t*26)*n.w;n.nm.scale.set(1+r*.14,1-r*.2+n.w*.12,1-r*.1)}let n=R.uWindDir.value,r=Math.atan2(-n.y,n.x),i=R.uWind.value;if(d8.socks)for(let e of d8.socks)e.rotation.y=r+Math.sin(t*.8+e.position.x)*.15;X.flags.forEach((e,n)=>{if(Math.hypot(e.position.x-P.cam.position.x,e.position.z-P.cam.position.z)>140)return;e.rotation.y=r+Math.sin(t*.7+n)*.22;let a=e.geometry.attributes.position;for(let e=0;e<a.count;e++){let r=a.getX(e);a.setZ(e,Math.sin(t*8-r*4.4+n)*.1*r),a.setY(e,(e<11?.12:-.12)-r*r*.16*Math.max(0,1-i*1.4))}a.needsUpdate=!0});let a=P.cur?.id,o=R.uRain.value>.25||P.E.snow>.2||P.E.hour<8.5||P.E.hour>21.5,s=null,c=[48,60,75,85][s2.tier];if(!o&&R.uPlan.value<.5)for(let e of fC()){let t=Math.hypot(e.x-P.cam.position.x,e.z-P.cam.position.z)-(X.amb?.s===e?14:0);t<c&&(c=t,s=e)}(a===`racket`||a===`futsal`||a===`hoop`&&s&&s.k!==`hoop`)&&(s=null),s!==(X.amb?.s||null)&&(dC(),s&&(X.amb={s,g:s.mk()})),X.amb?.g.step(e,t)}function mC(e){e(X.c[0],X.c[1],11.5,H(`Play basketball`,`Basketbol oyna`),aC,W.best.hoop?H(`Best `,`En iyi `)+W.best.hoop:H(`three hoops, 75 seconds`,`üç pota, 75 saniye`),-2),e(X.fc[0],X.fc[1],10.5,H(`Join the three-goal match`,`Üç kaleli maça katıl`),lC,H(`three teams, one ball`,`üç takım, bir top`),-2);for(let t of X.courts){let n=t.c;e(t.x,t.z,{tennis:12.5,mini:6.2,badm:6.4,tt:2.6}[t.k],H(`Play `,``)+H(n.nm[0].toLowerCase(),n.nm[1])+H(``,` oyna`),()=>TS(t),W.best[t.k]||``,t.k===`tt`?0:-2)}}var hC,gC,_C=new M,vC=new M,yC=Math.PI*2,Z={};P.jets=0;var bC=(e,t,n,r,i,a,o)=>e.push({id:t,ic:n,x:r,z:i,nm:a,ds:o}),xC=[];{let e=(...e)=>bC(xC,...e);e(`bike`,`bike`,-283,-148,[`Cycle hire`,`Bisiklet kiralama`],[`Take a red bicycle and ride 800 m`,`Kırmızı bir bisiklet al, 800 m sür`]),e(`loop`,`flag`,-262,-140,[`Avenue time trial`,`Cadde zaman denemesi`],[`Ride the whole avenue against the clock`,`Cadde boyunca zamana karşı sür`]),e(`rc`,`plane`,82,-291,[`RC runway`,`RC pisti`],[`Take off, fly the rings and land on 150 × 8 m`,`Kalk, halkalardan geç, 150 × 8 m piste in`]),e(`sim`,`sim`,-458,-236,[`Flight simulator lab`,`Uçuş simülatörü`],[`Fly over the whole plan from a cockpit`,`Kokpitten tüm planın üzerinde uç`]),e(`piano`,`music`,-452,-128,[`Campus theatre`,`Kampüs tiyatrosu`],[`Play the piano for a full house`,`Dolu tribüne piyano çal`]),e(`expo`,`board`,361,-68,[`Runway gallery`,`Pist galerisi`],[`Read three sheets of the real project`,`Gerçek projenin üç paftasını oku`]),e(`jets`,`water`,-219,-46,[`Water play`,`Su oyunu`],[`Step on twelve jets before time runs out`,`Süre bitmeden on iki fıskiyeye bas`]),e(`jump`,`jump`,280,-57,[`Trampolines`,`Trambolinler`],[`Bounce higher than 4 metres`,`4 metreden yükseğe zıpla`]),e(`swing`,`swing`,-228.6,-62.8,[`Play garden`,`Oyun bahçesi`],[`Get the swing above 60 degrees`,`Salıncağı 60 derecenin üstüne çıkar`]),e(`ball`,`ball`,-360,-38,[`Games lawn`,`Oyun çimi`],[`Win a match to three goals`,`Üç gollük maçı kazan`]),e(`kite`,`kite`,-447,68,[`Kite field`,`Uçurtma alanı`],[`Fly a kite through six stars`,`Uçurtmayla altı yıldızdan geç`]),e(`hoop`,`hoop`,-56.7,206.7,[`Round basketball`,`Yuvarlak basketbol`],[`Score 15 points at three hoops`,`Üç potada 15 sayı yap`]),e(`futsal`,`ball`,-.3,164.6,[`Three-goal futsal`,`Üç kaleli futsal`],[`Three teams, one ball. Concede least`,`Üç takım, bir top. En az golü ye`]),e(`tennis`,`racket`,-17.5,594.5,[`Tennis courts`,`Tenis kortları`],[`Win a game on a full court`,`Tam kortta bir oyun kazan`]),e(`mini`,`racket`,5.8,94.6,[`Mini tennis`,`Mini tenis`],[`Win to five points`,`Beş sayılık maçı kazan`]),e(`badm`,`racket`,-38,284.2,[`Badminton`,`Badminton`],[`Win to five points`,`Beş sayılık maçı kazan`]),e(`tt`,`racket`,-111.15,55.4,[`Table tennis`,`Masa tenisi`],[`Win to five points on a concrete table`,`Beton masada beş sayılık maçı kazan`]),e(`ring`,`bike`,470,-76,[`Four entrances`,`Dört giriş`],[`Reach all four entrances by bicycle`,`Dört girişe de bisikletle ulaş`]),e(`photo`,`cam`,-236,63.8,[`Butterfly garden`,`Kelebek bahçesi`],[`Photograph all five species`,`Beş türün hepsini fotoğrafla`]),e(`paint`,`brush`,-58.5,-42.6,[`Field studio`,`Arazi atölyesi`],[`Paint the view that is in front of you`,`Önündeki manzarayı resmet`]),e(`grow`,`leaf`,210.5,285,[`Trial beds`,`Deneme yatakları`],[`Sow, water and harvest a bed`,`Bir yatağa ek, sula ve hasat et`]),e(`market`,`basket`,57,353,[`Produce market`,`Üretici pazarı`],[`Bring your harvest to a stall`,`Hasadını bir tezgâha getir`]),e(`water`,`valve`,566,18,[`Canal valve`,`Kanal vanası`],[`Open the valve and follow one drop`,`Vanayı aç, bir damlayı izle`]),e(`tea`,`tea`,-489,-190,[`Entrance café`,`Giriş kafesi`],[`Drink a glass of tea while the light changes`,`Işık değişirken bir bardak çay iç`]),e(`paper`,`paper`,-161.4,-241,[`Shaded worktables`,`Gölgeli çalışma masaları`],[`Throw a paper plane further than 40 m`,`Kâğıt uçağı 40 m’den uzağa at`]),e(`stars`,`star`,-287,112,[`Meadow stage`,`Çayır sahnesi`],[`Lie down after dark and find four constellations`,`Karanlıkta uzan, dört takımyıldızı bul`]),e(`stork`,`stork`,-122,9,[`Yaren the stork`,`Yaren leylek`],[`Walk up slowly. Storks dislike running`,`Yavaşça yaklaş. Leylekler koşanı sevmez`]),e(`cats`,`cat`,-446,-147,[`Seven park cats`,`Yedi park kedisi`],[`Find and stroke all seven`,`Yedisini de bul ve sev`]),e(`campus`,`door`,-377,-186,[`Campus schedule`,`Kampüs programı`],[`Read the door cards of eight buildings`,`Sekiz binanın kapı kartını oku`])}var SC=Object.fromEntries(xC.map(e=>[e.id,e]));function CC(e){if(W.st[e])return!1;W.st[e]=Date.now(),f6();let t=xC.filter(e=>W.st[e.id]).length;return setTimeout(()=>{U.stamp(SC[e],t,xC.length),P.audio.stamp(),t===xC.length&&TC()},350),!0}function wC(e,t,n,r,i,a,o,s){Z.show?.(1e3);let c=[[0,0],[-7,-7],[7,-7],[-14,-14],[14,-14]].map(([e,t],n)=>{let r=m9();return r.scale.setScalar(1.9),hC.add(r),{m:r,x:e,z:t,i:n}}),l=Math.sin(r),u=Math.cos(r),d=0;Z.show=f=>{if((d+=f)>o){P.audio.engine(-1),c.forEach(e=>hC.remove(e.m)),Z.show=null;return}s?.(d,f);let p=i+d*a;for(let i of c){let o=p+i.z,s=e+l*o+u*i.x,c=t+u*o-l*i.x,m=n+Math.sin(d*1.3+i.i)*.5+Math.max(0,o)*.1;i.m.position.set(s,m,c),i.m.rotation.set(-F(o/40)*.1,r,Math.sin(d*.9+i.i)*.06,`YXZ`),i.m.userData.prop.rotation.z+=f*80;let h=i.i===0||i.i>2?[.96,.95,.92]:[.8,.16,.14];for(let e=0;e<3;e++){let t=1.4+e*a*.01;r7(2,s-l*t+(L()-.5)*.2,m,c-u*t+(L()-.5)*.2,(L()-.5)*.3,.05,(L()-.5)*.3,4.5,.75,...h,.55)}}P.audio.engine(.8,24,Math.hypot(p,20)*.8)}}function TC(){setTimeout(()=>{let e=G.hour,t=(18.55-e+24)%24,n=t>14?0:t;G.weather=`clear`,U.toast(H(`Every programme used. Runway Park is complete.`,`Her program kullanıldı. Runway Park tamamlandı.`),8e3),P.audio.clap(1,5);for(let e=0;e<6;e++)setTimeout(()=>a7(J.x+(L()-.5)*8,J.y+2,J.z+(L()-.5)*8,90),e*600);wC(J.x,J.z,B(J.x,J.z)+26,Y.yaw+Math.PI,-247,27,15,(t,r)=>{G.hour=(e+n*l2(0,3.2,t))%24,t>1&&t<9&&!P.cur&&(Y.pitch=I(Y.pitch,-.38,1.2,r))})},3600)}var EC=(e,t,n,r)=>{let i=e+`V`,a=W[i];return a===void 0||(r?t<a:t>a)?(W[i]=t,W.best[e]=n,f6(),a!==void 0):!1},ew=e=>{P.cur?.end?.(),P.cur=e,e.start?.()},tw=()=>{let e=P.cur;P.cur=null,e?.end?.(),P.lock=!1,U.task(null),U.instr(null),U.frame(!1),P.fovSet=0},nw=e=>{let t=Math.max(0,e);return`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,`0`)}`},rw=(e,t=0,n=0,r=0)=>{let i=new gc(f8(e),d8.mat);return i.castShadow=!0,i.receiveShadow=!0,i.position.set(t,n,r),hC.add(i),i},iw=(e,t,n)=>(J.x-e)**2+(J.z-t)**2<n*n;function aw(e,t){hC=e,gC=t;let n=z.world;Z.doors=n.buildings.filter(e=>e.n&&e.info).map(e=>{let[t,n,r,i,a]=e.o,o=1e9,s=null,c=Math.cos(a),l=Math.sin(a);for(let a=0;a<40;a++){let u=a/40*4,d=Math.floor(u),f=u%1-.5,p=d===0?f:d===1?.5:d===2?-f:-.5,m=d===0?-.5:d===1?f:d===2?.5:-f,h=p*r+(d===1?1.5:d===3?-1.5:0),g=m*i+(d===0?-1.5:d===2?1.5:0),_=t+h*c-g*l,v=-(n+h*l+g*c),y=d5(_,v,25);if(y<0)continue;let b=_3(_,v),x=Math.hypot(z.walk.x[y]-_,z.walk.z[y]-v)+Math.abs(f)*3+(b>=8&&b<=12?0:6);x<o&&(o=x,s={x:_,z:v,b:e})}return s}).filter(Boolean);let r=Z.doors.find(e=>e.b.n===`Flight simulator lab`);r&&(SC.sim.x=r.x,SC.sim.z=r.z),pT(),lT(),ww(),ST(),Z.ball=null,Z.route=dw(),Z.rest=[[79.2,-288.2,1.2],[84.6,-293.2,-.6]].map(([e,t,n])=>{let r=m9();return r.position.set(e,T3(e,t,B(e,t)+2,0)+.22,t),r.rotation.y=n,hC.add(r),r}),Z.sky=m9(),Z.sky.scale.setScalar(1.15),hC.add(Z.sky),Z.skyT=0;let i=(e,t,n,r,i=0,a={})=>{let o=a5(),s={...o,fl:o.fl&~e5.PACK|i,k:`still`,act:r,x:e,z:t,y:T3(e,t,B(e,t)+.4,.3),yaw:n,sc:.97+L()*.08,hd:1,h:L(),v:0,ph:0,keep:!0,fix:!0,...a};return q.agents.push(s),s};for(let e of n.stalls){let t=-e[1],n=e[0]<55.5?-1:1;i(e[0]+n*1.15,t,n<0?Math.PI/2:-Math.PI/2,`move`,0,{stall:1})}Z.pilot=i(66.5,-330,-1.4,`control`,e5.CTRL),i(68.6,-331.5,-1.7,`move`),Z.keepers=null,Z.yaren=SC.stork,_S(e),P.cam=t;let a=(e,t,n,r,i)=>Object.assign(SC[e],{x:t,z:n,ux:t,uz:n,r,lk:i}),o=(e,t,n=e=>[e.x,e.z])=>e.map(n).sort((e,n)=>Math.hypot(e[0]-t.x,e[1]-t.z)-Math.hypot(n[0]-t.x,n[1]-t.z))[0];a(`bike`,...o(q.parked.filter(e=>e.dock),SC.bike),1.8),a(`loop`,Z.route.p[0][0],Z.route.p[0][1],5,Math.atan2(Z.route.all[2][0]-Z.route.all[0][0],Z.route.all[2][1]-Z.route.all[0][1])),a(`rc`,82,-291,4),a(`sim`,SC.sim.x,SC.sim.z,2.4),a(`piano`,y8.piano.x,y8.piano.z+.9,2.2);{let e=d8.boards.at(-1);a(`expo`,e.x,e.z+2.2,.9,Math.PI)}{let e=Z.jets.reduce((e,t)=>[e[0]+t.x/Z.jets.length,e[1]+t.z/Z.jets.length],[0,0]);a(`jets`,e[0],e[1],7),Z.jc=e}{let e=d8.tramp.reduce((e,t)=>!e||t.r>e.r?t:e,null);a(`jump`,e.x,e.z,e.r+2.2)}a(`swing`,y8.swing.x,y8.swing.z,2.8),a(`ball`,y8.lawn.x,y8.lawn.z,6),a(`kite`,-447,68,6,Math.atan2(R.uWindDir.value.x,R.uWindDir.value.y)),a(`hoop`,X.c[0],X.c[1],8),a(`futsal`,X.fc[0],X.fc[1],8);for(let e of[`tennis`,`mini`,`badm`,`tt`]){let t=X.courts.find(t=>t.k===e);a(e,t.x,t.z,{tennis:12,mini:6,badm:6,tt:2.5}[e],Math.atan2(t.ux,t.uz))}a(`photo`,-236,63.8,10);{let e=y8.easel[0];a(`paint`,e.x,e.z+.9,1.5)}a(`grow`,...o(Z.beds,SC.grow),1.9);{let e=n.stalls.reduce((e,t)=>!e||Math.hypot(t[0]-57,t[1]+353)<Math.hypot(e[0]-57,e[1]+353)?t:e,null);a(`market`,e[0],-e[1],2.8,e[0]<55.5?-Math.PI/2:Math.PI/2)}a(`water`,...o(y8.valves,SC.water),2.3),a(`tea`,-489,-190,6),a(`paper`,-161.4,-241,4.5),a(`stars`,-287,113,7),a(`campus`,...o(Z.doors.filter(e=>e.b.n!==`Flight simulator lab`),SC.campus),1.8)}function ow(e){if(e.id===`stork`&&(e.ux=q.stork.x,e.uz=q.stork.z,e.r=14),e.id===`cats`){let t=q.cats.filter(e=>!W.cats.includes(e.i)&&e.st!==`follow`).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0]||q.cats[0];e.ux=t.x,e.uz=t.z,e.r=5}if(e.ux===void 0)return null;let t=null,n=1e9;for(let r of[.45,.62,.8,.93])for(let i=0;i<24;i++){let a=i*yC/24,o=e.r*r,s=e.ux+Math.sin(a)*o,c=e.uz+Math.cos(a)*o,l=B(s,c),u=T3(s,c,l+2.6,0),d=e.id===`piano`&&u-l<.8?u:l,f=_3(s,c);if(f===18||f===19||t6(s,d+.5,c)||t6(s,d+1.4,c)||Math.abs(u-d)>.3)continue;let p=Math.abs(r-.62)*1.2+(f>=8?0:.5);n6(s,c,.9)&&(p+=4);let m=e.lk??Math.atan2(e.ux-s,e.uz-c);e.lk!==void 0&&(p+=Math.abs(u2(a,e.lk+Math.PI))*.4);for(let e=1;e<5;e++){let t=s-Math.sin(m)*e,n=c-Math.cos(m)*e;t6(t,d+1.7,n)&&(p+=1.2/e),n6(t,n,1.1)&&(p+=.8/e),B(t,n)>d+.5&&(p+=.5)}t6((s+e.ux)/2,d+.6,(c+e.uz)/2)&&(p+=.7);for(let e of q.seats)e.who&&Math.abs(e.x-s)<1&&Math.abs(e.z-c)<1&&(p+=2);p<n&&(n=p,t={x:s,z:c,yaw:m})}return t}function sw(){if(P.cur?.lockUse||P.mode===`plane`)return null;if(P.mode===`seat`&&!P.cur)return J.act?.seat,{t:H(`Stand up`,`Kalk`),go:x7};if(J.bike){let e=Z.route;return!P.cur&&iw(e.p[0][0],e.p[0][1],7)?{t:H(`Start the time trial`,`Zaman denemesini başlat`),s:W.best.loop?H(`Best `,`En iyi `)+W.best.loop:``,go:pw}:!P.cur&&J.speed<2.6?{t:H(`Park the bicycle`,`Bisikleti bırak`),go:()=>{let e=J.x,t=J.z;m7(!1),q.parked.push({x:e,z:t,y:J.y,yaw:J.yaw,c:J.bikeCol,dock:!1});let n=lw(e+Math.cos(J.yaw)*.8,t-Math.sin(J.yaw)*.8);J.x=n[0],J.z=n[1]}}:null}let e=[],t=(t,n,r,i,a,o=``,s=0)=>{let c=Math.hypot(J.x-t,J.z-n);c<r&&e.push({d:c-s,t:i,go:a,s:o,x:t,z:n})};if(P.cur)return P.cur.uses?.(t),cw(e);let n=null,r=1.9;for(let e of q.parked)if(!e.gone){let t=Math.hypot(e.x-J.x,e.z-J.z);t<r&&(e.dock||e.c===J.bikeCol)&&(r=t,n=e)}!J.bike&&iw(Z.route.p[0][0],Z.route.p[0][1],5.5)&&e.push({d:1.4,t:H(`Start the time trial`,`Zaman denemesini başlat`),s:W.best.loop?H(`Best `,`En iyi `)+W.best.loop:H(`bicycle provided`,`bisiklet bizden`),go:()=>{m7(!0,0),P.audio.bell(),pw()}}),n&&e.push({d:r-.4,t:H(`Ride the bicycle`,`Bisiklete bin`),go:()=>{if(n.gone=!0,n.dock){let e=n;setTimeout(()=>e.gone=!1,4e4)}J.x=n.x,J.z=n.z,J.yaw=uw(n.x,n.z,n.yaw),Y.yaw=J.yaw,m7(!0,n.c),P.audio.bell(),W.st.bike||U.toast(V.touch?H(`Follow the red cycle path. The bell is on the right.`,`Kırmızı bisiklet yolunu izle. Zil sağda.`):H(`Follow the red cycle path. B rings the bell.`,`Kırmızı bisiklet yolunu izle. B zili çalar.`))}}),t(82,-291,4.2,H(`Fly a model aircraft`,`Model uçak uçur`),mw,H(`booked session`,`randevulu seans`),1),t(67.7,-326.7,3,H(`Fly a model aircraft`,`Model uçak uçur`),mw,``,1);{let e=SC.sim;t(e.x,e.z,2.6,H(`Enter the flight simulator`,`Uçuş simülatörüne gir`),vw,``,1.5)}{let e=y8.piano;t(e.x,e.z+.9,2.4,H(`Play the piano`,`Piyano çal`),xw,``,1)}for(let e of d8.boards)t(e.x,e.z,3.2,H(`Look at the sheet`,`Paftaya bak`),()=>Cw(e),``,1.6);t(Z.jc[0],Z.jc[1],8,H(`Catch the jets`,`Fıskiyeleri yakala`),Ew,``,-3),t(y8.swing.x,y8.swing.z,3,H(`Sit on the swing`,`Salıncağa otur`),eT,``,1),t(y8.lawn.x,y8.lawn.z,9,H(`Start a match`,`Maç başlat`),nT,``,-4);for(let[e,n]of[[-447,68],[-413,84],[-380.5,166.5]])t(e,n,15,H(`Fly a kite`,`Uçurtma uçur`),rT,``,-8);mC(t),t(-236,63.8,15,H(`Photograph butterflies`,`Kelebekleri fotoğrafla`),aT,`${W.sp.length} / 5`,-9);for(let e of y8.easel)t(e.x,e.z+.9,1.7,H(`Paint this view`,`Bu manzarayı resmet`),()=>oT(e),``,.5);t(-161.4,-241,5,H(`Fold a paper plane`,`Kâğıt uçak katla`),bT,``,-1),t(-287,113,8,P.night>.55?H(`Lie down and look up`,`Uzan ve gökyüzüne bak`):H(`Wait for the night`,`Geceyi bekle`),wT,``,-4);for(let e of y8.valves)t(e.x,e.z,2.6,H(`Open the valve`,`Vanayı aç`),()=>mT(e),``,1);for(let e of q.cats)e.st!==`follow`&&t(e.x,e.z,1.9,H(`Stroke `,`Sev: `)+e.name,()=>_T(e),``,iw(-489,-190,8)?12:1.4);{let e=q.stork;e.st===`stand`&&t(e.x,e.z,2.6,H(`Greet Yaren`,`Yaren’i selamla`),vT,``,1.2)}t(-489,-190,7,H(`Order a glass of tea`,`Bir bardak çay iste`),gT,``,iw(-489,-190,6)?9:-4);for(let e of Z.beds)t(e.x,e.z,2.1,...uT(e));if(P.basket)for(let e of z.world.stalls)t(e[0],-e[1],3,H(`Hand over the harvest`,`Hasadı teslim et`),()=>fT(e),``,1);for(let e of Z.doors)t(e.x,e.z,2,H(`Read the door card`,`Kapı kartını oku`),()=>yT(e),e.b.n,0);let i=u5(J.x,J.z,1.35);return i&&e.push({d:Math.hypot(i.x-J.x,i.z-J.z)+.5,t:H(`Sit down`,`Otur`),s:``,go:()=>b7(i)}),cw(e)}var cw=e=>{let t=null;for(let n of e)(!t||n.d<t.d)&&(t=n);return t},lw=(e,t)=>[e,t];function uw(e,t,n){let r=n,i=-1;for(let a=0;a<16;a++){let o=n+a*Math.PI/8,s=0;for(let n=1;n<9;n++){let r=e+Math.sin(o)*n,i=t+Math.cos(o)*n;if(T3(r,i,J.y+2,0)-J.y>.3)break;let a=_3(r,i);s+=a===15?2:a>=8?1:.4}s>i&&(i=s,r=o)}return r}function dw(){let e=z.cycle,t=(t,n)=>{let r=0,i=1e9;return e.x.forEach((a,o)=>{let s=Math.hypot(a-t,e.z[o]-n);s<i&&(i=s,r=o)}),r},n=t(-262,-140),r=t(404,-76),i=new Float32Array(e.n).fill(1e9),a=new Int32Array(e.n).fill(-1),o=new Uint8Array(e.n);for(i[n]=0;;){let t=-1,n=1e9;for(let r=0;r<e.n;r++)!o[r]&&i[r]<n&&(n=i[r],t=r);if(t<0||t===r)break;o[t]=1;for(let n of e.adj[t]){let r=i[t]+Math.hypot(e.x[t]-e.x[n],e.z[t]-e.z[n]);r<i[n]&&(i[n]=r,a[n]=t)}}let s=[];for(let t=r;t>=0;t=a[t])s.unshift([e.x[t],e.z[t]]);let c=[s[0]],l=0;for(let e=1;e<s.length;e++)(l+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]))>58&&(c.push(s[e]),l=0);return c.length<3?c.push(s[s.length-1]):c[c.length-1]=s[s.length-1],SC.loop.x=s[0][0],SC.loop.z=s[0][1]+2.5,{p:c,all:s,len:i[r]}}function fw(e,t,n,r=`#b94a48`){let i=B(e,t),a=rw([{g:m8(.05,.05,3.1,8),color:`#eee9dd`,mt:0,m:K(-1.75,1.55,0)},{g:m8(.05,.05,3.1,8),color:`#eee9dd`,mt:0,m:K(1.75,1.55,0)},{g:p8(3.6,.5,.04),color:r,mt:5,m:K(0,2.85,0)}],e,i,t);return a.rotation.y=n,a}function pw(){let e=Z.route.p,t=1,n=-3,r=-4,i=e.map((t,n)=>{let r=e[Math.max(0,n-1)],i=e[Math.min(e.length-1,n+1)];return fw(t[0],t[1],Math.atan2(i[0]-r[0],i[1]-r[1]),n===e.length-1?`#24272a`:`#b94a48`)}),a=[],o=W.ghost,s=null;J.speed=0,J.x=e[0][0],J.z=e[0][1],J.yaw=Y.yaw=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]),o&&(s={...a5(),k:`ghost`,x:J.x,z:J.z,y:J.y,yaw:J.yaw,sc:1,hd:1,h:0,w:0,ph:0,bc:bx(`#f0ece2`),keep:!0,fix:!0},q.agents.push(s)),ew({id:`loop`,noRide:!0,update(c){if((n+=c)<0){P.lock=!0;let e=Math.ceil(-n);e!==r&&(r=e,P.audio.piano(440,.2)),U.task(String(e),H(`Ready`,`Hazır`));return}if(P.lock&&(P.lock=!1,P.audio.piano(880,.3)),a.length<n*5&&a.push([+J.x.toFixed(1),+J.z.toFixed(1),+J.yaw.toFixed(2)]),s){let e=n*5,t=Math.min(o.length-2,Math.floor(e)),r=F(e-t),i=o[t],a=o[t+1];s.x=c2(i[0],a[0],r),s.z=c2(i[1],a[1],r),s.yaw=i[2]+u2(i[2],a[2])*r,s.y=B(s.x,s.z),s.w+=c*18,s.ph+=c*7}let l=e[t];if(Math.hypot(J.x-l[0],J.z-l[1])<4.2&&(i[t].visible=!1,t++,P.audio.ring(),t>=e.length)){let e=EC(`loop`,n,nw(n),!0);(e||!o)&&(W.ghost=a,f6()),U.toast(`<b>${nw(n)}</b> ${e?H(`New best time`,`Yeni en iyi süre`):H(`Finished`,`Bitti`)}`,5e3),a7(J.x,J.y+2,J.z),P.audio.clap(.6),CC(`loop`),tw()}else U.task(nw(n),`${H(`Gate`,`Kapı`)} ${t} / ${e.length-1}`+(s?`
`+H(`The pale rider is your best run`,`Açık renkli sürücü en iyi turun`):``)),J.bike||tw()},target:()=>{let n=e[Math.min(t,e.length-1)];return{x:n[0],y:B(...n)+3.4,z:n[1],t:H(`Gate `,`Kapı `)+t}},end(){i.forEach(e=>hC.remove(e)),s&&(s.keep=!1,s.dead=!0)}})}function mw(){P.mode=`plane`;let e=m9();hC.add(e);let t=B(55.4,-252),n=new v9({x:55.4,z:-251,y:t+.24,yaw:Math.PI,gear:.24}),r=new h9(hC,[[55,t+11,-352],[40,t+17,-404],[4,t+18,-372],[6,t+15,-318],[34,t+20,-276],[70,t+14,-262]],4.2),i=0,a=0,o=0,s=0,c=new M(n.x,n.y+1,n.z+5);J.x=67.7,J.z=-326.7,J.y=B(J.x,J.z),J.yaw=-1.6,J.act={pose:(e,t)=>{Ex(J.J,`control`,0,1,t),J.yaw+=u2(J.yaw,Math.atan2(n.x-J.x,n.z-J.z))*e*3},end(){}},U.bikeBtn(!0,`cam`,()=>a=1-a),Z.dbg={f:n,R:r};let l=()=>{P.audio.kick();for(let e=0;e<26;e++)r7(3,n.x,n.y+.2,n.z,(L()-.5)*5,2+L()*4,(L()-.5)*5,2.5,.1,...L()<.5?[.9,.86,.78]:[.7,.1,.08]);o=2.2,e.visible=!1,U.toast(H(`Down in the grass. The club will glue it.`,`Çime düştü. Kulüp yapıştırır.`))};ew({id:`rc`,lockUse:!0,own:!0,update(c,u){if(s+=c,V.hit.has(`KeyV`)&&(a=1-a),o>0){(o-=c)<=0&&(Object.assign(n,{x:55.4,z:-251,y:t+.24,yaw:Math.PI,pitch:0,roll:0,v:0,th:0,ground:!0,rolling:!1}),r.i=0,e.visible=!0,i=0);return}let d=n.step(c);if(d===`crash`)return l();e.position.set(n.x,n.y,n.z),e.quaternion.copy(n.quat()),e.userData.prop.rotation.z+=c*(8+n.th*90),e.userData.prop.visible=n.th<.35,e.userData.disc.visible=n.th>.1,P.audio.engine(n.th,n.v,a?gC.position.distanceTo(e.position):5),r.update(u,e.position);let f=Math.abs(n.x-55.4)<4.6&&n.z<-245&&n.z>-398;if(d===`land`){if(f&&r.done){let e=Math.max(0,100-Math.abs(n.x-55.4)*14-Math.max(0,-n.vyl-.8)*18|0),t=EC(`rc`,e,e+` / 100`);U.toast(`<b>${e} / 100</b> ${H(`Landing score`,`İniş puanı`)}${t?`. `+H(`New best`,`Yeni en iyi`):``}`,5e3),P.audio.clap(.7),a7(n.x,n.y+1,n.z,60),CC(`rc`),i=2}else r.done&&U.toast(H(`Safe, but off the strip. Try again.`,`Sağlam ama pist dışı. Tekrar dene.`))}let p=n.y-B(n.x,n.z);U.task(i===2?H(`Session complete`,`Seans tamam`):r.done?H(`Land on the strip`,`Piste in`):n.ground?H(`Take off to the north`,`Kuzeye doğru kalk`):`${H(`Ring`,`Halka`)} ${r.i+1} / ${r.r.length}`,n.ground&&!r.i?V.touch?H(`Hold the arrow for power, then stick up`,`Güç için oku basılı tut, sonra çubuğu yukarı it`):H(`Hold Space for power, then W to climb. A and D turn.`,`Güç için Boşluk, tırmanmak için W. A ve D döndürür.`):r.done&&!n.ground?V.touch?H(`Push the stick to its edge to cut power`,`Gücü kesmek için çubuğu sonuna kadar it`):H(`Shift cuts the power. Come in low and slow.`,`Shift gücü keser. Alçak ve yavaş gel.`):n.far?H(`Edge of the flying area`,`Uçuş alanının sınırı`):``),U.instr([[(n.v*3.6).toFixed(0),`km/h`],[Math.max(0,p-.2).toFixed(0),H(`m high`,`m yükseklik`)],[Math.round(n.th*100)+`%`,H(`power`,`güç`)],[`V`,H(`view`,`görünüm`)]])},cam(e){if(a)gC.position.set(J.x+Math.sin(J.yaw+.5)*-1.3,J.y+2.1,J.z+Math.cos(J.yaw+.5)*-1.3),gC.lookAt(n.x,n.y,n.z),hw(F(70-Math.hypot(n.x-J.x,n.z-J.z)*.3,24,62),e);else{_C.set(n.x-Math.sin(n.yaw)*4.6,n.y+1.35-n.pitch*1.2,n.z-Math.cos(n.yaw)*4.6),c.lerp(_C,1-Math.exp(-e*6)),gC.position.copy(c);let t=B(c.x,c.z)+.35;gC.position.y<t&&(gC.position.y=t),gC.up.set(0,1,0),gC.lookAt(n.x+Math.sin(n.yaw)*3,n.y+.35,n.z+Math.cos(n.yaw)*3),gC.rotateZ(-n.roll*.28),hw(64+n.v*.7,e)}return!0},focus:()=>o>0?null:n,end(){hC.remove(e),r.dispose(),P.audio.engine(-1),U.bikeBtn(!1),J.act=null,P.mode=`walk`,Y.cut=1,Y.yaw=J.yaw}})}var hw=(e,t)=>{gC.fov=I(gC.fov,e*(innerHeight>innerWidth?1.2:1),4,t),gC.updateProjectionMatrix()};function gw(){let e=new oa,[t,n]=[document.createElement(`canvas`),0];t.width=1024,t.height=256;let r=t.getContext(`2d`),i=new nu(t);i.colorSpace=tn;let a=new Ts({color:2303530}),o=new Ts({map:i}),s=new gc(new Cf(1.5,.375),o);s.position.set(0,-.46,-.86),s.rotation.x=-.32,e.add(s);let c=new gc(new cu(1.15,1.25,.05,40,1,!1,Math.PI*.72,Math.PI*.56),a);c.position.set(0,-.285,.18),e.add(c);for(let t of[-1,1]){let n=new gc(new ou(.05,1.9,.05),a);n.position.set(t*.98,.35,-.62),n.rotation.z=t*-.26,n.rotation.x=.25,e.add(n)}let l=new gc(new ou(2.6,.05,.05),a);return l.position.set(0,.86,-.42),e.add(l),e.traverse(e=>{e.renderOrder=50,e.material&&(e.material.depthTest=!0,e.frustumCulled=!1)}),{g:e,t:i,x:r}}function _w(e,t,n){e.fillStyle=`#1d2023`,e.fillRect(0,0,1024,256);let r=(t,n,r,i,a,o,s)=>{e.save(),e.translate(t,128),e.strokeStyle=`#e8e4d8`,e.lineWidth=3,e.beginPath(),e.arc(0,0,100,0,yC),e.stroke();for(let t=0;t<=10;t++){let n=c2(i,a,t/10);e.beginPath(),e.moveTo(Math.cos(n)*86,Math.sin(n)*86),e.lineTo(Math.cos(n)*98,Math.sin(n)*98),e.stroke()}e.fillStyle=`#e8e4d8`,e.font=`600 20px Helvetica`,e.textAlign=`center`,e.fillText(n,0,54),e.font=`600 34px Helvetica`,e.fillText(s,0,86);let c=c2(i,a,F(r/o));e.strokeStyle=`#d9443c`,e.lineWidth=6,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(c)*82,Math.sin(c)*82),e.stroke(),e.restore()};r(130,`KM/H`,t.v*3.6,2.3,7.1,260,(t.v*3.6).toFixed(0)),r(640,`M`,t.y%1e3,-Math.PI/2,1.5*Math.PI,1e3,t.y.toFixed(0)),r(894,`%`,t.th,2.3,7.1,1,(t.th*100).toFixed(0)),e.save(),e.translate(385,128),e.beginPath(),e.arc(0,0,100,0,yC),e.clip(),e.rotate(-t.roll),e.fillStyle=`#5b93c4`,e.fillRect(-150,-300,300,300+t.pitch*150),e.fillStyle=`#8a6a45`,e.fillRect(-150,t.pitch*150,300,400),e.fillStyle=`#fff`,e.fillRect(-150,t.pitch*150-1.5,300,3),e.restore(),e.strokeStyle=`#ffc34d`,e.lineWidth=6,e.beginPath(),e.moveTo(325,128),e.lineTo(365,128),e.moveTo(405,128),e.lineTo(445,128),e.stroke()}function vw(){U.dip(()=>{P.mode=`plane`;let e=gw();hC.add(e.g);let t=Z.route.all,n=[],r=e=>{let n=F(e*(t.length-1)|0,0,t.length-1);return t[n]};for(let e=0;e<6;e++){let t=r(e/5.2);n.push([t[0],66-e*5+e%2*8,t[1]])}n.length=0,n.push([-400,78,-128],[-200,64,-108],[0,54,-94],[205,48,-86],[405,52,-62],[552,62,90],[405,60,236],[195,50,262],[-20,46,226],[-235,52,132]);let i=new h9(hC,n,18),a=Math.atan2(n[0][0]- -640,n[0][2]- -190),o=new v9({x:-640,z:-190,y:96,yaw:a,big:!0,gear:1.4,vmin:20,vmax:52,v:38,th:.6,ground:!1});o.air=9,Z.dbg={f:o,R:i};let s=0,c=0;J.keep=[J.x,J.z],ew({id:`sim`,lockUse:!0,own:!0,high:!0,update(t,n){s+=t,o.step(t)===`crash`&&(U.toast(H(`Simulator reset`,`Simülatör sıfırlandı`)),Object.assign(o,{x:-640,z:-190,y:96,yaw:a,pitch:0,roll:0,v:38,ground:!1}),i.i=0,s=0),o.y<B(o.x,o.z)+20&&!o.ground&&(o.vy+=t*2),i.update(n,_C.set(o.x,o.y,o.z)),i.done&&!c&&(c=1,EC(`sim`,s,nw(s),!0),U.toast(`<b>${nw(s)}</b> ${H(`All rings flown. Keep flying as long as you like.`,`Tüm halkalar geçildi. İstediğin kadar uçabilirsin.`)}`,5e3),CC(`sim`)),P.audio.engine(o.th,o.v,4,1),U.task(i.done?H(`Free flight`,`Serbest uçuş`):`${H(`Ring`,`Halka`)} ${i.i+1} / ${i.r.length}`,s<9?V.touch?H(`Stick up climbs, sideways turns. Hold the arrow for power.`,`Çubuk yukarı tırmandırır, yana döndürür. Güç için oku basılı tut.`):H(`W climbs, S descends, A and D turn. Space gives full power.`,`W tırmanır, S alçalır, A ve D döndürür. Boşluk tam güç verir.`):o.far?H(`Turning back to the park`,`Parka dönülüyor`):``),this.g=(this.g||0)-t,this.g<0&&(this.g=.08,_w(e.x,o),e.t.needsUpdate=!0)},cam(t){gC.position.set(o.x,o.y,o.z);let n=Y.lk||(Y.lk={y:0,p:0});return n.y=F(n.y-V.dx*.0024,-1.9,1.9),n.p=F(n.p-V.dy*.002,-.9,.7),Math.abs(V.dx)<.5&&(n.y=I(n.y,0,.8,t),n.p=I(n.p,0,.8,t)),gC.quaternion.copy(o.quat()),gC.rotateY(Math.PI),e.g.position.copy(gC.position),e.g.quaternion.copy(gC.quaternion),gC.rotateY(n.y),gC.rotateX(n.p-.04),hw(66,t),!0},focus:()=>o,labels:!0,end(){hC.remove(e.g),i.dispose(),P.audio.engine(-1),P.mode=`walk`,Y.cut=1}})})}var yw=e=>{let t=/([A-G])(#?)(\d)/.exec(e);return 440*2**(({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[t[1]]+ +!!t[2]+(t[3]-4)*12-9)/12)},bw=[{nm:`W. A. Mozart, Rondo alla Turca`,bt:.185,n:`B4 A4 G#4 A4 C5:4 D5 C5 B4 C5 E5:4 F5 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 C6:4 A5:2 C6:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 F#5:2 E5:4 B4 A4 G#4 A4 C5:4 D5 C5 B4 C5 E5:4 F5 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 C6:4 A5:2 C6:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 F#5:2 E5:4`,b:`A2 C3 E3`},{nm:`Erik Satie, Gymnopédie No. 1`,bt:.56,slow:1,n:`-:3 -:3 -:1 F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 F#4:3 -:3 -:3 -:1 F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 C#5:3 F#5:3 E4:3`}];function xw(){let e=bw[+(P.night>.4)],t=y8.piano;_5(y8.stage.x,y8.stage.z,1,`theatre`,.74),P.muteMusic=!0;let n=[],r=2.4;for(let t of e.n.split(` `)){let[i,a=`1`]=t.split(`:`);i!==`-`&&n.push({t:r,f:yw(i),d:+a*e.bt}),r+=+a*e.bt}if(e.slow)for(let t=0;t*3*e.bt<r-2.4;t++){let r=2.4+t*3*e.bt;n.push({t:r,f:yw(t%2?`D3`:`G2`),auto:1,d:2});for(let i of t%2?[`A3`,`C#4`,`F#4`]:[`B3`,`D4`,`F#4`])n.push({t:r+e.bt,f:yw(i),auto:1,d:2,q:.5})}else for(let t=0;t*4*e.bt*2<r-3.2;t++){let r=2.4+4*e.bt+t*8*e.bt;n.push({t:r,f:yw(t%4==3?`E3`:`A2`),auto:1,d:.8});for(let i=1;i<4;i++)for(let a of t%4==3?[`G3`,`B3`]:[`C4`,`E4`])n.push({t:r+i*2*e.bt,f:yw(a),auto:1,d:.4,q:.5})}let i=0,a=0;for(let e of n)e.auto||(e.ln=a&&e.f>a?Math.min(3,i+1):e.f<a?Math.max(0,i-1):i,e.ln===i&&e.f!==a&&(e.ln=(i+2)%4),i=e.ln,a=e.f);let o=-9,s=n.filter(t=>t.auto?!1:!e.slow&&t.d<.3&&t.t-o<e.bt*1.9?(t.ride=1,!1):(o=t.t,!0)),c=c6(`<div id="lanes">${[`D`,`F`,`J`,`K`].map(e=>`<div><div class="k">${e}</div></div>`).join(``)}</div>`);a6(`#panels`).appendChild(c),document.exitPointerLock?.();let l=()=>c.clientHeight,u=[...c.children],d=0,f=0,p=0,m=0,h=!1,g=e=>{u[e].firstChild.classList.add(`h`),setTimeout(()=>u[e].firstChild.classList.remove(`h`),110);let t=null;for(let n of s)!n.done&&n.ln===e&&Math.abs(n.t-d)<.2&&(!t||n.t<t.t)&&(t=n);t?(t.done=1,t.el?.remove(),f++,p++,m=Math.max(m,p),P.audio.piano(t.f,.3,Math.max(.9,t.d*1.8))):(p=0,P.audio.piano(110,.04,.2))};u.forEach((e,t)=>e.addEventListener(`pointerdown`,e=>{e.preventDefault(),g(t)}));let _=e=>{let t=[`KeyD`,`KeyF`,`KeyJ`,`KeyK`].indexOf(e.code);t>=0&&!e.repeat&&g(t)};addEventListener(`keydown`,_),J.x=t.x+Math.sin(t.ry)*.95,J.z=t.z+Math.cos(t.ry)*.95,J.y=t.h,J.yaw=t.ry+Math.PI,J.act={pose:(e,n)=>{Ex(J.J,`sit`,0,2,n),J.J[4]=J.J[5]=.75,J.J[6]=.95+Math.sin(n*13)*.12,J.J[7]=.95+Math.cos(n*11)*.12,J.y=t.h+.47},end(){}},P.lock=!0;let v=0;ew({id:`piano`,lockUse:!0,own:!0,update(t){d+=t;for(let e of n)!e.auto&&!e.ride||e.done||e.t>d||(e.done=1,e.ride&&p<1)||P.audio.piano(e.f,e.ride?.24:.12*(e.q||1.1),e.ride?.7:e.d);let i=e.slow?1.9:1.5;for(let e of s){if(e.done)continue;let t=e.t-d;t<i&&!e.el&&(e.el=c6(`<div class="n"></div>`),u[e.ln].insertBefore(e.el,u[e.ln].firstChild)),e.el&&(e.el.style.transform=`translateY(${(l()-66)*(1-t/i)}px)`),t<-.2&&(e.done=1,e.el?.remove(),p=0)}if(U.task(p>3?p+` ×`:``,e.nm),d>r+1.2&&!h){h=!0;let e=Math.round(f/s.length*100);EC(`piano`,e,e+`%`),P.audio.clap(e/90,4.5);for(let e of q.agents)e.tag===`theatre`&&(e.act=`clap`,e.till=P.t+30);U.toast(`<b>${e}%</b> ${e>85?H(`The whole theatre is standing in spirit`,`Bütün tiyatro ayakta`):e>55?H(`Warm applause`,`Sıcak bir alkış`):H(`Kind applause. Once more?`,`Nazik bir alkış. Bir daha?`)}`,4500),c.style.display=`none`,e>=50&&CC(`piano`),e>85&&a7(J.x,J.y+3,J.z,120)}d>r+6&&tw()},cam(e){if(v+=e*.05,z.world.theatre.center,this.aq===void 0){let e=0,t=0,n=0;for(let r of q.seats)r.tag===`theatre`&&Math.hypot(r.x-J.x,r.z-J.z)<45&&(e+=r.x,t+=r.z,n++);this.aq=n?Math.atan2(J.x-e/n,J.z-t/n):.9}let t=this.aq+.42+Math.sin(v)*.35;return gC.position.set(J.x+Math.sin(t)*4.6,J.y+1.5+Math.sin(v*.7)*.5,J.z+Math.cos(t)*4.6),gC.lookAt(J.x-.3,J.y+.72,J.z),hw(58,e),!0},end(){c.remove(),removeEventListener(`keydown`,_),J.act=null,P.mode=`walk`,P.muteMusic=!1,J.y=t.h,J.x+=.7;for(let e of q.agents)e.tag===`theatre`&&e.act===`clap`&&setTimeout(()=>e.act=null,3e3)}})}var Sw={plan:[`Plan at 1:1000`,`1:1000 plan`],campus:[`Campus at 1:500`,`1:500 kampüs`],sections:[`Sections`,`Kesitler`],rooms:[`Garden rooms`,`Bahçe odaları`],courts:[`Sports rooms`,`Spor odaları`],junctions:[`Water garden`,`Su bahçesi`],gates:[`Welcome plazas`,`Karşılama meydanları`],before:[`Before and after`,`Önce ve sonra`]};function Cw(e){U.board(e.n,s6(Sw[e.n]||[e.n,e.n])+`. `+H(`Drag to move, scroll or pinch to zoom.`,`Sürükleyerek gez, kaydırarak yakınlaş.`)),W.boards.includes(e.n)||(W.boards.push(e.n),f6()),W.boards.length>=3&&(U.onClose=()=>CC(`expo`))}function ww(){Z.jets=[];for(let[e,t,n,r]of d8.rills)for(let i=0;i<5;i++){let a=(i+.5)/5,o=c2(e,n,a),s=-c2(t,r,a);Z.jets.push({x:o,z:s,y:B(o,s)+.03,h:0,on:0,ph:i*.8+o})}}function Tw(e,t){let n=Math.hypot(J.x+221,J.z+46);if(P.jetsNear=F(1-n/34)*(P.E.season===3?0:1),n>90||R.uPlan.value>.3||P.E.season===3)return;let r=P.cur?.id===`jets`?P.cur:null;for(let n of Z.jets){let i=r?r.j===n?1:.1:.35+.65*Math.max(0,Math.sin(t*.9+n.ph));Math.hypot(J.x-n.x,J.z-n.z)<.45&&!r&&(i=.08),n.h=I(n.h,i,5,e);let a=2.2+n.h*5.2;n.ac=(n.ac||0)+e*(14+46*n.h)*[.4,.7,1,1.3][s2.tier];let o=.5+.7*(1-P.night),s=r&&r.j===n;for(;n.ac>1;)n.ac--,r7(0,n.x,n.y,n.z,(L()-.5)*.34,a*(.9+L()*.12),(L()-.5)*.34,.95,.05+L()*.03,s?1:.8*o,s?.62:.9*o,s?.55:.96*o,.75)}}function Ew(){let e=26,t=0,n=e=>{let t;do t=Z.jets[L()*Z.jets.length|0];while(t===e||Math.hypot(t.x-J.x,t.z-J.z)<2.4);return t};ew({id:`jets`,j:n(null),lockUse:!0,update(r){e-=r,Math.hypot(J.x-this.j.x,J.z-this.j.z)<.85&&(t++,i7(J.x,J.y+.3,J.z,1.3,40),P.audio.splash(.7),P.audio.ring(),this.j=n(this.j)),U.task(`${t} / 12`,`${Math.max(0,e).toFixed(0)} s. ${H(`Run to the red jet`,`Kırmızı fıskiyeye koş`)}`),(e<=0||t>=12)&&(EC(`jets`,t,t+` / 12`),t>=12?(P.audio.good(),CC(`jets`)):U.toast(H(`${t} jets. Twelve wins the stamp.`,`${t} fıskiye. Damga için on iki gerekli.`)),tw())},target(){return{x:this.j.x,y:this.j.y+1.7,z:this.j.z,t:H(`Here`,`Burada`)}}})}P.onBounce=(e,t)=>{e>1&&(U.task(e.toFixed(1)+` m`,t?``:H(`Hold jump as you land`,`İnerken zıplamayı basılı tut`)),clearTimeout(Z.bt),Z.bt=setTimeout(()=>{P.cur||U.task(null)},1600)),e>1&&EC(`jump`,e,e.toFixed(1)+` m`),e>=4&&CC(`jump`)};function eT(){let e=d8.swings[0];e.busy=!0,e.v=0,P.lock=!0;let t=y8.swing.x-1.1;J.act={pose:(n,r)=>{Ex(J.J,`swing`,0,F(e.v*.35,-.8,.8),r);let i=2.4;J.x=t,J.y=y8.swing.h+2.9-Math.cos(e.a)*i-.43,J.z=y8.swing.z-Math.sin(e.a)*i*-1,J.yaw=0},end(){e.busy=!1}},Y.yaw=.9;let n=0;ew({id:`swing`,lockUse:!1,uses(t){t(J.x,J.z,9,H(`Jump off`,`Atla`),()=>{let t=e.v*2.4*Math.cos(e.a),n=e.v*2.4*Math.sin(e.a);tw(),J.vz=t,J.vy=Math.max(1.5,n+1),J.ground=!1})},update(t){Math.abs(e.a)<.03&&Math.abs(e.v)<.08&&Math.abs(V.my)>.2&&(e.v+=Math.sign(V.my)*.6*t*8);let r=+(V.my*Math.sign(e.v||1)>.2&&Math.abs(e.a)>.02),i=+(V.my*Math.sign(e.v||1)<-.2);e.v+=(-9.8/2.4*Math.sin(e.a)+(r?Math.sign(e.v||1)*.3:0)-(i?Math.sign(e.v)*.5:0)-e.v*.035)*t,Math.abs(e.a)>1.45&&(e.v*=.97);let a=e.a;e.a+=e.v*t,Math.sign(a)!==Math.sign(e.a)&&P.audio.creak();let o=Math.abs(e.a)*57.3;n=Math.max(n,o),U.task(o.toFixed(0)+`°`,V.touch?H(`Stick up going forward, down going back`,`Öne giderken çubuk yukarı, geri giderken aşağı`):H(`W going forward, S going back`,`Öne giderken W, geri giderken S`)),EC(`swing`,n,n.toFixed(0)+`°`),n>60&&CC(`swing`)},end(){J.act=null,e.busy=!1,P.lock=!1,J.y=Math.max(J.y-.3,T3(J.x,J.z,J.y,.3))}})}function tT(e,t){for(let n of d8.swings)n.busy||(n.v+=(-9.8/2.4*Math.sin(n.a)-n.v*.25)*e+Math.sin(t*.8)*R.uWind.value*.02*e,n.a+=n.v*e),n.m.rotation.x=-n.a}function nT(){let e=y8.lawn,t=B(e.x,e.z),[n,r]=[document.createElement(`canvas`),0];n.width=256,n.height=128;let i=n.getContext(`2d`);i.fillStyle=`#f7f5ee`,i.fillRect(0,0,256,128),i.fillStyle=`#24272a`;for(let e=0;e<6;e++)for(let t=0;t<3;t++)i.beginPath(),i.arc(e*43+t%2*21+12,t*43+21,9,0,yC),i.fill();let a=new nu(n);a.colorSpace=tn;let o=new gc(new Tf(.16,20,14),new up({map:a,roughness:.6}));o.castShadow=!0,hC.add(o);let s={x:e.x,z:e.z,y:t+.16,vx:0,vy:0,vz:0},c=()=>{Object.assign(s,{x:e.x,z:e.z,y:t+1.6,vx:0,vy:0,vz:0}),u=1.1,g.forEach(e=>{e.x=e.hx,e.z=e.hz})},l=[0,0],u=1,d=0,f=0,p=(n,r,i,a,o)=>{let s=a5(L,!1),c={...s,fl:s.fl&(e5.SHORT|e5.BUN|e5.LONG)|e5.SHORTS|e5.TEE,top:bx(i),bot:bx(`#24272a`),k:`walk`,x:e.x+n,z:e.z+r,y:t,hx:e.x+n,hz:e.z+r,yaw:o>0?-1.57:1.57,sc:.96,hd:1,h:L(),v:0,ph:0,wait:1e9,keep:!0,fix:!0,role:a,side:o,cd:0};return c.fn=(e,t)=>v(e,t),q.agents.push(c),c},m=`#c9493f`,h=`#34506b`,g=[p(-17.8,0,m,`k`,-1),p(17.8,0,h,`k`,1),p(-6,4,m,`f`,-1),p(5,-3,h,`f`,1),p(9,4,h,`f`,1)],_=(e,t,n,r,i,a)=>{let o=Math.hypot(n-e,r-t)||1;s.vx=(n-e)/o*i,s.vz=(r-t)/o*i,s.vy=a,P.audio.kick()},v=(n,r)=>{if(n.wait=1e9,n.cd-=r,d){n.v=0;return}let i,a,o=3;if(n.role===`k`)i=n.hx,a=e.z+F((s.z-e.z)*.7,-1.6,1.6),o=2.35;else{let e=g.filter(e=>e.side===n.side&&e.role===`f`);if(e.reduce((e,t)=>Math.hypot(t.x-s.x,t.z-s.z)<Math.hypot(e.x-s.x,e.z-s.z)?t:e,e[0])===n&&!(n.side<0&&Math.hypot(J.x-s.x,J.z-s.z)<3)){let e=-n.side;i=s.x-e*.35,a=s.z,o=n.side>0?3.05:3.2}else i=c2(s.x,n.hx,.5),a=n.hz+Math.sin(P.t*.6+n.h*9)*3,o=2.2}let c=i-n.x,l=a-n.z,f=Math.hypot(c,l),p=u>0?0:Math.min(o,f*3);n.vv=I(n.vv||0,p,5,r),f>.05&&(n.x+=c/f*n.vv*r,n.z+=l/f*n.vv*r),n.v=n.vv;let m=Math.atan2(s.x-n.x,s.z-n.z);if(n.yaw+=u2(n.yaw,n.vv>1&&n.role!==`k`?Math.atan2(c,l):m)*Math.min(1,r*7),Math.hypot(s.x-n.x,s.z-n.z)<.62&&s.y-t<(n.role===`k`?1.9:.9)&&n.cd<0){n.cd=n.role===`k`?.5:.75;let t=e.x-n.side*-1*-1*0+(n.side>0?-19:19);n.role===`k`?_(n.x,n.z,e.x,e.z+(L()-.5)*14,8+L()*3,3):Math.abs(t-n.x)<10&&L()<.8?_(n.x,n.z,t,e.z+(L()-.5)*4.2,8.5+L()*2.5,.8+L()*1.4):_(n.x,n.z,t,e.z+(L()-.5)*10,4.2,.4)}};Z.dbg={b:s,C:e,team:g},U.bikeBtn(!0,`ball`,()=>V.hit.add(`KeyX`)),d7(e.x-4,e.z,Math.PI/2);let y=e=>{l[e]++,P.audio.clap(.6,2),P.audio.good(),a7(s.x,t+1,s.z,50),U.toast(e===0?H(`Goal!`,`Gol!`):H(`They scored`,`Rakip gol attı`),1600),l[e]>=3?(d=3,U.toast(e===0?H(`You win ${l[0]} : ${l[1]}`,`Kazandın ${l[0]} : ${l[1]}`):H(`Lost ${l[0]} : ${l[1]}. Rematch?`,`Kaybettin ${l[0]} : ${l[1]}. Rövanş?`),4e3),e===0&&(EC(`ball`,3-l[1],`${l[0]} : ${l[1]}`),CC(`ball`),g.forEach(e=>{e.side<0&&(e.k=`still`,e.act=`cheer`)}))):c()};ew({id:`ball`,lockUse:!0,update(n){if(u-=n,f-=n,d){(d-=n)<=0&&tw();return}let r=V.click||V.use||V.hit.has(`KeyX`);if(s.vy-=9.8*n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.y<t+.16){s.y=t+.16,s.vy<-1.2?(s.vy*=-.55,s.vy>1&&P.audio.step(1,2)):s.vy=0;let e=Math.exp(-n*.75);s.vx*=e,s.vz*=e}let i=s.x-J.x,a=s.z-J.z,c=Math.hypot(i,a);if(c<.55&&s.y-J.y<1.2&&f<0){let e=Math.max(J.speed*1.18,1.2);s.vx=c2(s.vx,i/c*e,.8),s.vz=c2(s.vz,a/c*e,.8)}if(r&&c<1.35&&f<0){f=.3;let e=Y.yaw,t=V.run?14:11.5;s.vx=Math.sin(e)*t,s.vz=Math.cos(e)*t,s.vy=1.6+F(-Y.pitch+.3,0,.6)*5,P.audio.kick()}let p=s.x-e.x,m=s.z-e.z;if(Math.abs(p)>19&&Math.abs(p)<20.2&&Math.abs(m)<1.65&&s.y-t<1.72)return y(p>0?0:1);Math.abs(p)>19.05&&Math.abs(p)<19.4&&Math.abs(m)<1.85&&s.y-t<1.85&&(s.vx*=-.6),(Math.abs(p)>21||Math.abs(m)>12)&&(s.vx*=Math.abs(p)>21?-.5:1,s.vz*=Math.abs(m)>12?-.5:1,s.x=e.x+F(p,-21,21),s.z=e.z+F(m,-12,12)),o.position.set(s.x,s.y,s.z);let h=Math.hypot(s.vx,s.vz);h>.05&&o.rotateOnWorldAxis(_C.set(s.vz/h,0,-s.vx/h),h*n/.16),U.task(`${l[0]} : ${l[1]}`,u>-4&&l[0]+l[1]===0?V.touch?H(`Run into the ball. The ball button shoots.`,`Topa koş. Top düğmesi şut çeker.`):H(`Run into the ball. Click or E shoots where you look.`,`Topa koş. Tıkla veya E, baktığın yere şut çeker.`):H(`You play red, towards the east goal`,`Kırmızısın, doğudaki kaleye hücum et`)),Math.hypot(J.x-e.x,J.z-e.z)>40&&tw()},target:()=>({x:s.x,y:s.y+.5,z:s.z,t:H(`Ball`,`Top`)}),end(){hC.remove(o),g.forEach(e=>{e.keep=!1,e.dead=!0}),U.bikeBtn(!1)}})}function rT(){let e=new ps;e.setAttribute(`position`,new Eo([0,.95,0,-.62,.18,0,0,.18,.1,.62,.18,0,0,-.95,0],3)),e.setAttribute(`color`,new Eo([.75,.07,.05,.9,.55,.1,.92,.88,.78,.1,.28,.42,.75,.07,.05],3)),e.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]),e.computeVertexNormals();let t=new gc(e,new Ts({vertexColors:!0,side:2}));t.castShadow=!0,t.scale.setScalar(1.25),hC.add(t);let n=Array.from({length:26},()=>new M),r=new ps;r.setAttribute(`position`,new Co(new Float32Array(156),3));let i=[];for(let e=0;e<25;e++)i.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);r.setIndex(i);let a=new gc(r,new Ts({color:0xb94a48,side:2}));a.frustumCulled=!1,hC.add(a);let o=new ps;o.setAttribute(`position`,new Co(new Float32Array(42),3));let s=new gl(o,new cl({color:0xf4f1e8,transparent:!0,opacity:.75}));s.frustumCulled=!1,hC.add(s);let c=R.uWindDir.value,l=Math.atan2(c.x,c.y),u=0,d=.35,f=0,p=0,m=0,h=0;J.yaw=Y.yaw=l,Y.pitch=-.42;let g=new gc(new Ef(1.35,.1,8,5),new Ts({color:0xffd45c}));hC.add(g);let _=(e,t,n,r)=>r.set(J.x+Math.sin(l+e)*Math.cos(t)*n,J.y+1.3+Math.sin(t)*n,J.z+Math.cos(l+e)*Math.cos(t)*n),v=.4,y=.9,b=()=>{let e,t;do e=(L()-.5)*(innerHeight>innerWidth?.7:1.5),t=.5+L()*.62;while(Math.hypot(e-u,t-d)<.45);v=e,y=t};P.lock=!0,J.act={pose:(e,t)=>{Ex(J.J,`control`,0,1,t),J.J[4]=1.1+f*.2,J.J[5]=1.1-f*.2,J.J[6]=J.J[7]=.8,J.J[8]=-.1},end(){}};let x=new M,S=new M;Z.dbg={get d(){return[v-u,y-d,f,p]}},ew({id:`kite`,lockUse:!0,update(e,i){let a=.75+.4*Math.sin(i*.7)*Math.sin(i*.31),s=.7+R.uWind.value*.8;f+=(V.mx*1.5*s-f*1.9-u*.3)*e,p+=((V.my*1.15+.25)*s*a-p*1.8-(d-.8)*.5)*e,u=F(u-f*e*-1*-1,-1.15,1.15),d=F(d+p*e,.12,1.35),Math.abs(u)>1.14&&(f*=.5),_(u,d,26,x),t.position.copy(x),h=I(h,F(-f*.9,-1.2,1.2),5,e),t.lookAt(J.x,J.y+1.3,J.z),t.rotateZ(h*-1+Math.sin(i*6)*.05),t.rotateX(-.35),n[0].copy(t.localToWorld(vC.set(0,-.95,0)));for(let t=1;t<26;t++){let r=n[t],a=n[t-1];r.x+=c.x*3*s*e,r.z+=c.y*3*s*e,r.y+=(Math.sin(i*7-t*.7)*1.4-2)*e,vC.copy(r).sub(a);let o=vC.length()||1;r.copy(a).addScaledVector(vC,.17/o)}let C=r.attributes.position;for(let e=0;e<26;e++){let t=.06*(1-e/26*.6)+(e%4==0?.06:0);C.setXYZ(e*2,n[e].x-t*c.y,n[e].y+t,n[e].z+t*c.x),C.setXYZ(e*2+1,n[e].x+t*c.y,n[e].y-t,n[e].z-t*c.x)}C.needsUpdate=!0;let w=o.attributes.position,ee=J.x+Math.sin(J.yaw)*.45,te=J.y+1.35,T=J.z+Math.cos(J.yaw)*.45;for(let e=0;e<14;e++){let t=e/13;w.setXYZ(e,c2(ee,x.x,t),c2(te,x.y,t)-Math.sin(t*Math.PI)*1.1,c2(T,x.z,t))}w.needsUpdate=!0,_(v,y,25.8,S),g.position.copy(S),g.lookAt(J.x,J.y+1.3,J.z),g.rotateZ(i),x.distanceTo(S)<1.9&&(m++,P.audio.ring(),a7(S.x,S.y,S.z,24),b(),m>=6&&(CC(`kite`),EC(`kite`,m,m+`★`))),Y.yaw+=u2(Y.yaw,l+u*.8)*e*1.4,J.yaw=l+u,Y.pitch=I(Y.pitch,.02,2,e),Y.tilt=I(Y.tilt||0,d*.52,1.6,e),P.fovSet=68,U.task(`${m} / 6`,V.touch?H(`Steer the kite with the stick`,`Uçurtmayı çubukla yönlendir`):H(`W A S D steer the kite. Esc packs it away.`,`W A S D uçurtmayı yönlendirir. Esc toplar.`)),m>0&&EC(`kite`,m,m+` ★`)},end(){for(let e of[t,a,s,g])hC.remove(e);J.act=null,P.lock=!1,Y.pitch=.16,Y.tilt=0,P.fovSet=0}})}var iT=[[`Mazarine blue, Polyommatus semiargus`,`Çokgözlü mavi, Polyommatus semiargus`],[`Marbled white`,`Melike`],[`Painted lady`,`Diken kelebeği`],[`Swallowtail`,`Kırlangıçkuyruk`],[`Peacock`,`Tavus kelebeği`]];function aT(){let e=Y.want;Y.want=.3,ew({id:`photo`,lockUse:!0,update(e){P.fovSet=30,U.frame(!0);let t=null,n=9;gC.updateMatrixWorld();for(let e of q.bf){if(_C.set(e.x,e.y,e.z).project(gC),_C.z>1||Math.abs(_C.x)>.62||Math.abs(_C.y)>.66)continue;let r=Math.hypot(e.x-gC.position.x,e.y-gC.position.y,e.z-gC.position.z);r<5.2&&r<n&&(n=r,t=e)}U.task(t?H(`In focus`,`Net`):`${W.sp.length} / 5`,t?``:V.touch?H(`Walk slowly. Tap the picture to take a photograph.`,`Yavaş yürü. Fotoğraf için ekrana dokun.`):H(`Walk slowly and click when one is in the frame.`,`Yavaş yürü, kelebek kadrajdayken tıkla.`)),(V.click||V.use)&&(P.audio.shutter(),a6(`#dip`).style.cssText+=`opacity:.8;transition:none`,setTimeout(()=>a6(`#dip`).style.cssText=`opacity:0;transition:opacity .35s`,40),t&&(W.sp.includes(t.sp)||(W.sp.push(t.sp),f6(),P.audio.good()),U.toast(`<b>${s6(iT[t.sp])}</b>${t.sp===0?`<br>`+H(`The host species this garden was planted for`,`Bu bahçenin dikim nedeni olan tür`):``}`,3600),W.sp.length>=5&&(CC(`photo`),setTimeout(()=>P.cur?.id===`photo`&&tw(),1500)))),iw(-236,63.8,60)||tw()},end(){Y.want=Math.max(3.4,e),P.fovSet=0,U.frame(!1)}})}function oT(e){P.snap(t=>{let n=document.createElement(`canvas`);n.width=960,n.height=640;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=t.width/t.height,a=1.5,o=t.width,s=t.height,c=0,l=0;i>a?(o=s*a,c=(t.width-o)/2):(s=o/a,l=(t.height-s)/2),r.drawImage(t,c,l,o,s,0,0,960,640);let u=r.getImageData(0,0,960,640).data,d=(e,t)=>{let n=(F(t|0,0,639)*960+F(e|0,0,959))*4;return u[n]*.3+u[n+1]*.59+u[n+2]*.11},f=c6(`<div id="easel" class="on"><canvas width="960" height="640"></canvas><div class="bar"><button class="go b" data-a="b">${H(`Smaller brush`,`Küçük fırça`)}</button><button class="go b" data-a="f">${H(`Finish for me`,`Benim için bitir`)}</button><button class="go b" data-a="s">${H(`Save picture`,`Resmi kaydet`)}</button><button class="go" data-a="d">${H(`Done`,`Bitti`)}</button></div></div>`);a6(`#panels`).appendChild(f),document.exitPointerLock?.(),P.freeMouse=!0,U.hud(!1);let p=a6(`canvas`,f),m=p.getContext(`2d`);m.fillStyle=`#f1e9d6`,m.fillRect(0,0,960,640);for(let e=0;e<9e3;e++)m.fillStyle=`rgba(${L()<.5?`120,100,60`:`255,255,255`},.05)`,m.fillRect(L()*960,L()*640,2,1);let h=26,g=0,_=0,v=!1,y=0,b=0,x=(e,t,n)=>{let r=d(e+4,t)-d(e-4,t),i=d(e,t+4)-d(e,t-4),a=Math.hypot(r,i)>7?Math.atan2(r,-i):(t<256?0:1.2)+(L()-.5)*.8,o=(F(t|0,0,639)*960+F(e|0,0,959))*4,s=(L()-.5)*22,c=n*(1.2+L());m.save(),m.translate(e,t),m.rotate(a),m.globalAlpha=.84,m.fillStyle=`rgb(${F(u[o]*1.05+s+4,0,255)|0},${F(u[o+1]*1.03+s,0,255)|0},${F(u[o+2]+s-3,0,255)|0})`,m.beginPath(),m.ellipse(0,0,c,n*.36,0,0,yC),m.fill(),m.globalAlpha=.16,m.fillStyle=`#fff`,m.fillRect(-c*.8,-n*.2,c*1.5,1.2),m.fillStyle=`#000`,m.fillRect(-c*.7,n*.17,c*1.4,1.2),m.restore(),g+=n*n},S=e=>{if(!v)return;let t=p.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*960,r=(e.clientY-t.top)/t.height*640,i=Math.hypot(n-y,r-b),a=Math.max(1,i/(h*.3));for(let e=0;e<a*3;e++){let e=L();x(c2(y,n,e)+(L()-.5)*h*2.6,c2(b,r,e)+(L()-.5)*h*2.6,h*(.6+L()*.5))}y=n,b=r,L()<.3&&P.audio.brush()};p.addEventListener(`pointerdown`,e=>{v=!0;let t=p.getBoundingClientRect();y=(e.clientX-t.left)/t.width*960,b=(e.clientY-t.top)/t.height*640,S(e)}),p.addEventListener(`pointermove`,S),addEventListener(`pointerup`,()=>v=!1);let C=()=>{let e=document.createElement(`a`);e.download=`runway-park-painting.png`,e.href=p.toDataURL(`image/png`),e.click()};f.querySelectorAll(`button`).forEach(t=>t.onclick=()=>{let n=t.dataset.a;if(P.audio.click(),n===`b`&&(h=h>20?12:h>10?7:26,t.textContent=h>20?H(`Smaller brush`,`Küçük fırça`):h>10?H(`Finest brush`,`En ince fırça`):H(`Large brush`,`Büyük fırça`)),n===`f`&&(_=1),n===`s`&&C(),n===`d`){if(g>307200){CC(`paint`);let t=new nu(p);t.colorSpace=tn;let n=new gc(new Cf(.93,.62),new up({map:t,roughness:.9,side:2}));n.position.set(e.x,e.h+1.26,e.z+.155),n.rotation.x=-.12,hC.add(n)}else U.toast(H(`Cover more of the canvas for the stamp`,`Damga için tuvalin daha fazlasını boya`));tw()}}),ew({id:`paint`,lockUse:!0,update(e){if(_>0){_+=e;let t=_<2.2?30:_<4.6?15:7.5,n=_<2.2?26:_<4.6?80:190;for(let e=0;e<n;e++)x(L()*960,L()*640,t*(.7+L()*.6));L()<.3&&P.audio.brush(),_>8&&(_=0)}},end(){f.remove(),P.freeMouse=!1,U.hud(!0)}})},e)}var sT=[[`Tomatoes`,`Domates`],[`Sunflowers`,`Ayçiçeği`],[`Pumpkins`,`Kabak`],[`Lavender`,`Lavanta`]];function cT(e){let t=[],n=(e,n,r,...i)=>t.push({g:e,color:n,mt:r,m:K(...i)});for(let t=0;t<6;t++){let r=(t%3-1)*.62,i=(t/3|0)*.7-.35;if(e===0){n(m8(.012,.012,1,5),`#c0a070`,1,r,.5,i);for(let e=0;e<7;e++)n(new Sf(.12,0),e%2?`#5d7d3a`:`#6d8f42`,5,r+Math.sin(e*2.1)*.1,.22+e*.11,i+Math.cos(e*2.1)*.1);for(let e=0;e<5;e++)n(new Sf(.05,1),`#c8382a`,5,r+Math.sin(e*2.6)*.17,.28+e*.13,i+Math.cos(e*2.6)*.17)}else if(e===1){n(m8(.016,.022,1.5,6),`#6d8f42`,5,r,.75,i);for(let e=0;e<4;e++)n(p8(.26,.01,.13),`#5d7d3a`,5,r+Math.sin(e*1.8)*.13,.35+e*.24,i+Math.cos(e*1.8)*.13,e*1.8,0,.4);n(m8(.17,.15,.03,14),`#e2ab2c`,5,r,1.52,i+.06,0,1.2),n(m8(.085,.085,.05,12),`#4a3120`,5,r,1.525,i+.075,0,1.2)}else if(e===2){for(let e=0;e<4;e++)n(m8(.16,.02,.05,7),`#5d7d3a`,5,r+Math.sin(e*1.7)*.2,.2+e%2*.07,i+Math.cos(e*1.7)*.2,0,.3);t%2==0&&n(new Tf(.2,12,8),`#d9822b`,5,r+.1,.15,i+.05,0,0,0,1,.75,1)}else for(let e=0;e<12;e++){let t=e*.9,a=.14;n(m8(.005,.006,.4,3),`#8a9a70`,5,r+Math.sin(t)*a,.2,i+Math.cos(t)*a,0,Math.cos(t)*.3,-Math.sin(t)*.3),n(m8(.018,.024,.13,5),`#8470b5`,5,r+Math.sin(t)*a*1.45,.44,i+Math.cos(t)*a*1.45,0,Math.cos(t)*.3,-Math.sin(t)*.3)}}return f8(t)}function lT(){Z.beds=[];let e=[0,1,2,3].map(cT);for(let t=0;t<8;t++){let n=205.1+t%4*3.6,r=287.5+(t>3?3.2:0),i=B(n,r);rw([{g:p8(2.3,.3,.07),color:`#a87848`,mt:1,m:K(0,.15,.78)},{g:p8(2.3,.3,.07),color:`#a87848`,mt:1,m:K(0,.15,-.78)},{g:p8(.07,.3,1.5),color:`#a87848`,mt:1,m:K(1.12,.15,0)},{g:p8(.07,.3,1.5),color:`#a87848`,mt:1,m:K(-1.12,.15,0)},{g:p8(2.2,.22,1.5),color:`#4a3526`,mt:5,m:K(0,.11,0)}],n,i,r);let a=t%4,o=new gc(e[a],d8.mat);o.position.set(n,i+.22,r),o.castShadow=!0,hC.add(o);let s=t>1?3:0;o.scale.setScalar(s?.5+L()*.5:.001),Z.beds.push({x:n,z:r,h:i,c:a,m:o,st:s,g:s?o.scale.x:0,wet:0})}}function uT(e){let t=s6(sT[e.c]).toLocaleLowerCase(P.lang);return e.g>=1?[H(`Harvest the `,`Hasat et: `)+t,()=>{e.g=0,e.st=0,e.m.scale.setScalar(.001),P.basket=(P.basket||[]).concat(e.c),P.audio.dig(),P.audio.good(),CC(`grow`),U.toast(H(`${P.basket.length} in your basket. The Produce market is 150 m west.`,`Sepetinde ${P.basket.length} ürün var. Üretici pazarı 150 m batıda.`),3600)},``,.8]:e.st===0?[H(`Sow `,`Ek: `)+t,()=>{e.st=1,P.audio.dig()},``,.8]:e.st===1||e.wet<=0?[H(`Water the `,`Sula: `)+t,()=>{e.st=2,e.wet=14,P.audio.splash(.4);for(let t=0;t<40;t++)r7(0,e.x+(L()-.5)*1.8,e.h+1.3,e.z+(L()-.5)*1.1,0,-.5,0,.6,.035,.7,.8,.85,.8)},`${Math.round(e.g*100)}%`,.8]:[H(`Growing`,`Büyüyor`),()=>{},`${Math.round(e.g*100)}%`,0]}function dT(e){for(let t of Z.beds)if(t.wet>0&&t.g<1){t.wet-=e,t.g=Math.min(1,t.g+e/16);let n=Math.max(.05,t.g);t.m.scale.set(n,n,n),t.g>=1&&iw(t.x,t.z,12)&&P.audio.ring()}}function fT(e){let t=P.basket.length,n=P.basket[0],r=new gc(Z.beds.find(e=>e.c===n).m.geometry,d8.mat);r.scale.setScalar(.42),r.position.set(e[0],B(e[0],-e[1])+.95,-e[1]+.4),hC.add(r),P.basket=null,a7(e[0],J.y+2.2,-e[1],50),P.audio.good();let i=q.agents.filter(e=>e.stall).sort((e,t)=>Math.hypot(e.x-J.x,e.z-J.z)-Math.hypot(t.x-J.x,t.z-J.z))[0];i&&(U.say(i,H(`Fresh from the trial beds. Thank you!`,`Deneme yataklarından taptaze. Eline sağlık!`),4),i.act=`wave`,setTimeout(()=>i.act=`move`,2500)),EC(`market`,(W.marketV||0)+t,(W.marketV||0)+t+H(` delivered`,` teslim`)),CC(`market`)}function pT(){let e=[],t=[],n=[],r=[],i=0;for(let[a,...o]of z.world.pipes){let s=0;for(let c=0;c<o.length-1;c++){let l=o[c],u=o[c+1],d=Math.hypot(u[0]-l[0],u[1]-l[1]);if(d<.01)continue;let f=-(u[1]-l[1])/d,p=(u[0]-l[0])/d,m=a===1?.9:.5,h=Math.max(1,Math.ceil(d/12));for(let o=0;o<h;o++){let c=[o/h,(o+1)/h].map(e=>[c2(l[0],u[0],e),c2(l[1],u[1],e),s+d*e]);for(let[r,i,o]of c)for(let s of[1,-1])e.push(r+f*m*s,g3(r,-i)+.25,-(i+p*m*s)),t.push(o,s),n.push(a);r.push(i,i+1,i+2,i+1,i+3,i+2),i+=4}s+=d}}let a=new ps;a.setAttribute(`position`,new Eo(e,3)),a.setAttribute(`u`,new Eo(t,2)),a.setAttribute(`k`,new Eo(n,1)),a.setIndex(r);let o=new gc(a,new cp({uniforms:R,transparent:!0,depthTest:!1,depthWrite:!1,side:2,vertexShader:`attribute vec2 u; attribute float k; varying vec2 q; varying float kk; void main(){ q=u; kk=k; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uTime,uLens; varying vec2 q; varying float kk; void main(){ vec3 c=kk<.5?vec3(.25,.55,.95):kk<1.5?vec3(.10,.80,.75):vec3(.45,.80,.30); float f=smoothstep(.45,.5,fract(q.x*.16-uTime*.9)); float e=1.-smoothstep(.6,1.,abs(q.y)); gl_FragColor=vec4(c*(.65+f*${+!!P.direct?`.5`:`1.1`}),uLens*e*(.45+.5*f)); }`}));o.frustumCulled=!1,o.renderOrder=30,o.visible=!1,hC.add(o),Z.pipes=o}function mT(e){let t=0,n=e.m;P.lock=!0,J.yaw=Math.atan2(e.x-J.x,e.z-J.z),ew({id:`valve`,lockUse:!0,update(e){let r=Math.floor(t);t+=e*1.1,n&&(n.rotation.z+=e*4),Math.floor(t*3)!==Math.floor(r*3)&&L()<.2&&P.audio.valve(),U.task(Math.min(100,t/2*100).toFixed(0)+`%`,H(`Opening`,`Açılıyor`)),t>=2&&(G.valve=!0,setTimeout(()=>G.valve=!1,9e4),P.audio.splash(1),tw(),hT())}})}function hT(){let e=[[566,-.2,18,`The canal gives a small, metered share of its water`,`Kanal, ölçülü ve küçük bir pay su verir`],[454,6,51,`It leaves at the Canal link`,`Su, kanal bağlantısından ayrılır`],[300,9,130,`It runs under the lawns, out of sight`,`Çimlerin altından görünmeden akar`],[190,6,212,`Water treatment takes out the sediment`,`Su arıtma, tortuyu alır`],[211,4,250,`In the Polishing beds, reeds finish the cleaning`,`Parlatma yataklarında sazlar temizliği tamamlar`],[211,4,284,`The Trial beds use it to grow food`,`Deneme yatakları onunla ürün yetiştirir`],[58,8,32,`Rain takes another way, along the Rain garden`,`Yağmur başka bir yoldan, yağmur bahçesinden geçer`],[-62,5,7,`It is slowed, filtered and kept`,`Yavaşlar, süzülür ve saklanır`],[-118,5,8,`Seasonal pools rise and fall with the year`,`Mevsimlik havuzlar yılla birlikte dolar ve çekilir`],[-214,5,-43,`And some of it ends as play`,`Bir kısmı da oyuna dönüşür`]],t=new bu(e.map(e=>new M(e[0],g3(e[0],e[2])+e[1]+2,e[2])),!1,`centripetal`,.5),n=0,r=new M;J.show,Z.lens=!0,P.mode=`tour`,U.hud(!1),U.bars(!0);let i=new gc(new Tf(.16,16,12),new up({color:0x9fdcff,roughness:.05,metalness:.1,emissive:2258858,emissiveIntensity:.8}));hC.add(i),ew({id:`water`,lockUse:!0,own:!0,high:!0,skip:!0,update(t){n+=t/46;let r=Math.min(e.length-1,Math.floor(n*(e.length-1)+.5));U.cap(H(e[r][3],e[r][4])),n>=1&&(CC(`water`),tw())},cam(e){let a=F(n);t.getPoint(a,_C),t.getPoint(Math.min(1,a+.012),r),i.position.copy(r),i.position.y=g3(r.x,r.z)+.6+Math.abs(Math.sin(n*90))*.5,_C.y+=1.2;let o=B(_C.x,_C.z)+1.4;return gC.position.set(_C.x,Math.max(o,_C.y),_C.z),vC.lerp(i.position,1-Math.exp(-e*4)),(vC.lengthSq()<1||n<.004)&&vC.copy(i.position),gC.up.set(0,1,0),gC.lookAt(i.position.x,i.position.y-.2,i.position.z),hw(64,e),!0},focus:()=>({x:gC.position.x,y:0,z:gC.position.z}),end(){hC.remove(i),Z.lens=!1,U.cap(null),U.bars(!1),U.hud(!0),P.mode=`walk`,Y.cut=1}})}function gT(){let e=u5(-489,-190,14);if(!e){let t=1e9;for(let n of q.seats){let r=Math.hypot(n.x+489,n.z+190);r<t&&(t=r,e=n)}let n=q.agents.find(t=>t.seat===e);n&&(n.dead=!0,n.keep=!1,n.seat=null),e.who=null}b7(e),J.sitPose=`sit`,J.body.fl0|=e5.CUP;let t=G.speed,n=0,r=0;P.audio.pop(),Y.want=3.4,ew({id:`tea`,lockUse:!0,update(e){n+=e,G.speed=c2(G.speed,n<13?.3:t,e*2),J.J[7]=1.35;let i=n%4/4;i>.55&&i<.8&&r<Math.floor(n/4)+1&&(r++,P.audio.sip()),J.sipping=i>.5&&i<.85,L()<e*10&&r7(2,J.x+Math.sin(J.yaw)*.3,J.y+.4,J.z+Math.cos(J.yaw)*.3,0,.22,0,.9,.06,.9,.9,.9,.12),U.task(U.hm(G.hour),H(`Nothing to do here. That is the point.`,`Burada yapacak bir şey yok. Güzelliği de bu.`)),n>14&&(CC(`tea`),tw())},end(){G.speed=t,J.body.fl0&=~e5.CUP,J.sipping=!1}})}function _T(e){P.audio.purr(),setTimeout(()=>P.audio.meow(),500),J.emote={k:`crouch`,t:1.8},J.yaw=Math.atan2(e.x-J.x,e.z-J.z);for(let t=0;t<9;t++)r7(6,e.x+(L()-.5)*.3,e.y+.4,e.z+(L()-.5)*.3,(L()-.5)*.2,.5,(L()-.5)*.2,1.4,.09,1,.35,.35);W.cats.includes(e.i)||(W.cats.push(e.i),f6(),W.best.cats=W.cats.length+` / 7`),e.st=`follow`,e.t=25,U.toast(`<b>${e.name}</b> ${W.cats.length} / 7`),W.cats.length>=7&&CC(`cats`)}function vT(){P.audio.clack(),J.emote={k:`wave`,t:2},U.toast(H(`Yaren clatters back. Every spring the real one returns to a fisherman’s boat at Eskikaraağaç, on Lake Uluabat west of Bursa.`,`Yaren gagasını takırdatıyor. Gerçek Yaren her bahar, Bursa’nın batısında, Uluabat Gölü kıyısındaki Eskikaraağaç’ta bir balıkçının kayığına döner.`),6500),CC(`stork`)}function yT(e){let t=e.b,n=t.info;W.doors.includes(t.n)||(W.doors.push(t.n),W.best.campus=Math.min(8,W.doors.length)+` / 8`,f6());let r=t.n===`Flight simulator lab`;U.info(t.n,n.use,[[H(`Users`,`Kullananlar`),n.users],[H(`Outdoor space`,`Dış mekân`),n.outdoor],[H(`Busiest`,`En yoğun`),n.busy],[H(`Threshold`,`Eşik`),n.threshold&&n.threshold[0].toUpperCase()+n.threshold.slice(1)],[H(`Floor area`,`Taban alanı`),t.a+` m²`]].filter(e=>e[1]),r?H(`Start the simulator`,`Simülatörü başlat`):null,vw),W.doors.length>=8&&(U.onClose=()=>CC(`campus`))}function bT(){let e=new ps;e.setAttribute(`position`,new Eo([0,0,.34,-.17,.03,-.24,0,0,-.24,.17,.03,-.24,0,-.08,-.22],3)),e.setIndex([0,1,2,0,2,3,0,2,4]),e.computeVertexNormals();let t=new gc(e,new up({color:0xfffdf5,side:2,flatShading:!0,roughness:.9}));t.castShadow=!0,t.scale.setScalar(1.2),hC.add(t);let n=0,r=0,i=0,a=0,o=0,s={x:0,y:0,z:0,yaw:0,p:0,v:0,r:0},c=[];for(let e=0;e<24;e++){let t=e/24*yC,n=0;for(;n<70&&!(T3(J.x+Math.sin(t)*n,J.z+Math.cos(t)*n,J.y+9,0)-J.y>2.2);n+=2);c.push([n,t])}Y.yaw=c.sort((e,t)=>t[0]-e[0])[0][1],Y.pitch=.05,P.lock=!0,ew({id:`paper`,lockUse:!0,own:!1,update(e,c){if(n===0)J.yaw=Y.yaw,J.emote={k:`paint`,t:.1},t.position.set(J.x+Math.sin(J.yaw-.5)*.5,J.y+1.55,J.z+Math.cos(J.yaw-.5)*.5),t.rotation.set(-.2,J.yaw,0,`YXZ`),V.down||V.jump||V.key.has(`KeyE`)?(o+=e,r=.5-.5*Math.cos(o*2.6)):o>.08&&(n=1,Object.assign(s,{x:t.position.x,y:t.position.y,z:t.position.z,yaw:Y.yaw,p:.2,v:6+r*8,r:0,x0:J.x,z0:J.z}),o=0,P.audio.whoosh()),U.task(r>.02&&o?`▮`.repeat(Math.round(r*12)).padEnd(12,`▯`):`${i+1} / 3`,V.touch?H(`Hold, then let go at full power`,`Basılı tut, güç doluyken bırak`):H(`Hold the mouse or Space, let go at full power`,`Fare veya Boşluk basılı, güç doluyken bırak`));else if(n===1){let r=.05+s.v*s.v*.0016;s.v+=(-9.8*Math.sin(s.p)-r*s.v*.5)*e,s.v=Math.max(2,s.v);let i=F((s.v-6.4)*.16,-.6,.34)+V.my*.12;s.p=I(s.p,i,1.7,e),s.r=I(s.r,V.mx*.7,3,e),s.yaw-=(s.r*1.1+Math.sin(c*1.3)*.06)*e,s.x+=Math.sin(s.yaw)*Math.cos(s.p)*s.v*e+R.uWindDir.value.x*R.uWind.value*.5*e,s.z+=Math.cos(s.yaw)*Math.cos(s.p)*s.v*e+R.uWindDir.value.y*R.uWind.value*.5*e,s.y+=(Math.sin(s.p)*s.v-.35)*e,t.position.set(s.x,s.y,s.z),t.rotation.set(-s.p,s.yaw,s.r,`YXZ`);let l=Math.hypot(s.x-s.x0,s.z-s.z0);U.task(l.toFixed(1)+` m`,H(`A and D steer`,`A ve D yönlendirir`)),(s.y<T3(s.x,s.z,s.y+.1,.1)+.05||t6(s.x,s.y,s.z))&&(n=2,o=1.6,a=Math.max(a,l),EC(`paper`,l,l.toFixed(1)+` m`),U.toast(`<b>${l.toFixed(1)} m</b>`),l>40&&(P.audio.good(),CC(`paper`)))}else if((o-=e)<=0){if(++i>=3)return tw();n=0,o=0,r=0,Y.cut=1}},cam(e){if(n===0)return!1;_C.set(s.x-Math.sin(s.yaw)*2.3,s.y+.75,s.z-Math.cos(s.yaw)*2.3),gC.position.lerp(_C,1-Math.exp(-e*6));let t=B(gC.position.x,gC.position.z)+.3;return gC.position.y<t&&(gC.position.y=t),gC.up.set(0,1,0),gC.lookAt(s.x,s.y,s.z),!0},end(){hC.remove(t),P.lock=!1,Y.cut=1}})}var xT=[[`Büyük Ayı`,`The Great Bear`,.3,.95,[[-.3,.1],[-.2,.13],[-.1,.09],[0,.04],[.02,-.08],[.16,-.1],[.18,.05]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]],[`Kraliçe`,`Cassiopeia`,2.2,.85,[[-.18,.06],[-.08,-.05],[0,.04],[.09,-.06],[.19,.05]],[[0,1],[1,2],[2,3],[3,4]]],[`Kuğu`,`The Swan`,3.9,.95,[[0,.22],[0,.06],[0,-.18],[-.16,.02],[.16,.08]],[[0,1],[1,2],[3,1],[1,4]]],[`Pist`,`The Runway`,5.3,.8,[[-.05,-.25],[.05,-.25],[-.05,.25],[.05,.25],[0,0],[-.18,.02],[.18,-.02],[0,.11]],[[0,2],[1,3],[4,5],[4,6],[4,7]]]];function ST(){Z.con=xT.map(([e,t,n,r,i,a])=>{let o=new M(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r)),s=new M().crossVectors(new M(0,1,0),o).normalize(),c=new M().crossVectors(o,s),l=i.map(([e,t])=>o.clone().addScaledVector(s,e).addScaledVector(c,t).normalize().multiplyScalar(900)),u=new bl(new ps().setFromPoints(a.flatMap(([e,t])=>[l[e],l[t]])),new cl({color:0xffd9a0,transparent:!0,opacity:0,depthWrite:!1})),d=new El(new ps().setFromPoints(l),new xl({color:0xffffff,size:5,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1}));return u.frustumCulled=d.frustumCulled=!1,hC.add(u,d),{c:o,ln:u,pt:d,nm:[t,e],on:0}})}function CT(e){let t=+(P.night>.5&&R.uCloud.value<.7);for(let n of Z.con)n.pt.material.opacity=I(n.pt.material.opacity,t*(P.cur?.id===`stars`||n.on?.95:.35),2,e),n.ln.material.opacity=I(n.ln.material.opacity,n.on?.8*t:0,2,e),n.pt.visible=n.pt.material.opacity>.02,n.ln.visible=n.ln.material.opacity>.02,n.pt.position.copy(gC.position),n.ln.position.copy(gC.position)}function wT(){if(P.night<.55){let e=G.speed;P.lock=!0,ew({id:`wait`,lockUse:!0,update(t){G.speed=.9,U.task(U.hm(G.hour),H(`Waiting for the stars`,`Yıldızlar bekleniyor`)),(G.hour>21.2||G.hour<4)&&(G.speed=e,tw(),wT())},end(){G.speed=e}});return}G.weather=`clear`,Z.con.forEach(e=>e.on=0);let e=0,t=0,n=0;Y.lk={y:0,p:0},J.yaw;let r=0,i=.9;P.lock=!0,J.show=!1,ew({id:`stars`,lockUse:!0,own:!0,update(a){t+=a,r-=V.dx*.0022+(V.mx||0)*-a*-1.1,i=F(i-V.dy*.002+(V.my||0)*a*.8,.2,1.5),gC.getWorldDirection(_C);let o=null;for(let e of Z.con)!e.on&&_C.dot(e.c)>.984&&(o=e);o?(n+=a,U.frame(!0),n>.9&&(o.on=1,e++,n=0,P.audio.piano(440*1.335**e,.2,3),U.toast(`<b>${s6(o.nm)}</b>`),e>=4&&(CC(`stars`),setTimeout(()=>P.cur?.id===`stars`&&tw(),5e3)))):(n=0,U.frame(!1)),U.task(`${e} / 4`,H(`Look around slowly and rest on a bright group of stars`,`Yavaşça bak, parlak bir yıldız grubunda dur`))},cam(e){return gC.position.set(J.x,J.y+.45,J.z),gC.up.set(0,1,0),_C.set(Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)).add(gC.position),gC.lookAt(_C),hw(62,e),!0},end(){J.show=!0,Y.cut=1}})}var TT=[[`Boulevard`,`Bulvar`,462,-76],[`North`,`Kuzey`,58,-618],[`West`,`Batı`,-968,-72],[`South`,`Güney`,58,590]];function ET(){J.bike&&TT.forEach(([e,t,n,r],i)=>{W.ent||(W.ent=[]),!W.ent.includes(i)&&iw(n,r,68)&&(W.ent.push(i),W.best.ring=W.ent.length+` / 4`,f6(),P.audio.ring(),a7(J.x,J.y+2,J.z,40),U.toast(`<b>${H(e+` entrance`,t+` girişi`)}</b> ${W.ent.length} / 4`,3200),W.ent.length===4&&CC(`ring`))})}function eE(e,t){Z.show?.(e),pC(e,t),ET(),tT(e,t),Tw(e,t),dT(e),CT(e),R.uLens.value=I(R.uLens.value,+!!Z.lens,4,e),Z.pipes.visible=R.uLens.value>.02,J.bike&&J.km>800&&CC(`bike`);{let t=Z.sky,n=Math.hypot(J.x-55,J.z+320)<420&&P.cur?.id!==`rc`&&R.uPlan.value<.4&&P.E.hour>8&&P.E.hour<19.5&&R.uRain.value<.3;if(t.visible=n,n){Z.skyT+=e*.33;let n=Z.skyT,r=40+Math.cos(n)*46,i=-330+Math.sin(n)*62,a=B(55,-320)+21+Math.sin(n*2.3)*7;t.position.set(r,a,i),t.rotation.set(Math.cos(n*2.3)*-.2,Math.atan2(-Math.sin(n)*46,Math.cos(n)*62),-.55,`YXZ`),t.userData.prop.rotation.z+=e*80,Z.pilot.yaw=Math.atan2(r-Z.pilot.x,i-Z.pilot.z)}}}var tE,nE,rE,iE,aE,oE,sE,cE,Q={on:!0,music:!0};P.audio=Q;var lE=()=>tE.currentTime;function uE(e,t=0){let n=tE.createBuffer(1,tE.sampleRate*e,tE.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++){let n=Math.random()*2-1;t?(i=(i+.02*n)/1.02,r[e]=i*3.5):r[e]=n}return n}var dE=(e,t)=>{let n=tE.createGain();return n.gain.value=e,n.connect(t),n},fE=(e,t,n,r)=>{let i=tE.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i.connect(r),i};function pE(e,t){let n=tE.createBufferSource();return n.buffer=e,n.loop=!0,n.connect(t),n.start(0,Math.random()*e.duration),n}Q.start=()=>{if(tE){tE.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;tE=new e,Q.C=tE,nE=dE(Q.on?.8:0,tE.destination),Q.out=nE;let t=tE.createDynamicsCompressor();t.threshold.value=-14,t.connect(nE),rE=dE(.9,t),iE=dE(1.05,t),aE=dE(Q.music?.5:0,t),sE=uE(3),cE=uE(4,1),oE=tE.createConvolver();let n=tE.createBuffer(2,tE.sampleRate*2.2,tE.sampleRate);for(let e=0;e<2;e++){let t=n.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**2.8}oE.buffer=n,oE.connect(dE(.3,t)),Q.w=fE(`lowpass`,420,.4,Q.wg=dE(0,iE)),pE(cE,Q.w),Q.lv=fE(`bandpass`,3200,.5,Q.lg=dE(0,iE)),pE(sE,Q.lv),Q.rf=fE(`highpass`,1400,.3,Q.rg=dE(0,iE)),pE(sE,Q.rf),Q.wf=fE(`bandpass`,900,.7,Q.wtg=dE(0,iE)),pE(sE,Q.wf),Q.rdg=dE(0,iE),pE(cE,fE(`lowpass`,170,.5,Q.rdg)),Q.crg=dE(0,iE);let r=tE.createOscillator();r.frequency.value=4300;let i=tE.createGain();i.gain.value=0;let a=tE.createOscillator();a.type=`square`,a.frequency.value=17;let o=tE.createGain();o.gain.value=.5,a.connect(o),o.connect(i.gain);let s=tE.createOscillator();s.frequency.value=1.4;let c=tE.createGain();c.gain.value=.5,s.connect(c),c.connect(Q.crg.gain),r.connect(i),i.connect(Q.crg),r.start(),a.start(),s.start(),Q.crl=c,Q.rl=fE(`bandpass`,700,.8,Q.rlg=dE(0,rE)),pE(sE,Q.rl);let l=Q.eng={};l.g=dE(0,rE),l.f=fE(`lowpass`,1500,1,l.g),l.o=tE.createOscillator(),l.o.type=`sawtooth`,l.o2=tE.createOscillator(),l.o2.type=`square`,l.o.connect(l.f);let u=dE(.35,l.f);l.o2.connect(u),l.o.start(),l.o2.start()},Q.setOn=e=>{Q.on=e,tE&&nE.gain.setTargetAtTime(e?.8:0,lE(),.1)},Q.setMusic=e=>{Q.music=e,tE&&aE.gain.setTargetAtTime(e?.5:0,lE(),.4)};var mE=(e,t,n,r)=>{let i=lE();e.gain.setValueAtTime(1e-4,i),e.gain.linearRampToValueAtTime(r,i+t),e.gain.exponentialRampToValueAtTime(1e-4,i+t+n)},hE=(e,t,n,r,i,a,o=rE,s)=>{if(!tE)return;let c=tE.createGain();c.connect(o);let l=fE(e,t,n,c);s&&l.frequency.exponentialRampToValueAtTime(s,lE()+r+i);let u=tE.createBufferSource();u.buffer=sE,u.connect(l),mE(c,r,i,a),u.start(0,Math.random()*2),u.stop(lE()+r+i+.05)},gE=(e,t,n,r,i,a=rE,o,s=0)=>{if(!tE)return;let c=tE.createGain();c.connect(a),s&&c.connect(oE);let l=tE.createOscillator();l.type=e,l.frequency.value=t,o&&l.frequency.exponentialRampToValueAtTime(o,lE()+n+r),l.connect(c),mE(c,n,r,i),l.start(),l.stop(lE()+n+r+.05)};Q.step=(e,t=1)=>{tE&&(e===18?hE(`bandpass`,900+L()*400,1,.01,.22,.24*t):e===11?(gE(`sine`,120+L()*30,.002,.09,.2*t),hE(`bandpass`,700,2,.002,.05,.13*t)):e===8||e===20?hE(`bandpass`,2400+L()*900,.8,.004,.1,.1*t):e>=1&&e<=7||e===21?hE(`bandpass`,1500+L()*700,.6,.012,.12,.055*t):hE(`lowpass`,900+L()*300,.7,.002,.055,.13*t))},Q.bell=()=>{for(let e of[2093,2637])gE(`sine`,e,.002,.9,.1,rE,0,1);setTimeout(()=>{for(let e of[2093,2637])gE(`sine`,e,.002,.8,.08,rE,0,1)},130)},Q.click=()=>gE(`sine`,660,.002,.05,.05,rE,880),Q.hover=()=>gE(`sine`,520,.002,.03,.02),Q.stamp=()=>{hE(`lowpass`,500,.5,.002,.12,.5),gE(`sine`,90,.002,.18,.4,rE,50),[523,659,784,1047].forEach((e,t)=>setTimeout(()=>Q.piano(e,.16),200+t*90))},Q.good=()=>{gE(`triangle`,784,.004,.22,.1,rE,0,1),setTimeout(()=>gE(`triangle`,1175,.004,.3,.1,rE,0,1),90)},Q.bad=()=>gE(`triangle`,220,.004,.25,.1,rE,160),Q.ring=()=>{gE(`sine`,1319,.003,.5,.09,rE,0,1),gE(`sine`,1760,.003,.6,.06,rE,0,1)},Q.shutter=()=>{hE(`highpass`,2500,.5,.001,.03,.22),setTimeout(()=>hE(`highpass`,1800,.5,.001,.04,.18),70)},Q.splash=(e=1)=>{hE(`bandpass`,1100,.5,.01,.45*e+.1,.3*e),hE(`lowpass`,500,.5,.01,.3,.2*e)},Q.boing=(e=1)=>{gE(`sine`,130,.005,.28,.32,rE,260+90*e),hE(`bandpass`,400,1,.005,.1,.06)},Q.kick=()=>{gE(`sine`,150,.002,.13,.5,rE,60),hE(`lowpass`,900,.5,.002,.05,.2)},Q.pop=()=>gE(`sine`,380,.002,.07,.13,rE,760),Q.whoosh=()=>hE(`bandpass`,500,.7,.12,.35,.14,rE,1600),Q.flutter=()=>{for(let e=0;e<9;e++)setTimeout(()=>hE(`bandpass`,1200,.8,.004,.035,.07),e*48+L()*20)},Q.creak=()=>gE(`triangle`,300+L()*40,.04,.16,.012,rE,340),Q.brush=()=>hE(`bandpass`,2600,.8,.02,.09,.03),Q.dig=()=>{hE(`lowpass`,700,.6,.01,.16,.25)},Q.valve=()=>{gE(`sawtooth`,190+L()*60,.02,.12,.025,rE,150)},Q.sip=()=>hE(`bandpass`,2600,2,.05,.25,.03),Q.meow=()=>{if(!tE)return;let e=tE.createGain(),t=fE(`bandpass`,1300,2.2,e);e.connect(rE),e.connect(oE);let n=tE.createOscillator();n.type=`sawtooth`;let r=lE(),i=520+L()*140;n.frequency.setValueAtTime(i*.85,r),n.frequency.linearRampToValueAtTime(i*1.25,r+.16),n.frequency.linearRampToValueAtTime(i*.78,r+.55),t.frequency.setValueAtTime(900,r),t.frequency.linearRampToValueAtTime(2100,r+.2),t.frequency.linearRampToValueAtTime(800,r+.55),n.connect(t),mE(e,.06,.52,.28),n.start(),n.stop(r+.7)},Q.purr=()=>{for(let e=0;e<22;e++)setTimeout(()=>hE(`lowpass`,160,1,.008,.035,.42),e*42)},Q.clack=()=>{for(let e=0;e<16;e++)setTimeout(()=>hE(`bandpass`,1900,5,.001,.02,.35),e*62)},Q.thunder=()=>{tE&&setTimeout(()=>{hE(`lowpass`,240,.5,.05,2.8,.9,iE,50)},500+L()*1500)},Q.piano=(e,t=.22,n=1.5)=>{if(!tE)return;let r=lE(),i=tE.createGain();i.connect(rE),i.connect(oE),i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(t,r+.004),i.gain.exponentialRampToValueAtTime(t*.32,r+.28),i.gain.exponentialRampToValueAtTime(1e-4,r+n);let a=fE(`lowpass`,Math.min(9e3,e*7),.3,i);a.frequency.exponentialRampToValueAtTime(e*2.2,r+n*.7),[[1,1,`triangle`],[2.001,.28,`sine`],[3.003,.12,`sine`],[.999,.5,`sine`]].forEach(([t,i,o])=>{let s=tE.createOscillator();s.type=o,s.frequency.value=e*t;let c=dE(i,a);s.connect(c),s.start(r),s.stop(r+n+.05)}),hE(`lowpass`,1800,.5,.001,.02,.04)},Q.clap=(e=1,t=2.5)=>{if(!tE)return;let n=t*60*e;for(let e=0;e<n;e++){let e=L();setTimeout(()=>hE(`bandpass`,1100+L()*900,1.6,.001,.028,.055+L()*.05,L()<.4?oE:rE),e*e*t*1e3+L()*200)}},Q.engine=(e,t,n=0,r=0)=>{if(!tE)return;let i=Q.eng,a=lE();if(e<0){i.g.gain.setTargetAtTime(0,a,.15);return}let o=r?58+e*46+t*.4:105+e*150+t*2.4;i.o.frequency.setTargetAtTime(o,a,.08),i.o2.frequency.setTargetAtTime(o*1.503,a,.08),i.f.frequency.setTargetAtTime(r?420+e*500:900+e*1600,a,.1),i.g.gain.setTargetAtTime((.05+e*.08)/(1+n*.022),a,.1)},Q.roll=(e,t)=>{tE&&(Q.rlg.gain.setTargetAtTime(e<.2?0:F(e*.01,0,.1)*(t===8?1.9:t>=1&&t<=7?1.2:.7),lE(),.08),Q.rl.frequency.setTargetAtTime(400+e*(t===8?190:80),lE(),.1))},Q.tock=(e,t=1)=>{t<.02||(e===`tt`?(gE(`sine`,1650,.001,.035,.22*t,rE,1200),hE(`bandpass`,3200,2,.001,.02,.1*t)):e===`badm`?(hE(`bandpass`,1900,1.2,.001,.05,.34*t),gE(`triangle`,620,.001,.05,.12*t,rE,320)):e===`floor`?(gE(`sine`,210,.001,.06,.16*t,rE,120),hE(`lowpass`,1200,.5,.001,.03,.1*t)):(gE(`triangle`,390,.001,.09,.3*t,rE,190),hE(`bandpass`,1300,.8,.001,.045,.3*t)))},Q.net=(e=1)=>hE(`lowpass`,900,.5,.004,.16,.2*e),Q.bounce=(e=1)=>{e<.02||(gE(`sine`,118,.001,.1,.42*e,rE,62),hE(`lowpass`,700,.5,.001,.04,.14*e))},Q.rim=(e=1)=>{if(!(e<.02)){for(let[t,n]of[[523,.13],[1187,.07],[1903,.045]])gE(`sine`,t,.001,.34,n*e);hE(`bandpass`,2600,2,.001,.03,.08*e)}},Q.board=(e=1)=>{e<.02||(gE(`triangle`,170,.001,.09,.34*e,rE,90),hE(`lowpass`,1500,.5,.001,.04,.16*e))},Q.swish=(e=1)=>{e>.02&&hE(`bandpass`,3400,.8,.03,.2,.3*e,rE,1500)},Q.kick2=(e=1)=>{e<.02||(gE(`sine`,150,.002,.11,.34*e,rE,60),hE(`lowpass`,900,.5,.002,.05,.14*e))},Q.skid=(e=1)=>hE(`bandpass`,900,1.4,.01,.09,.16*e,rE,700),Q.ratchet=()=>hE(`bandpass`,4200,6,.001,.012,.06);function _E(){let e=L(),t=tE.createStereoPanner?tE.createStereoPanner():null,n=tE.createGain();n.gain.value=.5+L()*.5,t?(t.pan.value=L()*1.8-.9,n.connect(t),t.connect(iE),t.connect(oE)):n.connect(iE);let r=lE(),i=(e,t,i,a,o)=>{let s=tE.createOscillator(),c=tE.createGain();s.frequency.setValueAtTime(t,r+e),s.frequency.exponentialRampToValueAtTime(i,r+e+a),c.gain.setValueAtTime(0,r+e),c.gain.linearRampToValueAtTime(o,r+e+a*.25),c.gain.linearRampToValueAtTime(0,r+e+a),s.connect(c),c.connect(n),s.start(r+e),s.stop(r+e+a+.02)};if(e<.35){let e=3+L()*5|0,t=2900+L()*900;for(let n=0;n<e;n++)i(n*.13,t*(1+.2*Math.sin(n*2)),t*1.3,.07,.05)}else if(e<.6){let e=2300+L()*500;i(0,e,e*1.5,.12,.05),i(.18,e*1.4,e*.95,.2,.05),i(.44,e*1.1,e*1.3,.1,.04)}else if(e<.82)for(let e=0;e<12;e++)i(e*.045,4200-e*60,5e3-e*60,.03,.03);else i(0,520,520*.92,.32,.06),i(.42,561.6,468,.5,.07),i(1,520,520*.92,.3,.05)}var vE=[146.83,164.81,185,220,246.94,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880],yE=4,bE=1,xE=6,SE=0,CE=[[73.42,110,185],[98,146.83,246.94],[82.41,123.47,196],[110,164.81,277.18]];function wE(e){for(let t of e){let e=tE.createOscillator(),n=tE.createOscillator(),r=tE.createGain(),i=fE(`lowpass`,520+P.night*-160,.4,r);r.connect(aE),r.connect(oE),e.type=`triangle`,n.type=`sawtooth`,e.frequency.value=t,n.frequency.value=t*1.004,e.connect(i);let a=dE(.22,i);n.connect(a);let o=lE();r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(.055,o+4.5),r.gain.linearRampToValueAtTime(0,o+12.5),e.start(),n.start(),e.stop(o+13),n.stop(o+13)}}function TE(e,t){let n=dE(1,aE),r=lE(),i=tE.createGain();i.connect(n),i.connect(oE),i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(t,r+.012),i.gain.exponentialRampToValueAtTime(1e-4,r+3.2);let a=fE(`lowpass`,1400,.3,i);for(let[t,n]of[[1,1],[2,.2],[3,.07]]){let i=tE.createOscillator();i.type=t===1?`triangle`:`sine`,i.frequency.value=e*t,i.connect(dE(n,a)),i.start(),i.stop(r+3.3)}}function EE(e,t,n,r){if(!tE||tE.state!==`running`)return;let i=lE(),a=R.uRain.value,o=R.uWind.value;_3(r.position.x,r.position.z);let s=1-P.night,c=Math.max(0,r.position.y-10),l=(e,t,n=.4)=>e.gain.setTargetAtTime(t,i,n),u=.7+.3*Math.sin(t*.37)*Math.sin(t*.21+1);if(l(Q.wg,(.1+o*.3+Math.min(c,80)*.004)*u),l(Q.lg,(.006+o*.018)*u*(R.uWinter.value>.5?.4:1)),l(Q.rg,a*.11),Q.w.frequency.setTargetAtTime(280+o*340,i,.5),Q.scan=(Q.scan||0)-e,Q.scan<0){Q.scan=.5;let e=60,t=90;for(let n=0;n<8;n++)for(let i of[4,10,20,38]){let a=_3(r.position.x+Math.cos(n*.785)*i,r.position.z+Math.sin(n*.785)*i);(a===18||a===19)&&(e=Math.min(e,i)),a===14&&(t=Math.min(t,i))}Q.wd=e,Q.rd=t}l(Q.wtg,F(1-Q.wd/40)*.022+(P.jetsNear||0)*.09),l(Q.rdg,F(1-Q.rd/80)*.18*(.3+.7*s));let d=P.night*(1-R.uWinter.value)*(a>.2?0:1);if(Q.crg.gain.setTargetAtTime(d*.007,i,1),Q.crl.gain.setTargetAtTime(d*.007,i,1),(bE-=e)<0){let e=P.E.hour>5&&P.E.hour<9?.45:1;bE=(.7+L()*3.2)*e*(R.uWinter.value>.5?3:1),s>.4&&a<.4&&c<40&&_E()}if((yE-=e)<0&&Q.music&&!P.muteMusic&&!(P.tune>.02)){yE=12,SE=(SE+1+(L()*2|0))%4,wE(CE[SE]);let e=3+L()*4|0;for(let t=0;t<e;t++)setTimeout(()=>{P.muteMusic||P.tune>.02||(xE=F(xE+(L()*5|0)-2,0,vE.length-1),TE(vE[xE],.07+L()*.05))},900+t*(700+(L()*3|0)*700))}}var eD=new URLSearchParams(location.search),tD=eD.has(`dev`);P.E=G,P.t=0,P.mode=`title`,P.muteMusic=!1;var nD=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100,rD=``;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e.getExtension(`WEBGL_debug_renderer_info`);rD=e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)||``,e.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}var iD=nD?/Apple|Adreno \(TM\) [678]\d\d|Mali-G[67]\d|Immortalis|Xclipse/i.test(rD)&&!(navigator.deviceMemory<4)?1:0:/Intel|SwiftShader|llvmpipe|HD Graphics|UHD/i.test(rD)&&!/Arc/.test(rD)?1:2;s2.tier=F((eD.get(`q`)??W.tier??iD)|0,0,3),P.direct=s2.tier===0;var aD=a6(`#c`),oD;try{oD=new o2({canvas:aD,antialias:P.direct,powerPreference:`high-performance`,stencil:!1})}catch{throw document.body.innerHTML=`<div style="padding:12vh 8vw;font:18px/1.5 Helvetica,Arial;max-width:36em"><b>Runway Park needs WebGL 2.</b><br>Please open it in a current version of Chrome, Safari, Edge or Firefox.<br><br>Runway Park için WebGL 2 gerekir. Lütfen güncel bir tarayıcıyla açın.</div>`,Error(`WebGL2`)}nD&&(document.body.classList.add(`touch`),V.touch=!0),oD.setPixelRatio(1),oD.shadowMap.enabled=!0,oD.shadowMap.type=1,oD.outputColorSpace=tn,oD.info.autoReset=!1,P.r=oD,aD.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),U.toast(`Reloading`),setTimeout(()=>location.reload(),800)});var sD=new ha,$=new eh(60,innerWidth/innerHeight,.1,16e3),cD=null,lD=1,uD=[1e6,15e5,33e5,6e6][s2.tier],dD=Math.min(devicePixelRatio||1,[1.25,1.6,2,2][s2.tier]);function fD(e){e&&(lD=e);let t=innerWidth,n=innerHeight,r=lD,i=Math.max(2,t*r|0),a=Math.max(2,n*r|0);oD.setSize(i,a,!1),P.H=a,cD?.size(i,a),$.aspect=t/n,$.updateProjectionMatrix()}var pD=()=>Math.min(dD,Math.sqrt(uD/(innerWidth*innerHeight)));(function(e){U.h=e,o6().innerHTML=`<div id="seq"></div><div id="tags"></div><div id="hud" class="fade hide"><div id="place"><b></b><span></span></div><div id="btns" class="on"></div><button id="quit" class="on"></button><div id="task" class="hide"><b></b><span></span></div><div id="prompt" class="on hide"><kbd>E</kbd><span></span></div><div id="joy"><i></i></div><div id="tb"><button id="tA" class="hide"></button><button id="tJ" class="ic"></button><button id="tB" class="ic hide"></button></div></div><div id="frame"></div><div id="instr" class="hide"></div><div id="cap" class="hide"></div><div id="toast"></div><div id="stampFx" class="hide"></div><div id="panels"></div>`,document.body.appendChild(c6(`<div id="dip"></div>`)),a6(`#prompt`).onclick=()=>V.tUse=!0,a6(`#quit`).onclick=()=>V.hit.add(`Escape`);let t=(e,t,n)=>{let r=a6(e);r.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),t()},{passive:!1}),r.addEventListener(`touchend`,e=>{e.preventDefault(),n?.()},{passive:!1}),r.addEventListener(`mousedown`,t),r.addEventListener(`mouseup`,()=>n?.())};t(`#tJ`,()=>{V.tJump=!0,V.tJumpHit=!0},()=>V.tJump=!1),t(`#tA`,()=>V.tUse=!0),t(`#tB`,()=>{U.tb2?U.tb2():V.tBell=!0}),a6(`#tJ`).innerHTML=u6(`up`),P.joyUI=(e,t,n,r,i)=>{let a=a6(`#joy`);a.style.opacity=+!!e,e&&(a.style.left=t+`px`,a.style.top=n+`px`,a.firstChild.style.transform=`translate(${r*36}px,${i*36}px)`)},U.lang()})({act:fO}),function(e){let t=V.key;addEventListener(`keydown`,e=>{e.target.tagName!==`INPUT`&&([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(e.code)&&e.preventDefault(),e.metaKey||e.ctrlKey||(t.has(e.code)||V.hit.add(e.code),t.add(e.code),V.any=performance.now()))}),addEventListener(`keyup`,e=>t.delete(e.code)),addEventListener(`blur`,()=>t.clear());let n=null;e.addEventListener(`mousedown`,t=>{V.touch||(V.down=!0,V.click=!0,V.cx=t.clientX,V.cy=t.clientY,P.freeMouse||(n=1,e.requestPointerLock?.()?.catch?.(()=>{})))}),addEventListener(`mouseup`,()=>{n=null,V.down=!1}),addEventListener(`mousemove`,t=>{V.cx=t.clientX,V.cy=t.clientY,(document.pointerLockElement===e||n)&&(V.dx+=F(t.movementX,-120,120),V.dy+=F(t.movementY,-120,120))}),e.addEventListener(`wheel`,e=>{e.preventDefault(),V.zoom+=F(e.deltaY,-60,60)*.012},{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault());let r=new Map;e.addEventListener(`touchstart`,e=>{e.cancelable&&e.preventDefault()},{passive:!1});let i=()=>[...r.values()].filter(e=>!e.left),a=e=>Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`)return;V.touch=!0,document.body.classList.add(`touch`),V.any=performance.now();let n=t.clientX,i=t.clientY,a=n<innerWidth*.42&&i>innerHeight*.25&&!V.joy.on&&!P.freeMouse;r.set(t.pointerId,{x:n,y:i,sx:n,sy:i,left:a});try{e.setPointerCapture(t.pointerId)}catch{}a?(V.joy={x:0,y:0,on:!0,id:t.pointerId,sx:n,sy:i},P.joyUI?.(!0,n,i,0,0)):(V.click=!0,V.down=!0,V.cx=n,V.cy=i)}),e.addEventListener(`pointermove`,e=>{let t=r.get(e.pointerId);if(!t)return;let n=i(),o=n.length===2?a(n):0;if(t.left){let n=(e.clientX-t.sx)/52,r=(e.clientY-t.sy)/52,i=Math.hypot(n,r);i>1&&(n/=i,r/=i),V.joy.x=n,V.joy.y=r,P.joyUI?.(!0,t.sx,t.sy,n,r)}else n.length<2&&(V.dx+=(e.clientX-t.x)*1.9,V.dy+=(e.clientY-t.y)*1.9),V.cx=e.clientX,V.cy=e.clientY;t.x=e.clientX,t.y=e.clientY,n.length===2&&(V.zoom-=(a(n)-o)*.02)});let o=e=>{let t=r.get(e.pointerId);t&&(t.left?(V.joy.on=!1,V.joy.x=V.joy.y=0,P.joyUI?.(!1)):V.down=i().length>1,r.delete(e.pointerId))};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,o);addEventListener(`blur`,()=>{r.clear(),V.joy.on=!1,V.joy.x=V.joy.y=0,V.down=!1,P.joyUI?.(!1)})}(aD);var mD=c6(`<div id="title" class="on"></div>`);a6(`#panels`).before(mD),document.querySelector(`#pre`)?.remove();var hD=!1;function gD(e=0){mD.innerHTML=`<div class="sh"></div><div class="top"><span>${H(`Landscape Design IV`,`Peyzaj Tasarımı IV`)}</span><span class="row"><button class="opt ${P.lang===`en`?`s`:``}" data-l="en">EN</button><button class="opt ${P.lang===`tr`?`s`:``}" data-l="tr">TR</button></span></div><div><h1>Runway<br>Park</h1><p>${H(`A former airfield in Bursa, redrawn as a campus park. This is the real plan at 1:1000. Step into it: every path, tree, bench and pool stands where it was drawn.`,`Bursa’da eski bir havaalanı, kampüs parkı olarak yeniden çizildi. Bu, projenin gerçek 1:1000 planı. İçine girin: her yol, ağaç, bank ve havuz çizildiği yerde.`)}</p><div><button class="go" id="gE" ${hD?``:`disabled`}>${hD?H(`Enter the park`,`Parka gir`):H(`Drawing the park`,`Park çiziliyor`)}</button><button class="go b ${hD?``:`hide`}" id="gT">${H(`Watch the tour, 2 min`,`Turu izle, 2 dk`)}</button></div><div id="bar" class="${hD?`hide`:``}"><i style="width:${e*100}%"></i></div></div><div class="ft"><span><b>Y. Emre Gürer</b></span><span>${H(`Bursa, Türkiye, 40.2° N`,`Bursa, Türkiye, 40,2° K`)}</span><span>${H(`Best with sound`,`Sesli daha iyi`)}</span></div>`;for(let e of mD.querySelectorAll(`[data-l]`))e.onclick=()=>{P.lang=W.lang=e.dataset.l,f6(),U.lang(),gD(1)};a6(`#gE`).onclick=()=>nO(!1),a6(`#gT`).onclick=()=>nO(!0)}gD();var _D=[474,-70.5,-Math.PI/2];W.ver!==70&&(delete W.pos,delete W.ghost,delete W.loopV,delete W.best.loop,W.ver=70,f6());async function vD(){let e=new ha,t=new Set;sD.traverse(n=>{let r=n.customDepthMaterial;if(r&&!t.has(r)){t.add(r);let i=new gc(n.geometry,r);i.frustumCulled=!1,e.add(i)}});let n=[];sD.traverse(e=>{e.visible||(n.push(e),e.visible=!0)});let r=performance.now();try{oD.setRenderTarget(cD?cD.rt:null);let t=oD.compileAsync(sD,$);oD.setRenderTarget(P.sun.shadow.map||null);let n=oD.compileAsync(e,$);oD.setRenderTarget(null),await Promise.all([t,n])}catch(e){console.warn(e)}n.forEach(e=>e.visible=!1),e.clear(),console.log(`load shaders`,performance.now()-r|0)}async function yD(e){let t=[];sD.traverse(e=>{(e.isMesh||e.isPoints||e.isLine)&&t.push([e,e.visible])});let n=new Map;for(let[e]of t){let t=e.material.uuid;n.has(t)||n.set(t,e)}t.forEach(([e])=>e.visible=!1);let r=[...n.values()],i=0;oD.shadowMap.enabled;for(let t of r){let n=performance.now(),a=[];for(let e=t.parent;e;e=e.parent)e.visible||(a.push(e),e.visible=!0);t.visible=!0;let o=t.geometry.instanceCount;t.geometry.isInstancedBufferGeometry&&!(o<1e9&&o>0)&&(t.geometry.instanceCount=1);let s=t.frustumCulled;t.frustumCulled=!1,oD.setRenderTarget(cD?cD.rt:null),oD.render(sD,$),oD.getContext().finish(),t.visible=!1,t.frustumCulled=s,t.geometry.isInstancedBufferGeometry&&(t.geometry.instanceCount=o),a.forEach(e=>e.visible=!1);let c=performance.now()-n;tD&&c>60&&console.log(`load warm`,t.material.customProgramCacheKey?.().slice(0,24)||t.material.type,c|0),await e(.95+.05*(++i/r.length))}t.forEach(([e,t])=>e.visible=t),oD.setRenderTarget(null)}var bD=()=>{$.updateMatrixWorld()},xD=null,SD=new sr,CD=new sr,wD=new M,TD=new M;new ri;var ED=new M,eO={x:-150,z:0,h:820};function tO(e=eO){$.position.set(e.x,e.h,e.z),$.up.set(0,0,-1),$.lookAt(e.x,0,e.z),$.up.set(0,1,0)}function nO(e){P.audio.start(),P.audio.good?.(),mD.classList.add(`hide`),setTimeout(()=>mD.remove(),900),nD&&document.documentElement.requestFullscreen?.().catch(()=>{}),e?oO():(rO(!1,5.2),setTimeout(()=>{U.hud(!0),W.st.bike||setTimeout(()=>U.toast(V.touch||nD?H(`Left thumb walks, right thumb looks`,`Sol başparmak yürür, sağ başparmak bakar`):H(`W A S D to walk, Shift to run, mouse to look, E to use, M for the map`,`Yürümek için W A S D, koşmak için Shift, bakmak için fare, kullanmak için E, harita için M`),6500),700)},4600))}function rO(e,t=2.6){wD.copy($.position),SD.copy($.quaternion),xD={t:0,dur:t,toPlan:e,f0:$.fov,u0:R.uPlan.value},P.mode=`morph`,e&&(eO.x=J.x,eO.z=J.z,eO.h=330)}function iO(e){xD.t+=e/xD.dur;let t=l2(0,1,xD.t);xD.toPlan?(tO(),TD.copy($.position),CD.copy($.quaternion)):(Y.cut=1,w7(0,P.t,$),TD.copy($.position),CD.copy($.quaternion));let n=xD.toPlan?t:t**.8,r=xD.toPlan?t**.7:1-(1-t)**1.6;$.position.lerpVectors(wD,TD,n),$.position.y=c2(wD.y,TD.y,r),$.quaternion.slerpQuaternions(SD,CD,l2(.12,.96,xD.t)),$.fov=c2(xD.f0,(xD.toPlan,60),t),$.updateProjectionMatrix(),R.uPlan.value=xD.toPlan?Math.max(xD.u0,l2(.35,1,xD.t)):Math.min(xD.u0,1-l2(.05,.62,xD.t)),xD.t>=1&&(P.mode=xD.toPlan?`plan`:`walk`,xD=null,P.mode===`plan`&&U.toast(V.touch?H(`Drag to move, pinch to zoom, tap the plan button to return`,`Sürükle, iki parmakla yakınlaş, dönmek için plan düğmesi`):H(`Drag to move, scroll to zoom, P to return`,`Sürükle, kaydırarak yakınlaş, dönmek için P`)))}var aO=[[8,[-150,700,1],[-150,420,60],[-150,0,0],[-170,0,-10],{plan:[1,1],h:9},[`Runway Park, the plan at 1:1000`,`Runway Park, 1:1000 plan`]],[8,[420,150,230],[470,30,-40],[330,0,-70],[380,0,-76],{plan:[1,0],h:9.3},[`Everything that follows is built from that drawing`,`Buradan sonrası o çizimden kuruldu`]],[9,[492,3.4,-76],[446,2.6,-76],[430,1,-76],[380,2,-76],{h:9.6},[`The Boulevard entrance. Timber and brick replace the asphalt`,`Bulvar girişi. Asfaltın yerini ahşap ve tuğla aldı`]],[8,[-330,2.6,-86],[-190,3.4,-72],[-200,3,-76],[0,2,-50],{h:9.8},[`The old runway stays as the spine, with a cycle path beside it`,`Eski pist omurga olarak kalır, yanında bisiklet yolu vardır`]],[8,[-478,9,-92],[-428,7,-98],[-446,1,-136],[-446,1.5,-136],{h:17.6},[`The Campus theatre looks inward, six timber tiers around one stage`,`Kampüs tiyatrosu içe bakar: tek sahne çevresinde altı ahşap basamak`]],[8,[-300,24,30],[-215,15,26],[-215,0,-8],[-130,.4,0],{h:16.4},[`A watercourse crosses the park and slows the rain`,`Bir su yolu parkı boydan boya geçer, yağmuru yavaşlatır`]],[8,[-84,11,228],[-66,4.2,221],[-57,.5,207],[-56.5,1.6,205],{h:10.2},[`Round basketball: three hoops share one centre`,`Yuvarlak basketbol: üç pota tek merkezi paylaşır`]],[8,[-18,8,181],[12,5,179],[0,.4,164],[0,.6,163],{h:10.6},[`Three-goal futsal: the team that concedes least wins`,`Üç kaleli futsal: en az golü yiyen kazanır`]],[8,[-500,44,8],[-462,26,22],[-413,0,84],[-400,3,100],{h:11.4},[`The Kite field lies open to the wind`,`Uçurtma alanı rüzgâra açıktır`]],[8,[66,2,-238],[62,9,-290],[55,1,-300],[55,4,-370],{h:15},[`A 150 metre strip keeps flying alive, at model scale`,`150 metrelik şerit, uçuşu model ölçeğinde yaşatır`]],[8,[-200,1.9,47],[-209,1.15,51.5],[-218,.7,57],[-219,.75,57],{h:10},[`The Butterfly garden is planted for one species, the mazarine blue`,`Kelebek bahçesi tek bir tür için dikildi: çokgözlü mavi`]],[8,[55.4,2,374],[55.6,1.75,361],[54.6,1.3,350],[57,1.2,349],{h:11},[`Food from the Trial beds is sold at the Produce market`,`Deneme yataklarının ürünü üretici pazarında satılır`]],[8,[-220,26,150],[-300,14,160],[-250,2,60],[-280,4,110],{h:14,s:2},[`In autumn the groves turn`,`Sonbaharda korular renk değiştirir`]],[10,[-196,13,176],[-236,8,120],[-250,6,70],[-240,3,50],{h:15.5,s:0,age:[.18,1]},[`Year 1 to year 30: the groves grow into the size drawn`,`1. yıldan 30. yıla: korular çizilen boya ulaşır`]],[9,[-520,30,-66],[-404,13,-92],[-450,2,-160],[-448,1,-136],{h:20.1,s:0},[`At night the campus lights the park`,`Gece, kampüs parkı aydınlatır`]],[9,[-330,5,160],[-420,120,330],[-290,2,100],[-150,0,0],{h:18.3,s:0,plan:[0,0],fly:[-300,130,52,2.3,-90,30,14]},[`Now walk it yourself`,`Şimdi kendiniz yürüyün`]]];function oO(){let e=-1,t=0,n=null,r=G.hour,i=G.season,a=G.weather;P.mode=`tour`,U.hud(!1),U.bars(!0);let o=new M,s=new M,c=()=>{if(e++,t=0,n=aO[e]){if(n[5].fly&&wC(...n[5].fly),G.hour=n[5].h,n[5].s!==void 0&&n[5].s!==G.season){Sb(n[5].s),R.uSpring.value=+(n[5].s===0),R.uAutumn.value=+(n[5].s===2);for(let e=0;e<20;e++)l8(.5)}T8.acc=9,q.booted=!1,U.cap(s6(n[6]))}};ew({id:`tour`,lockUse:!0,own:!0,high:!0,skip:!0,update(e){n||c(),(t+=e/n[0])>=1&&c(),n||tw()},cam(){if(!n)return!0;let e=l2(0,1,t)*.6+t*.4;$.position.set(c2(n[1][0],n[2][0],e),0,c2(n[1][2],n[2][2],e));let r=Math.max(0,g3($.position.x,$.position.z));$.position.y=c2(n[1][1],n[2][1],e)+r,o.set(...n[3]),s.set(...n[4]),o.lerp(s,e),o.y+=Math.max(0,g3(o.x,o.z));let i=n[5].age;R.uAge.value=G.age=i?c2(i[0],i[1],l2(.08,.85,t)):1;let a=n[5].plan;return R.uPlan.value=a?c2(a[0],a[1],l2(0,.55,t)):0,$.up.set(0,1,0),$.lookAt(o),$.fov=innerHeight>innerWidth?74:56,$.updateProjectionMatrix(),!0},focus:()=>({x:c2($.position.x,o.x,.5),y:0,z:c2($.position.z,o.z,.5)}),end(){R.uPlan.value=0,G.age=R.uAge.value=1,U.cap(null),U.bars(!1),G.hour=r,G.weather=a,G.season!==i&&Sb(i),P.mode=`walk`,Y.cut=1,q.booted=!1,U.hud(!0)}})}var sO={x:0,y:0,z:0,yaw:0,p:0,f:50};function cO(){if(P.mode===`photo`){P.mode=sO.back,U.hud(!0),U.frame(!1),U.cap(null),Y.cut=1,J.show=!0;return}if(P.cur)return;sO.back=P.mode,P.mode=`photo`,$.getWorldDirection(ED),Object.assign(sO,{x:$.position.x,y:$.position.y,z:$.position.z,yaw:Math.atan2(ED.x,ED.z),p:Math.asin(ED.y),f:50}),U.hud(!1),U.frame(!0),U.cap(``,``),U.toast(V.touch?H(`Move and look as usual, pinch to zoom`,`Her zamanki gibi gez, yakınlaşmak için iki parmak`):H(`W A S D and R F move, scroll zooms, click saves, C leaves`,`W A S D ve R F hareket, kaydırma yakınlaştırır, tıkla kaydeder, C çıkar`),4500);let e=a6(`#phb`);e||(e=c6(`<div id="phb" class="on" style="position:absolute;right:20px;bottom:calc(24px + var(--sb));display:flex;gap:8px"><button class="go" data-a="s" style="margin:0"></button><button class="go b" data-a="x" style="margin:0;background:var(--bg)"></button></div>`),a6(`#panels`).before(e),e.children[0].onclick=()=>uO(),e.children[1].onclick=()=>cO()),e.children[0].textContent=H(`Save photo`,`Fotoğrafı kaydet`),e.children[1].textContent=H(`Leave`,`Çık`)}var lO=null,uO=()=>{P.audio.shutter(),lO=e=>e.toBlob(e=>{let t=new File([e],`runway-park.jpg`,{type:`image/jpeg`}),n=()=>{let n=document.createElement(`a`),r=URL.createObjectURL(e);n.download=t.name,n.href=r,n.click(),setTimeout(()=>URL.revokeObjectURL(r),9e3)};V.touch&&navigator.canShare?.({files:[t]})?navigator.share({files:[t]}).catch(e=>{e.name!==`AbortError`&&n()}):n()},`image/jpeg`,.93)};P.snap=(e,t)=>{let n=$.position.clone(),r=$.quaternion.clone(),i=$.fov;$.position.set(t.x+.2,t.h+1.9,t.z-1.2),$.up.set(0,1,0),$.lookAt(t.x-26,t.h+2.4,t.z-60),$.fov=52,$.updateProjectionMatrix(),$.updateMatrixWorld(),T8.acc=9,gx(1,$),rk(),e(aD),$.position.copy(n),$.quaternion.copy(r),$.fov=i,$.updateProjectionMatrix(),T8.acc=9};var dO=e=>U.dip(()=>{P.cur&&tw(),J.act&&x7(),J.bike&&m7(!1);let t=ow(e);if(t){R.uPlan.value=0,d7(t.x,t.z,t.yaw),q.booted=!1,U.hud(!0);return}let n=d5(e.x,e.z,14),r=e.x,i=e.z,a=_3(r,i);(T3(r,i,B(r,i)+3,0)-B(r,i)>.3||a===18||a===19)&&n>=0&&(r=z.walk.x[n],i=z.walk.z[n]);let o=Math.hypot(r-e.x,i-e.z)>.8?Math.atan2(e.x-r,e.z-i):J.yaw;R.uPlan.value=0,d7(r,i,o),q.booted=!1,U.hud(!0)});function fO(e){if(P.mode===`title`||P.mode===`morph`)return;let t={x:J.x,z:J.z,yaw:J.yaw};U.open?.id===e?U.close():e===`map`?U.map(xC,t,dO):e===`pass`?U.pass(xC,dO):e===`sky`?U.sky(G,(e,t)=>{e===`hour`&&(G.hour=t),e===`speed`&&(G.speed=+t),e===`season`&&Sb(+t),e===`weather`&&(G.weather=t),e===`age`&&(G.age=+t)}):e===`set`?U.set(W,(e,t)=>{e===`lang`&&(P.lang=W.lang=t,f6(),U.lang(),U.close(),fO(`set`)),e===`tier`&&(W.tier=+t,W.pos=[J.x,J.z,J.yaw],f6(),location.href=location.pathname),e===`sound`&&P.audio.setOn(t===`1`),e===`music`&&P.audio.setMusic(t===`1`),e===`sens`&&(P.sens=+t),e===`look`&&(W.look=+t,f6(),u7(+t))}):e===`photo`?(U.close(),cO()):e===`plan`?(U.close(),P.mode===`plan`?rO(!1,2.4):P.mode===`walk`&&!P.cur&&rO(!0,2.6)):e===`tour`&&oO()}var pO=[[`Merhaba!`,`Merhaba!`],[`Lovely light today.`,`Bugün ışık çok güzel.`],[`The pools are full this week.`,`Bu hafta havuzlar dolu.`],[`Have you seen the stork?`,`Leyleği gördün mü?`],[`I am off to the Produce market.`,`Üretici pazarına gidiyorum.`],[`There is a cat behind the theatre.`,`Tiyatronun arkasında bir kedi var.`],[`We used to watch planes land here.`,`Eskiden burada uçakların inişini izlerdik.`],[`The café has fresh simit.`,`Kafede taze simit var.`],[`Look, Uludağ is clear.`,`Bak, Uludağ net görünüyor.`],[`They are flying at the RC strip.`,`RC pistinde uçuruyorlar.`],[`Try the piano in the theatre.`,`Tiyatrodaki piyanoyu dene.`],[`Meet you at the Forum steps.`,`Forum basamaklarında buluşalım.`],[`Is that your bicycle?`,`O bisiklet senin mi?`],[`Clover smells best after rain.`,`Yonca en güzel yağmurdan sonra kokar.`]];P.say=e=>{let t=R.uRain.value>.3?[`Good that you have an umbrella.`,`Şemsiyen iyi ki var.`]:P.night>.6?[`The stars are out at the Meadow stage.`,`Çayır sahnesinde yıldızlar çıktı.`]:G.season===3?[`Careful, it is icy.`,`Dikkat, yer buzlu.`]:null;U.say(e,s6(t&&Math.random()<.5?t:pO[Math.random()*pO.length|0]))};var mO=0,hO=[],gO=()=>({clear:P.night>.6?H(`Clear night`,`Açık gece`):H(`Clear`,`Açık`),cloudy:H(`Cloudy`,`Bulutlu`),rain:G.season===3?H(`Snow`,`Kar`):H(`Rain`,`Yağmur`),mist:H(`Mist`,`Sis`),storm:H(`Storm`,`Fırtına`)})[G.weather],_O={"Round basketball":`Yuvarlak basketbol`,"Three-goal futsal":`Üç kaleli futsal`,Badminton:`Badminton`,"Table tennis":`Masa tenisi`,"Mini tennis":`Mini tenis`,Tennis:`Tenis`,"Balcıoğlu gate":`Balcıoğlu kapısı`,"Lise gate":`Lise kapısı`,"East lawn":`Doğu çimi`,"Lark meadow":`Tarla kuşu çayırı`,"Kite field":`Uçurtma alanı`,"Beginners' field":`Acemi alanı`,"Kite workshop":`Uçurtma atölyesi`,"Watching steps":`Seyir basamakları`,"North entrance":`Kuzey girişi`,"South entrance":`Güney girişi`,"West entrance":`Batı girişi`,"Neighbourhood plots":`Mahalle bostanları`,"Orchard play":`Meyvelik oyun alanı`,"Forest play":`Orman oyun alanı`,"Campus gate":`Kampüs kapısı`,"Cycle parking":`Bisiklet parkı`,"Staff court":`Personel avlusu`,"Staff parking":`Personel otoparkı`,"Repair court":`Onarım avlusu`,"Irrigation valve":`Sulama vanası`,"RC runway":`RC pisti`,"West gate":`Batı kapısı`,"Grove court":`Koru avlusu`,"Boulevard entrance":`Bulvar girişi`,"Water treatment":`Su arıtma`,"Meadow stage":`Çayır sahnesi`,"Seasonal pools":`Mevsimlik havuzlar`,"Open-air workshop":`Açık hava atölyesi`,"Produce market":`Üretici pazarı`,"Runway gallery":`Pist galerisi`,"Play garden":`Oyun bahçesi`,"Rain garden":`Yağmur bahçesi`,"Cycle hire":`Bisiklet kiralama`,"Pilot bays":`Pilot bölmeleri`,"Flight preparation":`Uçuş hazırlık`,"Open-air exhibition":`Açık hava sergisi`,"Campus theatre":`Kampüs tiyatrosu`,"Gathering terrace":`Buluşma terası`,"Garden gallery":`Bahçe galerisi`,"Butterfly garden":`Kelebek bahçesi`,"Level lawn":`Düz çim`,"Water crossing":`Su geçişi`,"Games lawn":`Oyun çimi`,"Outdoor studio":`Açık hava stüdyosu`,"Water play":`Su oyunu`,"Field studio":`Arazi atölyesi`,"Shaded worktables":`Gölgeli çalışma masaları`,"Shaded stop":`Gölgeli durak`,"Polishing beds":`Parlatma yatakları`,"Trial beds":`Deneme yatakları`,"Staff grove":`Personel korusu`,"Canal link":`Kanal bağlantısı`,"Session gate":`Seans kapısı`,"Covered stands":`Örtülü tribün`,"Transfer line":`Geçiş çizgisi`,Valve:`Vana`,Gatehouse:`Danışma`,"Community hall":`Topluluk salonu`,"Entrance café":`Giriş kafesi`,"Flight simulator lab":`Uçuş simülatörü laboratuvarı`,"Cycle hub":`Bisiklet merkezi`,"Indoor flight hall":`Kapalı uçuş salonu`,"First aid":`İlk yardım`,"Study hall":`Çalışma salonu`,"Park office":`Park ofisi`,"Radio lab":`Radyo laboratuvarı`,"Airframe shop":`Gövde atölyesi`,"Flight gallery":`Uçuş galerisi`,"Timber shop":`Ahşap atölyesi`,"Campus parking":`Kampüs otoparkı`},vO=e=>P.lang===`tr`&&_O[e]||e;function yO(){let e=[],t=P.mode===`plan`||P.cur?.labels,n=t?$.position.x:J.x,r=t?$.position.z:J.z;if(P.mode===`plan`){for(let t of z.world.labels){let i=t[1],a=-t[2];Math.abs(i-n)<eO.h*$.aspect*.5&&Math.abs(a-r)<eO.h*.5&&eO.h<520&&e.push({x:i,z:a,y:g3(i,a),t:vO(t[0]),o:1})}return e.slice(0,40)}if(P.mode!==`walk`&&!P.cur)return e;let i=P.cur?.target?.();if(i&&e.push({...i,o:1,d:1}),P.cur&&!P.cur.labels)return e;if(t){for(let t of z.world.labels){let i=t[1],a=-t[2],o=Math.hypot(i-n,a-r);o<330&&e.push({x:i,z:a,y:g3(i,a)+4,t:vO(t[0]),o:1,dd:o})}return e.sort((e,t)=>e.dd-t.dd).slice(0,9)}for(let t of xC){if(t.id===`cats`){let t=null,n=60;for(let e of q.cats)if(!W.cats.includes(e.i)){let r=Math.hypot(e.x-J.x,e.z-J.z);r<n&&(n=r,t=e)}if(!t)continue;n<22&&n>1.8&&e.push({x:t.x,z:t.z,y:t.y+.55,t:t.name,d:1,o:.9,dd:n});continue}t.id===`stork`&&(t.x=q.stork.x,t.z=q.stork.z);let n=Math.hypot(t.x-J.x,t.z-J.z);n<75&&n>4&&e.push({x:t.x,z:t.z,y:g3(t.x,t.z)+2.3,t:s6(t.nm)+`<small>${n|0} m</small>`,d:!W.st[t.id],o:n>62?.5:1,dd:n})}return e.sort((e,t)=>e.dd-t.dd).slice(0,4)}function bO(){let e=null,t=48;for(let n of z.world.labels){let r=Math.hypot(n[1]-J.x,-n[2]-J.z);r<t&&(t=r,e=n[0])}if(t>9){let e=null,t=13;for(let n of Z.doors){let r=Math.hypot(n.x-J.x,n.z-J.z);r<t&&(t=r,e=n.b.n)}if(e)return vO(e)}return e?vO(e.split(`  /`)[0]):`Runway Park`}var xO=0,SO=0,CO=0,wO=0,TO=0,EO=new M;P.focus=EO;var ek=null,tk=0,nk=!1;function rk(e=null){cD?cD.render(sD,$,e):(oD.setRenderTarget(null),oD.render(sD,$))}function ik(){let e=V.hit;if(P.mode!==`title`&&(e.has(`Escape`)&&(U.open?U.close():P.mode===`photo`?cO():P.mode===`plan`?fO(`plan`):P.cur?tw():J.act&&x7()),e.has(`KeyM`)&&fO(`map`),e.has(`Tab`)&&fO(`pass`),e.has(`KeyT`)&&fO(`sky`),e.has(`KeyO`)&&fO(`set`),e.has(`KeyP`)&&fO(`plan`),e.has(`KeyC`)&&(P.mode===`walk`||P.mode===`photo`)&&!P.cur&&fO(`photo`),e.has(`KeyL`)&&(Z.lens=!Z.lens,Z.lens&&U.toast(H(`Water lens: blue is rainwater, teal is the canal trial, green is irrigation`,`Su merceği: mavi yağmur suyu, turkuaz kanal denemesi, yeşil sulama`),4200)),e.has(`KeyN`)&&U.dip(()=>{P.mode=`walk`,hT()}),P.cur?.skip&&(V.click||e.has(`Space`)||e.has(`Enter`))&&P.cur.age>1.5&&tw(),V.bell&&P.mode===`walk`)){if(J.bike)P.audio.bell(),P.bell=2;else if(J.ground){J.emote={k:`wave`,t:1.6};for(let e of q.agents)Math.hypot(e.x-J.x,e.z-J.z)<8&&e.k===`walk`&&!e.fix&&e.wait<=0&&(e.wait=2,e.pose=`wave`)}}}function ak(e,t){let n=Math.min(.05,Math.max(.001,(e-SO)/1e3));SO=e,t&&(n=.016);let r=P.t+=n;R.uTime.value=r,lk&&(lk=!1,lD=Math.min(Math.max(lD,.55),pD()),fD()),i6(),tD&&window.bot&&window.bot(n,V),ik(),P.cur&&(P.cur.age=(P.cur.age||0)+n),P.bell>0&&(P.bell-=n);let i=U.open&&U.open.id!==`sky`;if(i||(P.cur?.update?.(n,r),(P.mode===`walk`||P.mode===`seat`||P.mode===`plane`||J.act)&&v7(n,r),p9(n),eE(n,r)),P.mode===`title`){let e=r*.02;tO({x:(innerWidth>760?-330:-200)+Math.sin(e)*60,z:-20+Math.cos(e)*26+(innerWidth>760?0:190),h:innerWidth>760?520:620}),$.fov=60,$.updateProjectionMatrix()}else if(P.mode===`morph`)iO(n);else if(P.mode===`plan`){let e=eO.h*1.15/innerHeight;(V.down||document.pointerLockElement)&&(eO.x-=V.dx*e,eO.z-=V.dy*e),eO.x+=V.mx*n*eO.h*.6,eO.z-=V.my*n*eO.h*.6,eO.h=F(eO.h*Math.exp(V.zoom*.12),60,830),tO(),R.uPlan.value=1}else if(P.mode===`photo`){let e=n*(V.run?14:4.5),t=Math.cos(sO.yaw),r=Math.sin(sO.yaw);sO.yaw-=V.dx*.0022,sO.p=F(sO.p-V.dy*.0019,-1.5,1.5),sO.x+=(r*V.my*Math.cos(sO.p)-t*V.mx)*e,sO.z+=(t*V.my*Math.cos(sO.p)+r*V.mx)*e,sO.y+=(V.up+Math.sin(sO.p)*V.my)*e,sO.y=F(sO.y,B(sO.x,sO.z)+.25,400),sO.f=F(sO.f+V.zoom*3,12,95),$.position.set(sO.x,sO.y,sO.z),ED.set(Math.sin(sO.yaw)*Math.cos(sO.p),Math.sin(sO.p),Math.cos(sO.yaw)*Math.cos(sO.p)).add($.position),$.up.set(0,1,0),$.lookAt(ED),$.fov=sO.f,$.updateProjectionMatrix(),(V.hit.has(`Enter`)||V.click&&!V.touch&&document.pointerLockElement)&&uO()}else P.cur?.cam&&P.cur.cam(n,r,$)||w7(n,r,$);$.updateMatrixWorld(),R.uCam.value.copy($.position),P.cur?.focus?.(),$.getWorldDirection(ED);let a=g3($.position.x,$.position.z),o=Math.max(0,$.position.y-a-4),s=Math.min(260,(P.shadowR||[32,42,62,72][s2.tier])*.62*(1+o/30));P.mode===`title`||P.mode===`plan`?EO.set($.position.x,0,$.position.z):EO.set($.position.x+ED.x*s,0,$.position.z+ED.z*s),EO.y=g3(EO.x,EO.z),P.fastCam=!!P.cur?.high;let c=P.mode!==`title`||t,l=P.cur?.high||P.mode===`photo`?{...J,x:$.position.x+ED.x*20,z:$.position.z+ED.z*20,show:P.mode===`photo`}:J;if(c&&R.uPlan.value<.97){if(P.cur?.high||P.mode===`photo`){let e=J.x,t=J.z;J.x=l.x,J.z=l.z;let i=J.show;J.show=P.mode===`photo`,g5(n,r,J,$),J.x=e,J.z=t,J.show=i}else g5(n,r,J,$);c7(n,r,J,$)}else q.people.flush(0),q.peopleLo.flush(0),q.bikes.flush(0),q.quad.flush(0),q.birds.flush(0),q.bfly.flush(0);Cb(i?0:n,EO,o),l8(n),gx(n,$),T8.sym.visible=R.uPlan.value>.3,EE(n,r,J,$),wO%40==0&&(C8($.position),P.mode===`walk`&&!P.cur&&J.ground&&(W.pos=[+J.x.toFixed(1),+J.z.toFixed(1),+J.yaw.toFixed(2)],wO%400==0&&f6()));let u=!!P.cur&&!U.open;if(u!==nk&&(nk=u,document.body.classList.toggle(`busy`,u),document.body.dataset.act=u?P.cur.id:``),((tk-=n)<0||V.use)&&(tk=.12,ek=(P.mode===`walk`||P.mode===`seat`)&&!U.open?sw():null,U.prompt(ek?.t,ek?.s),!P.cur||P.cur.noRide)&&U.bikeBtn(J.bike||P.mode===`walk`&&!J.bike&&!P.cur,(J.bike,`bell`)),V.use&&ek&&!U.open){let e=ek;ek=null,U.prompt(null),P.audio.click?.(),e.go()}(mO-=n)<0&&(mO=.1,J.bike&&(!P.cur||P.cur.id===`loop`)&&P.mode===`walk`?(xO=1,U.instr([[(J.speed*3.6).toFixed(0),`km/`+H(`h`,`sa`)],[(J.km/1e3).toFixed(2),`km`],[`▮`.repeat(Math.round((J.wind??1)*8)).padEnd(8,`▯`),H(`sprint`,`depar`)]])):xO&&(xO=0,P.cur||U.instr(null)),U.place(bO(),`${U.hm(G.hour)}  ${gO()}`),hO=U.open?[]:yO()),U.tags(P.mode===`photo`||P.mode===`title`||P.mode===`tour`||P.mode===`morph`?[]:hO,$),U.updateSays(n,$),cD&&(cD.fin.uniforms.vig.value=P.mode===`title`?0:.26),oD.info.reset(),s2.tier<2&&(oD.shadowMap.autoUpdate=!1,wO%2==0||Y.cut||t)&&(oD.shadowMap.needsUpdate=!0),rk(),lO&&(lO(aD),lO=null),V.dx=V.dy=V.zoom=0,V.hit.clear(),V.click=!1,wO++}function ok(e){let t=e-SO;sk&&t<1e3/sk-2||(ak(e),!document.hidden&&t<250&&(ck.push(t),ck.length>=75&&(CO=ck.sort((e,t)=>e-t)[40],ck.length=0,wO>150&&!eD.has(`fix`)&&(CO>22&&lD>.55?(lD=Math.max(.55,lD*.86),lk=!0,TO++,uk=e+9e3*2**Math.min(TO,6)):CO<17.6&&lD<pD()&&e>uk&&(lD=Math.min(pD(),lD*1.12),lk=!0,uk=e+9e3*2**Math.min(TO,6)))))),requestAnimationFrame(ok)}var sk=0,ck=[],lk=!1,uk=0;addEventListener(`resize`,()=>lk=!0),addEventListener(`orientationchange`,()=>setTimeout(()=>lk=!0,300)),document.addEventListener(`visibilitychange`,()=>{SO=performance.now(),document.hidden?(f6(),P.audio.C?.suspend()):P.audio.C?.resume()}),tD&&(window.G={SPT:X,ENT:TT,P:J,Cm:Y,E:G,S:P,U:R,L:q,A:Z,I:V,B:d8,V:T8,D:z,ACTS:xC,Save:W,cam:$,place:d7,act:fO,go:dO,quit:tw,arrive:ow,r:oD,hAt:g3,groundY:B,floorAt:T3,mAt:_3,ui:U,setSeason:Sb,spots:y8,startTour:oO,enter:nO,frame:ak,get scale(){return lD},get acc(){return CO},resize:fD},window.shot=e=>{G.hour=e.h??10,(e.s??0)!==G.season&&Sb(e.s??0),G.weather=e.w??`clear`;let t=$;document.querySelector(`#title`)?.remove(),P.mode=`shot`,window.hold=e,t.position.set(...e.p),e.rel!==0&&(t.position.y+=g3(e.p[0],e.p[2])),t.up.set(0,1,0),t.lookAt(e.t[0],e.t[1]+(e.rel===0?0:g3(e.t[0],e.t[2])),e.t[2]),t.fov=e.f??62,t.updateProjectionMatrix(),R.uPlan.value=e.plan||0,J.x,J.z,e.who?(d7(...e.who),P.mode=`shot`):(J.x=e.p[0],J.z=e.p[2]),q.booted=!1;let n=t.quaternion.clone(),r=t.position.clone(),i=P.cur;P.cur={cam(){return t.position.copy(r),t.quaternion.copy(n),!0},own:1};let a=G.speed;G.speed=0;for(let t=0;t<24;t++)Cb(.5,EO,Math.max(0,e.p[1]-3));for(let e=0;e<12;e++)l8(.5);e.wet||(G.wet=0);let o=e.n||50;for(let e=0;e<o;e++)if(T8.acc=9,e<o-1){let e=oD.render;oD.render=()=>{},ak(performance.now(),!0),oD.render=e}else ak(performance.now(),!0);let s={tris:oD.info.render.triangles,calls:oD.info.render.calls,ppl:q.agents.length};return P.cur=i,sk=1,G.speed=a,s}),async function(){R.uNoise.value=_2();let e=e=>{let t=a6(`#bar i`);return t&&(t.style.width=e*100+`%`),new Promise(e=>setTimeout(e,0))},t=performance.now();await h3(t=>e(t*.7)),window.stage?.(`data`),x3(),_b(oD,sD,$),await e(.74),c8(sD),await e(.8),_8(sD),await e(.86),fx(sD),function(e){T8.grassO.uniforms.uCol=e,T8.flO.uniforms.uCol=e}(Tb.uCol),await e(.9),o5(sD),n7(sD),await e(.93),u7(W.look||0),aw(sD,$),d9(sD,Z,y8),P.direct||(cD=new wb(oD)),fD(pD()),G.hour=9.4,G.season=+(eD.get(`season`)??0),Sb(G.season),G.cloud=eb.clear.cloud,R.uSpring.value=+(G.season===0);for(let e=0;e<30;e++)l8(.5);let n=W.pos;d7(...n&&Math.abs(n[0])<900?n:_D),n||d7(..._D),P.mode=`title`,R.uPlan.value=1,await e(.95);let r=e=>console.log(`load mark`,e,performance.now()-t|0);r(`built`),R.uPlan.value=0,$.position.set(J.x,J.y+3,J.z),$.lookAt(J.x+10,J.y+2,J.z),bD(),Cb(.01,EO,0),r(`env`),await vD(),r(`compiled`),await yD(e),r(`warm`),R.uPlan.value=.5,ak(performance.now(),!0),oD.getContext().finish(),r(`frame1`),R.uPlan.value=0,ak(performance.now(),!0),oD.getContext().finish(),r(`frame2`),R.uPlan.value=1,T8.acc=9,hD=!0,gD(1),console.log(`load`,performance.now()-t|0,`ms tier`,s2.tier,rD),window.ready=1,document.body.classList.add(`ready`),SO=performance.now(),requestAnimationFrame(ok),`serviceWorker`in navigator&&location.protocol===`https:`&&navigator.serviceWorker.register(`sw.js`).then(()=>navigator.serviceWorker.ready).then(e=>setTimeout(()=>e.active?.postMessage(`fill`),4e3)).catch(()=>{})}().catch(e=>{console.error(e),a6(`#gE`).textContent=H(`Could not load. Please reload the page.`,`Yüklenemedi. Lütfen sayfayı yenileyin.`)});