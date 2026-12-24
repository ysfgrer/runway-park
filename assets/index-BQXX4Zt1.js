(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,ee=35899,A=1021,te=1022,j=1023,ne=1026,re=1027,ie=1028,ae=1029,oe=1030,se=1031,ce=1033,le=33776,ue=33777,de=33778,fe=33779,pe=35840,me=35841,he=35842,ge=35843,_e=36196,ve=37492,ye=37496,be=37488,xe=37489,Se=37490,Ce=37491,we=37808,Te=37809,Ee=37810,et=37811,tt=37812,nt=37813,rt=37814,it=37815,at=37816,ot=37817,st=37818,ct=37819,lt=37820,ut=37821,M=36492,dt=36494,ft=36495,pt=36283,N=36284,mt=36285,ht=36286,gt=2300,_t=2301,vt=2302,yt=2303,bt=2400,xt=2401,St=2402,Ct=3200,wt=3201,Tt=`srgb`,Et=`srgb-linear`,en=`linear`,tn=`srgb`,nn=7680,rn=35044,an=35048,on=2e3;function sn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function cn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ln(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function un(){let e=ln(`canvas`);return e.style.display=`block`,e}var dn={};function fn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function mn(...e){e=pn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function hn(...e){e=pn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gn(...e){let t=e.join(` `);t in dn||(dn[t]=!0,mn(...e))}function _n(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var vn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xn=Math.PI/180,Sn=180/Math.PI;function Cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bn[e&255]+bn[e>>8&255]+bn[e>>16&255]+bn[e>>24&255]+`-`+bn[t&255]+bn[t>>8&255]+`-`+bn[t>>16&15|64]+bn[t>>24&255]+`-`+bn[n&63|128]+bn[n>>8&255]+`-`+bn[n>>16&255]+bn[n>>24&255]+bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]).toLowerCase()}function wn(e,t,n){return Math.max(t,Math.min(n,e))}function Tn(e,t){return(e%t+t)%t}function En(e,t,n){return(1-n)*e+n*t}function er(e){return 2**Math.floor(Math.log2(e))}function tr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function nr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function rr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var P=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wn(this.x,e.x,t.x),this.y=wn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wn(this.x,e,t),this.y=wn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=P,e.prototype.isVector2=!0;var ir=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:mn(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var F=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(or.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(or.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wn(this.x,e.x,t.x),this.y=wn(this.y,e.y,t.y),this.z=wn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wn(this.x,e,t),this.y=wn(this.y,e,t),this.z=wn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ar.copy(this).projectOnVector(e),this.sub(ar)}reflect(e){return this.sub(ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=F,t.prototype.isVector3=!0;var ar=new F,or=new ir,sr=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cr.makeScale(e,t)),this}rotate(e){return gn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cr.makeRotation(-e)),this}translate(e,t){return gn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=sr,n.prototype.isMatrix3=!0;var cr=new sr,lr=new sr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ur=new sr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dr=function(){let e={enabled:!0,workingColorSpace:Et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?en:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Et]:{primaries:t,whitePoint:r,transfer:en,toXYZ:lr,fromXYZ:ur,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:lr,fromXYZ:ur,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),e}();function fr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mr,hr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=ln(`canvas`)),mr.width=e.width,mr.height=e.height;let t=mr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ln(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fr(t[e]/255)*255):t[e]=fr(t[e]);return{data:t,width:e.width,height:e.height}}return mn(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gr=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vr(r[t].image)):e.push(vr(r[t]))}else e=vr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(mn(`Texture: Unable to serialize Texture.`),{})}var yr=0,br=new F,xr=class e extends yn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=j,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=Cn(),this.name=``,this.source=new _r(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(br).x}get height(){return this.source.getSize(br).y}get depth(){return this.source.getSize(br).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?mn(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xr.DEFAULT_IMAGE=null,xr.DEFAULT_MAPPING=300,xr.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var Sr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wn(this.x,e.x,t.x),this.y=wn(this.y,e.y,t.y),this.z=wn(this.z,e.z,t.z),this.w=wn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wn(this.x,e,t),this.y=wn(this.y,e,t),this.z=wn(this.z,e,t),this.w=wn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=Sr,r.prototype.isVector4=!0;var Cr=class extends yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sr(0,0,e,t),this.scissorTest=!1,this.viewport=new Sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wr=class extends Cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tr=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Er=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ei=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ti.setFromMatrixColumn(e,0).length(),i=1/ti.setFromMatrixColumn(e,1).length(),a=1/ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ri,e,ii)}lookAt(e,t,n){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),ai.crossVectors(n,si),ai.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ai.crossVectors(n,si)),ai.normalize(),oi.crossVectors(si,ai),r[0]=ai.x,r[4]=oi.x,r[8]=si.x,r[1]=ai.y,r[5]=oi.y,r[9]=si.y,r[2]=ai.z,r[6]=oi.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],ee=r[6],A=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*ee+c*ne,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*O+s*te+c*ie,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*ee+f*ne,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*O+d*te+f*ie,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*ee+g*ne,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*O+h*te+g*ie,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*ee+b*ne,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*O+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/k;return e[0]=(o*O-s*D+c*E)*ee,e[1]=(r*D-n*O-i*E)*ee,e[2]=(m*S-h*x+g*b)*ee,e[3]=(d*x-u*S-f*b)*ee,e[4]=(s*T-a*O-c*w)*ee,e[5]=(t*O-r*T+i*w)*ee,e[6]=(h*y-p*S-g*v)*ee,e[7]=(l*S-d*y+f*v)*ee,e[8]=(a*D-o*T+c*C)*ee,e[9]=(n*T-t*D-i*C)*ee,e[10]=(p*x-m*y+g*_)*ee,e[11]=(u*y-l*x-f*_)*ee,e[12]=(o*w-a*E-s*C)*ee,e[13]=(t*E-n*w+r*C)*ee,e[14]=(m*v-p*b-h*_)*ee,e[15]=(l*b-u*v+d*_)*ee,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ti.set(r[0],r[1],r[2]).length(),o=ti.set(r[4],r[5],r[6]).length(),s=ti.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ni.copy(this);let c=1/a,l=1/o,u=1/s;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=l,ni.elements[5]*=l,ni.elements[6]*=l,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=ei,i.prototype.isMatrix4=!0;var ti=new F,ni=new ei,ri=new F(0,0,0),ii=new F(1,1,1),ai=new F,oi=new F,si=new F,ci=new ei,li=new ir,ui=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:mn(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ci.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ci,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return li.setFromEuler(this),this.setFromQuaternion(li,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER=`XYZ`;var di=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fi=0,pi=new F,mi=new ir,hi=new ei,gi=new F,_i=new F,vi=new F,yi=new ir,bi=new F(1,0,0),xi=new F(0,1,0),Si=new F(0,0,1),Ci={type:`added`},wi={type:`removed`},Ti={type:`childadded`,child:null},Ei={type:`childremoved`,child:null},ea=!0,ta=!0,na=class e extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=Cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new ui,r=new ir,i=new F(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ei},normalMatrix:{value:new sr}}),this.matrix=new ei,this.matrixWorld=new ei,this.matrixAutoUpdate=ea,this.matrixWorldAutoUpdate=ta,this.matrixWorldNeedsUpdate=!1,this.layers=new di,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(bi,e)}rotateY(e){return this.rotateOnAxis(xi,e)}rotateZ(e){return this.rotateOnAxis(Si,e)}translateOnAxis(e,t){return pi.copy(e).applyQuaternion(this.quaternion),this.position.add(pi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bi,e)}translateY(e){return this.translateOnAxis(xi,e)}translateZ(e){return this.translateOnAxis(Si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gi.copy(e):gi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(_i,gi,this.up):hi.lookAt(gi,_i,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),mi.setFromRotationMatrix(hi),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(hn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ci),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):hn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wi),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ci),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,e,vi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,yi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ea}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ea=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ta}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ta=e}};na.DEFAULT_UP=new F(0,1,0);var ra=class extends na{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ia={type:`move`},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ra,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ra,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ra,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ia)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ra;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},sa={h:0,s:0,l:0},ca={h:0,s:0,l:0};function la(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ua=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dr.workingColorSpace){return this.r=e,this.g=t,this.b=n,dr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dr.workingColorSpace){if(e=Tn(e,1),t=wn(t,0,1),n=wn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=la(i,r,e+1/3),this.g=la(i,r,e),this.b=la(i,r,e-1/3)}return dr.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(t){t!==void 0&&parseFloat(t)<1&&mn(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:mn(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);mn(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=oa[e.toLowerCase()];return n===void 0?mn(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return dr.workingToColorSpace(da.copy(this),e),Math.round(wn(da.r*255,0,255))*65536+Math.round(wn(da.g*255,0,255))*256+Math.round(wn(da.b*255,0,255))}getHexString(e=Tt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dr.workingColorSpace){dr.workingToColorSpace(da.copy(this),t);let n=da.r,r=da.g,i=da.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dr.workingColorSpace){return dr.workingToColorSpace(da.copy(this),t),e.r=da.r,e.g=da.g,e.b=da.b,e}getStyle(e=Tt){dr.workingToColorSpace(da.copy(this),e);let t=da.r,n=da.g,r=da.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sa),this.setHSL(sa.h+e,sa.s+t,sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sa),e.getHSL(ca),sa.s===0&&(sa.h=ca.h),ca.s===0&&(ca.h=sa.h);let n=En(sa.h,ca.h,t),r=En(sa.s,ca.s,t),i=En(sa.l,ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},da=new ua;ua.NAMES=oa;var fa=class extends na{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pa=new F,ma=new F,ha=new F,ga=new F,_a=new F,va=new F,ya=new F,ba=new F,xa=new F,Sa=new F,Ca=new Sr,wa=new Sr,Ta=new Sr,Ea=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pa.subVectors(e,t),r.cross(pa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pa.subVectors(r,t),ma.subVectors(n,t),ha.subVectors(e,t);let a=pa.dot(pa),o=pa.dot(ma),s=pa.dot(ha),c=ma.dot(ma),l=ma.dot(ha),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ga)!==null&&ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ga)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ga.x),s.addScaledVector(a,ga.y),s.addScaledVector(o,ga.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ca.setScalar(0),wa.setScalar(0),Ta.setScalar(0),Ca.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,n),Ta.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ca,i.x),a.addScaledVector(wa,i.y),a.addScaledVector(Ta,i.z),a}static isFrontFacing(e,t,n,r){return pa.subVectors(n,t),ma.subVectors(e,t),pa.cross(ma).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pa.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),pa.cross(ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_a.subVectors(r,n),va.subVectors(i,n),ba.subVectors(e,n);let s=_a.dot(ba),c=va.dot(ba);if(s<=0&&c<=0)return t.copy(n);xa.subVectors(e,r);let l=_a.dot(xa),u=va.dot(xa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_a,a);Sa.subVectors(e,i);let f=_a.dot(Sa),p=va.dot(Sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(va,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ya.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ya,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_a,a).addScaledVector(va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eo=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(no.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(no.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=no.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,no):no.fromBufferAttribute(r,t),no.applyMatrix4(e.matrixWorld),this.expandByPoint(no);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,no),no.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(uo),fo.subVectors(this.max,uo),io.subVectors(e.a,uo),ao.subVectors(e.b,uo),oo.subVectors(e.c,uo),!go(ho,io,ao,oo,fo)))return!1;so.subVectors(ao,io),co.subVectors(oo,ao),lo.subVectors(io,oo);let t=[0,-so.z,so.y,0,-co.z,co.y,0,-lo.z,lo.y,so.z,0,-so.x,co.z,0,-co.x,lo.z,0,-lo.x,-so.y,so.x,0,-co.y,co.x,0,-lo.y,lo.x,0];return go(t,io,ao,oo,fo)?(po.crossVectors(so,co),t=[po.x,po.y,po.z],go(t,io,ao,oo,fo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,no).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(no).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(to[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),to[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),to[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),to[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),to[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),to[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),to[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),to[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(to)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},to=[new F,new F,new F,new F,new F,new F,new F,new F],no=new F,ro=new eo,io=new F,ao=new F,oo=new F,so=new F,co=new F,lo=new F,uo=new F,fo=new F,po=new F,mo=new F,ho=[1,0,0,0,1,0,0,0,1];function go(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){mo.fromArray(e,a);let o=i.x*Math.abs(mo.x)+i.y*Math.abs(mo.y)+i.z*Math.abs(mo.z),s=t.dot(mo),c=n.dot(mo),l=r.dot(mo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _o=new F,vo=new P,yo=0,bo=class extends yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rn,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:tr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix4(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyNormalMatrix(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.transformDirection(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?nr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.array):Math.round(e*t)}},xo=class extends bo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},So=class extends bo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},I=class extends bo{constructor(e,t,n){super(new Float32Array(e),t,n)}},Co=new eo,wo=new F,To=new F,Eo=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(To.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(To)),this.expandByPoint(wo.copy(e.center).sub(To))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},es=0,ts=new ei,ns=new na,rs=new F,is=new eo,as=new eo,os=new F,ss=new F,cs=new F,ls=class e extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=Cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(sn(e)?So:xo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new sr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ts.makeRotationFromQuaternion(e),this.applyMatrix4(ts),this}rotateX(e){return ts.makeRotationX(e),this.applyMatrix4(ts),this}rotateY(e){return ts.makeRotationY(e),this.applyMatrix4(ts),this}rotateZ(e){return ts.makeRotationZ(e),this.applyMatrix4(ts),this}translate(e,t,n){return ts.makeTranslation(e,t,n),this.applyMatrix4(ts),this}scale(e,t,n){return ts.makeScale(e,t,n),this.applyMatrix4(ts),this}lookAt(e){return ns.lookAt(e),ns.updateMatrix(),this.applyMatrix4(ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new I(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&mn(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)hn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];is.setFromBufferAttribute(n),this.morphTargetsRelative?(ss.addVectors(this.boundingBox.min,is.min),cs.addVectors(this.boundingBox.max,is.max),this.boundingBox.expandByPoint(ss),this.boundingBox.expandByPoint(cs)):(this.boundingBox.expandByPoint(is.min),this.boundingBox.expandByPoint(is.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&hn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)hn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(is.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];as.setFromBufferAttribute(n),this.morphTargetsRelative?(ss.addVectors(is.min,as.min),cs.addVectors(is.max,as.max),is.expandByPoint(ss),is.expandByPoint(cs)):(is.expandByPoint(as.min),is.expandByPoint(as.max))}is.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)os.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(os));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)os.fromBufferAttribute(a,t),o&&(rs.fromBufferAttribute(e,t),os.add(rs)),r=Math.max(r,n.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&hn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){hn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new bo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let l=new F,u=new F,d=new F,f=new P,p=new P,m=new P,h=new F,g=new F;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new F,b=new F,x=new F,S=new F;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new bo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)os.fromBufferAttribute(e,t),os.normalize(),e.setXYZ(t,os.x,os.y,os.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new bo(a,r,i)}if(this.index===null)return mn(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},us=new F,ds=new F,fs=new sr,ps=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=us.subVectors(n,t).cross(ds.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(us),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fs.getNormalMatrix(e),r=this.coplanarPoint(us).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ms=0,hs=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=Cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ua(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mn(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?mn(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ua().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ps().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gs=new F,_s=new F,vs=new F,ys=new F,bs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_s.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_s);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ys.dot(this.direction),s=-ys.dot(vs),c=ys.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_s).addScaledVector(vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),r=gs.dot(gs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,ee,A,te,j;if(y>=b&&y>=x?(w=s,D=u,ee=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,A=v,te=_)):b>=x?(w=c,D=d,ee=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,A=g,te=v)):(w=l,D=f,ee=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,A=_,te=g)),w===0)return null;let ne=S/w,re=C/w,ie=1/w,ae=T-ne*D,oe=E-re*D,se=O-ne*ee,ce=k-re*ee,le=A-ne*j,ue=te-re*j,de=le*ce-ue*se,fe=ae*ue-oe*le,pe=se*oe-ce*ae;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ie*(de*D+fe*ee+pe*j);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ua(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=new ei,Cs=new bs,ws=new Eo,Ts=new F,Es=new F,ec=new F,tc=new F,nc=new F,rc=new F,ic=new F,ac=new P,oc=new P,sc=new P,cc=new Sr,lc=new Sr,uc=new F,dc=new F,fc=class extends na{constructor(e=new ls,t=new xs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){lc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(cc.fromBufferAttribute(a[e],t),o?lc.addScaledVector(cc,r):lc.addScaledVector(cc.sub(n),r))}n.add(lc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),Cs.copy(e.ray).recast(e.near),ws.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ws,Ts)===null||Cs.origin.distanceToSquared(Ts)>(e.far-e.near)**2)||(Ss.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Ss),(n.boundingBox===null||Cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dc.copy(s),dc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dc);return c<n.near||c>n.far?null:{distance:c,point:dc.clone(),object:e}}function mc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Es),e.getVertexAttribute(`position`,c,ec),e.getVertexAttribute(`position`,l,tc);let u=pc(e,t,n,r,Es,ec,tc,uc);if(u){let t=new F;Ea.getBarycoord(uc,Es,ec,tc,t),i&&(e.getVertexAttribute(`uv`,s,ac),e.getVertexAttribute(`uv`,c,oc),e.getVertexAttribute(`uv`,l,sc),u.uv=new P().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ac),e.getVertexAttribute(`uv1`,c,oc),e.getVertexAttribute(`uv1`,l,sc),u.uv1=new P().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),o&&(e.getVertexAttribute(`normal`,s,nc),e.getVertexAttribute(`normal`,c,rc),e.getVertexAttribute(`normal`,l,ic),u.normal=new F().addScaledVector(nc,t.x).addScaledVector(rc,t.y).addScaledVector(ic,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new F,materialIndex:0};Ea.getNormal(Es,ec,tc,n.normal),u.face=n,u.barycoord=t}return u}var hc=class extends xr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gc=class extends bo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_c=new Eo,vc=new P(.5,.5),yc=new F,bc=class{constructor(e=new ps,t=new ps,n=new ps,r=new ps,i=new ps,a=new ps){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_c.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_c.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_c)}intersectsSprite(e){return _c.center.set(0,0,0),_c.radius=.7071067811865476+vc.distanceTo(e.center),_c.applyMatrix4(e.matrixWorld),this.intersectsSphere(_c)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new ei,Sc=class e{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bc),n[e].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cc=class extends hs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new ua(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new F,Tc=new F,Ec=new ei,el=new bs,tl=new Eo,nl=new F,rl=new F,il=class extends na{constructor(e=new ls,t=new Cc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wc.fromBufferAttribute(t,e-1),Tc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wc.distanceTo(Tc);e.setAttribute(`lineDistance`,new I(n,1))}else mn(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=i,e.ray.intersectsSphere(tl)===!1)return;Ec.copy(r).invert(),el.copy(e.ray).applyMatrix4(Ec);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=al(this,e,el,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=al(this,e,el,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=al(this,e,el,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=al(this,e,el,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function al(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wc.fromBufferAttribute(s,i),Tc.fromBufferAttribute(s,a),n.distanceSqToSegment(wc,Tc,nl,rl)>r)return;nl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nl);if(!(c<t.near||c>t.far))return{distance:c,point:rl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ol=new F,sl=new F,cl=class extends il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ol.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ol.distanceTo(sl);e.setAttribute(`lineDistance`,new I(n,1))}else mn(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ll=class extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new ua(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ul=new ei,dl=new bs,fl=new Eo,pl=new F,ml=class extends na{constructor(e=new ls,t=new ll){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),fl.radius+=i,e.ray.intersectsSphere(fl)===!1)return;ul.copy(r).invert(),dl.copy(e.ray).applyMatrix4(ul);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pl.fromBufferAttribute(l,n),hl(pl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pl.fromBufferAttribute(l,a),hl(pl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hl(e,t,n,r,i,a,o){let s=dl.distanceSqToPoint(e);if(s<n){let n=new F;dl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gl=class extends xr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends xr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vl=class extends xr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=ne,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yl=class extends vl{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=ne){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bl=class extends xr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xl=class e extends ls{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new I(c,3)),this.setAttribute(`normal`,new I(l,3)),this.setAttribute(`uv`,new I(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sl=class e extends ls{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new I(a,3)),this.setAttribute(`normal`,new I(o,3)),this.setAttribute(`uv`,new I(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cl=class e extends ls{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new I(u,3)),this.setAttribute(`normal`,new I(d,3)),this.setAttribute(`uv`,new I(f,2));function _(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wl=class e extends Cl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class e extends ls{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new I(i,3)),this.setAttribute(`normal`,new I(i.slice(),3)),this.setAttribute(`uv`,new I(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},El=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mn(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new P:new F);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new ei;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(wn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(wn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},eu=class extends El{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tu=class extends eu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function nu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ru=new F,iu=new F,au=new nu,ou=new nu,su=new nu,cu=class extends El{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(iu.subVectors(r[0],r[1]).add(r[0]),c=iu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ru.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ru),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),au.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ou.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),su.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(au.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ou.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),su.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(au.calc(s),ou.calc(s),su.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function uu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function du(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var fu=class extends El{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(du(e,r.x,i.x,a.x,o.x),du(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pu=class extends El{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(du(e,r.x,i.x,a.x,o.x),du(e,r.y,i.y,a.y,o.y),du(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends El{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends El{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends El{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(uu(e,r.x,i.x,a.x),uu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends El{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(uu(e,r.x,i.x,a.x),uu(e,r.y,i.y,a.y),uu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends El{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(lu(o,s.x,c.x,l.x,u.x),lu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},yu=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:cu,CubicBezierCurve:fu,CubicBezierCurve3:pu,EllipseCurve:eu,LineCurve:mu,LineCurve3:hu,QuadraticBezierCurve:gu,QuadraticBezierCurve3:_u,SplineCurve:vu}),bu=class extends El{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xu=class extends bu{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mu(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gu(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fu(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new eu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Su=class extends xu{constructor(e){super(e),this.uuid=Cn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xu().fromJSON(n))}return this}};function Cu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=id(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Eu(a,o,n,s,c,l,0),o}function wu(e,t,n,r,i){let a;if(i===tf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Td(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Td(i/r|0,e[i],e[i+1],a);return a&&_d(a,a.next)&&(Ed(a),a=a.next),a}function Tu(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(_d(n,n.next)||gd(n.prev,n,n.next)===0)){if(Ed(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Eu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ld(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?td(e,r,i,a):ed(e))t.push(c.i,e.i,l.i),Ed(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nd(Tu(e),t),Eu(e,t,n,r,i,a,2)):o===2&&rd(e,t,n,r,i,a):Eu(Tu(e),t,n,r,i,a,1);break}}}function ed(e){let t=e.prev,n=e,r=e.next;if(gd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&md(i,s,a,c,o,l,m.x,m.y)&&gd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function td(e,t,n,r){let i=e.prev,a=e,o=e.next;if(gd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=dd(p,m,t,n,r),v=dd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&md(s,u,c,d,l,f,y.x,y.y)&&gd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&md(s,u,c,d,l,f,b.x,b.y)&&gd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&md(s,u,c,d,l,f,y.x,y.y)&&gd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&md(s,u,c,d,l,f,b.x,b.y)&&gd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function nd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_d(r,i)&&vd(r,n,n.next,i)&&Sd(r,i)&&Sd(i,r)&&(t.push(r.i,n.i,i.i),Ed(n),Ed(n.next),n=e=i),n=n.next}while(n!==e);return Tu(n)}function rd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hd(o,e)){let s=wd(o,e);o=Tu(o,o.next),s=Tu(s,s.next),Eu(o,t,n,r,i,a,0),Eu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function id(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(fd(o))}i.sort(ad);for(let e=0;e<i.length;e++)n=od(i[e],n);return n}function ad(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function od(e,t){let n=sd(e,t);if(!n)return t;let r=wd(n,e);return Tu(r,r.next),Tu(n,n.next)}function sd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_d(e,n))return n;do{if(_d(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Sd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&cd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function cd(e,t){return gd(e.prev,e,t.prev)<0&&gd(t.next,e,e.next)<0}function ld(e,t,n,r){let i=e;do i.z===0&&(i.z=dd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ud(i)}function ud(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function dd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function fd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function md(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pd(e,t,n,r,i,a,o,s)}function hd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!xd(e,t)&&(Sd(e,t)&&Sd(t,e)&&Cd(e,t)&&(gd(e.prev,e,t.prev)||gd(e,t.prev,t))||_d(e,t)&&gd(e.prev,e,e.next)>0&&gd(t.prev,t,t.next)>0)}function gd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _d(e,t){return e.x===t.x&&e.y===t.y}function vd(e,t,n,r){let i=bd(gd(e,t,n)),a=bd(gd(e,t,r)),o=bd(gd(n,r,e)),s=bd(gd(n,r,t));return!!(i!==a&&o!==s||i===0&&yd(e,n,t)||a===0&&yd(e,r,t)||o===0&&yd(n,e,r)||s===0&&yd(n,t,r))}function yd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bd(e){return e>0?1:e<0?-1:0}function xd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Sd(e,t){return gd(e.prev,e,e.next)<0?gd(e,t,e.next)>=0&&gd(e,e.prev,t)>=0:gd(e,t,e.prev)<0||gd(e,e.next,t)<0}function Cd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function wd(e,t){let n=ef(e.i,e.x,e.y),r=ef(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Td(e,t,n,r){let i=ef(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ed(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ef(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var nf=class{static triangulate(e,t,n=2){return Cu(e,t,n)}},rf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];af(e),of(n,e);let a=e.length;t.forEach(af);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,of(n,t[e]);let o=nf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function af(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function of(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sf=class e extends ls{constructor(e=new Su([new P(.5,.5),new P(-.5,.5),new P(-.5,-.5),new P(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new I(r,3)),this.setAttribute(`uv`,new I(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new F,b=new F,x=new F}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||hn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function ee(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new P(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new P(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=ee(D[e],D[n],D[r]);let te=[],j,ne=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=ee(t[e],t[r],t[i]);te.push(j),ne=ne.concat(j)}let re;if(p===0)re=rf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],A[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=rf.triangulateShape(e,t)}let ie=re.length,ae=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ne[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ne[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],A[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ie;e++){let n=re[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ie;e++){let n=re[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=re[e];ce(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=re[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return lf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yu[i.type]().fromJSON(i)),new e(r,t.options)}},cf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new P(a,o),new P(s,c),new P(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new P(o,1-c),new P(l,1-d),new P(f,1-m),new P(h,1-_)]:[new P(s,1-c),new P(u,1-d),new P(p,1-m),new P(g,1-_)]}};function lf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var uf=class e extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},df=class e extends ls{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new I(p,3)),this.setAttribute(`normal`,new I(m,3)),this.setAttribute(`uv`,new I(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=class e extends ls{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new F,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new I(s,3)),this.setAttribute(`normal`,new I(c,3)),this.setAttribute(`uv`,new I(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pf=class e extends ls{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new I(p,3)),this.setAttribute(`normal`,new I(m,3)),this.setAttribute(`uv`,new I(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mf=class e extends ls{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new I(c,3)),this.setAttribute(`normal`,new I(l,3)),this.setAttribute(`uv`,new I(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_f(i))i.isRenderTargetTexture?(mn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_f(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gf(e){let t={};for(let n=0;n<e.length;n++){let r=hf(e[n]);for(let e in r)t[e]=r[e]}return t}function _f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dr.workingColorSpace}var bf={clone:hf,merge:gf},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cf=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hf(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ua().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ei().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wf=class extends Cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tf=class extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ua(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ua(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new ua(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ua(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ep=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ct,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ap=class extends ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bt,endingEnd:bt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xt:i=e,o=2*t-n;break;case St:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xt:a=e,s=2*n-t;break;case St:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},op=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cp=class extends ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dp(n,t,g,y,r);i[p]=lp(x,o,_,b,m)}return i}};function lp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gt:t=this.InterpolantFactoryMethodDiscrete;break;case _t:t=this.InterpolantFactoryMethodLinear;break;case vt:t=this.InterpolantFactoryMethodSmooth;break;case yt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return mn(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gt;case this.InterpolantFactoryMethodLinear:return _t;case this.InterpolantFactoryMethodSmooth:return vt;case this.InterpolantFactoryMethodBezier:return yt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rp(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(hn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(hn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){hn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){hn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&cn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){hn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fp.prototype.ValueTypeName=``,fp.prototype.TimeBufferType=Float32Array,fp.prototype.ValueBufferType=Float32Array,fp.prototype.DefaultInterpolation=_t;var hp=class extends fp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`bool`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=gt,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`color`;var _p=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`number`;var vp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ir.slerpFlat(i,0,a,c-o,a,c,s);return i}},yp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}};yp.prototype.ValueTypeName=`quaternion`,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends fp{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`string`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=gt,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`vector`;var Sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=class{constructor(e){this.manager=e===void 0?wp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ep=new WeakMap,em=class extends Tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ep.get(a);e===void 0&&(e=[],Ep.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ln(`img`);function s(){l(),t&&t(this);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ep.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Sp.remove(`image:${e}`);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ep.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},tm=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=new xr,a=new em(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nm=class extends na{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ua(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=class extends nm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(na.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ua(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},im=new ei,am=new F,om=new F,sm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new ei,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new Sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){im.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(im,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(im)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cm=new F,lm=new ir,um=new F,dm=class extends na{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ei,this.projectionMatrix=new ei,this.projectionMatrixInverse=new ei,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fm=new F,pm=new P,mm=new P,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sn*2*Math.atan(Math.tan(xn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_m=class extends sm{constructor(){super(new gm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(na.DEFAULT_UP),this.updateMatrix(),this.target=new na,this.shadow=new _m}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ym=class extends ls{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},bm=-90,xm=1,Sm=class extends na{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(bm,xm,e,t);r.layers=this.layers,this.add(r);let i=new hm(bm,xm,e,t);i.layers=this.layers,this.add(i);let a=new hm(bm,xm,e,t);a.layers=this.layers,this.add(a);let o=new hm(bm,xm,e,t);o.layers=this.layers,this.add(o);let s=new hm(bm,xm,e,t);s.layers=this.layers,this.add(s);let c=new hm(bm,xm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cm=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tm=`[^\\[\\]\\.:\\/]`,Em=`((?:WC+[\\/:])*)`.replace(`WC`,Tm),eh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tm),th=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tm),nh=RegExp(`^`+Em+`([^\\[\\]:\\/]+)?`+eh+th+`$`),rh=[`material`,`materials`,`bones`,`map`],ih=[`__proto__`,`constructor`,`prototype`],ah=class{constructor(e,t,n){let r=n||oh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wm,``)}static parseTrackName(e){let t=nh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){mn(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ih.includes(r)||ih.includes(n.objectIndex)||ih.includes(i)||ih.includes(a)){hn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){hn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){hn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){hn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){hn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){hn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){hn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){hn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){hn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){hn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){hn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){hn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oh.Composite=ah,oh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},oh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},oh.prototype.GetterByBindingType=[oh.prototype._getValue_direct,oh.prototype._getValue_array,oh.prototype._getValue_arrayElement,oh.prototype._getValue_toArray],oh.prototype.SetterByBindingTypeAndVersioning=[[oh.prototype._setValue_direct,oh.prototype._setValue_direct_setNeedsUpdate,oh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oh.prototype._setValue_array,oh.prototype._setValue_array_setNeedsUpdate,oh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oh.prototype._setValue_arrayElement,oh.prototype._setValue_arrayElement_setNeedsUpdate,oh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oh.prototype._setValue_fromArray,oh.prototype._setValue_fromArray_setNeedsUpdate,oh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;var sh=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function ch(e){Math.abs(e)>65504&&mn(`DataUtils.toHalfFloat(): Value out of range.`),e=wn(e,-65504,65504),sh.floatView[0]=e;let t=sh.uint32View[0],n=t>>23&511;return sh.baseTable[n]+((t&8388607)>>sh.shiftTable[n])}function lh(e){let t=e>>10;return sh.uint32View[0]=sh.mantissaTable[sh.offsetTable[t]+(e&1023)]+sh.exponentTable[t],sh.floatView[0]}var uh=class{static toHalfFloat(e){return ch(e)}static fromHalfFloat(e){return lh(e)}};function dh(e,t,n,r){let i=fh(r);switch(n){case A:return e*t;case ie:case ae:return e*t/i.components*i.byteLength;case oe:case se:return e*t*2/i.components*i.byteLength;case te:return e*t*3/i.components*i.byteLength;case j:case ce:return e*t*4/i.components*i.byteLength;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:case ge:return Math.max(e,16)*Math.max(t,8)/4;case pe:case he:return Math.max(e,8)*Math.max(t,8)/2;case _e:case ve:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case Se:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ut:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case M:case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pt:case N:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fh(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case ee:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?mn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ph(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var hh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},gh=class extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xl(5,5,5),i=new Cf({name:`CubemapFromEquirect`,uniforms:hf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new Sm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sm(1,10,null),this._boxMesh=new fc(new xl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(e,t,n){return new gh(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:Et,depthBuffer:n})}function yh(e,t,n){return new Cf({name:e,uniforms:t,vertexShader:hh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bh(e){return yh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xh(e){return yh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sh=256,Ch=256,wh=512,Th=class{constructor(e){this._cubeMapGenerator=new _h(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(er(6/i),16),Sh),o=Math.min(2*a,Ch),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vh(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Eh());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(er(n),Ch),wh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Eh(){return yh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var L={common:{diffuse:{value:new ua(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new sr},alphaMap:{value:null},alphaMapTransform:{value:new sr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sr}},envmap:{envMap:{value:null},envMapRotation:{value:new sr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sr},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ua(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ua(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sr},alphaTest:{value:0},uvTransform:{value:new sr}},sprite:{diffuse:{value:new ua(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sr},alphaMap:{value:null},alphaMapTransform:{value:new sr},alphaTest:{value:0}}},eg={basic:{uniforms:gf([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:hh.meshbasic_vert,fragmentShader:hh.meshbasic_frag},lambert:{uniforms:gf([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new ua(0)},envMapIntensity:{value:1}}]),vertexShader:hh.meshlambert_vert,fragmentShader:hh.meshlambert_frag},phong:{uniforms:gf([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new ua(0)},specular:{value:new ua(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hh.meshphong_vert,fragmentShader:hh.meshphong_frag},standard:{uniforms:gf([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new ua(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hh.meshphysical_vert,fragmentShader:hh.meshphysical_frag},toon:{uniforms:gf([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new ua(0)}}]),vertexShader:hh.meshtoon_vert,fragmentShader:hh.meshtoon_frag},matcap:{uniforms:gf([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:hh.meshmatcap_vert,fragmentShader:hh.meshmatcap_frag},points:{uniforms:gf([L.points,L.fog]),vertexShader:hh.points_vert,fragmentShader:hh.points_frag},dashed:{uniforms:gf([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hh.linedashed_vert,fragmentShader:hh.linedashed_frag},depth:{uniforms:gf([L.common,L.displacementmap]),vertexShader:hh.depth_vert,fragmentShader:hh.depth_frag},normal:{uniforms:gf([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:hh.meshnormal_vert,fragmentShader:hh.meshnormal_frag},sprite:{uniforms:gf([L.sprite,L.fog]),vertexShader:hh.sprite_vert,fragmentShader:hh.sprite_frag},background:{uniforms:{uvTransform:{value:new sr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hh.background_vert,fragmentShader:hh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sr}},vertexShader:hh.backgroundCube_vert,fragmentShader:hh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hh.cube_vert,fragmentShader:hh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hh.equirect_vert,fragmentShader:hh.equirect_frag},distance:{uniforms:gf([L.common,L.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hh.distance_vert,fragmentShader:hh.distance_frag},shadow:{uniforms:gf([L.lights,L.fog,{color:{value:new ua(0)},opacity:{value:1}}]),vertexShader:hh.shadow_vert,fragmentShader:hh.shadow_frag}};eg.physical={uniforms:gf([eg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sr},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sr},sheen:{value:0},sheenColor:{value:new ua(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sr},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sr},attenuationDistance:{value:0},attenuationColor:{value:new ua(0)},specularColor:{value:new ua(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sr},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sr}}]),vertexShader:hh.meshphysical_vert,fragmentShader:hh.meshphysical_frag};var tg={r:0,b:0,g:0},ng=new ei,rg=new sr;rg.set(-1,0,0,0,1,0,0,0,1);function ig(e,t,n,r,i,a){let o=new ua(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Th(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(tg,yf(e)),n.buffers.color.setClear(tg.r,tg.g,tg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new fc(new xl(1,1,1),new Cf({name:`BackgroundCubeMaterial`,uniforms:hf(eg.backgroundCube.uniforms),vertexShader:eg.backgroundCube.vertexShader,fragmentShader:eg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rg),l.material.toneMapped=dr.getTransfer(i.colorSpace)!==tn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fc(new df(2,2),new Cf({name:`BackgroundMaterial`,uniforms:hf(eg.background.uniforms),vertexShader:eg.background.vertexShader,fragmentShader:eg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dr.getTransfer(i.colorSpace)!==tn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ag(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function og(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(mn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&mn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&mn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ps,s=new sr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lg=256,ug=3,dg=20,fg=256,pg=16,mg=3,hg=new F,gg=new ua,_g=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gg));let h=new Sm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lg,er(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),n=Math.log2(e)-ug;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=yg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vg(){return yh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fg}u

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
	`)}function yg(){return yh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pg}},`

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
	`)}function bg(){return yh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function xg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?So:xo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function wg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:hn(`WebGLInfo: Unknown draw mode:`,r)}}}}function Eg(e,t,n){let r=new WeakMap,i=new Sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Tr(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new P(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function e_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var t_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function n_(e,t,n,r,i,a){let o=new wr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ls;u.setAttribute(`position`,new I([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new I([0,2,0,0,2,0],2));let d=new wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fc(u,d),p=new gm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new wr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vl(t,n),a===!0&&(l.format=re,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=t_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var r_=new xr,i_=new vl(1,1),a_=new yl(1),o_=new Tr,s_=new Er,c_=new gl,l_=[],u_=[],d_=new Float32Array(16),f_=new Float32Array(9),p_=new Float32Array(4);function m_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=l_[i];if(a===void 0&&(a=new Float32Array(i),l_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function h_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function g_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function __(e,t){let n=u_[t];n===void 0&&(n=new Int32Array(t),u_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function v_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2fv(this.addr,t),g_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(h_(n,t))return;e.uniform3fv(this.addr,t),g_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4fv(this.addr,t),g_(n,t)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;p_.set(r),e.uniformMatrix2fv(this.addr,!1,p_),g_(n,r)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;f_.set(r),e.uniformMatrix3fv(this.addr,!1,f_),g_(n,r)}}function w_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;d_.set(r),e.uniformMatrix4fv(this.addr,!1,d_),g_(n,r)}}function T_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2iv(this.addr,t),g_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3iv(this.addr,t),g_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4iv(this.addr,t),g_(n,t)}}function n1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2uiv(this.addr,t),g_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3uiv(this.addr,t),g_(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4uiv(this.addr,t),g_(n,t)}}function o1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_,n.setTexture2D(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||s_,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_,n.setTextureCube(t||a,i)}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||o_,i)}function d1(e){switch(e){case 5126:return v_;case 35664:return y_;case 35665:return b_;case 35666:return x_;case 35674:return S_;case 35675:return C_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return r1;case 36295:return i1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(e,t){e.uniform1fv(this.addr,t)}function p1(e,t){let n=m_(t,this.size,2);e.uniform2fv(this.addr,n)}function m1(e,t){let n=m_(t,this.size,3);e.uniform3fv(this.addr,n)}function h1(e,t){let n=m_(t,this.size,4);e.uniform4fv(this.addr,n)}function g1(e,t){let n=m_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _1(e,t){let n=m_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v1(e,t){let n=m_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function y1(e,t){e.uniform1iv(this.addr,t)}function b1(e,t){e.uniform2iv(this.addr,t)}function x1(e,t){e.uniform3iv(this.addr,t)}function S1(e,t){e.uniform4iv(this.addr,t)}function C1(e,t){e.uniform1uiv(this.addr,t)}function w1(e,t){e.uniform2uiv(this.addr,t)}function T1(e,t){e.uniform3uiv(this.addr,t)}function E1(e,t){e.uniform4uiv(this.addr,t)}function e0(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||s_,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function r0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||o_,a[e])}function i0(e){switch(e){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return h1;case 35674:return g1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return b1;case 35668:case 35672:return x1;case 35669:case 35673:return S1;case 5125:return C1;case 36294:return w1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return r0}}var a0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i0(t.type)}},s0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},c0=/(\w+)(\])?(\[|\.)?/g;function l0(e,t){e.seq.push(t),e.map[t.id]=t}function u0(e,t,n){let r=e.name,i=r.length;for(c0.lastIndex=0;;){let a=c0.exec(r),o=c0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){l0(n,l===void 0?new a0(s,e,t):new o0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new s0(s),l0(n,e)),n=e}}}var d0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);u0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function f0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var p0=37297,m0=0;function h0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var g0=new sr;function _0(e){dr._getMatrix(g0,dr.workingColorSpace,e);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(dr.getTransfer(e)){case en:return[t,`LinearTransferOETF`];case tn:return[t,`sRGBTransferOETF`];default:return mn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function v0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+h0(e.getShaderSource(t),r)}return i}var y0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b0=new F;function x0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function S0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function C0(e){return e!==``}function w0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function T0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ev(e){return e.replace(E0,tv)}function tv(e,t){let n=hh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ev(n)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rv(e){return e.replace(nv,iv)}function iv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function av(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ov={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sv={302:`ENVMAP_MODE_REFRACTION`},cv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function lv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ov[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(C0).join(`
`),p=x0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C0).join(`
`)).length>0&&(g+=`
`)):(h=[av(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(C0).join(`
`),g=[av(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:hh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y0[t];return n===void 0?(mn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,hh.colorspace_pars_fragment,function(e,t){let n=_0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dr.getLuminanceCoefficients(b0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b0.x.toFixed(4)}, ${b0.y.toFixed(4)}, ${b0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(C0).join(`
`)),o=ev(o),o=w0(o,n),o=T0(o,n),s=ev(s),s=w0(s,n),s=T0(s,n),o=rv(o),s=rv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=f0(i,i.VERTEX_SHADER,v),x=f0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v0(i,b,`vertex`),n=v0(i,x,`fragment`);hn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):mn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new d0(i,m),w=S0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,p0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uv=0,dv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fv(e),t.set(e,n)),n}},fv=class{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}};function pv(e,t,n,r,i,a){let o=new di,s=new dv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&mn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,ee;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=eg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,M=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,N=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(N=e.toneMapping);let mt=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?mt.length-1:null,envMapSize:oe?mt[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:M,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:M&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||M),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:N,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&dr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&dr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=eg[t];n=bf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new lv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function mv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _v(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hv),r.length>1&&r.sort(t||gv),i.length>1&&i.sort(t||gv)}}}function vv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _v,e.set(t,[i])):n>=r.length?(i=new _v,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new ua};break;case`SpotLight`:n={position:new F,direction:new F,color:new ua,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new ua,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new ua,groundColor:new ua};break;case`RectAreaLight`:n={color:new ua,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xv=0;function Sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cv(e){let t=new yv,n=bv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,a=new ei,o=new ei;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Sv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=L.LTC_FLOAT_1,r.rectAreaLTC2=L.LTC_FLOAT_2):(r.rectAreaLTC1=L.LTC_HALF_1,r.rectAreaLTC2=L.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=xv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wv(e){let t=new Cv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Tv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wv(e),t.set(n,[a])):r>=i.length?(a=new wv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`,ty=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ny=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ry=new ei,iy=new F,ay=new F;function oy(e,t,n){let r=new bc,i=new P,a=new P,o=new Sr,s=new ep,c=new tp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new Cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:Ev,fragmentShader:ey}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new ls;g.setAttribute(`position`,new bo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fc(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(mn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){mn(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){mn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wr(i.x,i.y,{format:oe,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vl(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ne,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new gh(i.x),d.map.depthTexture=new yl(i.x,C)):(d.map=new wr(i.x,i.y),d.map.depthTexture=new vl(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ne,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),iy.setFromMatrixPosition(l.matrixWorld),e.position.copy(iy),ay.copy(e.position),ay.add(ty[t]),e.up.copy(ny[t]),e.lookAt(ay),e.updateMatrixWorld(),n.makeTranslation(-iy.x,-iy.y,-iy.z),ry.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ry,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new wr(i.x,i.y,{format:oe,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sy(e,t){let n=new function(){let t=!1,n=new Sr,r=null,i=new Sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ua(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ee=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),ee=A>=1);let j=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Sr().fromArray(re),oe=new Sr().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:hn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:hn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:hn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:hn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(ee&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){hn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){hn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){hn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){hn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){hn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){hn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){hn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){hn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){hn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){hn(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,ne={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ua(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ln(`canvas`)}function D(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),mn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&mn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];mn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||mn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?en:dr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,mn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ie(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){se(e.target)}function oe(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,ae),ie(e),le(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),ie(e),de(e)}function le(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ue(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ue(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function de(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&se(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let fe=0;function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)mn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)mn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function he(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?we(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ge={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},_e={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&gn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,ge[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ge[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ge[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,_e[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,_e[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ve[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=pe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=xe(n.start,r.width,4),c=xe(t.start,r.width,4);n.start<=i+1&&a===c&&xe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=be(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=dr.getPrimaries(dr.workingColorSpace),r=o.colorSpace===``?null:dr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=at(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=A(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);ye(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=j(o,r);if(o.isDepthTexture)m=te(o.format===re,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&Se(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=dh(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else mn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?mn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=dh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=ot(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=ot(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,o,s){if(o.image.length!==6)return;let c=be(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=dr.getPrimaries(dr.workingColorSpace),r=o.colorSpace===``?null:dr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=at(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=A(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h),C;if(ye(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=te(o.format===re,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?mn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=ot(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Te(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,rt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,c,l,o.normalized,o.colorSpace);it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?he(i.depthTexture,0):me(i.depthTexture,0);let u=c.__webglTexture,d=rt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function tt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)et(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?et(i.__webglFramebuffer[0],t,0):et(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let nt=[];function rt(e){return Math.min(i.maxSamples,e.samples)}function it(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&mn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):hn(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=fe;return e>=i.maxTextures&&mn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),fe+=1,e},this.resetTextureUnits=function(){fe=0},this.getTextureUnits=function(){return fe},this.setTextureUnits=function(e){fe=e},this.setTexture2D=me,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=he,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&tt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,oe),ne(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&it(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=rt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ye(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Te(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ye(c,a),Te(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ye(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Te(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&tt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(it(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&nt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=it,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}C.clear(),b.clear()}}function ly(e,t){return{convert:function(n,r=``){let i,a=dr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,fy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cf({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fc(new df(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},py=class extends yn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new fy,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new P,T=null,E=null,D=new hm;D.viewport=new Sr;let k=new hm;k.viewport=new Sr;let ee=[D,k],A=new Cm,te=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new aa,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new aa,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new aa,x[e]=t),t.getHandSpace()};function ae(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}te=null,ie=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&mn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&mn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?re:ne,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new wr(d.textureWidth,d.textureHeight,{format:j,type:v,depthTexture:new vl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new wr(f.framebufferWidth,f.framebufferHeight,{format:j,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=k.near=D.near=t,A.far=k.far=D.far=n,(te!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,k.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ue=null,de=new ph;de.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=ee[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new Sr,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},my=new ei,hy=new sr;hy.set(-1,0,0,0,1,0,0,0,1);function gy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function _y(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?mn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):mn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yy=null;function by(){return yy===null&&(yy=new hc(vy,16,16,oe,T),yy.name=`DFG_LUT`,yy.minFilter=h,yy.magFilter=h,yy.wrapS=u,yy.wrapT=u,yy.generateMipmaps=!1,yy.needsUpdate=!0),yy}var xy=class{constructor(e={}){let{canvas:t=un(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ce,se,ae]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,k=null,ee=[],A=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ne=!1,re=null,ie=null,oe=null,le=null;this._outputColorSpace=Tt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new Sr,ge=new Sr,_e=null,ve=new ua(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new Sr(0,0,be,xe),Ee=new Sr(0,0,be,xe),et=!1,tt=new bc,nt=new Sc,rt=!1,it=!1,at=new ei,ot=new F,st=new Sr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let M=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,N,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Et,en,tn,nn,rn,an,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,vn,!1),t.addEventListener(`webglcontextcreationerror`,yn,!1),M===null){let t=`webgl2`;if((M=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,vn,!1),t.removeEventListener(`webglcontextcreationerror`,yn,!1),hn(`WebGLRenderer: `+e.message),e}function dn(){ft=new Sg(M),ft.init(),sn=new ly(M,ft),pt=new sg(M,ft,e,sn),N=new sy(M,ft),pt.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),ie=M.createFramebuffer(),oe=M.createFramebuffer(),le=M.createFramebuffer(),mt=new Tg(M),ht=new mv,gt=new cy(M,ft,N,ht,pt,sn,mt),_t=new xg(j),vt=new mh(M),cn=new ag(M,vt),yt=new Cg(M,vt,mt,cn),bt=new e_(M,yt,vt,cn,mt),nn=new Eg(M,pt,gt),Et=new cg(ht),xt=new pv(j,_t,ft,pt,cn,Et),St=new gy(j,ht),Ct=new vv,wt=new Tv(ft),tn=new ig(j,_t,N,bt,p,s),en=new oy(j,bt,pt),ln=new _y(M,mt,pt,N),rn=new og(M,ft,mt),an=new wg(M,ft,mt),mt.programs=xt.programs,j.capabilities=pt,j.extensions=ft,j.properties=ht,j.renderLists=Ct,j.shadowMap=en,j.state=N,j.info=mt}m!==1009&&(te=new n_(m,t.width,t.height,o,r,i));let pn=new py(j,M);this.xr=pn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){pn.isPresenting?mn(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)hn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){mn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),N.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),N.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){N.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=h.has(t)}if(e){let e=fe.texture.type,t=g.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,M.clearBufferuiv(M.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,M.clearBufferiv(M.COLOR,0,b))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,vn,!1),t.removeEventListener(`webglcontextcreationerror`,yn,!1),te!==null&&te.dispose(),tn.dispose(),Ct.dispose(),wt.dispose(),gt.dispose(),ht.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),cn.dispose(),ln.dispose(),xt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,Cn),pn.removeEventListener(`sessionend`,wn),Tn.stop()};function gn(e){e.preventDefault(),fn(`WebGLRenderer: Context Lost.`),ne=!0}function vn(){fn(`WebGLRenderer: Context Restored.`),ne=!1;let e=mt.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;dn(),mt.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function yn(e){hn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bn(e){let t=e.target;t.removeEventListener(`dispose`,bn),function(e){(function(e){let t=ht.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),ht.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=cr(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=yt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=vt.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ut()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=ht.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xn(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),rt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ir(e,t,r),e.side=0,e.needsUpdate=!0,ir(e,t,r),e.side=2):ir(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),k=wt.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),re!==null&&re.updateLights(k.state.lightsArray),it=this.localClippingEnabled,(rt=Et.init(this.clippingPlanes,it))===!0&&Et.setGlobalState(this.clippingPlanes,t),re!==null&&en.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xn(o,n,t,e),r.add(o)}else xn(i,n,t,e),r.add(i)}}),k=A.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ht.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Sn=null;function Cn(){Tn.stop()}function wn(){Tn.start()}let Tn=new ph;Tn.setAnimationLoop(function(e){Sn&&Sn(e)}),typeof self<`u`&&Tn.setContext(self),this.setAnimationLoop=function(e){Sn=e,pn.setAnimationLoop(e),e===null?Tn.stop():Tn.start()},pn.addEventListener(`sessionstart`,Cn),pn.addEventListener(`sessionend`,wn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){hn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=te!==null&&(fe===null||n)&&te.begin(j,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,fe),k=wt.get(e,A.length),k.init(t),k.state.textureUnits=gt.getTextureUnits(),A.push(k),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,on,t.reversedDepth),it=this.localClippingEnabled,rt=Et.init(this.clippingPlanes,it),w=Ct.get(e,ee.length),w.init(),ee.push(w),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&En(e,t,-1/0,j.sortObjects)}En(e,t,0,j.sortObjects),w.finish(),re!==null&&re.updateLights(k.state.lightsArray),j.sortObjects===!0&&w.sort(Ce,we),(lt=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&tn.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Et.beginShadows();let i=k.state.shadowsArray;if(en.render(i,e,t),rt===!0&&Et.endShadows(),(r&&te.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);lt&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];er(w,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),lt&&tn.render(e),er(w,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&te.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),cn.resetDefaultState(),pe=-1,me=null,A.pop(),A.length>0?(k=A[A.length-1],gt.setTextureUnits(k.state.textureUnits),rt===!0&&Et.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,ee.pop(),w=ee.length>0?ee[ee.length-1]:null,re!==null&&re.renderEnd()};function En(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,st.z,s,t)}}else a.visible&&w.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)En(i[e],t,n,r)}function er(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),rt===!0&&Et.setGlobalState(j.clippingPlanes,n),r&&N.viewport(he.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function tr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new wr(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ve),(ye=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),lt&&tn.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),rt===!0&&Et.setGlobalState(j.clippingPlanes,r),nr(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),j.toneMapping=u}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rr(o,t,n,s,l,c)}}function rr(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function P(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ir(e,t,n){t.isScene!==!0&&(t=ct);let r=ht.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return sr(e,s),d}else s.uniforms=xt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,j),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),sr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=P(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ar(e,t,n,r,i){let a=ht.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ir(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function or(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=d0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sr(e,t){let n=ht.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cr(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=fe===null?j.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:dr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ht.get(r),y=k.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===P(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?ar(r,t,i,s,h):ir(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(N.useProgram(C.program)&&(E=T=w=!0),r.id!==pe&&(pe=r.id,T=!0),w||me!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(M,`projectionMatrix`,e.projectionMatrix),D.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(M,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&D.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(M,`sunShadowMap`,y.state.sunShadowMap,gt),y.state.directionalShadowMap.length>0&&D.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,gt),y.state.spotShadowMap.length>0&&D.setValue(M,`spotShadowMap`,y.state.spotShadowMap,gt),y.state.pointShadowMap.length>0&&D.setValue(M,`pointShadowMap`,y.state.pointShadowMap,gt)),i.isSkinnedMesh){D.setOptional(M,i,`bindMatrix`),D.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(M,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(D.setOptional(M,i,`batchingTexture`),D.setValue(M,`batchingTexture`,i._matricesTexture,gt),D.setOptional(M,i,`batchingIdTexture`),D.setValue(M,`batchingIdTexture`,i._indirectTexture,gt),D.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(M,`batchingColorTexture`,i._colorsTexture,gt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&nn.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=by()),T){if(D.setValue(M,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&lr(O,E),a&&r.fog===!0&&St.refreshFogUniforms(O,a),St.refreshMaterialUniforms(O,r,Se,xe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}d0.upload(M,or(v),O,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(d0.upload(M,or(v),O,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(M,`center`,i.center),D.setValue(M,`modelViewMatrix`,i.modelViewMatrix),D.setValue(M,`normalMatrix`,i.normalMatrix),D.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,C),ln.bind(n,C)}}return C}function lr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=ht.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ht.get(e.texture).__webglTexture=t,ht.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ht.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=ht.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,N.viewport(he),N.scissor(ge),N.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,ht.get(e.texture).__webglTexture,ht.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ht.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ht.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?ht.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=ie),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(he),N.scissor(ge),N.setScissorTest(_e),i){let r=ht.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ht.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ht.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function ur(e){let t=ht.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){hn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=ur(o);if(u.__formatReadable===!1){hn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){hn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=ur(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await _n(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ht.get(e),r=ht.get(t),h=ht.get(n.__renderTarget),g=ht.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ht.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ht.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ht.has(e)){let n=ht.get(e),r=ht.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,oe),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){ht.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,N.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dr._getDrawingBufferColorSpace(e),t.unpackColorSpace=dr._getUnpackColorSpace()}},Sy={tier:2},R={},z=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Cy=(e,t,n)=>e+(t-e)*n,wy=(e,t,n)=>(n=z((n-e)/(t-e)))*n*(3-2*n),B=(e,t,n,r)=>Cy(e,t,1-Math.exp(-n*r)),Ty=(e,t)=>{let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n};function Ey(e){let t=e>>>0||1;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var V=Ey(77),e2=(e=0,t=0,n=0)=>({value:new F(e,t,n)}),H={uTime:{value:0},uPlan:{value:0},uNight:{value:0},uWet:{value:0},uRain:{value:0},uSnow:{value:0},uWind:{value:.4},uWindDir:{value:new P(.8,.6)},uPool:{value:.8},uFogD:{value:.0011},uExpo:{value:1},uSunDir:e2(.4,.6,.4),uSunCol:e2(1,1,1),uZen:e2(.2,.4,.8),uHor:e2(.7,.8,.9),uGlow:e2(1,.7,.4),uCloud:{value:.35},uCam:e2(),uSpring:{value:0},uAutumn:{value:0},uWinter:{value:0},uLens:{value:0},uFoot:{value:new Sr},uMapN:{value:null},uMapL:{value:null},uMapW:{value:new Sr},uHgt:{value:null},uNoise:{value:null},uCS:{value:1},uSat:{value:1},uEnvI:{value:.62},uAge:{value:1}},t2=`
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
`,n2=`varying vec3 vWPos;`;function r2(e,t={}){e.fog=!1,e.toneMapped=!1,e.onBeforeCompile=n=>{Object.assign(n.uniforms,H,t.uniforms||{});let r=n.vertexShader,i=n.fragmentShader;r=r.replace(`#include <common>`,`#include <common>
`+t2+n2+(t.vHead||``)),t.vNormal&&(r=r.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+t.vNormal)),r=r.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(t.vBegin||``)),r=r.replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        wp_=instanceMatrix*wp_;
      #endif
      vWPos=(modelMatrix*wp_).xyz; }`+(t.vPost||``)),i=i.replace(`#include <common>`,`#include <common>
`+t2+n2+(t.fHead||``)),i=i.replace(`#include <color_fragment>`,`#include <color_fragment>
`+(t.fColor||``)),t.fNormal&&(i=i.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+t.fNormal)),t.fRough&&(i=i.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+t.fRough)),t.fMetal&&(i=i.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
`+t.fMetal)),i=i.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+(t.fEmis||``)),i=i.replace(`#include <lights_fragment_begin>`,hh.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=cloudShadow(vWPos)*`+(t.sunMul||`1.`)+`;`)),e.isMeshLambertMaterial&&(i=i.replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse+=diffuseColor.rgb*ambEnv(inverseTransformDirection(normal,viewMatrix));
#include <aomap_fragment>`)),t.fAO&&(i=i.replace(`#include <aomap_fragment>`,`float ao_=`+t.fAO+`; reflectedLight.indirectDiffuse*=ao_; reflectedLight.indirectSpecular*=ao_;`)),i=i.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      ${t.fEnd||``}
      gl_FragColor.rgb=aerial(gl_FragColor.rgb,vWPos);
      ${t.fPlan||``}`),i=i.replace(`#include <tonemapping_fragment>`,R.direct?`gl_FragColor.rgb=mix(grade(gl_FragColor.rgb),gl_FragColor.rgb,uPlan);`:`gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(60.));`),t.post&&([r,i]=t.post(r,i)),n.vertexShader=r,n.fragmentShader=i,e.userData.shader=n};let n=(t.key||Math.random().toString(36))+(R.direct?`d`:`p`);return e.customProgramCacheKey=()=>n,e}function i2(e,t={}){let n=new ep({depthPacking:wt,side:2,...t});n.onBeforeCompile=t=>{Object.assign(t.uniforms,H,e.uniforms||{}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+t2+n2+(e.vHead||``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(e.vNormalD||``)+(e.vBegin||``)),e.dHead&&(t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+t2+n2+e.dHead)),e.dFrag&&(t.fragmentShader=t.fragmentShader.replace(`#include <map_fragment>`,e.dFrag))};let r=`depth`+(e.key||Math.random());return n.customProgramCacheKey=()=>r,n}function a2(){let e=new Uint8Array(262144),t=Ey(5);for(let n=0;n<4;n++){let r=new Float32Array(65536),i=1;for(let e=4;e<=128;e*=2){let n=new Float32Array(e*e).map(()=>t());for(let t=0;t<256;t++)for(let a=0;a<256;a++){let o=a/256*e,s=t/256*e,c=o|0,l=s|0,u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=n[l%e*e+c%e],p=n[l%e*e+(c+1)%e],m=n[(l+1)%e*e+c%e],h=n[(l+1)%e*e+(c+1)%e];r[t*256+a]+=i*(f+(p-f)*u+(m-f)*d+(f-p-m+h)*u*d)}i*=.52}let a=1e9,o=-1e9;for(let e of r)e<a&&(a=e),e>o&&(o=e);for(let t=0;t<65536;t++)e[t*4+n]=(r[t]-a)/(o-a)*255}let n=new hc(e,256,256,j);return n.wrapS=n.wrapT=l,n.magFilter=h,n.minFilter=_,n.generateMipmaps=!0,n.needsUpdate=!0,n}var o2=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},s2={},c2=(function(e,t,n,r){var i=new Worker(s2[t]||(s2[t]=URL.createObjectURL(new Blob([e+`;addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})`],{type:`text/javascript`}))));return i.onmessage=function(e){var t=e.data,n=t.$e$;if(n){var i=Error(n[0]);i.code=n[1],i.stack=n[2],r(i,null)}else r(null,t)},i.postMessage(n),i}),l2=Uint8Array,u2=Uint16Array,d2=Int32Array,f2=new l2([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),p2=new l2([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),m2=new l2([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),h2=function(e,t){for(var n=new u2(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new d2(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},g2=h2(f2,2),_2=g2.b,v2=g2.r;_2[28]=258,v2[258]=28;var y2=h2(p2,0),b2=y2.b;y2.r;for(var x2=new u2(32768),S2=0;S2<32768;++S2){var C2=(S2&43690)>>1|(S2&21845)<<1;C2=(C2&52428)>>2|(C2&13107)<<2,C2=(C2&61680)>>4|(C2&3855)<<4,x2[S2]=((C2&65280)>>8|(C2&255)<<8)>>1}for(var w2=(function(e,t,n){for(var r=e.length,i=0,a=new u2(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new u2(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new u2(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[x2[d]>>c]=l}else for(s=new u2(r),i=0;i<r;++i)e[i]&&(s[i]=x2[o[e[i]-1]++]>>15-e[i]);return s}),T2=new l2(288),S2=0;S2<144;++S2)T2[S2]=8;for(var S2=144;S2<256;++S2)T2[S2]=9;for(var S2=256;S2<280;++S2)T2[S2]=7;for(var S2=280;S2<288;++S2)T2[S2]=8;for(var E2=new l2(32),S2=0;S2<32;++S2)E2[S2]=5;var e4=w2(T2,9,1),t4=w2(E2,5,1),n4=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},r4=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},i4=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},a4=function(e){return(e+7)/8|0},o4=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new l2(e.subarray(t,n))},s4=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],c4=function(e,t,n){var r=Error(t||s4[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,c4),!n)throw r;return r},l4=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new l2(0):n.subarray(0,t.b||0);s&&(n=new l2(i*3));var _=function(e){var t=n.length;if(e>t){var r=new l2(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=r4(e,d,1);var v=r4(e,d+1,3);if(d+=3,!v){var y=a4(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&c4(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=e4,m=t4,h=9,g=5;else if(v==2){var S=r4(e,d,31)+257,C=r4(e,d+10,15)+4,w=S+r4(e,d+5,31)+1;d+=14;for(var T=new l2(w),E=new l2(19),D=0;D<C;++D)E[m2[D]]=r4(e,d+D*3,7);d+=C*3;for(var O=n4(E),k=(1<<O)-1,ee=w2(E,O,1),D=0;D<w;){var A=ee[r4(e,d,k)];d+=A&15;var y=A>>4;if(y<16)T[D++]=y;else{var te=0,j=0;for(y==16?(j=3+r4(e,d,3),d+=2,te=T[D-1]):y==17?(j=3+r4(e,d,7),d+=3):y==18&&(j=11+r4(e,d,127),d+=7);j--;)T[D++]=te}}var ne=T.subarray(0,S),re=T.subarray(S);h=n4(ne),g=n4(re),p=w2(ne,h,1),m=w2(re,g,1)}else c4(1);if(d>o){c&&c4(0);break}}l&&_(f+131072);for(var ie=(1<<h)-1,ae=(1<<g)-1,oe=d;;oe=d){var te=p[i4(e,d)&ie],se=te>>4;if((d+=te&15)>o){c&&c4(0);break}if(te||c4(2),se<256)n[f++]=se;else if(se==256){oe=d,p=null;break}else{var ce=se-254;if(se>264){var D=se-257,le=f2[D];ce=r4(e,d,(1<<le)-1)+_2[D],d+=le}var ue=m[i4(e,d)&ae],de=ue>>4;ue||c4(3),d+=ue&15;var re=b2[de];if(de>3){var le=p2[de];re+=i4(e,d)&(1<<le)-1,d+=le}if(d>o){c&&c4(0);break}l&&_(f+131072);var fe=f+ce;if(f<re){var pe=a-re,me=Math.min(re,fe);for(pe+f<0&&c4(3);f<me;++f)n[f]=r[pe+f]}for(;f<fe;++f)n[f]=n[f-re]}}t.l=p,t.p=oe,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?o4(n,0,f):n.subarray(0,f)},u4=new l2(0),d4=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},f4=function(e,t,n){for(var r=e(),i=e.toString(),a=i.slice(i.indexOf(`[`)+1,i.lastIndexOf(`]`)).replace(/\s+/g,``).split(`,`),o=0;o<r.length;++o){var s=r[o],c=a[o];if(typeof s==`function`){t+=`;`+c+`=`;var l=s.toString();if(s.prototype){if(l.indexOf(`[native code]`)!=-1){var u=l.indexOf(` `,8)+1;t+=l.slice(u,l.indexOf(`(`,u))}else for(var d in t+=l,s.prototype)t+=`;`+c+`.prototype.`+d+`=`+s.prototype[d].toString()}else t+=l}else n[c]=s}return t},p4=[],m4=function(e,t,n,r,i){if(!p4[r]){for(var a=``,o={},s=0;s<e.length;++s)a=f4(e[s],a,o);p4[r]={c:a,e:o}}var c=d4({},p4[r].e);return c2(p4[r].c+`;$x$=`+n.toString()+`;onmessage=function(e){for(var k in e.data)self[k]=e.data[k];`+t+`}`,r,c,i)},h4=function(){return[l2,u2,d2,f2,p2,m2,_2,b2,e4,t4,x2,s4,w2,n4,r4,i4,a4,o4,c4,l4,S4,_4,v4]},g4=function(){return[b4,x4]},_4=function(e){return postMessage(e,[e.buffer])},v4=function(e){return e&&{out:e.size&&new l2(e.size),dictionary:e.dictionary}},y4=function(e,t,n,r,i,a){var o=m4(n,`onmessage=$x$`,r,i,function(e,t){o.terminate(),a(e,t)});return o.postMessage([e,t],t.consume?[e.buffer]:[]),function(){o.terminate()}},b4=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&c4(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},x4=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function S4(e,t){return l4(e,{i:2},t&&t.out,t&&t.dictionary)}function C4(e,t){var n=b4(e),r=e.length-n-8,i=x4(e);return(r<0||i>r*1032)&&c4(6,`invalid gzip data`),l4(e.subarray(n,-8),{i:2},t&&t.out||new l2(i),t&&t.dictionary)}var w4=typeof TextDecoder<`u`&&new TextDecoder;try{w4.decode(u4,{stream:!0})}catch{}var U={},T4=`./data/`,E4=0,e3=0;async function t3(e,t,n){let r=await fetch(T4+e+`.gz?v=0797e65f`);if(!r.ok)throw Error(`Could not load `+e);let i=r.body.getReader(),a=[],o=0;for(;;){let{done:e,value:t}=await i.read();if(e)break;a.push(t),o+=t.length,e3+=t.length,n(z(e3/E4))}let s=new Uint8Array(o),c=0;for(let e of a)s.set(e,c),c+=e.length;return s[0]!==31||s[1]!==139?s.buffer.byteLength===s.length?s.buffer:s.slice().buffer:new Promise((e,t)=>function(e,t,n){return n||(n=t,t={}),typeof n!=`function`&&c4(7),y4(e,t,[h4,g4,function(){return[C4]}],function(e){return _4(C4(e.data[0],e.data[1]))},3,n)}(s,(n,r)=>n?t(n):e(r.buffer.byteLength===r.length?r.buffer:r.slice().buffer)))}var n3=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=T4+e+`?v=0797e65f`});async function r3(e){let t=await(await fetch(`./data/manifest.json?v=0797e65f`)).json();E4=Object.values(t).reduce((e,t)=>e+t,0);let[n,r,i,a,o,s,c,l,u,d,p,m,g]=await Promise.all([n3(`tex_a.webp`),n3(`tex_n.webp`),...[`world.json`,`ground.bin`,`props.bin`,`buildings.bin`,`solids.bin`,`trees.bin`,`plants.bin`,`map.bin`,`height.bin`,`light.bin`,`nav.bin`].map(n=>t3(n,t[n],e))]);U.world=JSON.parse(new TextDecoder().decode(i)),U.ground=a,U.props=o,U.build=s,U.ta=n,U.tn=r,[U.X0,U.Y0,U.X1,U.Y1]=U.world.bounds;let _=new DataView(d),v=_.getUint32(0,!0),y=_.getUint32(4,!0);U.ms=_.getFloat32(8,!0),U.mw=v,U.mh=y;let b=v*y;U.mat=new Uint8Array(d,12,b),U.veg=new Uint8Array(d,12+b,b);for(let e of[U.mat,U.veg])for(let t=v;t<b;t++)e[t]+=e[t-v];let x=v>>1,S=y>>1,C=e=>{let t=new Uint8Array(d,e,x*S);for(let e=0,n=0;e<S;e++)for(let r=0,i=0;r<x;r++,n++)i=i+t[n]&255,t[n]=i+(e?t[n-x]:0);return t},w=C(12+2*b),E=C(12+2*b+x*S);_=new DataView(m);let D=_.getUint32(0,!0),O=_.getUint32(4,!0),k=new Uint8Array(m,12),ee=new Uint8Array(b*2);for(let e=0;e<b;e++)ee[e*2]=U.mat[e],ee[e*2+1]=U.veg[e];let A=new hc(ee,v,y,oe);A.magFilter=A.minFilter=f,A.unpackAlignment=1,A.needsUpdate=!0,H.uMapN.value=A;let te=new Uint8Array(x*S*4);for(let e=0;e<S;e++)for(let t=0;t<x;t++){let n=e*x+t;te[n*4]=w[n],te[n*4+1]=E[n];let r=Math.min(D-1,t*D/x|0),i=Math.min(O-1,e*O/S|0);te[n*4+2]=k[i*D+r],te[n*4+3]=255}let ne=new hc(te,x,S,j);ne.magFilter=h,ne.minFilter=h,ne.needsUpdate=!0,H.uMapL.value=ne,H.uMapW.value.set(U.X0,U.Y0,1/(U.X1-U.X0),1/(U.Y1-U.Y0)),_=new DataView(p),U.hw=_.getUint32(0,!0),U.hh=_.getUint32(4,!0),U.hs=_.getFloat32(8,!0);let re=new Uint16Array(p,12);U.h=new Float32Array(re.length);let ae=new Uint16Array(re.length);for(let e=0;e<re.length;e++)U.h[e]=re[e]/2e3-4,ae[e]=uh.toHalfFloat(U.h[e]);let se=new hc(ae,U.hw,U.hh,ie,T);se.magFilter=se.minFilter=h,se.unpackAlignment=1,se.needsUpdate=!0,H.uHgt.value=se,_=new DataView(l);let ce=_.getUint32(0,!0);U.nSheet=_.getUint32(4,!0);let le=new Uint16Array(l.slice(8,8+ce*2)),ue=new Uint16Array(l.slice(8+ce*2,8+ce*4)),de=new Uint8Array(l,8+ce*4,ce),fe=new Uint8Array(l,8+ce*5,ce);U.trees=[];for(let e=0;e<ce;e++){let t=le[e]/20+U.X0,n=-(ue[e]/20+U.Y0);U.trees.push({x:t,z:n,y:i3(t,n),s:de[e],d:fe[e]/10,i:e})}ce=new DataView(u).getUint32(0,!0),le=new Uint16Array(u.slice(8,8+ce*2)),ue=new Uint16Array(u.slice(8+ce*2,8+ce*4)),de=new Uint8Array(u,8+ce*4,ce),fe=new Uint8Array(u,8+ce*5,ce),U.plants=[];for(let e=0;e<ce;e++){let t=le[e]/30+U.X0,n=-(ue[e]/30+U.Y0);U.plants.push({x:t,z:n,y:i3(t,n),s:de[e],d:fe[e]/50,i:e})}let pe=new Uint32Array(g,0,4),me=16,he=(e,t)=>{let n=new e(g.slice(me,me+t*e.BYTES_PER_ELEMENT));return me+=t*e.BYTES_PER_ELEMENT,n},ge=(e,t)=>{let n={n:e.length/2,x:new Float32Array(e.length/2),z:new Float32Array(e.length/2),adj:[]};for(let t=0;t<n.n;t++)n.x[t]=e[t*2],n.z[t]=-e[t*2+1],n.adj.push([]);for(let e=0;e<t.length;e+=2)n.adj[t[e]].push(t[e+1]),n.adj[t[e+1]].push(t[e]);return n},_e=he(Float32Array,pe[0]*2),ve=he(Uint16Array,pe[1]*2),ye=he(Float32Array,pe[2]*2),be=he(Uint16Array,pe[3]*2);U.walk=ge(_e,ve),U.cycle=ge(ye,be);let xe=new DataView(c).getUint32(0,!0),Se=new Uint8Array(c,4,xe);me=4+xe+(4-xe%4)%4;let Ce=new Float32Array(c.slice(me,me+xe*8));me+=xe*8;let we=new Float32Array(c.slice(me));U.solids=[];let Te=0;for(let e=0;e<xe;e++){let t=new Float32Array(Se[e]*2),n=1e9,r=-1e9,i=1e9,a=-1e9;for(let o=0;o<Se[e];o++){let e=we[Te++],s=-we[Te++];t[o*2]=e,t[o*2+1]=s,n=Math.min(n,e),r=Math.max(r,e),i=Math.min(i,s),a=Math.max(a,s)}U.solids.push({p:t,lo:Ce[e*2],hi:Ce[e*2+1],x0:n,x1:r,z0:i,z1:a})}}function i3(e,t){let n=z((e-U.X0)/U.hs-.25,0,U.hw-1.01),r=z((-t-U.Y0)/U.hs-.25,0,U.hh-1.01),i=n|0,a=r|0,o=n-i,s=r-a,c=a*U.hw+i;return(U.h[c]*(1-o)+U.h[c+1]*o)*(1-s)+(U.h[c+U.hw]*(1-o)+U.h[c+U.hw+1]*o)*s}var a3=(e,t)=>{let n=z((e-U.X0)/U.ms|0,0,U.mw-1),r=z((-t-U.Y0)/U.ms|0,0,U.mh-1);return U.mat[r*U.mw+n]};function o3(e,t){let n=a3(e,t),r=i3(e,t);return n===11?r+=.07:n===18?r-=.62:n===19&&(r-=2),r}var s3=6,c3=new Map,l3=(e,t)=>e*100003+t;function u3(){for(let e of U.solids)d3(e);for(let e of U.trees){let t=e.s===0?.3:.12+e.d*.022,n=l3(Math.floor(e.x/s3),Math.floor(e.z/s3));c3.has(n)||c3.set(n,{s:[],t:[]}),c3.get(n).t.push({x:e.x,z:e.z,r:t})}}function d3(e){for(let t=Math.floor(e.x0/s3);t<=Math.floor(e.x1/s3);t++)for(let n=Math.floor(e.z0/s3);n<=Math.floor(e.z1/s3);n++){let r=l3(t,n);c3.has(r)||c3.set(r,{s:[],t:[]}),c3.get(r).s.push(e)}}function f3(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i),l=new Float32Array(8);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([i,a],o)=>{l[o*2]=e+s*i*n-c*a*r,l[o*2+1]=t+c*i*n+s*a*r});let u=[l[0],l[2],l[4],l[6]],d=[l[1],l[3],l[5],l[7]],f={p:l,lo:a,hi:o,x0:Math.min(...u),x1:Math.max(...u),z0:Math.min(...d),z1:Math.max(...d)};return d3(f),f}function p3(e,t,n){let r=!1;for(let i=0,a=e.length,o=a-2;i<a;o=i,i+=2){let a=e[i+1],s=e[o+1];a>n!=s>n&&t<(e[o]-e[i])*(n-a)/(s-a)+e[i]&&(r=!r)}return r}function m3(e,t,n,r=.45){let i=o3(e,t),a=c3.get(l3(Math.floor(e/s3),Math.floor(t/s3)));if(a)for(let o of a.s)!o.off&&o.hi>i&&o.hi<=n+r&&e>=o.x0&&e<=o.x1&&t>=o.z0&&t<=o.z1&&p3(o.p,e,t)&&(i=o.hi);return i}var h3=[0,0,0];function g3(e,t,n,r,i=1.6,a=.45){let o=0;for(let s=0;s<2;s++){let s=Math.floor((e-n)/s3),c=Math.floor((e+n)/s3),l=Math.floor((t-n)/s3),u=Math.floor((t+n)/s3);for(let d=s;d<=c;d++)for(let s=l;s<=u;s++){let c=c3.get(l3(d,s));if(c){for(let r of c.t){let i=e-r.x,a=t-r.z,s=Math.hypot(i,a),c=n+r.r;s<c&&s>1e-4&&(e=r.x+i/s*c,t=r.z+a/s*c,o=1)}for(let s of c.s){if(s.off||s.hi<=r+a||s.lo>=r+i||e+n<s.x0||e-n>s.x1||t+n<s.z0||t-n>s.z1)continue;let c=s.p,l=p3(c,e,t),u=1e9,d=0,f=0;for(let n=0,r=c.length,i=r-2;n<r;i=n,n+=2){let r=c[n]-c[i],a=c[n+1]-c[i+1],o=z(((e-c[i])*r+(t-c[i+1])*a)/(r*r+a*a||1)),s=c[i]+r*o,l=c[i+1]+a*o,p=(e-s)**2+(t-l)**2;p<u&&(u=p,d=s,f=l)}if(u=Math.sqrt(u),!l&&u>=n||(o=1,u<1e-5))continue;let p=(l?-1:1)*n/u;e=d+(e-d)*p,t=f+(t-f)*p}}}}return h3[0]=e,h3[1]=t,h3[2]=o,h3}function _3(e,t,n){let r=c3.get(l3(Math.floor(e/s3),Math.floor(n/s3)));if(!r)return!1;for(let i of r.s)if(!i.off&&t<i.hi&&t>i.lo&&e>=i.x0&&e<=i.x1&&n>=i.z0&&n<=i.z1&&p3(i.p,e,n))return!0;return!1}function v3(e,t,n){let r=Math.floor((e-n)/s3),i=Math.floor((e+n)/s3),a=Math.floor((t-n)/s3),o=Math.floor((t+n)/s3),s=null,c=n;for(let n=r;n<=i;n++)for(let r=a;r<=o;r++){let i=c3.get(l3(n,r));if(i)for(let n of i.t){let r=Math.hypot(n.x-e,n.z-t);r<c&&(c=r,s=n)}}return s}var W={mx:0,my:0,run:!1,jump:!1,jumpHit:!1,use:!1,alt:!1,bell:!1,up:0,dx:0,dy:0,zoom:0,key:new Set,hit:new Set,touch:!1,any:0,click:!1,down:!1,cx:0,cy:0,joy:{x:0,y:0,on:!1}},y3=[];function b3(){let e=W.key,t=(...t)=>+!!t.some(t=>e.has(t)),n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`);W.run=!!t(`ShiftLeft`,`ShiftRight`),W.jump=!!t(`Space`)||!!W.tJump,W.up=t(`KeyR`)-t(`KeyF`),W.jumpHit=W.hit.has(`Space`)||!!W.tJumpHit,W.use=W.hit.has(`KeyE`)||W.hit.has(`Enter`)||!!W.tUse,W.bell=W.hit.has(`KeyB`)||!!W.tBell,W.tUse=W.tJumpHit=W.tBell=!1,W.joy.on&&(n=W.joy.x,r=-W.joy.y,Math.hypot(n,r)>.93&&(W.run=!0));let i=navigator.getGamepads?.()[0];if(i){let e=e=>Math.abs(e)<.14?0:e,t=e(i.axes[0]||0),a=e(i.axes[1]||0);(t||a)&&(n=t,r=-a),W.dx+=e(i.axes[2]||0)*16,W.dy+=e(i.axes[3]||0)*11;let o=i.buttons.map(e=>e.pressed),s=e=>o[e]&&!y3[e];o[0]&&(W.jump=!0),s(0)&&(W.jumpHit=!0),(s(2)||s(3))&&(W.use=!0),s(1)&&W.hit.add(`Escape`),s(5)&&(W.bell=!0),(o[7]||o[10])&&(W.run=!0),s(8)&&W.hit.add(`KeyM`),s(9)&&W.hit.add(`Tab`),o.forEach((e,t)=>y3[t]=e)}let a=Math.hypot(n,r);a>1&&(n/=a,r/=a),W.mx=n,W.my=r}var x3=(e,t=document)=>t.querySelector(e),S3=()=>x3(`#ui`),G=(e,t)=>R.lang===`tr`?t:e,C3=e=>Array.isArray(e)?G(...e):e,K={open:null},w3=e=>{let t=document.createElement(`div`);return t.innerHTML=e.trim(),t.firstElementChild},T3={bike:`<circle cx="5.5" cy="16" r="4"/><circle cx="18.5" cy="16" r="4"/><path d="M5.5 16 9 8h6l3.5 8M9 8l4 8H5.5M13 16l3-8M14 5h3"/>`,flag:`<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>`,plane:`<path d="M21 4 3 11l6 3 3 7z"/><path d="M9 14 21 4"/>`,sim:`<path d="M12 3v18M3 11h18M8 20h8M12 3c2 2 2 5 0 8-2-3-2-6 0-8z"/>`,music:`<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.500" cy="16" r="2.500"/>`,board:`<path d="M3 4h18v12H3zM7 16l-2 5M17 16l2 5M7 12l3-4 3 3 2-2 2 3"/>`,water:`<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>`,jump:`<path d="M3 18c4 3 14 3 18 0M12 13V3M8 7l4-4 4 4"/>`,swing:`<path d="M4 21 7 3h10l3 18M9 3v11M15 3v11M7.500 14h9"/>`,ball:`<circle cx="12" cy="12" r="9"/><path d="m12 7 4.500 3.300-1.700 5.200H9.200L7.500 10.300z"/>`,kite:`<path d="M14 2 6 9l3 8 9-7zM9 17c-3 0-1 3-4 5M14 2 9 17M6 9l12 1"/>`,cam:`<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.600"/>`,brush:`<path d="M20 3 10 13M10 13c-4 0-3 5-7 6 5 3 10 1 10-3z"/>`,leaf:`<path d="M4 20C4 9 10 4 20 4c0 10-5 16-16 16zM4 20 14 10"/>`,basket:`<path d="M3 10h18l-2 10H5zM8 10l3-7M16 10l-3-7"/>`,valve:`<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="2"/>`,tea:`<path d="M8 4h8c0 4-2 5-2 8s2 4 2 8H8c0-4 2-5 2-8S8 8 8 4zM5 21h14"/>`,cat:`<path d="M5 20V8l4 3h6l4-3v12c-3 2-11 2-14 0zM9 14.500v.5M15 14.500v.5M11 17.500h2"/>`,paper:`<path d="M2 12 22 4l-7 16-4-6z"/>`,star:`<path d="M4 17 9 8l6 4 5-8"/><circle cx="4" cy="17" r="1.500"/><circle cx="9" cy="8" r="1.500"/><circle cx="15" cy="12" r="1.500"/><circle cx="20" cy="4" r="1.500"/>`,stork:`<path d="M4 6c3-2 5 0 5 3s2 5 6 5l5-2c0 4-4 6-8 6M4 6 1 9M12 18v4M14 17.500V22"/>`,door:`<path d="M6 21V4h12v17M3 21h18M14.500 12v1"/>`,map:`<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>`,book:`<path d="M4 4h7a1 1 0 0 1 1 1v15H4zM20 4h-7a1 1 0 0 0-1 1v15h8z"/>`,plan:`<path d="M3 3h18v18H3zM3 9h7v12M10 14h11M15 3v6h6"/>`,gear:`<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>`,up:`<path d="M12 20V5M6 11l6-6 6 6"/>`,bell:`<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>`,bench:`<path d="M3 9h18M3 13h18M5 13v6M19 13v6"/>`},E3=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${T3[e]||``}</svg>`,e6=(e,t,n=1)=>{let r=t?`#b94a48`:`#c4c1b6`;return`<svg viewBox="0 0 100 100" style="transform:rotate(${t?n*37%19-9:0}deg)"><circle cx="50" cy="50" r="47" fill="none" stroke="${r}" stroke-width="${t?2.6:1.4}" ${t?``:`stroke-dasharray="3 4"`}/>${t?`<circle cx="50" cy="50" r="41" fill="none" stroke="${r}" stroke-width="1"/><path d="M12 50h9M79 50h9" stroke="${r}" stroke-width="2"/><text x="50" y="81" text-anchor="middle" font-family="Helvetica,Arial" font-weight="700" font-size="8.500" fill="${r}">RUNWAY PARK</text><text x="50" y="24" text-anchor="middle" font-family="Helvetica,Arial" font-size="7.500" fill="${r}">BURSA</text>`:``}<g transform="translate(29 29) scale(1.75)" fill="none" stroke="${r}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round">${T3[e]}</g></svg>`},t6=(()=>{var e,t,n,r,i,a;let o={};try{o=JSON.parse(localStorage.getItem(`runwaypark`)||`{}`)}catch{}return(e=o).st||(e.st={}),(t=o).best||(t.best={}),(n=o).cats||(n.cats=[]),(r=o).doors||(r.doors=[]),(i=o).sp||(i.sp=[]),(a=o).boards||(a.boards=[]),o})(),n6=()=>{try{localStorage.setItem(`runwaypark`,JSON.stringify(t6))}catch{}};R.lang=new URLSearchParams(location.search).get(`lang`)||t6.lang||(/^tr/i.test(navigator.language||``)?`tr`:`en`),K.lang=()=>{document.documentElement.lang=R.lang,x3(`#quit`).innerHTML=G(`Leave`,`Çık`)+`<kbd>Esc</kbd>`;let e=Object.keys(t6.st).length;x3(`#btns`).innerHTML=[[`map`,`map`,`M`,G(`Map`,`Harita`)],[`book`,`pass`,`Tab`,G(`Park passport`,`Park pasaportu`)],[`sun`,`sky`,`T`,G(`Time and weather`,`Saat ve hava`)],[`plan`,`plan`,`P`,G(`Drawing / park`,`Çizim / park`)],[`cam`,`photo`,`C`,G(`Photo mode`,`Fotoğraf`)],[`gear`,`set`,`O`,G(`Settings`,`Ayarlar`)]].map(([t,n,r,i])=>`<button class="ic" data-a="${n}" title="${i}" aria-label="${i}">${E3(t)}<i>${r}</i>${n===`pass`&&e?`<em>${e}</em>`:``}</button>`).join(``);for(let e of x3(`#btns`).children)e.onclick=()=>{R.audio?.click?.(),K.h.act(e.dataset.a)}},K.hud=e=>x3(`#hud`).classList.toggle(`hide`,!e);var r6=``,i6=``;K.place=(e,t)=>{let n=e+t;n!==r6&&(r6=n,x3(`#place b`).textContent=e,x3(`#place span`).textContent=t)},K.prompt=(e,t=``)=>{let n=e?e+`|`+t:``;if(n===i6)return;i6=n;let r=x3(`#prompt`),i=x3(`#tA`);r.classList.toggle(`hide`,!e),i.classList.toggle(`hide`,!e),e&&(r.lastChild.innerHTML=e+(t?`<small>${t}</small>`:``),i.textContent=e)};var a6=``;K.task=(e,t=``)=>{let n=e===null?``:e+`|`+t;if(n===a6)return;a6=n;let r=x3(`#task`);r.classList.toggle(`hide`,!n),n&&(r.firstChild.textContent=e,r.lastChild.textContent=t)},K.toast=(e,t=2600)=>{let n=w3(`<div>${e}</div>`),r=x3(`#toast`);r.children.length>2&&r.firstChild.remove(),r.appendChild(n),setTimeout(()=>n.remove(),t)},K.cap=(e,t=``)=>{let n=x3(`#cap`);n.classList.toggle(`hide`,!e),e&&(n.innerHTML=e+(t?`<small>${t}</small>`:``))},K.bars=e=>x3(`#seq`).classList.toggle(`bars`,e),K.frame=e=>x3(`#frame`).style.opacity=+!!e,K.instr=e=>{let t=x3(`#instr`);t.classList.toggle(`hide`,!e),e&&(t.innerHTML=e.map(([e,t])=>`<div><b>${e}</b><span>${t}</span></div>`).join(``))},K.bikeBtn=(e,t=`bell`,n=null)=>{K.tb2=n;let r=x3(`#tB`);r.classList.toggle(`hide`,!e),r.innerHTML=E3(t)},K.dip=(e,t=420)=>{let n=x3(`#dip`);n.style.opacity=1,setTimeout(()=>{e(),setTimeout(()=>n.style.opacity=0,160)},t)},K.stamp=(e,t,n)=>{let r=x3(`#stampFx`);r.innerHTML=`<div class="st">${e6(e.ic,!0,3)}</div><b>${C3(e.nm)}</b><span>${G(`Passport stamp`,`Pasaport damgası`)} ${t} / ${n}</span>`,r.classList.remove(`hide`),clearTimeout(K.stT),K.stT=setTimeout(()=>r.classList.add(`hide`),2900),K.lang()};var o6=new F,s6=[];K.tags=(e,t)=>{let n=x3(`#tags`);for(;s6.length<e.length;){let e=w3(`<div class="tag"><b></b><i></i></div>`);n.appendChild(e),s6.push({e,t:``})}s6.forEach((n,r)=>{let i=e[r];if(!i){n.on!==0&&(n.e.style.opacity=0,n.on=0);return}if(o6.set(i.x,i.y,i.z).project(t),o6.z>1){n.e.style.opacity=0,n.on=0;return}let a=Math.round((o6.x*.5+.5)*innerWidth),o=Math.round((-o6.y*.5+.5)*innerHeight);n.e.style.transform=`translate(${a}px,${o}px)`,n.on!==i.o&&(n.e.style.opacity=i.o,n.on=i.o),n.t!==i.t&&(n.t=i.t,n.e.firstChild.innerHTML=i.t);let s=i.d?`tag d`:`tag`;n.e.className!==s&&(n.e.className=s)})};var c6=[];K.say=(e,t,n=3)=>{let r=c6.find(t=>t.a===e);r&&(r.e.remove(),c6.splice(c6.indexOf(r),1)),c6.length>3&&(c6[0].e.remove(),c6.shift());let i=w3(`<div class="say">${t}</div>`);x3(`#tags`).appendChild(i),c6.push({a:e,e:i,t:n})},K.updateSays=(e,t)=>{for(let n=c6.length-1;n>=0;n--){let r=c6[n];r.t-=e,r.t<=0?(r.e.remove(),c6.splice(n,1)):(o6.set(r.a.x,(r.a.y||0)+(r.a.k===`sit`?1.45:1.95*(r.a.sc||1)),r.a.z).project(t),r.e.style.opacity=o6.z>1?0:Math.min(1,r.t*3),r.e.style.transform=`translate(${(o6.x*.5+.5)*innerWidth-20|0}px,${(-o6.y*.5+.5)*innerHeight-r.e.offsetHeight-8|0}px)`)}},K.close=()=>{if(!K.open)return;let e=K.open,t=K.onClose;K.open=null,K.onClose=null,e.classList.add(`hide`),setTimeout(()=>e.remove(),240),R.freeMouse=K.fm0,t?.()},K.panel=(e,t,n=`sheet`)=>{K.close(),document.exitPointerLock?.(),K.fm0=R.freeMouse||!1,R.freeMouse=!0;let r=w3(`<div class="panel on" id="${e}"><div class="${n}" role="dialog" aria-modal="true"><button class="x" aria-label="${G(`Close`,`Kapat`)}">×</button>${t}</div></div>`);return x3(`#panels`).appendChild(r),x3(`.x`,r).onclick=()=>{R.audio?.click?.(),K.close()},r.addEventListener(`click`,e=>{e.target===r&&K.close()}),r.addEventListener(`touchmove`,e=>e.stopPropagation()),K.open=r,r};function l6(e,t,n,r,i={}){if(!e||!e.isConnected)return{};let a=Math.min(e.clientWidth/n,e.clientHeight/r),o=a,s=(e.clientWidth-n*a)/2,c=(e.clientHeight-r*a)/2,l=()=>{t.style.transform=`translate(${s}px,${c}px) scale(${a})`,i.on?.(a)},u=(e,t,n)=>{let r=z(a*e,o*.9,4);s=t-(t-s)*r/a,c=n-(n-c)*r/a,a=r,l()};e.addEventListener(`wheel`,t=>{t.preventDefault();let n=e.getBoundingClientRect();u(Math.exp(-t.deltaY*.0022),t.clientX-n.left,t.clientY-n.top)},{passive:!1});let d=new Map;e.addEventListener(`pointerdown`,e=>{d.set(e.pointerId,[e.clientX,e.clientY])}),e.addEventListener(`pointermove`,t=>{let n=d.get(t.pointerId);if(n){if(d.size===1)s+=t.clientX-n[0],c+=t.clientY-n[1],l();else{let r=[...d.entries()].find(([e])=>e!==t.pointerId)[1],i=e.getBoundingClientRect(),a=Math.hypot(n[0]-r[0],n[1]-r[1]),o=Math.hypot(t.clientX-r[0],t.clientY-r[1]);u(o/a,(t.clientX+r[0])/2-i.left,(t.clientY+r[1])/2-i.top)}d.set(t.pointerId,[t.clientX,t.clientY])}});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,e=>d.delete(e.pointerId));return l(),{center:(t,n,r)=>{a=Math.max(o,r),s=e.clientWidth/2-t*a,c=e.clientHeight/2-n*a,l()}}}var u6=2048,d6=1448,f6=e=>(e+594.5)/1189*u6,p6=e=>(e+420.5)/841*d6;K.map=(e,t,n)=>{let r=K.panel(`map`,`<div id="mapw"><div id="mapi"><img src="./boards/plan.webp?v=0797e65f" alt="${G(`Plan of Runway Park`,`Runway Park planı`)}" width="2048" height="1448">${e.map((e,t)=>`<div class="pin ${t6.st[e.id]?`k`:``}" style="left:${f6(e.x)}px;top:${p6(e.z)}px"><button data-i="${t}" aria-label="${C3(e.nm)}">${E3(e.ic)}</button></div>`).join(``)}<div id="me" style="left:${f6(t.x)}px;top:${p6(t.z)}px;transform:rotate(${180-t.yaw*57.3}deg)"></div></div></div><div id="mapf"><div><b>${G(`Choose a place`,`Bir yer seçin`)}</b><br><span>${G(`The map is the project plan at 1:1000. Red pins are already in your passport.`,`Harita, projenin 1:1000 planıdır. Kırmızı noktalar pasaportunuzda.`)}</span></div></div>`),i=l6(x3(`#mapw`),x3(`#mapi`),u6,d6,{on:e=>{for(let t of r.querySelectorAll(`.pin`))t.style.scale=z(1/e,.3,3);x3(`#me`).style.scale=z(1/e,.3,3)}});innerWidth<760&&i.center(f6(t.x),p6(t.z),.55);for(let t of r.querySelectorAll(`.pin button`))t.onclick=()=>{let r=e[t.dataset.i];R.audio?.click?.(),x3(`#mapf`).innerHTML=`<div><b>${C3(r.nm)}</b><br><span>${C3(r.ds)}</span></div><button class="go">${G(`Go there`,`Oraya git`)}</button>`,x3(`#mapf .go`).onclick=()=>{K.close(),n(r)}}},K.pass=(e,t)=>{let n=e.filter(e=>t6.st[e.id]).length,r=K.panel(`pass`,`<h2>${G(`Park passport`,`Park pasaportu`)}</h2><p>${n===e.length?G(`Every programme of the plan has been used. The park is yours.`,`Plandaki her program kullanıldı. Park sizin.`):G(`${n} of ${e.length} programmes used. Choose one to go there.`,`${e.length} programdan ${n} tanesi kullanıldı. Gitmek için birini seçin.`)}</p><div class="stamps">${e.map((e,t)=>`<button class="stamp" data-i="${t}"><div class="st">${e6(e.ic,t6.st[e.id],t+1)}</div><b>${C3(e.nm)}</b><span>${t6.best[e.id]?G(`Best`,`En iyi`)+` `+t6.best[e.id]:C3(e.ds)}</span></button>`).join(``)}</div>`);for(let n of r.querySelectorAll(`.stamp`))n.onclick=()=>{K.close(),t(e[n.dataset.i])}};var m6=(e,t,n)=>`<div class="row" data-n="${e}">${t.map(([e,t])=>`<button class="opt ${e==n?`s`:``}" data-v="${e}">${t}</button>`).join(``)}</div>`,h6=(e,t)=>e.querySelectorAll(`.row`).forEach(e=>e.querySelectorAll(`.opt`).forEach(n=>n.onclick=()=>{R.audio?.click?.(),e.querySelectorAll(`.opt`).forEach(e=>e.classList.toggle(`s`,e===n)),t(e.dataset.n,n.dataset.v)})),g6=e=>String(Math.floor(e)).padStart(2,`0`)+`:`+String(Math.floor(e%1*60)).padStart(2,`0`);K.hm=g6,K.sky=(e,t)=>{let n=K.panel(`sky`,`<h2>${G(`Time and weather`,`Saat ve hava`)}</h2><p>${G(`The sun follows its real path over Bursa, 40.2° north.`,`Güneş, Bursa’nın (40,2° kuzey) gerçek yolunu izler.`)}</p><h3>${G(`Time`,`Saat`)} <span id="hh">${g6(e.hour)}</span></h3><input id="hr" type="range" min="0" max="23.98" step="0.02" value="${e.hour}" aria-label="${G(`Time`,`Saat`)}">${m6(`speed`,[[0,G(`Hold`,`Durdur`)],[1/60,G(`Normal`,`Normal`)],[.25,G(`Fast`,`Hızlı`)],[1.2,G(`Time lapse`,`Hızlandırılmış`)]],e.speed)}<h3>${G(`Season`,`Mevsim`)}</h3>${m6(`season`,[[0,G(`Spring`,`İlkbahar`)],[1,G(`Summer`,`Yaz`)],[2,G(`Autumn`,`Sonbahar`)],[3,G(`Winter`,`Kış`)]],e.season)}<h3>${G(`Years since planting`,`Dikimden bu yana`)}</h3>${m6(`age`,[[.2,G(`1 year`,`1 yıl`)],[.45,G(`5 years`,`5 yıl`)],[.74,G(`15 years`,`15 yıl`)],[1,G(`30 years, as drawn`,`30 yıl, çizildiği gibi`)]],e.age??1)}<h3>${G(`Weather`,`Hava`)}</h3>${m6(`weather`,[[`clear`,G(`Clear`,`Açık`)],[`cloudy`,G(`Cloudy`,`Bulutlu`)],[`rain`,e.season===3?G(`Snow`,`Kar`):G(`Rain`,`Yağmur`)],[`mist`,G(`Mist`,`Sis`)],[`storm`,G(`Storm`,`Fırtına`)]],e.weather)}`);n.style.background=`rgba(36,39,36,.12)`,n.style.alignItems=`flex-end`,x3(`#hr`,n).oninput=e=>{t(`hour`,+e.target.value),x3(`#hh`,n).textContent=g6(+e.target.value)},h6(n,t)},K.set=(e,t)=>{h6(K.panel(`set`,`<h2>${G(`Settings`,`Ayarlar`)}</h2><div class="cols"><div><h3>${G(`Language`,`Dil`)}</h3>${m6(`lang`,[[`en`,`English`],[`tr`,`Türkçe`]],R.lang)}<h3>${G(`Picture`,`Görüntü`)}</h3>${m6(`tier`,[[0,G(`Low`,`Düşük`)],[1,G(`Medium`,`Orta`)],[2,G(`High`,`Yüksek`)],[3,G(`Ultra`,`Ultra`)]],Sy.tier)}<h3>${G(`Sound`,`Ses`)}</h3>${m6(`sound`,[[1,G(`On`,`Açık`)],[0,G(`Off`,`Kapalı`)]],+!!R.audio.on)}<h3>${G(`Music`,`Müzik`)}</h3>${m6(`music`,[[1,G(`On`,`Açık`)],[0,G(`Off`,`Kapalı`)]],+!!R.audio.music)}<h3>${G(`Look speed`,`Bakış hızı`)}</h3>${m6(`sens`,[[.6,G(`Slow`,`Yavaş`)],[1,G(`Normal`,`Normal`)],[1.6,G(`Fast`,`Hızlı`)]],R.sens||1)}<h3>${G(`Visitor`,`Ziyaretçi`)}</h3>${m6(`look`,[0,1,2,3,4].map(e=>[e,e+1]),e.look)}</div><div><h3>${G(`Controls`,`Kontroller`)}</h3><p class="tch">${G(`Left thumb moves, right thumb looks, two fingers zoom. The red button does what it says.`,`Sol başparmak yürütür, sağ başparmak baktırır, iki parmakla yakınlaştırın. Kırmızı düğme üzerinde yazanı yapar.`)}</p><div class="keys">${[[`W A S D`,G(`Walk or ride`,`Yürü, sür`)],[`Shift`,G(`Run, pedal harder`,`Koş, hızlı sür`)],[`Space`,G(`Jump`,`Zıpla`)],[`E`,G(`Use what the label names`,`Etikette yazanı yap`)],[`B`,G(`Bicycle bell, wave`,`Bisiklet zili, el salla`)],[`M`,G(`Plan map`,`Plan haritası`)],[`Tab`,G(`Passport`,`Pasaport`)],[`P`,G(`Turn the park into the drawing`,`Parkı çizime dönüştür`)],[`C`,G(`Photo mode`,`Fotoğraf modu`)],[`T`,G(`Time and weather`,`Saat ve hava`)],[`Wheel`,G(`Camera distance, first person`,`Kamera mesafesi, birinci şahıs`)],[`Esc`,G(`Leave an activity`,`Etkinlikten çık`)]].map(([e,t])=>`<kbd>${e}</kbd><span>${t}</span>`).join(``)}</div><div class="row" style="margin-top:12px"><button class="opt" id="tour">${G(`Play the jury tour`,`Jüri turunu başlat`)}</button></div></div></div>`),t),x3(`#tour`).onclick=()=>{K.close(),K.h.act(`tour`)}},K.info=(e,t,n,r,i)=>{let a=K.panel(`info`,`<h2>${e}</h2><p>${t}</p><dl class="dl">${n.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>${r?`<div style="margin-top:22px"><button class="go">${r}</button></div>`:``}`);x3(`.sheet`,a).style.width=`min(640px,100%)`,r&&(x3(`.go`,a).onclick=()=>{K.close(),i()})},K.board=(e,t)=>{K.close(),document.exitPointerLock?.(),K.fm0=R.freeMouse||!1,R.freeMouse=!0;let n=w3(`<div class="panel on" id="board"><div id="bw"><img alt="${t}" src="./boards/${e}.webp?v=0797e65f"></div><button class="x">×</button><div class="cap">${t}</div></div>`);x3(`#panels`).appendChild(n),K.open=n,x3(`.x`,n).onclick=K.close;let r=x3(`img`,n);r.draggable=!1,r.onload=()=>l6(x3(`#bw`),r,r.naturalWidth,r.naturalHeight)};var q={hour:10.2,speed:1/60,season:0,weather:`clear`,cloud:.3,rain:0,fog:0,snow:0,wind:.4,wet:0,pool:.75,thunder:0,flash:0,paused:!1},_6={clear:{cloud:.4,rain:0,fog:0,wind:.35},cloudy:{cloud:.72,rain:0,fog:.15,wind:.55},rain:{cloud:.98,rain:1,fog:.5,wind:.8},mist:{cloud:.5,rain:0,fog:2.6,wind:.12},storm:{cloud:1.05,rain:1.5,fog:.8,wind:1.35}},v6,y6,b6,x6,S6,C6,w6,T6,E6,eb=1e9,tb=new F,nb=new ua,rb=[8,22,-9,-22],ib=e=>new ua(e),ab=[[-18,ib(`#0c1732`),ib(`#24365c`),ib(`#000000`),ib(`#8fa6d8`),.1,.16],[-9,ib(`#101f45`),ib(`#33466f`),ib(`#2a1c1a`),ib(`#8fa6d8`),.1,.24],[-5.5,ib(`#152a55`),ib(`#6b6480`),ib(`#7a3a2c`),ib(`#8fa6d8`),.02,.34],[-2.5,ib(`#27457c`),ib(`#cf8e6c`),ib(`#d8602c`),ib(`#ff9a5c`),0,.42],[2,ib(`#47689f`),ib(`#f5a878`),ib(`#ff7a30`),ib(`#ff8a3c`),2.9,.66],[9,ib(`#4a80c0`),ib(`#f6cd9c`),ib(`#ff9a48`),ib(`#ffae62`),4.6,.82],[22,ib(`#3a82cc`),ib(`#dfe2de`),ib(`#b88a56`),ib(`#ffd9a6`),4.8,.95],[60,ib(`#2b7acb`),ib(`#c6deee`),ib(`#5a5448`),ib(`#fff4e2`),4.8,1.08]],ob=t2+`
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
}`;function sb(e,t,n){v6=e,y6=t,b6=new vm(0xffffff,4),b6.castShadow=Sy.tier>0||!0;let r=[1024,2048,4096,4096][Sy.tier];b6.shadow.mapSize.set(r,r),b6.shadow.bias=-6e-4,b6.shadow.normalBias=.035,b6.shadow.radius=2.2;let i=b6.shadow.camera;i.near=1,i.far=460,y6.add(b6,b6.target),x6=new rm(0xffffff,6715204,1),y6.add(x6),R.sun=b6,R.hemi=x6;let a={...H,uDirect:{value:+!!R.direct},uMoon:{value:new F(0,1,0)},uEnv:{value:0}},o=e=>{let t=new fc(new pf(1,32,20),new Cf({uniforms:e,side:1,depthWrite:!1,depthTest:!1,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*10.,1.); gl_Position=p.xyww; }`,fragmentShader:ob}));return t.frustumCulled=!1,t.renderOrder=-100,t};S6=o(a),y6.add(S6),R.sky=S6,C6=new fa,w6=o({...a,uEnv:{value:1},uDirect:{value:0},uPlan:{value:0}}),C6.add(w6),T6=new _g(v6)}function cb(e,t,n){let r=40.24*Math.PI/180,i=(rb[t]??8)*Math.PI/180,a=(e-13.05)*15*Math.PI/180,o=Math.asin(Math.sin(r)*Math.sin(i)+Math.cos(r)*Math.cos(i)*Math.cos(a)),s=Math.acos(z((Math.sin(i)-Math.sin(o)*Math.sin(r))/(Math.cos(o)*Math.cos(r)),-1,1));return a>0&&(s=Math.PI*2-s),n.set(Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)),o*180/Math.PI}var lb=[0,1,2,3].map(()=>new ua),ub=99,db=9;function fb(e){q.season=e,R.onSeason?.forEach(t=>t(e)),eb=1e9}function pb(e,t,n){q.paused||(q.hour=(q.hour+e*q.speed)%24);let r=_6[q.weather],i=q.season===3&&r.rain>0,a=.35;q.cloud=B(q.cloud,r.cloud,a,e),q.rain=B(q.rain,i?0:r.rain,a,e),q.snow=B(q.snow,+!!i,a,e),q.fog=B(q.fog,r.fog,a,e),q.wind=B(q.wind,r.wind,a,e),q.wet=z(q.wet+e*(q.rain>.2?.05*q.rain:-.012)),q.pool=z(q.pool+e*(q.rain>.2?.012:q.valve?.02:-4e-4),.12,1);let o=q.season;H.uSpring.value=B(H.uSpring.value,+(o===0),1.5,e),H.uAutumn.value=B(H.uAutumn.value,+(o===2),1.5,e),H.uWinter.value=B(H.uWinter.value,+(o===3),1.5,e);{let t=q.age??1,n=t-H.uAge.value;H.uAge.value=Math.abs(n)<.002?t:H.uAge.value+Math.sign(n)*Math.min(Math.abs(n),e*.22)}q.lay=z((q.lay||0)+e*(q.snow>.3?.07:-.006)),H.uSnow.value=q.lay*+(o===3);let s=cb(q.hour,q.season,H.uSunDir.value),c=H.uSunDir.value;q.el=s;let l=0;for(;l<ab.length-2&&s>ab[l+1][0];)l++;let u=ab[l],d=ab[l+1],f=z((s-u[0])/(d[0]-u[0]));for(let e=0;e<4;e++)lb[e].copy(u[e+1]).lerp(d[e+1],f);let p=Cy(u[5],d[5],f),m=Cy(u[6],d[6],f),h=z(q.cloud),g=lb[1].r*.3+lb[1].g*.5+lb[1].b*.2,_=wy(.45,1,h);nb.setRGB(g*.62,g*.68,g*.75),lb[0].lerp(nb,_*.92),nb.setRGB(g*.86,g*.9,g*.94),lb[1].lerp(nb,_*.85),lb[2].multiplyScalar(1-_*.9),p*=1-_*.9,m*=1-_*.12,q.weather===`storm`&&Math.random()<e*.12&&(q.flash=1,R.audio?.thunder()),q.flash=Math.max(0,q.flash-e*3.2);let v=q.flash*q.flash*1.6*(Math.sin(H.uTime.value*60)>-.4?1:.3);v>.01&&(lb[1].addScalar(v*.35),m+=v),lb[0].multiplyScalar(1+.25*wy(0,14,s)),lb[1].multiplyScalar(1+.32*wy(0,14,s)),H.uZen.value.set(lb[0].r,lb[0].g,lb[0].b),H.uHor.value.set(lb[1].r,lb[1].g,lb[1].b),H.uGlow.value.set(lb[2].r,lb[2].g,lb[2].b),H.uSunCol.value.set(lb[3].r*p,lb[3].g*p,lb[3].b*p).multiplyScalar(1);let y=wy(1,-7,s);H.uNight.value=y,R.night=y,H.uCloud.value=h,H.uCS.value=wy(3,14,s)*(1-_*.6),H.uWet.value=q.wet,H.uRain.value=q.rain,H.uWind.value=q.wind,H.uPool.value=q.pool,H.uFogD.value=(42e-5+.00125*q.fog+35e-5*wy(12,-2,s))*(1-.55*wy(20,120,n)),H.uSat.value=1.07-_*.16,H.uExpo.value=Cy(1.3,2.1,y)*(R.expo||1)*(1+_*.12)*(1+.22*wy(14,3,s)*(1-y));let b=tb.copy(c);s<-3?(b.set(-c.x*.6+.2,.75,-c.z*.6+.1).normalize(),b6.color.setRGB(.55,.66,1),b6.intensity=+wy(-3,-9,s)*(1-h*.7)):(b6.color.copy(lb[3]),b6.intensity=p*wy(-1,2.5,s)),S6.material.uniforms.uMoon.value.set(.35,.62,.62).normalize(),x6.color.copy(lb[0]).lerp(lb[1],.55),x6.groundColor.setRGB(.16,.18,.09).multiplyScalar(.4+1.2*z(s/30)),x6.intensity=R.envMap?m*.55:m*2.1;let x=(R.shadowR||[32,42,62,72][Sy.tier])*(1+z(n/26,0,6)),S=b6.shadow.camera;Math.abs(S.right-x)>x*.08&&(S.left=S.bottom=-x,S.right=S.top=x,S.updateProjectionMatrix(),b6.shadow.normalBias=.02+x*9e-4);let C=2*S.right/b6.shadow.mapSize.x;b.y<.09&&(b.y=.09,b.normalize()),b6.target.position.copy(t),b6.position.copy(t).addScaledVector(b,230),b6.target.updateMatrixWorld(),b6.updateMatrixWorld();let w=new ei().lookAt(b6.position,t,b6.up),T=w.clone().invert(),E=t.clone().applyMatrix4(T);if(E.x=Math.round(E.x/C)*C,E.y=Math.round(E.y/C)*C,E.applyMatrix4(w),b6.target.position.copy(E),b6.position.copy(E).addScaledVector(b,230),eb+=e,q.dirty||Math.abs(s-ub)>5&&eb>.12||Math.abs(s-ub)>1.6&&eb>(Sy.tier>1?2:6)||Math.abs(h-db)>.12&&eb>1.2||eb>1e8){q.dirty=!1,ub=s,db=h,eb=0;let e=T6.fromScene(C6,0,.1,100);E6?.dispose(),E6=e,y6.environment=e.texture,R.envMap=e.texture}y6.environmentIntensity=H.uEnvI.value=Cy(.62,2.1,y)*(1+_*.25)}var mb=class{constructor(e){this.r=e,this.q=new fc(new df(2,2)),this.q.frustumCulled=!1,this.sc=new fa,this.sc.add(this.q),this.cam=new dm,this.lv=Sy.tier>1?5:4;let t=(e,t)=>new Cf({uniforms:e,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1});this.dn=t({t:{value:null},px:{value:new P},first:{value:0}},`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(24.)); return c; } void main(){ vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625; if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.1,2.6,l); } gl_FragColor=vec4(c,1.); }`),this.up=t({t:{value:null},px:{value:new P},k:{value:1}},`uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) c+=texture2D(t,vUv+vec2(i,j)*px).rgb*float((2-abs(i))*(2-abs(j))); gl_FragColor=vec4(c/16.*k,1.); }`),this.up.blending=2,this.up.transparent=!0,this.ao=t({d:{value:null},px:{value:new P},P:{value:new ei},iP:{value:new ei}},`uniform sampler2D d; uniform vec2 px; uniform mat4 P,iP; vec3 vp(vec2 u){ float z=texture2D(d,u).r; vec4 p=iP*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
      void main(){ float z=texture2D(d,vUv).r; if(z>.99999){ gl_FragColor=vec4(1.); return; } vec3 p=vp(vUv); vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,e=p-vp(vUv-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e)); float R=.9; float rs=R*P[1][1]/-p.z*.5; float an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float o=0.; 
      for(int i=0;i<9;i++){ float t=(float(i)+.5)/9.; float g=an+float(i)*2.39996; vec2 u=vUv+vec2(cos(g),sin(g))*rs*t*vec2(px.x/px.y,1.); vec3 q=vp(u)-p; float l=length(q); o+=max(dot(q/max(l,1e-4),n)-.12,0.)*smoothstep(R*1.6,R*.3,l); } o=1.-clamp(o/9.*2.1,0.,1.); gl_FragColor=vec4(vec3(mix(o,1.,smoothstep(60.,130.,-p.z))),1.); }`),this.bl=t({t:{value:null},d:{value:null},px:{value:new P}},`uniform sampler2D t,d; uniform vec2 px; void main(){ float z=texture2D(d,vUv).r; float s=0.,w=0.; for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){ vec2 u=vUv+(vec2(i,j)+.5)*px; float k=exp(-abs(texture2D(d,u).r-z)*9000.); s+=texture2D(t,u).r*k; w+=k; } gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.); }`),this.fin=t({...H,t:{value:null},b:{value:null},ao:{value:null},useAO:{value:0},asp:{value:1},vig:{value:.26},dip:{value:0},uw:{value:0},px:{value:new P}},t2+`uniform sampler2D t,b,ao; uniform float useAO,asp,vig,dip,uw; uniform vec2 px; void main(){ vec2 u=vUv; vec4 s=texture2D(t,u); vec3 c=s.rgb; vec3 n=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25; c=max(c+clamp(c-n,-.25,.25)*.28*(1.-uPlan),0.); if(useAO>.5){ float a=texture2D(ao,u).r; c*=mix(vec3(1.),vec3(mix(.16,1.,a),mix(.18,1.,a),mix(.24,1.,a)),1.-uPlan); }
      c+=texture2D(b,u).rgb*(.055+.075*uNight)*(1.-uPlan); vec2 q=(vUv-.5)*vec2(min(asp,1.4),1.); float vg=1.-vig*dot(q,q)*1.5*(1.-uPlan); vec3 g=grade(c*vg); 
      float l=dot(g,vec3(.3,.6,.1)); g=mix(g,g*mix(vec3(.94,.99,1.05),vec3(1.035,1.0,.955),smoothstep(.12,.75,l)),.75); g=mix(g,c,uPlan); g+=(hash1(vUv*913.+fract(uTime))-.5)*.030*sqrt(max(g,vec3(.0004)))*(1.-uPlan)*.6; g*=1.-dip; gl_FragColor=vec4(g,1.);
      #include <colorspace_fragment>
      }`),this.size(1,1)}size(e,t){this.w=e,this.h=t,[this.rt,this.a1,this.a2,...this.ch||[]].forEach(e=>e?.dispose());let n={type:T,depthBuffer:!1};if(this.rt=new wr(e,t,{type:T,samples:Sy.tier>1?4:2}),this.useAO=Sy.tier>1,this.useAO){this.rt.depthTexture=new vl(e,t,C);let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.a1=new wr(n,r,{depthBuffer:!1}),this.a2=new wr(n,r,{depthBuffer:!1})}this.ch=[];let r=e,i=t;for(let e=0;e<this.lv;e++)r=Math.max(1,r>>1),i=Math.max(1,i>>1),this.ch.push(new wr(r,i,n))}pass(e,t,n=!0){this.q.material=e,this.r.setRenderTarget(t),this.r.autoClear=n,this.r.render(this.sc,this.cam)}render(e,t,n=null){let r=this.r;r.setRenderTarget(this.rt),r.autoClear=!0,r.render(e,t);let i=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1,this.useAO&&H.uPlan.value<.9&&(this.ao.uniforms.d.value=this.rt.depthTexture,this.ao.uniforms.px.value.set(1/this.w,1/this.h),this.ao.uniforms.P.value.copy(t.projectionMatrix),this.ao.uniforms.iP.value.copy(t.projectionMatrixInverse),this.pass(this.ao,this.a1),this.bl.uniforms.t.value=this.a1.texture,this.bl.uniforms.d.value=this.rt.depthTexture,this.bl.uniforms.px.value.set(2/this.w,2/this.h),this.pass(this.bl,this.a2));let a=this.rt;this.ch.forEach((e,t)=>{let n=this.dn.uniforms;n.t.value=a.texture,n.px.value.set(1/a.width,1/a.height),n.first.value=+(t===0),this.pass(this.dn,e),a=e});for(let e=this.ch.length-1;e>0;e--){let t=this.up.uniforms;t.t.value=this.ch[e].texture,t.px.value.set(1/this.ch[e].width,1/this.ch[e].height),t.k.value=.9,this.pass(this.up,this.ch[e-1],!1)}let o=this.fin.uniforms;o.t.value=this.rt.texture,o.b.value=this.ch[0].texture,o.ao.value=this.a2?.texture||null,o.useAO.value=+!!this.useAO,o.asp.value=this.w/this.h,o.px.value.set(1/this.w,1/this.h),this.pass(this.fin,n),r.autoClear=!0,r.shadowMap.autoUpdate=i,r.setRenderTarget(null)}},hb={},gb=e=>{let t=new ua(e);return[t.r,t.g,t.b]},_b=[[`#b3b0a4`],[`#80953f`,`#8a9646`,`#7c8a45`,`#7a8252`],[`#86944c`,`#9d9852`,`#94884c`,`#8c8258`],[`#87865f`,`#8d7c78`,`#87755c`,`#82775c`],[`#a39a5c`,`#b8a565`,`#a98f55`,`#97885e`],[`#90a04c`,`#a5a154`,`#a08c4a`,`#8f8656`],[`#5c7d38`,`#66803a`,`#73753a`,`#6e7148`],[`#6f8b44`,`#7d8f45`,`#94834a`,`#97895c`],[`#d3c4a4`],[`#cdb393`],[`#cfcabc`],[`#a67d57`],[`#9a9b95`],[`#636564`],[`#757674`],[`#a8463f`],[`#4d7fa6`],[`#eeece2`],[`#5a6a58`],[`#5a6a5a`],[`#dcc79c`],[`#7f8a4a`,`#928b4c`,`#957c45`,`#83794f`],[`#d8b85a`],[`#b9b7ad`],[`#7f9257`,`#90945a`,`#90855a`,`#847f60`]],vb=[0,1,2,3].map(e=>_b.map(t=>gb(t[e]||t[0]))),yb={value:_b.map((e,t)=>new F(...vb[0][t]))};hb.uCol=yb;var bb=[[7,3,.95,.6],[0,2.1,.95,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.6,.97,1],[1,2.2,.97,1],[2,1.7,.95,.8],[3,2,.86,.8],[4,2.6,.74,.6],[5,2.4,.72,.9],[6,8,.9,.8],[7,2,.93,.8],[7,2.6,.92,.7],[7,1.6,.88,.45],[7,1.6,.88,.45],[7,2,.7,.3],[2,2,.9,.8],[2,3,.9,.8],[8,2.4,.97,.8],[9,2.4,.97,1],[4,.8,.8,.8],[11,3,.85,.6],[1,2.4,.97,1]];function xb(e){let t=e.height/512,n=document.createElement(`canvas`);n.width=512,n.height=512;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=new Uint8Array(1048576*t);for(let n=0;n<t;n++)r.drawImage(e,0,-n*512),i.set(r.getImageData(0,0,512,512).data,n*512*512*4);let a=new Tr(i,512,512,t);return a.format=j,a.wrapS=a.wrapT=l,a.magFilter=h,a.minFilter=_,a.generateMipmaps=!0,a.anisotropy=[2,4,8,16][Sy.tier],a.needsUpdate=!0,a}var Sb={uTA:{value:null},uTN:{value:null}},Cb=`precision highp sampler2DArray; uniform sampler2DArray uTA,uTN;`,wb=[[.112,.146,.036],[.14,.128,.045],[.375,.33,.235],[.6,.435,.28],[.68,.65,.56],[.29,.14,.058],[.38,.385,.355],[.15,.157,.148],[.77,.605,.356],[.147,.108,.038],[.37,.186,.082],[.79,.77,.71]];function Tb(e){Sb.uTA.value=xb(U.ta),Sb.uTN.value=xb(U.tn);let t=new DataView(U.ground),n=t.getUint32(0,!0),r=12,i=new Uint8Array(U.ground),a=e=>{let t=new(e>196605?Uint32Array:Uint16Array)(e);for(let n=0;n<e;n++)t[n]=i[r+n]|i[r+e+n]<<8;return r+=e*2,t},o=e=>{let t=new Uint16Array(e),n=0;for(let a=0;a<e;a++){let o=i[r+a]|i[r+e+a]<<8;t[a]=n=n+(o>>1^-(o&1))&65535}return r+=e*2,t},s={...Sb,uCol:yb,uPar:{value:bb.map(e=>new Sr(...e))},uMean:{value:wb.map(e=>new F(...e))}},c=r2(new Tf({side:0}),{key:`ground`,uniforms:s,vHead:`attribute vec4 aM; attribute float aA; flat varying float vM; varying vec3 vPlan; flat varying float vA;`,vBegin:`vM=aM.x; vPlan=pow(aM.yzw/255.,vec3(2.2)); vA=aA/57.29578;`,vNormal:`objectNormal=vec3(0.,1.,0.);`,fHead:`precision highp sampler2DArray; uniform sampler2DArray uTA,uTN;flat varying float vM; varying vec3 vPlan; flat varying float vA; uniform vec3 uCol[25]; uniform vec4 uPar[25]; uniform vec3 uMean[12]; float steep; vec3 gN; float gR,gAO,gLamp; float gPud;
    vec3 gnd(int m,vec2 w){ vec4 p=uPar[m]; float a=m==11||m==9||m==10?vA:0.; float ca=cos(a),sa=sin(a); vec2 q=vec2(w.x,-w.y); q=mat2(ca,-sa,sa,ca)*q; vec2 uv=q/p.y; int L=int(p.x); vec3 t=texture(uTA,vec3(uv,p.x)).rgb; t*=t; vec3 nn=texture(uTN,vec3(uv,p.x)).rgb; float hh=nn.z;
      vec3 c=uCol[m]*mix(vec3(1.),t/uMean[L],m==0||m==14?.30:m==12||m==13||m==15||m==16?.45:.92);
      vec4 nz=texture2D(uNoise,w*.0047); vec4 n2=texture2D(uNoise,w*.031);
      bool veg=(m>=1&&m<=7)||m==21||m==24;
      if(veg){ ${Sy.tier?`vec3 t2=texture(uTA,vec3(uv*.19+.37,p.x)).rgb; c*=mix(vec3(1.),t2*t2/uMean[L],.35);`:``} float dr=smoothstep(.35,.8,nz.r*.65+n2.g*.35); c*=mix(vec3(.80,.90,.78),vec3(1.22,1.12,.98),dr); if(m==1) c*=.94+.12*step(.5,fract(w.x*.0625+w.y*.004))*(1.-smoothstep(200.,600.,distance(w,uCam.xz))); }
      else { c*=.88+.24*nz.g; c*=.93+.14*n2.r; if(m==12){ float st=smoothstep(.45,.9,texture2D(uNoise,vec2(w.x*.006,w.y*.05)).r); c*=1.-.16*st; float tuft=smoothstep(.68,.86,n2.b*.6+nz.b*.5); c=mix(c,vec3(.10,.13,.045),tuft*.30); } if(m==15) c=mix(c,vec3(.36,.10,.085),.25); }
      gN=vec3((nn.xy*2.-1.)*p.w,1.); gN.xy=mat2(ca,sa,-sa,ca)*gN.xy; gR=p.z; 
      float hd=(m>=8&&m<=17)||m==22||m==23?1.:0.; gPud=0.; if(uWet>.01){ float pd=smoothstep(.56,.66,texture2D(uNoise,w*.045).g*.6+texture2D(uNoise,w*.011).b*.5-hh*.05); gPud=hd*pd*smoothstep(.25,.9,uWet)*(m==8||m==11?.35:1.); c*=mix(1.,hd>.5?.58:.78,uWet); gR=mix(gR,hd>.5?.42:.85,uWet); gR=mix(gR,.03,gPud); gN.xy*=1.-gPud; c*=1.-.35*gPud; if(uRain>.05&&gPud>.1){ vec2 g=w*5.; vec2 id=floor(g); float r=hash1(id); float ph=fract(uTime*1.5+r); vec2 f=fract(g)-.5; float dd=length(f); gN.xy+=normalize(f+.001)*sin((dd-ph*.5)*50.)*smoothstep(.08,.0,abs(dd-ph*.5))*(1.-ph)*.5*gPud; } }
      if(uSnow>.01){ float sn=smoothstep(.75,.25,texture2D(uNoise,w*.06).r*.6+hh*.25+(1.-uSnow)*.7)*(hd>.5?.55:1.); c=mix(c,vec3(.86,.90,.96),sn*uSnow); gR=mix(gR,.7,sn); }
      return c; }`,fColor:`int mi=int(vM+.5); vec2 wxz=vWPos.xz; vec3 gg=normalize(cross(dFdx(vWPos),dFdy(vWPos))); steep=smoothstep(.75,.45,abs(gg.y)); if(steep>.02&&distance(vWPos,uCam)<160.){ vec2 sw=abs(gg.x)>abs(gg.z)?vec2(vWPos.z,vWPos.y):vec2(vWPos.x,vWPos.y); vec2 cu=sw/vec2(1.2,.34); cu.x+=.5*mod(floor(cu.y),2.); vec2 cf=fract(cu); float jt=smoothstep(.0,.035,cf.x)*smoothstep(1.,.965,cf.x)*smoothstep(0.,.09,cf.y)*smoothstep(1.,.91,cf.y); vec3 st=vec3(.42,.39,.33)*(.78+.44*hash1(floor(cu)))*(.8+.4*texture2D(uNoise,sw*.35).r)*mix(.45,1.,jt); float wl=smoothstep(.22,-.35,vWPos.y-texture2D(uHgt,mapUV(wxz)).r+.42-.46*uPool); st=mix(st,st*vec3(.40,.46,.30),wl*.8); diffuseColor.rgb=mix(gnd(mi,wxz),st,steep); } else diffuseColor.rgb=gnd(mi,wxz); vec4 lm=texture2D(uMapL,mapUV(wxz)); float dc=distance(vWPos,uCam); float far=smoothstep(30.,70.,dc); gAO=1.-lm.r*mix(.34,.62,far)-lm.g*.42; gLamp=lm.b;
      if(dc<4.) diffuseColor.rgb*=1.; `,fNormal:`vec3 wn=inverseTransformDirection(normal,viewMatrix); float nf=1.-smoothstep(30.,110.,distance(vWPos,uCam)); if(wn.y>.5){ normal=normalize((viewMatrix*vec4(normalize(wn+vec3(gN.x,0.,-gN.y)*nf*vec3(1.,1.,1.)),0.)).xyz); }`,fRough:`roughnessFactor=mix(gR,.85,steep);`,fAO:`clamp(gAO,.2,1.)`,sunMul:`mix(1.,1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.72,smoothstep(38.,66.,distance(vWPos.xz,uCam.xz)))`,fEmis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.28)*gLamp*gLamp*uNight*2.6;`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vPlan,uPlan);`});hb.mat=c;let l=new ra,u=[],d=[],f=[],p=0;for(let e=0;e<n;e++){let e=t.getInt32(r,!0),n=t.getInt32(r+4,!0),s=t.getUint32(r+8,!0),m=t.getUint32(r+12,!0),h=t.getUint32(r+16,!0),g=t.getUint32(r+20,!0);r+=24;let _=o(s),v=o(s),y=o(s),b=new Float32Array(s*3),x=new Uint8Array(s*4),S=new Uint8Array(s),C=U.X0+e*64,w=U.Y0+n*64;for(let e=0;e<s;e++)b[e*3]=C+_[e]/500,b[e*3+1]=y[e]/500-8,b[e*3+2]=-(w+v[e]/500);for(let e=0;e<4;e++){let t=0;for(let n=0;n<s;n++)x[n*4+e]=t=t+i[r++]&255}for(let e=0,t=0;e<s;e++)S[e]=t=t+i[r++]&255;let T=a(m*3);for(let e=0,t=0;e<T.length;e++){let n=T[e];T[e]=t-n,n||t++}let E=new ls;E.setAttribute(`position`,new bo(b,3)),E.setAttribute(`aM`,new bo(x,4)),E.setAttribute(`aA`,new bo(S,1));let D=new Float32Array(s*3);for(let e=0;e<s;e++){let t=b[e*3],n=b[e*3+2],r=i3(t+.8,n)-i3(t-.8,n),i=i3(t,n+.8)-i3(t,n-.8),a=Math.hypot(r/1.6,1,i/1.6);D[e*3]=-r/1.6/a,D[e*3+1]=1/a,D[e*3+2]=-i/1.6/a}E.setAttribute(`normal`,new bo(D,3)),E.setIndex(new bo(T,1)),E.computeBoundingSphere();let O=new fc(E,c);O.receiveShadow=!0,O.matrixAutoUpdate=!1,l.add(O);let k=o(h),ee=o(h),A=a(h),te=o(g);for(let e=0;e<h;e++){let t=C+k[e]/1e3,n=-(w+ee[e]/1e3);u.push(t,i3(t,n),n),f.push(+(A[e]===19))}for(let e of te)d.push(e+p);p+=h}e.add(l),hb.group=l,U.ground=null;let m=new ls;m.setAttribute(`position`,new I(u,3)),m.setAttribute(`aK`,new I(f,1)),m.setIndex(d),m.computeBoundingSphere(),hb.water=r2(new Tf({color:2902594,roughness:.06,metalness:0,transparent:!0}),{key:`water`,vHead:`attribute float aK; varying float vK;`,vBegin:`vK=aK; transformed.y+=mix(-.60+.46*uPool,-1.35,aK);`,vNormal:`objectNormal=vec3(0.,1.,0.);`,fHead:`varying float vK; vec3 wN(vec2 p,float k){ vec2 a=texture2D(uNoise,p*.11+uTime*uWindDir*.012).rg-.5,b=texture2D(uNoise,p*.27-uTime*uWindDir.yx*.017+.4).gb-.5,c=texture2D(uNoise,p*.9+uTime*.03*uWindDir).br-.5; vec2 n=(a*.6+b*.45+c*.25)*(.12+.22*uWind)*k; return vec3(n.x,1.,n.y); }`,fColor:`float dc=distance(vWPos,uCam); diffuseColor.rgb=mix(mix(vec3(.030,.060,.045),vec3(.075,.105,.070),uPool*.4),vec3(.035,.085,.080),vK); `,fNormal:`vec3 wn2=wN(vWPos.xz+vec2(0.,uTime*.55)*vK,1.-smoothstep(60.,300.,distance(vWPos,uCam))*.8); if(uRain>.03){ for(int i=0;i<2;i++){ vec2 g=vWPos.xz*(3.+float(i)*2.3)+float(i)*7.; vec2 id=floor(g); float r=hash1(id); float ph=fract(uTime*(1.1+r*.5)+r*7.); vec2 f=fract(g)-.5-(vec2(hash1(id+1.3),hash1(id+4.1))-.5)*.5; float dd=length(f); wn2.xz+=normalize(f+.0001)*sin((dd-ph*.45)*46.)*smoothstep(.09,.0,abs(dd-ph*.45))*(1.-ph)*.8*min(uRain,1.); } }
      vec2 fr=vWPos.xz-uFoot.xy; float fd=length(fr); wn2.xz+=normalize(fr+.0001)*sin(fd*9.-uTime*11.)*exp(-fd*.9)*uFoot.z*.55; normal=normalize((viewMatrix*vec4(normalize(wn2),0.)).xyz);`,fEnd:`vec3 V=normalize(uCam-vWPos); vec3 Nw=normalize(wn2); float fz=.03+.97*pow(1.-max(dot(V,Nw),0.),5.); vec3 rd=reflect(-V,Nw); rd.y=abs(rd.y); vec3 sk=skyCol(rd); float tr=smoothstep(.34,.06,rd.y+(texture2D(uNoise,vWPos.xz*.012+rd.xz*.12).r-.5)*.34); sk=mix(sk,uHor*vec3(.13,.19,.10)+uSunCol*.012,tr*.72*(1.-.5*uCloud)); float sp=pow(max(dot(rd,uSunDir),0.),900.)*14.+pow(max(dot(rd,uSunDir),0.),90.)*.35; float sh=cloudShadow(vWPos); vec3 lp=vec3(1.,.6,.25)*texture2D(uMapL,mapUV(vWPos.xz+Nw.xz*14.)).b*uNight*.9; vec3 body=diffuseColor.rgb*(uHor*.9+uSunCol*.22*sh); gl_FragColor.rgb=mix(body,sk,fz)+uSunCol*sp*sh*.6+lp*fz*4.; gl_FragColor.a=mix(mix(.80,.93,vK),1.,fz);`,fPlan:`gl_FragColor=mix(gl_FragColor,vec4(mix(vec3(.407,.604,.625),vec3(.45,.61,.6),vK),1.),uPlan);`});let h=new fc(m,hb.water);h.renderOrder=2,h.receiveShadow=!0,e.add(h),hb.waterMesh=h;let g=[],_=[],v=0;for(let[e,t,n,r]of U.world.dashes){let i=Math.hypot(n-e,r-t),a=-(r-t)/i*.06,o=(n-e)/i*.06;for(let[i,s]of[[e+a,t+o],[n+a,r+o],[n-a,r-o],[e-a,t-o]])g.push(i,i3(i,-s)+.012,-s);_.push(v,v+2,v+1,v,v+3,v+2),v+=4}let y=new ls;y.setAttribute(`position`,new I(g,3)),y.setAttribute(`normal`,new I(new Float32Array(g.length).map((e,t)=>+(t%3==1)),3)),y.setIndex(_);let b=new fc(y,r2(new Ef({color:0xe9e6da,side:2,polygonOffset:!0,polygonOffsetFactor:-2}),{key:`dash`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.99,.93),uPlan);`}));b.receiveShadow=!0,e.add(b),e8(e),(R.onSeason||(R.onSeason=[])).push(e=>{hb.season=e})}function Eb(e){let t=hb.season||0,n=1-Math.exp(-e*1.2);for(let e=0;e<25;e++){let r=vb[t][e],i=yb.value[e];i.x+=(r[0]-i.x)*n,i.y+=(r[1]-i.y)*n,i.z+=(r[2]-i.z)*n}}function e8(e){let t=new ls,n=[],r=[];Ey(9);let i=(e,t)=>{let n=0,r=t,i=1;for(let t=0;t<6;t++)n+=i*(1-Math.abs(Math.sin(e*r+t*1.7+Math.sin(e*r*.43+t)*1.3))),r*=2.03,i*=.5;return n/2};for(let e=0;e<=260;e++)for(let t=0;t<=26;t++){let r=e/260*Math.PI*2,a=t/26,o=Cy(5200,14500,a),s=Math.sin(r)*o,c=Math.cos(r)*o,l=r>Math.PI?r-Math.PI*2:r,u=Math.exp(-(((l+.12)/.62)**2)),d=.5+.5*Math.sin(r*3+1),f=Math.sin(Math.min(1,a*1.25)*Math.PI/2)**1.7,p=i(r*5.2+a*.35,1)*.62+i(r*13+a*1.2,1.3)*.3+i(r*31-a*2.4,1.7)*.14,m=-40+f*(u*(1900+720*p)*(.72+.28*Math.cos((l+.12)*1.7))+(120+330*d*p))+(i(r*40+a*9,1)-.5)*90*f*u;n.push(s,m,c)}for(let e=0;e<260;e++)for(let t=0;t<26;t++){let n=e*27+t;r.push(n,n+1,n+26+1,n+1,n+26+2,n+26+1)}t.setAttribute(`position`,new I(n,3)),t.setIndex(r),t.computeVertexNormals();let a=new fc(t,r2(new Ef({side:2}),{key:`far`,fHead:`float gH;`,fColor:`gH=vWPos.y; float n=texture2D(uNoise,vWPos.xz*.00031).r*.6+texture2D(uNoise,vWPos.xz*.0013).g*.4; vec3 fo=mix(vec3(.050,.085,.032),vec3(.10,.125,.05),n); fo=mix(fo,vec3(.17,.10,.035),uAutumn*.5*n); vec3 rk=vec3(.27,.25,.22)*(.7+.6*n); vec3 c=mix(fo,rk,smoothstep(1150.,1750.,gH+n*420.)); float sl=mix(2050.,900.,uWinter)-uSpring*320.+uAutumn*120.+260.*(1.-uSpring)*(1.-uWinter)*(1.-uAutumn); c=mix(c,vec3(.88,.91,.96),smoothstep(sl,sl+260.,gH+n*380.-190.)); diffuseColor.rgb=c;`,sunMul:`1.`,fEnd:``,post:(e,t)=>[e,t.replace(`gl_FragColor.rgb=aerial(gl_FragColor.rgb,vWPos);`,`float fd=1.-exp(-distance(vWPos,uCam)*(.000095+uFogD*.085))*mix(1.,.62,smoothstep(200.,2300.,vWPos.y)); vec3 rr=normalize(vWPos-uCam); gl_FragColor.rgb=mix(gl_FragColor.rgb,skyCol(normalize(vec3(rr.x,max(rr.y,.03)+.02,rr.z))),clamp(fd+smoothstep(.75,1.05,uCloud)*.35,0.,1.));`)],fPlan:`if(uPlan>.02) discard;`}));a.frustumCulled=!1,e.add(a),hb.far=a;let o=new fc(new ff(1,7e3,64,1),r2(new Ef({}),{key:`skirt`,fColor:`if(max(abs(vWPos.x+160.)-924.,abs(vWPos.z)-764.)<0.) discard; vec2 q=vWPos.xz; float n=texture2D(uNoise,q*.0011).r; float n2=texture2D(uNoise,q*.0060).g; vec2 c=floor(q/vec2(150.,110.)); float h=hash1(c+.5); vec3 f=mix(vec3(.13,.20,.07),vec3(.28,.25,.10),h); f=mix(f,vec3(.35,.33,.29),step(.62,n2)*.75*step(.4,n)); diffuseColor.rgb=f*(.7+.6*n2);`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.888,.88,.84),uPlan);`}));o.rotation.x=-Math.PI/2,o.position.y=-.35,o.receiveShadow=!1,e.add(o)}var t8={boards:[],tramp:[],jets:[],swings:[]};function n8(e){let t=0,n=0,r=e.map(({g:e,color:r,mt:i=1,m:a,emis:o=0})=>(e=e.index?e:(()=>{let t=e.clone();return t.setIndex([...Array(e.attributes.position.count).keys()]),t})(),a&&(e=e.clone()).applyMatrix4(a),t+=e.attributes.position.count,n+=e.index.count,{g:e,c:new ua(r),mt:i,emis:o})),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Uint8Array(t*4),s=t>65535?new Uint32Array(n):new Uint16Array(n),c=0,l=0;for(let{g:e,c:t,mt:n}of r){let r=e.attributes.position.count;i.set(e.attributes.position.array,c*3),a.set(e.attributes.normal.array,c*3);for(let e=0;e<r;e++)o[(c+e)*4]=t.getHex(Tt)>>16,o[(c+e)*4+1]=t.getHex(Tt)>>8&255,o[(c+e)*4+2]=t.getHex(Tt)&255,o[(c+e)*4+3]=n;for(let t=0;t<e.index.count;t++)s[l+t]=e.index.array[t]+c;c+=r,l+=e.index.count}let u=new ls;return u.setAttribute(`position`,new bo(i,3)),u.setAttribute(`normal`,new bo(a,3)),u.setAttribute(`aC`,new bo(o,4)),u.setIndex(new bo(s,1)),u}var r8=(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=1,c=1)=>new ei().compose(new F(e,t,n),new ir().setFromEuler(new ui(i,r,a,`YXZ`)),new F(o,s,c)),i8=(e,t,n)=>new xl(e,t,n),a8=(e,t,n,r=12,i=!1)=>new Cl(e,t,n,r,1,i),o8=e=>({key:`props`+e,uniforms:Sb,vHead:`attribute vec4 aC; varying vec4 vC; varying vec3 vOp;`,vBegin:`vC=vec4(pow(aC.rgb/255.,vec3(2.2)),aC.a); vOp=position;`,fHead:Cb+`varying vec4 vC; varying vec3 vOp;`,fColor:`int mt=int(vC.a+.5); vec3 pc=vC.rgb; float pr=.75,pm=0.; vec4 pn=texture2D(uNoise,vWPos.xz*.9+vWPos.y*.7); if(mt==1){ float s=texture2D(uNoise,vec2(vWPos.x*.8+vWPos.z*1.1,vWPos.y*3.+vWPos.x*2.4-vWPos.z*1.7)).g; pc*=.72+.55*s; pr=.62; } else if(mt==2){ pr=.42; pm=.55; pc*=.9+.2*pn.r; } else if(mt==3){ vec3 t=texture(uTA,vec3(vWPos.xz*.4+vWPos.y*.4,11.)).rgb; pc*=t*t*1.25; pr=.85; } else if(mt==4){ pr=.9; pc*=.95+.1*pn.g; } else if(mt==7){ pr=.95; } 
    if(uWet>.01&&mt!=4){ pc*=1.-.35*uWet; pr*=1.-.55*uWet; } diffuseColor.rgb=pc;`,fRough:`roughnessFactor=pr;`,fMetal:`metalnessFactor=pm;`,fAO:`(1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.35)`,fEmis:`float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.28)*lp*uNight*.8*smoothstep(6.,0.,vWPos.y); if(mt==6) totalEmissiveRadiance+=vC.rgb*(.05+uNight*7.);`,fEnd:`#ifdef FLAT_SNOW
#endif
if(uSnow>.02){ vec3 wn=inverseTransformDirection(normal,viewMatrix); float sn=smoothstep(.6,.95,wn.y)*uSnow; gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.8,.86,.95)*(uHor*.8+uSunCol*.18),sn*.8); }`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vC.rgb*1.15,uPlan);`}),s8=(e=!1,t={})=>r2(new Tf({flatShading:e,side:2,...t}),o8(e));function c8(e){R.scene=e,t8.mat=s8(!1),t8.matFlat=s8(!0);{let t=new DataView(U.props),n=t.getUint32(0,!0),r=8,i=new Uint8Array(U.props),a=e=>{let t=new Uint16Array(U.props.slice(r,r+e*2));return r+=e*2,t};t8.props=new ra;for(let e=0;e<n;e++){let e=t.getInt32(r,!0),n=t.getInt32(r+4,!0),o=t.getUint32(r+8,!0),s=t.getUint32(r+12,!0);r+=16;let c=a(o),l=a(o),u=a(o),d=new Float32Array(o*3),f=new Uint8Array(o*4);for(let t=0;t<o;t++){d[t*3]=c[t]/600-16+e*64+U.X0,d[t*3+1]=u[t]/1e3-8,d[t*3+2]=-(l[t]/600-16+n*64+U.Y0);for(let e=0;e<4;e++)f[t*4+e]=i[r+e*o+t]}r+=o*4;let p=new Uint32Array(U.props.slice(r,r+s*4));r+=s*4;let m=new ls;m.setAttribute(`position`,new bo(d,3)),m.setAttribute(`aC`,new bo(f,4)),m.setIndex(new bo(p,1)),m.setAttribute(`normal`,new bo(new Float32Array(o*3).fill(0).map((e,t)=>+(t%3==1)),3)),m.computeBoundingSphere();let h=new fc(m,t8.matFlat);h.castShadow=h.receiveShadow=!0,h.matrixAutoUpdate=!1,t8.props.add(h)}e.add(t8.props),U.props=null}{let t=r2(new Tf({roughness:.8}),{key:`facade`,uniforms:Sb,vHead:`attribute vec3 aF; attribute vec2 aK; varying vec3 vF; flat varying vec2 vK; varying vec3 vON;`,vBegin:`vF=aF; vK=aK; vON=normal;`,fHead:Cb+`varying vec3 vF; flat varying vec2 vK; varying vec3 vON; float gR,gM,gGl; vec3 gE;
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
      if(uWet>.01){ c*=1.-.22*uWet; } if(uSnow>.02&&(k==10||k==13)) c=mix(c,vec3(.86,.9,.96),uSnow*.92*smoothstep(.2,.5,nz.r+uSnow*.3)); diffuseColor.rgb=c;`,fRough:`roughnessFactor=gR;`,fMetal:`metalnessFactor=gM;`,fEmis:`totalEmissiveRadiance+=gE; float lpp=texture2D(uMapL,mapUV(vWPos.xz+N0.xz*1.5)).b; totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.28)*lpp*uNight*1.1*exp(-max(vWPos.y-.3,0.)*.42)*(1.-gGl);`,fEnd:`if(gGl>.5){ vec3 V=normalize(uCam-vWPos); float fz=.04+.96*pow(1.-max(dot(V,N0),0.),5.); vec3 rd=reflect(-V,N0); vec3 sk=skyCol(rd); sk=mix(sk,uHor*vec3(.16,.21,.12),smoothstep(.25,.02,rd.y+(texture2D(uNoise,rd.xz*.7+vWPos.xz*.01).r-.5)*.25)*.75); gl_FragColor.rgb+=sk*fz*.55; }`,fAO:`(.55+.45*smoothstep(-.2,2.4,vF.y))`,fPlan:`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.995,.985)*(k==13||k==10?1.:.72),uPlan);`}),n=new DataView(U.build),r=n.getUint32(0,!0),i=8,a=e=>{let t=new Float32Array(U.build.slice(i,i+e*4));return i+=e*4,t};for(let o=0;o<r;o++){i+=8;let r=n.getUint32(i,!0),o=n.getUint32(i+4,!0);i+=8;let s=a(r*3),c=a(r*3),l=new Float32Array(r*3),u=new Float32Array(r*3),d=new Uint8Array(r*2),f=new Int8Array(r*3);for(let e=0;e<r;e++)l[e*3]=s[e],l[e*3+1]=s[e+2*r],l[e*3+2]=-s[e+r],u[e*3]=c[e],u[e*3+1]=c[e+r],u[e*3+2]=c[e+2*r];let p=new Uint8Array(U.build,i,r*2);i+=r*2;let m=new Int8Array(U.build,i,r*3);i+=r*3;for(let e=0;e<r;e++)d[e*2]=p[e],d[e*2+1]=p[e+r],f[e*3]=m[e],f[e*3+1]=m[e+2*r],f[e*3+2]=-m[e+r];i+=(4-r*5%4)%4;let h=new Uint32Array(U.build.slice(i,i+o*4));i+=o*4;let g=new ls;g.setAttribute(`position`,new bo(l,3)),g.setAttribute(`normal`,new bo(f,3,!0)),g.setAttribute(`aF`,new bo(u,3)),g.setAttribute(`aK`,new bo(d,2)),g.setIndex(new bo(h,1)),g.computeBoundingSphere();let _=new fc(g,t);_.castShadow=_.receiveShadow=!0,_.matrixAutoUpdate=!1,_.customDepthMaterial=l8,e.add(_)}U.build=null}d8(e)}var l8=i2({key:`fac`,vBegin:``},{side:0}),u8={};function d8(e){let t=U.world,n=[],r=(e,t,r,i)=>n.push({g:e,color:t,mt:r,m:i}),i=([e,t,n,r,i])=>({x:e,z:-t,a:n,b:r,r:i}),a=(e,t)=>o3(e,t);t.stalls.map(i).forEach((e,t)=>{let n=a(e.x,e.z),i=r8(e.x,n,e.z,e.r),o=(e,t,n,...a)=>r(e,t,n,i.clone().multiply(r8(...a))),s=Math.max(e.a,2.2),c=Math.max(e.b,1.4);o(i8(s*.92,.06,c*.7),`#c79a6a`,1,0,.86,0),o(i8(s*.9,.8,.04),`#8f5f3d`,1,0,.44,c*.33),o(i8(s*.9,.8,.04),`#8f5f3d`,1,0,.44,-c*.33);for(let e of[-1,1])for(let t of[-1,1])o(a8(.03,.03,2.4,6),`#3a3c38`,2,e*s*.46,1.2,t*c*.46);for(let e=0;e<8;e++)for(let n of[-1,1])o(i8(s/8,.03,c*.62),e%2?`#f1ece0`:[`#b9493f`,`#4d7b53`,`#c98a2e`,`#3f6b8a`][t%4],4,(e+.5)/8*s-s/2,2.5,n*c*.28,0,n*.32);let l=[[`#e8823c`,.055],[`#5d2447`,.045],[`#d9b13b`,.05],[`#7aa03c`,.05],[`#c43b34`,.045],[`#7d4a2a`,.035]],u=Ey(t+3);for(let e=0;e<6;e++){let n=l[(e+t)%6],r=(e%3-1)*s*.29,i=(e<3?-1:1)*c*.17;o(i8(s*.26,.09,c*.3),`#a97a4c`,1,r,.93,i);for(let e=0;e<16;e++)o(new uf(n[1],1),n[0],0,r+(u()-.5)*s*.2,1+u()*.05,i+(u()-.5)*c*.24)}f3(e.x,e.z,s/2,c*.36,-e.r,n-1,n+.95)}),t.parasols.forEach(([e,t],n)=>{let i=-t,o=a(e,i);r(a8(.03,.03,2.6,6),`#d8d2c4`,2,r8(e,o+1.3,i)),r(new wl(1.65,.55,8,1,!0),n%2?`#efe7d6`:`#c4574c`,4,r8(e,o+2.45,i)),r(a8(.28,.3,.08,12),`#555`,3,r8(e,o+.04,i))});for(let[e,n,i]of t.lights){let t=-n,o=a(e,t);i===0?(r(i8(.12,.55,.12),`#3b3d39`,2,r8(e,o+.27,t)),r(i8(.13,.09,.13),`#ffca80`,6,r8(e,o+.5,t))):i===1?r(i8(.34,.04,.16),`#ffd9a0`,6,r8(e,o+.03,t)):r(i8(.3,.06,.3),`#ffd9a0`,6,r8(e,o+2.9,t))}for(let e of t.tanks){let[t,n,i,o,s,c]=e,l=-i,u=a(n,l);if(t===`tank`){let e=(o+s)/4;r(a8(e,e,4,40),`#b9c3c0`,2,r8(n,u+2,l)),r(a8(e*.97,e+.15,.5,40),`#dfe5df`,0,r8(n,u+4.2,l));for(let t=0;t<14;t++){let i=t/14*6.283;r(i8(.12,4,.3),`#8fa3a3`,2,r8(n+Math.cos(i)*(e+.06),u+2,l+Math.sin(i)*(e+.06),-i+Math.PI/2))}}}for(let e of t.play.map(i)){let t=a(e.x,e.z);if(e.b>.8){let n=Math.max(1,e.a*.85);r(a8(n+.16,n+.22,.16,28),`#c98a4a`,1,r8(e.x,t+.08,e.z)),r(a8(n,n,.18,28),`#2f3a46`,7,r8(e.x,t+.09,e.z)),t8.tramp.push({x:e.x,z:e.z,r:n,y:t+.18})}else{r(i8(e.a,.16,.22),`#c08a55`,1,r8(e.x,t+.42,e.z,e.r));for(let n of[-1,1])r(i8(.16,.4,.3),`#8a5c38`,1,r8(e.x+Math.cos(e.r)*n*e.a*.4,t+.2,e.z-Math.sin(e.r)*n*e.a*.4,e.r));f3(e.x,e.z,e.a/2,.14,-e.r,t-1,t+.5)}}{let e=-228.6,t=a(e,-67);u8.swing={x:e,z:-67,h:t};for(let n of[-2.6,2.6])for(let i of[-1,1])r(a8(.07,.09,3.1,8),`#b17d4e`,1,r8(e+n,t+1.48,-67+i*.7,0,i*.42));r(a8(.07,.07,5.6,8),`#b17d4e`,1,r8(e,t+2.92,-67,0,0,Math.PI/2));let n=Ey(4);for(let e=0;e<9;e++){let i=e*.7,o=-239.79999999999998+e*.76,s=-66.7+Math.sin(i)*1.3,c=.2+n()*.35;r(a8(.24,.27,c,10),`#b98a5a`,1,r8(+o,a(o,s)+c/2,s)),f3(o,s,.22,.22,0,t-1,a(o,s)+c)}}{let e=t.labels.find(e=>e[0]===`Games lawn`),n=e[1]+1.5,i=-(e[2]-.5);u8.lawn={x:n,z:i};for(let e of[-1,1]){let t=n+e*19,a=i,o=i3(t,a);for(let e of[-1.6,1.6])r(i8(.09,1.7,.09),`#eee8da`,0,r8(t,o+.85,a+e));r(i8(.09,.09,3.29),`#eee8da`,0,r8(t,o+1.7,a));for(let n of[-1.6,1.6])r(i8(1.05,.05,.05),`#cfc8b8`,0,r8(t+e*.5,o+.04,a+n));for(let n=0;n<9;n++)r(i8(.012,1.95,.012),`#f7f4ec`,4,r8(t+e*.5,o+.84,a-1.6+n*.4,0,0,e*.56));for(let n=0;n<6;n++)r(i8(.012,.012,3.2),`#f7f4ec`,4,r8(t+e*(.05+n*.19),o+1.66-n*.32,a))}}u8.easel=[[-58.5,-45.2],[-54.5,-45.2],[-62.5,-45.2]].map(([e,t])=>{let n=a(e,t);for(let[i,a]of[[-.28,.12],[.28,.12],[0,-.42]])r(a8(.018,.022,1.75,5),`#a97747`,1,r8(e+i,n+.85,t+a,0,a>0?-.12:.22));return r(i8(.95,.72,.03),`#f4efe2`,5,r8(e,n+1.25,t+.13,0,-.12)),{x:e,z:t,h:n}});{let e=t.theatre.stage,n=e[0],i=-e[1],o=a(n,i)+.45;u8.stage={x:n,z:i,h:o};let s=r8(n-4.2,o,i-1.2,.5),c=(e,t,n,...i)=>r(e,t,n,s.clone().multiply(r8(...i)));{let e=new Su;e.moveTo(-.76,-.3),e.lineTo(.76,-.3),e.lineTo(.76,.42),e.bezierCurveTo(.76,.95,.22,.85,.16,1.3),e.bezierCurveTo(.12,1.72,-.3,1.82,-.56,1.74),e.quadraticCurveTo(-.76,1.68,-.76,1.4),e.closePath();let t=t=>{let n=new sf(e,{depth:t,bevelEnabled:!1,curveSegments:10});return n.rotateX(-Math.PI/2),n};c(t(.05),`#1b1917`,2,0,.6,0),c(t(.27),`#1f1c1a`,2,0,.65,-.22),c(t(.012),`#b98d3e`,2,0,.925,-.23,0,0,0,.95,1,.95);{let e=s.clone().multiply(r8(-.76,.945,-.22)).multiply(r8(0,0,0,0,0,.62)).multiply(r8(.76,0,0));r(t(.03),`#1b1917`,2,e)}c(a8(.012,.012,.66,6),`#b98d3e`,2,.52,1.22,-.62,0,0,.16);for(let[e,t]of[[-.62,.16],[.62,.16],[-.38,-1.45]])c(a8(.055,.035,.6,10),`#1b1917`,2,e,.3,t),c(a8(.03,.03,.05,8),`#b98d3e`,2,e,.03,t);c(i8(.3,.42,.03),`#1b1917`,2,0,.34,.02),c(i8(1.36,.03,.15),`#f6f2e8`,5,0,.685,.2);for(let e=0;e<24;e++)[2,6].includes(e%7)||c(i8(.026,.03,.09),`#111`,0,-.65+e*.055,.702,.165);c(i8(.72,.26,.015),`#f1ede1`,5,0,1.08,-.05,0,-.25)}c(a8(.18,.18,.06,14),`#7a4a30`,4,0,.48,.75),c(a8(.03,.05,.46,8),`#222`,2,0,.23,.75),u8.piano={x:n-4.2,z:i-1.2,h:o,ry:.5},f3(n-4.2-.33,i-1.2-.61,.8,.95,-.5,o-1,o+1.2);for(let e of[-1,1])r(i8(.6,1.7,.5),`#22221f`,0,r8(n+e*8.1,o+.85,i+2.2)),r(a8(.2,.2,.04,18),`#0f0f0f`,7,r8(n+e*8.1,o+1.2,i+2.47,0,Math.PI/2)),r(a8(.2,.2,.04,18),`#0f0f0f`,7,r8(n+e*8.1,o+.6,i+2.47,0,Math.PI/2))}if([`plan`,`campus`,`sections`,`rooms`,`courts`,`junctions`,`gates`,`before`].forEach((t,r)=>{let i=-532.2+r*5;p8(e,n,t,i,-134.7,0)}),p8(e,n,`plan`,353.5,-69.5,0),t.windsock){let[n,i]=t.windsock,o=-i,s=a(n,o);r(a8(.05,.07,6,8),`#e9e5da`,2,r8(n,s+3,o)),u8.sock={x:n,z:o,h:s+5.9};let c=new Cl(.42,.2,2.4,14,8,!0);c.rotateZ(Math.PI/2),c.translate(1.2,0,0);let l=new fc(c,r2(new Ef({side:2}),{key:`sock`,vBegin:`float sx=position.x/2.4; transformed.y+=sin(uTime*7.-sx*5.)*.13*sx*(.4+uWind)-sx*sx*1.3*max(0.,.7-uWind); vSx=sx;`,vHead:`varying float vSx;`,fHead:`varying float vSx;`,fColor:`diffuseColor.rgb=mix(vec3(.62,.09,.06),vec3(.9,.88,.82),step(.5,fract(vSx*2.5)));`,fPlan:``}));l.position.set(n,s+5.9,o),l.castShadow=!0,e.add(l),t8.sock=l}u8.valves=[[t.valve[0],-t.valve[1]],[208,243.5]].map(([t,n])=>{let i=a(t,n);r(a8(.22,.28,.9,12),`#52642c`,2,r8(t,i+.45,n));let o=new fc(n8([{g:new mf(.36,.035,8,24),color:`#c0463b`,mt:2},...[0,1,2].map(e=>({g:i8(.7,.035,.035),color:`#c0463b`,mt:2,m:r8(0,0,0,0,0,e*Math.PI/3)}))]),t8.mat);return o.position.set(t,i+1.05,n),o.rotation.x=-Math.PI/2.6,o.castShadow=!0,e.add(o),{x:t,z:n,h:i,m:o}});let o=new fc(n8(n),t8.mat);o.castShadow=o.receiveShadow=!0,e.add(o);for(let t of[-1.1,1.1]){let n=new fc(n8([{g:i8(.5,.05,.2),color:`#2f3a46`,mt:7,m:r8(0,-2.4,0)},...[-.22,.22].map(e=>({g:a8(.012,.012,2.4,4),color:`#777`,mt:2,m:r8(e,-1.2,0)}))]),t8.mat);n.castShadow=!0,n.position.set(u8.swing.x+t,u8.swing.h+2.9,u8.swing.z),e.add(n),t8.swings.push({m:n,a:.1,v:0,busy:!1})}t8.rills=[[-227,51.5,-226.2,43],[-221.7,48.8,-221.2,41.4],[-216.2,48,-215.4,38.6]],h8(e)}var f8=new tm;function p8(e,t,n,r,i,a){let o=o3(r,i),s=1.9,c=s*1.414,l=r8(r,o,i,a),u=(e,n,r,...i)=>t.push({g:e,color:n,mt:r,m:l.clone().multiply(r8(...i))});for(let e of[-1,1])u(i8(.07,2.75,.07),`#3a3c38`,2,e*1.4033,1.37,0);u(i8(2.7866,2,.05),`#d9b184`,1,0,1.62,-.03);let d=r2(new Ef({color:0xf2f1ec}),{key:`board`,fEmis:`totalEmissiveRadiance+=diffuseColor.rgb*(uNight*.55);`,fPlan:``}),f=new fc(new df(c,s),d);f.position.set(r+Math.sin(a)*.012,o+1.62,i+Math.cos(a)*.012),f.rotation.y=a,f.receiveShadow=!0,e.add(f),t8.boards.push({n,x:r,z:i,m:f,loaded:!1,ry:a}),f3(r,i,c/2,.08,-a,o-1,o+2.7)}function m8(e){for(let t of t8.boards)!t.loaded&&Math.hypot(t.x-e.x,t.z-e.z)<110&&(t.loaded=!0,f8.load(`./boards/`+t.n+`.webp?v=0797e65f`,e=>{e.colorSpace=Tt,e.anisotropy=8,t.m.material.color.set(0xffffff),t.m.material.map=e,t.m.material.needsUpdate=!0}))}function h8(e){let t=U.world.buildings.filter(e=>e.n),[n,r]=o2(1024,1280);r.fillStyle=`#fff`,r.font=`600 44px "Helvetica Neue",Helvetica,Arial,sans-serif`,r.textBaseline=`middle`;let i={};t.forEach((e,t)=>{let n=t%2,a=t>>1;r.fillText(e.n,n*512+6,a*64+34),i[e.n]=[n,a,Math.min(500,r.measureText(e.n).width+12)]});let a=new _l(n);a.anisotropy=8;let o=[],s=[],c=[],l=[],u=0;for(let e of t){let[t,n,r,a,d]=e.o,[f,p,m]=i[e.n],h=m/64*.62;for(let r of[1,-1]){let i=-Math.sin(d)*r,g=Math.cos(d)*r,_=a/2+(e.k===1&&e.a>120?.9:.42),v=t+i*_,y=n+g*_,b=-g,x=i,S=i3(t,-n)+e.h+.42;for(let[e,t]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])o.push(v+b*e*h*1,S+t*.62,-(y+x*e*h*1)),s.push((f*512+(e+.5)*m)/1024,1-(p*64+(1-t)*64)/1280),c.push(i,0,-g);l.push(u,u+1,u+2,u,u+2,u+3),u+=4}}let d=new ls;d.setAttribute(`position`,new I(o,3)),d.setAttribute(`uv`,new I(s,2)),d.setAttribute(`normal`,new I(c,3)),d.setIndex(l);let f=new fc(d,r2(new Ef({color:3485738,alphaMap:a,alphaTest:.4}),{key:`sign`,fEmis:`totalEmissiveRadiance+=vec3(1.,.72,.4)*uNight*1.4;`,fPlan:`if(uPlan>.5) discard;`}));f.castShadow=!1,e.add(f)}var g8={},_8=Math.PI*2;function v8(){let[e,t]=o2(1024,512),n=Ey(21),r=(e,n)=>{t.save(),t.beginPath(),t.rect(e%4*256+1,(e>>2)*256+1,254,254),t.clip(),t.translate(e%4*256+128,(e>>2)*256+128),n(),t.restore()},i=(e,n,r,i,a,o)=>{t.save(),t.translate(e,n),t.rotate(a),t.fillStyle=`rgb(${o*.97|0},${o|0},${o*.82|0})`,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(r*.45,-i,r,0),t.quadraticCurveTo(r*.45,i,0,0),t.fill(),t.strokeStyle=`rgba(0,0,0,.16)`,t.lineWidth=1,t.beginPath(),t.moveTo(0,0),t.lineTo(r*.9,0),t.stroke(),t.restore()},a=(e,r,a,o)=>{t.strokeStyle=`rgb(92,74,54)`;for(let e=0;e<9;e++){t.lineWidth=3;let e=n()*_8;t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(e)*r*.8,Math.sin(e)*r*.8),t.stroke()}for(let t=0;t<e;t++){let s=t/e,c=n()*_8,l=Math.sqrt(n())*r*(1-.12*s);i(Math.cos(c)*l,Math.sin(c)*l,a*(.7+n()*.6),o*(.7+n()*.6),c+(n()-.5)*2.4,95+130*s+n()*28)}};r(0,()=>a(330,104,30,10)),r(1,()=>a(150,106,34,12)),r(2,()=>{for(let e=0;e<46;e++){let r=n()*_8,i=Math.sqrt(n())*84,a=Math.cos(r)*i,o=Math.sin(r)*i,s=88+e/46*120;for(let e=0;e<30;e++){let e=n()*_8,r=24+n()*20;t.strokeStyle=`rgb(${s*.9+n()*20|0},${s+n()*24|0},${s*.72|0})`,t.lineWidth=2.1,t.beginPath(),t.moveTo(a,o),t.lineTo(a+Math.cos(e)*r,o+Math.sin(e)*r),t.stroke()}}}),r(3,()=>{a(50,92,22,8);for(let e=0;e<210;e++){let e=n()*_8,r=Math.sqrt(n())*108,i=Math.cos(e)*r,a=Math.sin(e)*r,o=7+n()*5,s=205+n()*50;for(let e=0;e<5;e++)t.fillStyle=`rgb(255,${s*.8|0},${s*.92|0})`,t.beginPath(),t.arc(i+Math.cos(e*1.256)*o*.6,a+Math.sin(e*1.256)*o*.6,o*.55,0,_8),t.fill();t.fillStyle=`rgb(244,170,176)`,t.beginPath(),t.arc(i,a,1.7,0,_8),t.fill()}}),r(4,()=>{for(let e=0;e<26;e++){let e=n()*_8,r=Math.sqrt(n())*88,i=Math.cos(e)*r,a=Math.sin(e)*r;t.strokeStyle=`rgb(150,165,110)`,t.lineWidth=2,t.beginPath(),t.moveTo(0,40),t.lineTo(i,a),t.stroke();for(let e=0;e<26;e++){let e=n()*_8,r=Math.sqrt(n())*17;t.fillStyle=n()<.8?`rgb(250,${246-n()*14|0},${226-n()*30|0})`:`rgb(222,214,170)`,t.beginPath(),t.arc(i+Math.cos(e)*r,a+Math.sin(e)*r*.75,3.6,0,_8),t.fill()}}});let o=(e,r,i)=>{for(let a=0;a<3;a++)for(let o=0;o<r;o++){let s=o/r*_8+a*.4,c=(108-a*32)*(.86+n()*.2);t.fillStyle=e[(o+a)%e.length],t.beginPath(),t.ellipse(Math.cos(s)*c*.55,Math.sin(s)*c*.55,c*.46,i*(1-a*.15),s,0,_8),t.fill()}};r(5,()=>{o([`#b2527f`,`#c86a96`,`#9c4370`,`#d98bb0`],26,9),t.fillStyle=`#8a3a62`,t.beginPath(),t.arc(0,0,18,0,_8),t.fill()}),r(6,()=>{o([`#8f86c8`,`#a79fdb`,`#7c74b8`,`#b9b2e6`],15,17);for(let e=0;e<60;e++){let e=n()*_8,r=Math.sqrt(n())*26;t.fillStyle=n()<.5?`#ece6f6`:`#cfc6ec`,t.beginPath(),t.arc(Math.cos(e)*r,Math.sin(e)*r,4,0,_8),t.fill()}}),r(7,()=>{for(let e=0;e<520;e++){let e=n(),r=118-e*236,i=Math.sin(Math.min(1,e*1.15)*Math.PI)*26+3,a=200+n()*50;t.strokeStyle=`rgba(${a|0},${a*.92|0},${a*.72|0},.9)`,t.lineWidth=2,t.beginPath(),t.moveTo((n()-.5)*i*.4,r),t.lineTo((n()-.5)*i*2,r-14-n()*12),t.stroke()}});let s=t.getImageData(0,0,e.width,e.height),c=s.data;for(let t=0;t<c.length;t+=4)if(c[t+3]<8){let n=[[130,140,105],[140,150,112],[110,122,80],[240,185,210],[235,232,205],[180,85,128],[150,142,205],[215,198,155]][(((t/4|0)/e.width|0)>=256?4:0)+(t/4%e.width/256|0)];c[t]=n[0],c[t+1]=n[1],c[t+2]=n[2]}t.putImageData(s,0,0);let l=new hc(new Uint8Array(s.data.buffer),e.width,e.height,j);return l.flipY=!1,l.colorSpace=Tt,l.magFilter=h,l.minFilter=_,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var y8=class{constructor(){this.p=[],this.n=[],this.u=[],this.t=[],this.i=[]}v(e,t,n,r,i,a,o,s,c,l,u,d){return this.p.push(e,t,n),this.n.push(r,i,a),this.u.push(o,s),this.t.push(c,l,u,d),this.p.length/3-1}tube(e,t,n,r,i=5,a=0,o=0,s=.8){let c=t.clone().sub(e).normalize(),l=(Math.abs(c.y)>.9?new F(1,0,0):new F(0,1,0)).cross(c).normalize(),u=c.clone().cross(l),d=this.p.length/3;for(let c=0;c<=i;c++){let d=c/i*_8,f=Math.cos(d),p=Math.sin(d),m=l.x*f+u.x*p,h=l.y*f+u.y*p,g=l.z*f+u.z*p;this.v(e.x+m*n,e.y+h*n,e.z+g*n,m,h,g,c/i,0,0,a,s,.5),this.v(t.x+m*r,t.y+h*r,t.z+g*r,m,h,g,c/i,1,0,o,s,.5)}for(let e=0;e<i;e++){let t=d+e*2;this.i.push(t,t+2,t+1,t+1,t+2,t+3)}}card(e,t,n,r,i,a,o,s,c,l=1,u=1,d=!1){let f=t.clone().normalize(),p=(Math.abs(f.y)>.95?new F(1,0,0):new F(0,1,0)).cross(f).normalize(),m=f.clone().cross(p),h=Math.cos(c),g=Math.sin(c),_=p.clone().multiplyScalar(h).addScaledVector(m,g).multiplyScalar(n/2),v=m.clone().multiplyScalar(h).addScaledVector(p,-g).multiplyScalar(n/2*u),y=r%4/4,b=(r>>2)/2,x=this.p.length/3,S=.004;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.v(e.x+_.x*t+v.x*n,e.y+_.y*t+v.y*n,e.z+_.z*t+v.z*n,i.x,i.y,i.z,y+(t<0?S:.246),b+(n>0?S:.496),l,s,a,o);this.i.push(x,x+1,x+2,x,x+2,x+3)}blade(e,t,n,r,i,a,o,s=1){let c=Math.cos(n),l=Math.sin(n),u=-l*i,d=c*i,f=this.p.length/3;for(let n=0;n<3;n++){let i=n/2,f=a*i*i,p=1-i*.9;this.v(e+c*f+u*p,r*i,t+l*f+d*p,c*.3,1,l*.3,0,i,2,i,s*(.45+.55*i),o),this.v(e+c*f-u*p,r*i,t+l*f-d*p,c*.3,1,l*.3,0,i,2,i,s*(.45+.55*i),o)}this.i.push(f,f+1,f+2,f+1,f+3,f+2,f+2,f+3,f+4,f+3,f+5,f+4)}geo(){let e=new ym;return e.setAttribute(`position`,new I(this.p,3)),e.setAttribute(`normal`,new I(this.n,3)),e.setAttribute(`uv`,new I(this.u,2)),e.setAttribute(`aT`,new I(this.t,4)),e.setIndex(this.i),e}},b8=(e,t,n)=>new F(e,t,n);function x8(e,t,n,r,i,a,o,s,c=1){let l=t.map(e=>e.r*e.r),u=l.reduce((e,t)=>e+t,0);for(let d=0;d<r;d++){let f=(d+.5)/r*u,p=0;for(;f>l[p];)f-=l[p++];let m=t[p],h=1-2*o(),g=o()*_8,_=Math.sqrt(1-h*h),v=b8(_*Math.cos(g),h*c,_*Math.sin(g)),y=m.r*(.72+.3*o()),b=b8(m.x+v.x*y,m.y+v.y*y*(m.sy||1),m.z+v.z*y),x=b.clone().sub(n),S=v.clone().multiplyScalar(.55).add(x.clone().normalize().multiplyScalar(.75)).add(b8(0,.28,0)).normalize(),C=z(.3+.55*z(x.length()/m.R)+.28*(b.y-n.y)/m.R,.22,1),w=v.clone().add(b8((o()-.5)*1.1,(o()-.5)*1.1,(o()-.5)*1.1));e.card(b,w,i*(.8+.45*o()),a[o()*a.length|0],S,C,o(),s,o()*_8)}}function S8(e,t,n){let r=new y8,i=Ey(t),a=[[330,105,30],[420,120,30]][+(e===0)][n],o=[[.17,.3,.56],[.155,.27,.5]][+(e===0)][n];if(e===0){let e=1.16,t=b8((i()-.5)*.1,0,(i()-.5)*.1),s=b8(0,-.03,0),c=.031;for(let e=1;e<=4;e++){let a=b8(t.x*e*e/9+(i()-.5)*.02,.696*e/4,t.z*e*e/9+(i()-.5)*.02);r.tube(s,a,c,c*.86,n?5:8,0,.02*e),s=a,c*=.86}let l=[];for(let t=0;t<11;t++){let a=t/10*_8,o=t===10?0:.3+.06*i(),u={x:Math.cos(a)*o+s.x,y:e*(.835+.05*i())+(t===10?.055:0),z:Math.sin(a)*o+s.z,r:t===10?.24:.165+.03*i(),sy:.56,R:.42};if(l.push(u),n<2){let e=b8(Cy(s.x,u.x,.55),Cy(s.y,u.y,.45),Cy(s.z,u.z,.55));r.tube(s,e,c*.6,c*.36,4,.06,.1,.6),r.tube(e,b8(u.x,u.y-.03,u.z),c*.36,c*.12,3,.1,.16,.55)}}x8(r,l,b8(s.x,e*.78,s.z),a,o,[2],i,.16,1)}else{let t=[null,{H:1.22,tr:.34,N:10,s:.3,r:.22,rr:.27,sy:.92},{H:1.12,tr:.3,N:11,s:.33,r:.21,rr:.29,sy:.85},{H:1.36,tr:.36,N:10,s:.26,r:.21,rr:.23,sy:1.15},{H:.98,tr:.2,N:9,s:.3,r:.2,rr:.27,sy:.8},{H:1.75,tr:.32,N:11,s:.22,r:.19,rr:.17,sy:1.6}][e],s=t.H*.64,c=t.H*.36,l=e===4?3:1,u=[];for(let e=0;e<t.N;e++){let n=1-2*((e+.5)/t.N),r=e*2.39996+i(),a=Math.sqrt(Math.max(0,1-n*n));u.push({x:Math.cos(r)*a*t.rr*(.85+.3*i()),y:s+n*(c-t.r*.75),z:Math.sin(r)*a*t.rr*(.85+.3*i()),r:t.r*(.82+.36*i()),sy:.92,R:.5})}for(let e=0;e<l;e++){let a=l>1?e*2.1:0,o=l>1?Math.cos(a)*.025:0,s=l>1?Math.sin(a)*.025:0,c=b8(o,-.03,s),d=l>1?.014:.026,f=b8(o*5+(i()-.5)*.05,t.H*t.tr,s*5+(i()-.5)*.05),p=c.clone().lerp(f,.5).add(b8((i()-.5)*.03,0,(i()-.5)*.03));r.tube(c,p,d*1.25,d,n?5:8,0,.02),r.tube(p,f,d,d*.8,n?5:8,.02,.05),n<2&&u.forEach((t,a)=>{if(a%l!==e)return;let o=b8(t.x,t.y,t.z),s=f.clone().lerp(o,.5).add(b8((i()-.5)*.05,.05,(i()-.5)*.05));if(r.tube(f,s,d*.55,d*.34,4,.05,.12,.6),r.tube(s,o,d*.34,d*.1,3,.12,.2,.55),n===0)for(let e=0;e<3;e++){let t=o.clone().add(b8((i()-.5)*.22,(i()-.3)*.2,(i()-.5)*.22));r.tube(s.clone().lerp(o,.5+e*.15),t,d*.15,d*.04,3,.16,.24,.6)}})}x8(r,u,b8(0,s-.04,0),a,o*(e===4?.86:1),e===4?[3,1,3]:[0,0,1],i,.22)}return r.geo()}function C8(e,t){let n=new y8,r=Ey(e),i=[];for(let e=0;e<6;e++){let t=e*1.2,a=e?.2:0;i.push({x:Math.cos(t)*a,y:.34+r()*.14+(e?0:.1),z:Math.sin(t)*a,r:.2+r()*.06,sy:.9,R:.46}),n.tube(b8(0,-.02,0),b8(Math.cos(t)*a,.36,Math.sin(t)*a),.018,.006,3,0,.1,.5)}return x8(n,i,b8(0,.26,0),t,.3,[0,1],r,.1),n.geo()}function w8(e){let t=new y8,n=Ey(100+e),r=[0,0,0,0,.55,.62,.6,.85,.55][e],i=[0,0,0,0,40,22,26,38,26][e];for(let a=0;a<i;a++){let i=n()*_8,a=n()*.16;t.blade(Math.cos(i)*a,Math.sin(i)*a,i+(n()-.5),r*(.6+.5*n())*(e===7?.8:1),.013+.008*n(),.18+.25*n(),e===4?.15:e===7?.55:.3+n()*.2)}let a=[0,0,0,0,0,9,9,13,14][e],o=[0,0,0,0,0,4,6,7,5][e],s=[0,0,0,0,0,.27,.12,.34,.11][e];for(let i=0;i<a;i++){let c=i*2.4,l=.05+.3*Math.sqrt(i/a),u=r*(.95+.5*n()),d=Math.cos(c)*l,f=Math.sin(c)*l;t.tube(b8(d*.3,0,f*.3),b8(d,u,f),.006,.004,3,0,1,.8),e===7?(t.card(b8(d*1.08,u+.1,f*1.08),b8(Math.cos(c+1.3),.1,Math.sin(c+1.3)),s,7,b8(0,1,0),1,n(),1,0,3),t.card(b8(d*1.08,u+.1,f*1.08),b8(Math.cos(c+2.9),.1,Math.sin(c+2.9)),s,7,b8(0,1,0),1,n(),1,0,3)):(t.card(b8(d,u+.01,f),b8(Math.cos(c)*.35,1,Math.sin(c)*.35),s,o,b8(0,1,0),1,n(),1,n()*6,3),e!==5&&t.card(b8(d,u,f),b8(Math.cos(c),.25,Math.sin(c)),s*.9,o,b8(0,1,0),.9,n(),1,0,3))}return t.geo()}var T8={vHead:`attribute vec4 aT; attribute vec4 iP; attribute vec4 iR; varying vec4 vT; varying vec2 vUv2; varying vec4 vI; varying vec3 vCr;`,vNormal:`float cR=cos(iR.x),sR=sin(iR.x); objectNormal=vec3(cR*objectNormal.x+sR*objectNormal.z,objectNormal.y,-sR*objectNormal.x+cR*objectNormal.z);`,vNormalD:`float cR=cos(iR.x),sR=sin(iR.x);`,vBegin:`vT=aT; vUv2=uv; vI=iR; float gr=iP.w*(1.-smoothstep(.0,.92,uPlan)); if(uAge<.999&&abs(iP.x)<600.&&abs(iP.z)<425.){ float ag=clamp(uAge+(iR.y-.5)*.22*(1.-uAge),.05,1.); gr*=iP.w>2.?ag:min(1.,.18+ag*1.3); } vec3 q=position*vec3(1.,iR.z,1.)*gr; q=vec3(cR*q.x+sR*q.z,q.y,-sR*q.x+cR*q.z); vec3 wp0=iP.xyz; float ga=texture2D(uNoise,wp0.xz*.0055-uTime*uWindDir*.022).r; float sw=aT.y*uWind*(.35+1.5*ga*ga); vec2 off=uWindDir*sw*(iP.w>2.?iP.w*.16:.55)*(.55+.45*sin(uTime*(1.4+iR.y)+iR.y*40.+q.y*.4)); off+=vec2(sin(uTime*4.3+q.x*3.+iR.y*9.),cos(uTime*3.7+q.z*3.))*sw*(iP.w>2.?.10:.06); q.xz+=off*(iP.w>2.?1.:q.y); vCr=q/max(iP.w,.01); transformed=wp0+q;`},E8=e=>({fHead:`uniform sampler2D uAt; varying vec4 vT; varying vec2 vUv2; varying vec4 vI; varying vec3 vCr; float gK;`,fColor:`gK=vT.x; vec4 tx=vec4(1.); vec3 col; float sp=floor(vI.w+.01); float rr=vI.y;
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
    diffuseColor.rgb=col;`});function ex(e,t,n){let r={...T8,...E8(e),uniforms:{uAt:t},key:n,fNormal:`vec3 vn=vNormal; if(gK>.5) normal=normalize(vn);`,fAO:`(gK>.5?.45+.55*vT.z:.55+.45*vT.z)`,sunMul:`(gK>.5?.55+.45*vT.z:1.)`,fRough:`roughnessFactor=gK<.5?.95:.68;`,fEnd:`if(gK>.5){ vec3 Vv=normalize(uCam-vWPos); float bk=pow(max(dot(-Vv,uSunDir),0.),2.5); gl_FragColor.rgb+=diffuseColor.rgb*uSunCol*vec3(1.05,1.05,.45)*(bk*.30+.035)*vT.z*(1.-uCloud*.6)*step(0.,uSunDir.y); } float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.6,.26)*lp*uNight*1.7*exp(-max(vWPos.y-uCam.y+2.,0.)*.12);`,fPlan:``},i=r2(new Ef({side:2,alphaTest:.42,alphaToCoverage:Sy.tier>0&&!R.direct}),r);return i.userData.o=r,i}var tx=(e,t)=>i2({...T8,key:t,uniforms:{uAt:e},dHead:`uniform sampler2D uAt; varying vec4 vT; varying vec2 vUv2; varying vec4 vI;`,dFrag:`if(vT.x>.5&&(vT.x<1.5||vT.x>2.5)&&texture2D(uAt,vUv2).a<.45) discard; if(vI.w>.5&&vT.x>.5&&vT.w>1.-uWinter*.93-uAutumn*.18) discard;`}),nx=class{constructor(e,t,n,r,i,a){this.g=t,this.a=new gc(new Float32Array(i*4),4).setUsage(an),this.b=new gc(new Float32Array(i*4),4).setUsage(an),t.setAttribute(`iP`,this.a),t.setAttribute(`iR`,this.b),this.max=i,this.n=0,this.m=new fc(t,n),this.m.frustumCulled=!1,this.m.castShadow=a,this.m.receiveShadow=!0,r&&(this.m.customDepthMaterial=r),e.add(this.m)}add(e){if(this.n>=this.max)return;let t=this.n++*4,n=this.a.array,r=this.b.array;n[t]=e.x,n[t+1]=e.y,n[t+2]=e.z,n[t+3]=e.sc,r[t]=e.r,r[t+1]=e.q,r[t+2]=e.hs,r[t+3]=e.s}flush(){this.g.instanceCount=this.n,this.m.visible=this.n>0,this.a.clearUpdateRanges?.(),this.a.addUpdateRange?.(0,this.n*4),this.b.clearUpdateRanges?.(),this.b.addUpdateRange?.(0,this.n*4),this.a.needsUpdate=this.b.needsUpdate=!0}};function rx(e){let t={value:v8()};g8.at=t;let n=Ey(8),r=ex(!0,t,`tree`),i=tx(t,`tree`),a=ex(!1,t,`plant`),o=tx(t,`plant`);g8.TM=r,g8.arch=[[0,3],[0,14],[1,5],[2,6],[3,7],[4,8],[5,9]].map(([t,n])=>[0,1,2].map(a=>new nx(e,S8(t,n,a),r,i,a===0?260:a===1?1200:3300,a<2)));for(let e of U.trees){let t=n();e.q=t,e.r=n()*_8,e.sc=e.d*.98,e.hs=.92+n()*.2;let r=e.s===0?t<.5?0:1:e.s===3?5:e.s===4?t<.5?4:5:e.s===5&&t<.22?6:2+(t*3|0);e.a=r,e.s===4&&r===5&&(e.s=4),r===6&&(e.sc*=.7),e.s===0&&(e.hs=1+n()*.12)}g8.pl=[0,1,2,3].map(t=>new nx(e,C8(40+t,Sy.tier>1?74:44),a,o,900,Sy.tier>0)).concat([4,5,6,7,8].map(t=>new nx(e,w8(t),a,o,1700,Sy.tier>1)));for(let e of U.plants)e.q=n(),e.r=n()*_8,e.sc=e.s<4?Math.max(.7,e.d*.95):z(e.d*.95,.55,1.4),e.hs=e.s<4?.85+n()*.5:.8+n()*.5;g8.cells=new Map;for(let e of U.plants){let t=Math.floor(e.x/24)*1009+Math.floor(e.z/24);(g8.cells.get(t)||g8.cells.set(t,[]).get(t)).push(e)}cx(e),lx(e),g8.last=new F(1e9,0,0),g8.acc=9}var ix=new bc,ax=new ei,ox=new Eo;function sx(e,t){g8.acc+=e;let n=t.position;if(g8.acc<(R.fastCam?.06:.14))return;g8.acc=0,ax.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ix.setFromProjectionMatrix(ax);let r=[.55,.75,1,1.35][Sy.tier]*(R.lodK||1),i=34*r,a=120*r,o=R.sun?R.sun.shadow.camera.right*1.15:60,s=R.focus?.x||n.x,c=R.focus?.z||n.z,l=[520,800,2600,4e3][Sy.tier]*(n.y>60?2:1),u=H.uPlan.value>.93;for(let e of g8.arch)for(let t of e)t.n=0;if(!u)for(let e of U.trees){let t=e.x-n.x,r=e.z-n.z,u=n.y-e.y-e.sc*.6,d=Math.sqrt(t*t+r*r+u*u);if(d>l)continue;let f=Math.abs(e.x-s)<o&&Math.abs(e.z-c)<o;!f&&(ox.center.set(e.x,e.y+e.sc*.6,e.z),ox.radius=e.sc*.95,!ix.intersectsSphere(ox))||g8.arch[e.a][d<i?0:d<a||f&&d<a*1.6?1:2].add(e)}for(let e of g8.arch)for(let t of e)t.flush();for(let e of g8.pl)e.n=0;let d=[34,48,78,110][Sy.tier]*(R.lodK||1),f=d*1.9;if(!u&&n.y<90){let e=Math.ceil(f/24),t=Math.floor(n.x/24),r=Math.floor(n.z/24);for(let i=-e;i<=e;i++)for(let a=-e;a<=e;a++){let e=g8.cells.get((t+i)*1009+r+a);if(e)for(let t of e){let e=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);e>(t.s<4?f:d)||(ox.center.set(t.x,t.y+.4,t.z),ox.radius=t.sc*1.2,e>14&&!ix.intersectsSphere(ox))||g8.pl[t.s].add(t)}}}for(let e of g8.pl)e.flush();g8.grass.visible=g8.flowers.visible=n.y<40&&!u}function cx(e){let t=[16e3,42e3,13e4,23e4][Sy.tier],n=[13,19,32,42][Sy.tier],r=Ey(3);g8.R0=n;let i=new ym,a=[],o=[],s=Sy.tier>1?3:2;for(let e=0;e<=s;e++){let t=e/s;e===s?a.push(0,t,0):a.push(-1+t*.35,t,0,1-t*.35,t,0)}for(let e=0;e<s;e++){let t=e*2;e===s-1?o.push(t,t+1,t+2):o.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`position`,new I(a,3)),i.setAttribute(`normal`,new I(a.map((e,t)=>+(t%3==1)),3)),i.setIndex(o);let c=new Float32Array(t*4);for(let e=0;e<t;e++)c[e*4]=r()*2*n,c[e*4+1]=r()*2*n,c[e*4+2]=r(),c[e*4+3]=r();i.setAttribute(`iO`,new gc(c,4)),i.instanceCount=t;let l=`attribute vec4 iO; varying vec3 vG; varying float vY; uniform float uR; uniform vec3 uCol[25];`,u=`vec2 c0=uCam.xz; vec2 pw=mod(iO.xy-c0+uR,2.*uR)-uR+c0; vec2 mu_=mapUV(pw); vec4 mp=texture2D(uMapN,mu_); int mi=int(mp.r*255.+.5); float dd=length(pw-c0)/uR; bool ok=((mi>=1&&mi<=7)||mi==21||mi==24)&&mu_.x>0.&&mu_.x<1.&&mu_.y>0.&&mu_.y<1.; float ed=mp.g*4.25;`,d={key:`grass`,uniforms:{uR:{value:n},uCol:{value:null}},vHead:l,vBegin:`${u} float fade=1.-smoothstep(.62,1.,dd+iO.z*.25); float H=mi==1?.075:mi==7?1.05:mi==21?.24:mi==24?.40:mi==6?.38:mi==4?.36:mi==5?.46:mi==3?.34:.34; float n_=texture2D(uNoise,pw*.021).g; H*=.55+.9*iO.w; H*=.65+.8*n_; if(mi==1) H=min(H,.13); if(mi==21&&iO.z>.45) ok=false; H*=smoothstep(.0,.6,ed+.12)*(1.-uWinter*.35); float s=ok?fade:0.; s*=1.-smoothstep(0.,.3,uPlan); 
      float an=iO.z*43.98; float ca=cos(an),sa=sin(an); float t=position.y; float W=(mi==1?.0065:.0085)*(1.+dd*2.6)*(mi==7?1.5:1.); vec3 q=vec3(position.x*W,t*H,0.); float ln=(.25+.55*iO.w)*H; float ga=texture2D(uNoise,pw*.0075-uTime*uWindDir*.03).r; vec2 wd=uWindDir*uWind*(ga*ga*1.7+.1)*(.75+.25*sin(uTime*3.+iO.z*30.)); q=vec3(ca*q.x,q.y,sa*q.x); vec2 bend=(vec2(-sa,ca)*ln+wd*H*1.1)*t*t; vec2 fv=pw-uFoot.xy; float fd=length(fv); bend+=fv/max(fd,.05)*smoothstep(.75,.0,fd)*.34*t; q.xz+=bend; q.y*=1.-.32*clamp(length(bend)/max(H,.05),0.,1.)-.55*smoothstep(.55,.05,fd); q*=s;
      float gh=texture2D(uHgt,mu_).r; transformed=vec3(pw.x,gh-.01,pw.y)+q; vY=t; vec3 cc=uCol[mi]; if(mi==3) cc=uCol[2]*mix(1.,.9,iO.w); cc*=.62+.75*iO.w; cc=mix(cc,cc*vec3(1.35,1.2,.7),step(.8,fract(iO.z*7.))*(mi==1?.25:.8)); cc*=mix(vec3(.80,.90,.78),vec3(1.22,1.12,.98),smoothstep(.35,.8,texture2D(uNoise,pw*.0047).r*.65+texture2D(uNoise,pw*.031).g*.35)); if(uSnow>.02) cc=mix(cc,vec3(.75,.8,.86),uSnow*.6); vG=cc; if(!ok) transformed=vec3(0.,-50.,0.);`,fHead:`varying vec3 vG; varying float vY;`,fColor:`diffuseColor.rgb=vG*mix(.50,1.32,vY);`,fNormal:`normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`,fRough:`roughnessFactor=.8;`,fAO:`((1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.34)*(.6+.4*vY))`,fEnd:`vec3 Vv=normalize(uCam-vWPos); float bk=pow(max(dot(-Vv,uSunDir),0.),3.); gl_FragColor.rgb+=diffuseColor.rgb*uSunCol*bk*.28*vY*step(0.,uSunDir.y)*(1.-uCloud*.6)*(1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.7); float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.62,.28)*lp*lp*uNight*2.4;`,fPlan:``};g8.grassO=d;let f=new fc(i,r2(new Ef({side:2}),d));f.frustumCulled=!1,f.receiveShadow=!0,e.add(f),g8.grass=f;let p=[900,2400,7500,13e3][Sy.tier],m=n*1.25,h=new ym,g=new Float32Array(p*4);for(let e=0;e<p;e++)g[e*4]=r()*2*m,g[e*4+1]=r()*2*m,g[e*4+2]=r(),g[e*4+3]=r();let _=new y8;_.card(b8(0,1,0),b8(.25,1,.1),1,0,b8(0,1,0),1,0,1,0,3),_.card(b8(0,.98,0),b8(.2,.35,1),.9,0,b8(0,1,0),1,0,1,0,3);let v=_.p.length/3;_.v(-.04,0,0,0,1,0,0,0,0,0,1,0),_.v(.04,0,0,0,1,0,0,0,0,0,1,0),_.v(0,1,0,0,1,0,0,1,0,1,1,0),_.i.push(v,v+1,v+2);let y=_.geo();for(let e of[`position`,`normal`,`uv`,`aT`])h.setAttribute(e,y.attributes[e]);h.setIndex(y.index),h.setAttribute(`iO`,new gc(g,4)),h.instanceCount=p;let b={key:`flower`,uniforms:{uR:{value:m},uCol:{value:null},uAt:g8.at},vHead:l+`attribute vec4 aT; varying vec2 vU; varying float vK; varying vec3 vTi;`,vBegin:`${u} float fade=1.-smoothstep(.7,1.,dd); float r=iO.z; float cell=-1.; float sz=.05,H=.4; vTi=vec3(1.); if(mi==3&&r<.95){ cell=r<.62?5.:r<.80?6.:4.; sz=cell==4.?.16:.052; H=.42; } else if(mi==4&&r<.5){ cell=r<.28?6.:4.; sz=cell==4.?.14:.05; H=.40; if(r<.12){ vTi=vec3(1.9,1.35,.12); cell=6.; sz=.035; H=.28; } } else if(mi==5&&r<.30){ cell=7.; sz=.20; H=.62; } else if(mi==2&&r<.13){ cell=r<.06?4.:5.; sz=.05; H=.34; } else if(mi==1&&r<.05){ cell=6.; vTi=vec3(1.5,1.6,1.3); sz=.028; H=.075; } else if(mi==6&&r<.10){ cell=4.; sz=.10; H=.42; }
      float bloom=mi==3?uSpring*.55+(1.-uSpring)*(1.-uAutumn*.35):uSpring*.8+(1.-uSpring)*(1.-uAutumn*.5); bloom*=1.-uWinter; float s=(ok&&cell>=0.&&ed>.25&&iO.w<bloom+.02)?fade:0.; s*=1.-smoothstep(0.,.3,uPlan); H*=.75+.6*iO.w; float ga=texture2D(uNoise,pw*.0075-uTime*uWindDir*.03).r; vec2 wd=uWindDir*uWind*(ga*ga*1.7+.1)*H*.9+vec2(sin(uTime*2.6+iO.z*50.),cos(uTime*2.2+iO.w*50.))*.012; vec3 q; float an=iO.w*50.; if(aT.x<.5){ q=vec3(position.x*.05,position.y*H,0.); q.xz+=wd*position.y*position.y; } else { vec3 l=(position-vec3(0.,1.,0.))*sz; if(cell==7.) l=vec3(l.x*.5,(position.z>.3||position.z<-.3?0.:0.)+(uv.y<.5&&uv.y>.25?-1.:1.)*sz*.5,l.z); l=vec3(cos(an)*l.x+sin(an)*l.z,l.y,-sin(an)*l.x+cos(an)*l.z); q=l+vec3(wd.x,H,wd.y); } vec2 fv=pw-uFoot.xy; float fd=length(fv); q.xz+=fv/max(fd,.05)*smoothstep(.75,0.,fd)*.3*q.y; q.y*=1.-.5*smoothstep(.55,.05,fd); q*=s; vU=vec2(uv.x+mod(max(cell,0.),4.)*.25,uv.y+floor(max(cell,0.)/4.)*.5); vK=aT.x; transformed=vec3(pw.x,texture2D(uHgt,mu_).r,pw.y)+q; vG=vec3(0.); vY=position.y; if(s<=0.) transformed=vec3(0.,-50.,0.);`,fHead:`uniform sampler2D uAt; varying vec2 vU; varying float vK; varying vec3 vTi;`,fColor:`if(vK<.5) diffuseColor=vec4(.13,.20,.05,1.); else { vec4 t=texture2D(uAt,vU); diffuseColor=vec4(t.rgb*vTi*1.05,t.a); }`,fNormal:`normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`,fEnd:`float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.62,.28)*lp*lp*uNight*1.4;`,fPlan:``},x=new fc(h,r2(new Ef({side:2,alphaTest:.4}),b));x.frustumCulled=!1,x.receiveShadow=!0,e.add(x),g8.flowers=x,g8.flO=b}function lx(e){let[t,n]=o2(512,256),r=Ey(6),i=(e,t,i,a,o,s)=>{n.save(),n.translate(e+128,128),n.beginPath();for(let e=0;e<=160;e++){let r=e/160*_8,i=108+Math.abs(Math.sin(r*t/2+.3))*14-7+Math.sin(r*23)*2;n.lineTo(Math.cos(r)*i,Math.sin(r)*i)}n.closePath(),n.fillStyle=a,n.fill(),n.strokeStyle=o,n.lineWidth=s,n.stroke(),n.lineWidth=s*.8;for(let e=0;e<i;e++){let t=e/i*_8+r()*.2;n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(Math.cos(t+.1)*50,Math.sin(t+.1)*50,Math.cos(t)*(70+r()*30),Math.sin(t)*(70+r()*30)),n.stroke()}n.restore()};i(0,9,11,`#afbc91`,`#6c7153`,3),i(256,14,18,`#b6c39e`,`#59684f`,3);let a=new _l(t);a.anisotropy=4;let o=U.trees.slice(0,U.nSheet),s=U.plants,c=o.length+s.length,l=new ym;l.setAttribute(`position`,new I([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),l.setAttribute(`uv`,new I([0,0,1,0,1,1,0,1],2)),l.setIndex([0,2,1,0,3,2]);let u=new Float32Array(c*4),d=new Float32Array(c*4),f=[`#86966e`,`#939e6d`,`#a6ae7d`,`#83935e`,`#93a06f`,`#eee0b8`,`#cdc49b`,`#a6ae7d`,`#a1768a`].map(e=>{let t=new ua(e);return[t.r,t.g,t.b]});s.forEach((e,t)=>{u.set([e.x,e.y+.3,e.z,e.d*.5],t*4),d.set([...f[e.s],e.s>3?2:0],t*4)}),o.forEach((e,t)=>{t+=s.length,u.set([e.x,e.y+1.2,e.z,e.d*.55],t*4),d.set([1,1,1,+(e.s===0)],t*4)}),l.setAttribute(`iP`,new gc(u,4)),l.setAttribute(`iC`,new gc(d,4)),l.instanceCount=c;let p=new fc(l,new Cf({uniforms:{...H,t:{value:a}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 iP,iC; varying vec2 u; varying vec4 c; uniform float uPlan; void main(){ u=uv; c=iC; float a=iP.x*7.; vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xz; float s=iP.w*smoothstep(.35,.95,uPlan); gl_Position=projectionMatrix*viewMatrix*vec4(iP.x+p.x*s,iP.y,iP.z+p.y*s,1.); }`,fragmentShader:`uniform sampler2D t; uniform float uPlan; varying vec2 u; varying vec4 c; void main(){ vec4 q=texture2D(t,vec2(u.x*.5+(c.a>.5&&c.a<1.5?.5:0.),u.y)); if(c.r<.99||c.a>1.5){ vec3 b=c.rgb; if(c.a>1.5){ float d=length(u-.5); float a=atan(u.y-.5,u.x-.5); q.a=step(d,.16+.3*abs(sin(a*2.5))); q.rgb=b; } else q.rgb*=b/vec3(.43,.50,.28)*1.0; } if(q.a<.2) discard; gl_FragColor=vec4(q.rgb,q.a*smoothstep(.4,.9,uPlan)*.94);
#include <colorspace_fragment>
}`}));p.material.uniforms.t.value.colorSpace=Tt,p.frustumCulled=!1,p.renderOrder=20,p.visible=!1,e.add(p),g8.sym=p}var J={agents:[],seats:[],cats:[]},ux=Math.PI*2,dx=e=>{let t=new ua(e);return Math.round(t.r*255)*65536+Math.round(t.g*255)*256+Math.round(t.b*255)},fx=class e{constructor(){this.p=[],this.a=[],this.i=[]}add(t,n,r,i,a=0,o=0,s=0,c=!0){e.lo&&(n=Math.max(4,Math.round(n*.46)));let l=this.p.length/3;for(let[e,c,l,u=0,d=0]of t)for(let t=0;t<n;t++){let f=t/n*ux;this.p.push(o+u+Math.cos(f)*c,e,s+d+Math.sin(f)*l),this.a.push(r,i,a)}let u=t.length;for(let e=0;e<u-1;e++)for(let t=0;t<n;t++){let r=l+e*n+t,i=l+e*n+(t+1)%n;this.i.push(r,r+n,i,i,r+n,i+n)}if(c)for(let e of[0,u-1]){let c=t[e];this.p.push(o+(c[3]||0),c[0],s+(c[4]||0)),this.a.push(r,i,a);let u=this.p.length/3-1;for(let t=0;t<n;t++){let r=l+e*n+t,i=l+e*n+(t+1)%n;e?this.i.push(r,u,i):this.i.push(r,i,u)}}return this}ell(t,n,r,i,a,o,s,c,l=0,u=9,d=6,f=[0,1]){if(e.lo){if(Math.max(i,o)<.034)return this;d=Math.max(2,Math.round(d*.5))}let p=[];for(let e=0;e<=d;e++){let t=Cy(f[0],f[1],e/d)*Math.PI,r=Math.max(.02,Math.sin(t));p.push([n-Math.cos(t)*a,i*r,o*r])}return this.add(p,u,s,c,l,t,r)}tube(t,n,r,i,a,o,s,c,l,u,d=0,f=6){if(e.lo){if(Math.max(s,c)<.006&&l!==0)return this;f=3}let p=this.p.length/3,m=new F(i-t,a-n,o-r).normalize(),h=(Math.abs(m.y)>.9?new F(1,0,0):new F(0,1,0)).cross(m).normalize(),g=m.clone().cross(h);for(let[e,p,m,_]of[[t,n,r,s],[i,a,o,c]])for(let t=0;t<f;t++){let n=t/f*ux,r=Math.cos(n)*_,i=Math.sin(n)*_;this.p.push(e+h.x*r+g.x*i,p+h.y*r+g.y*i,m+h.z*r+g.z*i),this.a.push(l,u,d)}for(let e=0;e<f;e++){let t=p+e,n=p+(e+1)%f;this.i.push(t,n,t+f,n,n+f,t+f)}return this}ring(e,t,n,r,i,a,o,s=20,c=`x`){let l=new mf(r,i,5,s);c===`x`&&l.rotateY(Math.PI/2),l.translate(e,t,n);let u=this.p.length/3;this.p.push(...l.attributes.position.array);for(let e=0;e<l.attributes.position.count;e++)this.a.push(a,o,0);for(let e of l.index.array)this.i.push(u+e);return this}tri(e,t,n,r=0){let i=this.p.length/3;for(let i of e)this.p.push(...i),this.a.push(t,n,r);for(let t=1;t<e.length-1;t++)this.i.push(i,i+t,i+t+1);return this}geo(){let e=new ym;return e.setAttribute(`position`,new I(this.p,3)),e.setAttribute(`aP`,new I(this.a,3)),e.setIndex(this.i),e.computeVertexNormals(),e}};function px(){let e=new fx;e.add([[.8,.1,.085],[.84,.15,.108],[.9,.158,.112],[.965,.152,.108]],12,0,2),e.add([[.93,.15,.108],[1,.148,.104],[1.1,.138,.096],[1.22,.153,.102,0,.004],[1.33,.17,.106,0,.004],[1.39,.17,.098],[1.43,.14,.086],[1.462,.085,.066],[1.48,.058,.055]],12,0,1),e.add([[1.44,.056,.055],[1.55,.048,.05,0,.006]],8,1,0),e.ell(0,1.625,.012,.079,.112,.095,1,0,0,14,9),e.ell(0,1.612,.104,.0105,.019,.013,1,0,0,8,5);for(let t of[-1,1])e.ell(t*.031,1.638,.0965,.0085,.0115,.007,1,5,0,8,5),e.ell(t*.08,1.62,.008,.012,.026,.018,1,0,0,6,4),e.tube(t*.018,1.665,.101,t*.046,1.667,.088,.0045,.0035,1,4);for(let t of[-1,1])e.tube(0,1.5705,.0985,t*.013,1.573,.0965,.0042,.0042,1,6),e.tube(t*.013,1.573,.0965,t*.025,1.58,.0915,.0042,.0028,1,6);e.ell(0,1.648,-.006,.092,.105,.108,1,4,1,14,6,[.46,1]),e.ell(0,1.62,-.03,.088,.085,.085,1,4,1,12,5,[.2,.7]),e.ell(0,1.648,-.008,.095,.108,.11,1,4,2,14,6,[.46,1]),e.add([[1.36,.06,.025,0,-.095],[1.45,.092,.045,0,-.078],[1.56,.095,.062,0,-.048],[1.66,.092,.075,0,-.034]],12,1,4,2),e.ell(0,1.648,-.008,.094,.106,.11,1,4,3,14,6,[.46,1]),e.ell(0,1.745,-.055,.045,.042,.045,1,4,3),e.ell(0,1.62,-.032,.086,.08,.083,1,4,3,10,4,[.25,.7]),e.ell(0,1.64,-.014,.1,.125,.112,1,7,4,14,7,[.3,1]),e.add([[1.38,.135,.105,0,.004],[1.46,.1,.088],[1.53,.078,.078,0,-.01],[1.6,.092,.085,0,-.03]],12,1,7,4),e.ell(0,1.66,-.002,.097,.108,.112,1,7,9,14,5,[.55,1]),e.tri([[-.075,1.7,.09],[.075,1.7,.09],[.05,1.692,.175],[-.05,1.692,.175]],1,7,9),e.add([[1.05,.1,.055,0,-.15],[1.12,.125,.075,0,-.155],[1.34,.12,.07,0,-.155],[1.41,.08,.04,0,-.14]],10,0,8,5),e.add([[.56,.2,.19],[.72,.185,.165],[.9,.155,.115],[.95,.14,.1]],14,0,2,6,0,0,!1);for(let t of[1,-1]){let n=t>0?2:4,r=t>0?6:8;e.add([[.9,.083,.088],[.78,.082,.086],[.62,.066,.07],[.5,.055,.058]].reverse().map(e=>[...e,t*.083]),9,n,2),e.ell(t*.083,.5,0,.055,.055,.058,n,2,0,8,4),e.add([[.07,.034,.038],[.16,.04,.043],[.34,.054,.058,0,-.006],[.5,.054,.056]].map(e=>[e[0],e[1],e[2],t*.083,e[4]||0]),9,n+1,9),e.ell(t*.083,.045,.042,.044,.045,.118,n+1,3,0,9,5),e.add([[0,.046,.122],[.016,.046,.122]].map(e=>[...e,t*.083,.042]),9,n+1,6),e.ell(t*.168,1.392,0,.05,.046,.05,r,1,0,8,5),e.add([[1.13,.036,.037,t*.206],[1.27,.041,.043,t*.196],[1.36,.046,.048,t*.182],[1.41,.034,.038,t*.16]],8,r,1),e.ell(t*.21,1.13,0,.037,.037,.038,r,10,0,7,4),e.add([[.885,.024,.026],[1,.031,.033],[1.13,.036,.037]].map(e=>[...e,t*.21]),8,r+1,10),e.ell(t*.21,.845,.006,.022,.055,.032,r+1,0,0,7,5),e.ell(t*.198,.868,.03,.012,.026,.014,r+1,0,0,5,3)}let t=[];for(let e=0;e<=4;e++){let n=e/4*1.12;t.push([2.02+Math.cos(n)*.42-.2,Math.max(.01,Math.sin(n)*.64),Math.max(.01,Math.sin(n)*.64),-.13,.12])}return e.add(t.reverse(),10,0,8,7,0,0,!1),e.tube(-.17,1.1,.27,-.13,2.24,.12,.009,.009,0,5,7),e.add([[1.09,.026,.026],[1.17,.034,.034]],8,10,6,8,-.21,.3),e.add([[1.06,.1,.03],[1.1,.1,.035]],8,10,5,10,0,.36),e.tube(.05,1.1,.36,.05,1.34,.4,.004,.003,10,6,10),e.geo()}var mx={vHead:`attribute vec3 aP; attribute vec4 iA,iB,iC,iJ0,iJ1,iJ2; varying vec3 vC; flat varying float vS;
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
    vec3 tp=up(iC.x),bt=up(iC.y),ac=up(iC.z); vC=sl<.5?sk:sl<1.5?tp:sl<2.5?bt:sl<3.5?vec3(.80,.78,.72):sl<4.5?hr:sl<5.5?vec3(.012):sl<6.5?vec3(.62,.30,.24):sl<7.5?ac:sl<8.5?ac:sl<9.5?(sh?sk:bt):(ts?sk:tp);`},hx={fHead:`varying vec3 vC; flat varying float vS;`,fColor:`diffuseColor.rgb=vC*(vS>.5&&vS<2.5?.86+.28*texture2D(uNoise,gl_FragCoord.xy*.0+vWPos.xy*vec2(1.3,2.1)+vWPos.z).r:1.);`,fPlan:`if(uPlan>.75) discard;`,fEnd:`float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.66,.34)*lp*uNight*1.6; vec3 Vv=normalize(uCam-vWPos); gl_FragColor.rgb+=(uHor*.10+uSunCol*.035*max(uSunDir.y,0.))*pow(1.-abs(dot(normalize(inverseTransformDirection(normal,viewMatrix)),Vv)),3.)*(.25+vC);`},gx=class{constructor(e,t,n,r,i,a={}){this.at={},this.max=r,this.g=t;for(let[e,n]of Object.entries(i)){let i=new gc(new Float32Array(r*n),n).setUsage(an);t.setAttribute(e,i),this.at[e]=i}this.n=0;let o=new fc(t,r2(new(a.std?Tf:Ef)({side:2}),n));o.customDepthMaterial=i2({...n,dHead:void 0}),o.frustumCulled=!1,o.castShadow=!0,o.receiveShadow=!0,e.add(o),this.m=o}put(e,t,...n){this.at[e].array.set(n,t*this.at[e].itemSize)}flush(e=this.n){this.g.instanceCount=e,this.m.visible=e>0;for(let t of Object.values(this.at))t.clearUpdateRanges(),t.addUpdateRange(0,e*t.itemSize),t.needsUpdate=!0}};function _x(e,t,n,r=1,i=0,a=0){if(e.fill(0),e[11]=.06,t===`move`){let t=Math.sin(n),o=Math.cos(n),s=z((r-1.1)/1.2),c=Math.min(r,1)*.46+s*.36;e[0]=t*c+s*.12,e[1]=-t*c+s*.12,e[2]=.06+Math.max(0,o)*(.75*Math.min(r,1)+s*.75),e[3]=.06+Math.max(0,-o)*(.75*Math.min(r,1)+s*.75),e[4]=-t*c*.85,e[5]=t*c*.85,e[6]=e[7]=.16+.22*Math.min(r,1)+s*1.15,e[8]=.03*r+s*.11,e[9]=-.82*(1-Math.cos(c*Math.abs(t)))*.7+s*.03*Math.abs(o),r<.05&&(e[8]=Math.sin(i*1.3+a)*.01,e[10]=Math.sin(i*.31+a*7)*.5,e[4]=.04+Math.sin(i*.9+a)*.02,e[6]=e[7]=.16)}else if(t===`sit`)e[0]=e[1]=1.42,e[2]=e[3]=1.4+.12*Math.sin(a*9),e[1]+=.1*Math.sin(a*5),e[4]=e[5]=.42,e[6]=e[7]=.92,e[8]=.03+.02*Math.sin(i*.8+a),e[9]=-.36,e[10]=Math.sin(i*.27+a*11)*.6,e[11]=0;else if(t===`cycle`){let t=Math.sin(n),r=Math.cos(n);e[0]=.86+.4*t,e[1]=.86-.4*t,e[2]=1.12+.42*r+.3*t,e[3]=1.12-.42*r-.3*t,e[8]=.52,e[4]=e[5]=1.3,e[6]=e[7]=.22,e[9]=.075,e[11]=0}else if(t===`coast`)e[0]=1.02,e[1]=.66,e[2]=1.35,e[3]=.86,e[8]=.48,e[4]=e[5]=1.28,e[6]=e[7]=.22,e[9]=.075,e[11]=0;else if(t===`clap`)e[4]=e[5]=.95,e[6]=e[7]=.95,e[11]=-.12+.2*Math.abs(Math.sin(i*9+a*6)),r>1&&(e[0]=e[1]=1.42,e[2]=e[3]=1.4,e[9]=-.36);else if(t===`cheer`)e[4]=2.7+.25*Math.sin(i*8+a),e[5]=2.7-.25*Math.sin(i*8+a),e[6]=e[7]=.3,e[11]=.2,e[9]=.05*Math.abs(Math.sin(i*7+a));else if(t===`control`)e[4]=e[5]=.42,e[6]=e[7]=1.15,e[11]=-.17,e[8]=-.03;else if(t===`phone`)e[5]=.75,e[7]=1.7,e[4]=.1,e[6]=.3,e[8]=.04,e[11]=.02;else if(t===`wave`)e[5]=2.5,e[7]=.35,e[11]=.12+.28*Math.sin(i*10),e[4]=.05,e[6]=.2,e[11]=.15,e[5]+=.22*Math.sin(i*9);else if(t===`air`)e[0]=.55,e[1]=.15,e[2]=.8,e[3]=.5,e[4]=e[5]=-.1,e[11]=.9,e[6]=e[7]=.4,e[8]=.06;else if(t===`swing`)e[0]=e[1]=1.35+.3*r,e[2]=e[3]=1.3-r,e[4]=e[5]=1.55,e[6]=e[7]=.7,e[8]=-.28*r,e[9]=-.36;else if(t===`crouch`)e[0]=e[1]=1.7,e[2]=e[3]=2.2,e[8]=.75,e[9]=-.52,e[4]=e[5]=.9,e[6]=e[7]=.3;else if(t===`paint`)e[5]=1.15+.12*Math.sin(i*3),e[7]=.5+.12*Math.cos(i*2.3),e[4]=.5,e[6]=1.4;else if(t===`dance`){let t=Math.sin(i*5.2+a);e[0]=.12*t,e[1]=-.12*t,e[2]=.2+.2*t,e[3]=.2-.2*t,e[4]=1.2+.6*t,e[5]=1.2-.6*t,e[6]=e[7]=1.2,e[9]=-.03+.02*Math.abs(t),e[11]=.3}else if(t===`ground`)e[0]=1.5,e[1]=1.62+.1*Math.sin(a),e[2]=.1,e[3]=.35+.3*Math.sin(a*3),e[8]=-.1,e[9]=-.8,e[4]=-.3,e[5]=.55+.25*Math.sin(i*.7+a),e[6]=.1,e[7]=1.1+.35*Math.sin(i*.9+a*2),e[10]=Math.sin(i*.4+a*7)*.6,e[11]=.12;else if(t===`stretch`){let t=(i*.16+a)%1,n=.5-.5*Math.cos(t*6.283);e[4]=e[5]=.1+2.8*n,e[6]=e[7]=.15,e[11]=.12+.5*n*(1-n)*4,e[0]=t>.5?-.5*Math.sin((t-.5)*6.283):0,e[1]=t>.5?.7*Math.sin((t-.5)*6.283):0,e[3]=t>.5?.8*Math.sin((t-.5)*6.283):0,e[9]=t>.5?-.1*Math.sin((t-.5)*6.283):0}else t===`lie`?e[0]=e[1]=0:t===`umb`&&(e[5]=.55,e[7]=1.5);return e}var vx={SHORT:2,LONG:4,BUN:8,SCARF:16,PACK:32,SKIRT:64,UMB:128,CUP:256,CAP:512,CTRL:1024,SHORTS:2048,TEE:4096},yx=[`#c9493f`,`#e8e2d3`,`#2f4858`,`#d9a441`,`#7d9a6c`,`#8c6a9e`,`#f1ede4`,`#34506b`,`#b9674b`,`#9fb7c4`,`#424649`,`#d8c4a5`,`#5f7f73`,`#c98f9c`],bx=[`#2c3440`,`#4b4a45`,`#6d7480`,`#c4b69b`,`#3b4a63`,`#7a6a58`,`#23262b`],xx=[`#c9493f`,`#2f4858`,`#d9a441`,`#d7d0c0`,`#7d9a6c`,`#b98aa8`],Sx=(e,t=V)=>e[t()*e.length|0];function Cx(e=V,t=!1){let n=e(),r=n<.48?vx.SHORT:n<.7?vx.LONG:n<.84?vx.BUN:vx.SCARF;r!==vx.SCARF&&e()<.14&&(r|=vx.CAP),e()<.25&&(r|=vx.PACK),r&(vx.LONG|vx.BUN|vx.SCARF)&&e()<.28&&(r|=vx.SKIRT),R.night,R.seasonNow===1&&!(r&vx.SCARF)?r|=(e()<.55?vx.SHORTS:0)|(e()<.8?vx.TEE:0):R.seasonNow===0&&e()<.4&&!(r&vx.SCARF)&&(r|=vx.TEE),t&&(r|=vx.SHORTS);let i=e()<.55?0:e()<.7?1:e()<.7?2:3;return{fl:r,top:dx(Sx(yx,e)),bot:dx(Sx(bx,e)),acc:dx(Sx(xx,e)),sk:i+z(e()*.75+.05,0,.95)}}function wx(e){let t={iA:4,iB:4,iC:4,iJ0:4,iJ1:4,iJ2:4};J.people=new gx(e,px(),{...mx,...hx,key:`human`},420,t),fx.lo=1,J.peopleLo=new gx(e,px(),{...mx,...hx,key:`human`},420,t),fx.lo=0,J.nh=J.nl=0,J.cx=J.cz=0,l5(e),d5(e),Ex(),J.pop=[34,60,120,190][Sy.tier],J.cyc=[5,8,16,24][Sy.tier],J.R=[75,95,150,190][Sy.tier],J.ng=new Map,U.walk.x.forEach((e,t)=>{let n=Math.floor(e/20)*1009+Math.floor(U.walk.z[t]/20);(J.ng.get(n)||J.ng.set(n,[]).get(n)).push(t)})}function Tx(e,t,n){let r=(t.x-J.cx)**2+(t.z-J.cz)**2>[81,196,676,1600][Sy.tier],i=r?J.peopleLo:J.people,a=r?J.nl++:J.nh++;i.put(`iA`,a,t.x,t.y,t.z,t.yaw),i.put(`iB`,a,0,t.sc||1,t.hd||1,t.fl),i.put(`iC`,a,t.top,t.bot,t.acc,t.sk),i.put(`iJ0`,a,n[0],n[1],n[2],n[3]),i.put(`iJ1`,a,n[4],n[5],n[6],n[7]),i.put(`iJ2`,a,n[8],n[9],n[10],n[11])}function Ex(){let e=(e,t,n,r,i)=>J.seats.push({x:e,z:t,y:n,yaw:r,tag:i,who:null});for(let t of U.solids){let n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2,i=o3(n,r),a=t.hi-i;if(a<.36||a>.56||t.lo>i+.4)continue;let o=t.p,s=0,c=0,l=0;for(let e=0;e<o.length;e+=2){let t=(e+2)%o.length,n=Math.hypot(o[t]-o[e],o[t+1]-o[e+1]);l+=n,n>s&&(s=n,c=e)}if(l>90||s>26||o.length>24)continue;let u=(c+2)%o.length,d=(o[u]-o[c])/s,f=(o[u+1]-o[c+1])/s,p=Math.abs((t.x1-t.x0)*f)+Math.abs((t.z1-t.z0)*d);if(p>6.5&&s>2)continue;let m=-1e9,h=0;for(let e of[1,-1]){let a=-f*e,o=d*e,s=0;for(let e of[1,1.8,3]){let c=a3(n+a*e,r+o*e);(c>=8&&c<=12||c===20)&&(s+=2),c===18&&(s+=3),m3(n+a*e,r+o*e,i+2,0)>t.hi+.15&&(s-=5)}s>m&&(m=s,h=Math.atan2(a,o))}let g=s<1?1:Math.min(8,Math.floor(s/.8));for(let i=0;i<g;i++){let a=(i+.5)/g,l=o[c]+d*s*a,u=o[c+1]+f*s*a,m=Math.min(p,.55)/2,_=n-l,v=r-u,y=_*-f+v*d;e(l+-f*Math.sign(y)*m,u+d*Math.sign(y)*m,t.hi,h,`bench`)}}for(let[t,n]of[[U.world.theatre,`theatre`],[U.world.forum,`forum`]])for(let[r,i]of t.rows){let a=Math.floor(ux*r/.72);for(let o=0;o<a;o++){let s=o/a*ux,c=t.center[0]+Math.cos(s)*r,l=-t.center[1]+Math.sin(s)*r,u=o3(c,l),d=m3(c,l,u+9,0);d-u>i+.3&&d-u<i+.6&&e(c,l,d,Math.atan2(t.center[0]-c,-t.center[1]-l),n)}}J.sg=new Map,J.seats.forEach(e=>{let t=Math.floor(e.x/20)*1009+Math.floor(e.z/20);(J.sg.get(t)||J.sg.set(t,[]).get(t)).push(e)})}function e5(e,t,n,r,i){let a=Math.ceil(r/20),o=Math.floor(t/20),s=Math.floor(n/20);for(let t=-a;t<=a;t++)for(let n=-a;n<=a;n++){let r=e.get((o+t)*1009+s+n);if(r)for(let e of r)i(e)}}function t5(e,t,n=2.2){let r=null,i=n;return e5(J.sg,e,t,n,n=>{if(n.who)return;let a=Math.hypot(n.x-e,n.z-t);a<i&&(i=a,r=n)}),r}function n5(e,t,n=30){let r=-1,i=n;return e5(J.ng,e,t,n,n=>{let a=Math.hypot(U.walk.x[n]-e,U.walk.z[n]-t);a<i&&(i=a,r=n)}),r}var r5=new Float32Array(12);function i5(e,t,n){let r=U.walk;for(let i=0;i<12;i++){let i=V()*ux,a=J.R*(n?Math.sqrt(V()):.82+V()*.15),o=n5(e+Math.cos(i)*a,t+Math.sin(i)*a,14);if(o<0||!r.adj[o].length)continue;let s=V()<.1,c=!s&&V()<.12,l={...Cx(V,s),k:`walk`,x:r.x[o]+(V()-.5),z:r.z[o]+(V()-.5),y:0,yaw:V()*ux,from:-1,to:o,off:(V()-.5)*1.3,sp:c?2.7+V()*.5:1.05+V()*.5,v:0,ph:V()*6,sc:s?.64+V()*.1:.95+V()*.11,hd:s?1.22:1,h:V(),wait:0,kid:s,jog:c,pose:V()<.06?`phone`:null};if(c?l.fl=l.fl&~(vx.PACK|vx.SKIRT)|vx.TEE|vx.SHORTS:V()<.1&&(l.fl|=vx.CUP),!s&&!c&&V()<.085&&(l.dog={x:l.x+.6,z:l.z,yaw:0,ph:0,c:Sx([[`#c79a63`,`#f1e6d2`],[`#3a302a`,`#6b4a33`],[`#e9e2d4`,`#8f7f6b`],[`#8a6240`,`#33271f`]]),sc:.75+V()*.45}),J.agents.push(l),!s&&V()<.22){let e={...l,...Cx(),off:l.off+.75,h:V(),dog:null,mate:l,ph:V()*6,sc:V()<.3?.66:.95+V()*.1};e.sc<.8&&(e.hd=1.22,e.kid=!0),J.agents.push(e)}return l}}function a5(e,t){let n=U.cycle;for(let r=0;r<30;r++){let r=V()*n.n|0,i=Math.hypot(n.x[r]-e,n.z[r]-t);if(i<40||i>J.R*2.2||!n.adj[r].length)continue;let a=Cx();a.fl&=~(vx.SKIRT|vx.UMB|vx.CUP),J.agents.push({...a,k:`cyc`,x:n.x[r],z:n.z[r],y:0,yaw:0,from:-1,to:n.adj[r][V()*n.adj[r].length|0],sp:3.6+V()*2.2,v:3,ph:0,sc:1,hd:1,h:V(),w:0,bc:dx(Sx([`#c9493f`,`#f0ece2`,`#2f4858`,`#d9a441`,`#5f7f73`,`#23262b`]))});return}}function o5(e,t){let n=e.adj[t.to];if(!n.length)return t.from;let r=-1,i=-1e9,a=t.from<0?Math.sin(t.yaw):e.x[t.to]-e.x[t.from],o=t.from<0?Math.cos(t.yaw):e.z[t.to]-e.z[t.from],s=Math.hypot(a,o)||1;for(let c of n){if(c===t.from&&n.length>1)continue;let l=e.x[c]-e.x[t.to],u=e.z[c]-e.z[t.to],d=Math.hypot(l,u)||1,f=(a*l+o*u)/s/d+(t.k===`cyc`?.9:1.3)*V();f>i&&(i=f,r=c)}return r}function s5(e,t,n,r){J.nh=J.nl=0,J.cx=r.position.x,J.cz=r.position.z;let i=J.agents,a=n.x,o=n.z,s=H.uRain.value>.25,c=J.R*1.12;R.seasonNow=R.E.season;let l=R.E.hour>7&&R.E.hour<21.5?1:R.E.hour>5.5&&R.E.hour<23.8?.5:.16,u=J.pop*l*(s?.55:1);for(let e=i.length-1;e>=0;e--){let t=i[e];if(t.keep)continue;let n=t.k===`cyc`?J.R*2.4:c;(Math.hypot(t.x-a,t.z-o)>n||t.dead)&&(t.seat&&(t.seat.who=null),i[e]=i[i.length-1],i.pop())}let d=0,f=0;for(let e of i)e.k===`cyc`?f++:e.hide||e.keep||d++;if(!J.booted||Math.hypot(a-J.lx,o-J.lz)>60){J.booted=!0;for(let e=d;e<u;e++)i5(a,o,!0);c5(a,o,l)}else d<u&&i5(a,o,!1);f<J.cyc*l*(s?.4:1)&&a5(a,o),J.lx=a,J.lz=o;let p=J.bikes,m=J.parkedDraw(r,p),h=0,g=0,_=H.uPlan.value<.75;for(let r of i){if(r.hide)continue;let i=Math.hypot(r.x-n.x,r.z-n.z);if(r.k===`walk`){if(r.wait>0)r.wait-=e,r.v=B(r.v,0,8,e),r.wait<=0&&r.pose===`wave`&&(r.pose=null);else{let t=U.walk,a=t.x[r.to],o=t.z[r.to],c=a-r.x,l=o-r.z,u=Math.hypot(c,l)||1;a+=-l/u*r.off,o+=c/u*r.off;let d=a-r.x,f=o-r.z;if(Math.hypot(d,f)<1.1||u<1+Math.abs(r.off)){let e=o5(t,r);if(r.from=r.to,r.to=e,!r.jog&&!r.dog&&!r.mate&&V()<.012*!s){let e=t5(r.x,r.z,7);e&&e.tag===`bench`&&(r.k=`toSeat`,r.seat=e,e.who=r)}else!r.jog&&V()<.004&&(r.wait=3+V()*6,r.pose=V()<.5?`phone`:null)}let p=Math.atan2(d,f),m=r.sp*(s?1.3:1);if(i<1.7&&!n.bike){let e=Ty(p,Math.atan2(n.x-r.x,n.z-r.z));Math.abs(e)<1.2&&(p-=+Math.sign(e||1),m*=.7)}if(n.bike&&i<6&&n.speed>2){let e=Math.atan2(n.x-r.x,n.z-r.z);i<2.4&&(p=e+Math.PI,m=2.4),R.bell>0&&(p=e+Math.PI/2)}r.yaw+=Ty(r.yaw,p)*Math.min(1,e*5),r.v=B(r.v,m,4,e),r.x+=Math.sin(r.yaw)*r.v*e,r.z+=Math.cos(r.yaw)*r.v*e;let h=a3(r.x,r.z);(h===18||h===19)&&(r.x-=Math.sin(r.yaw)*r.v*e*2,r.z-=Math.cos(r.yaw)*r.v*e*2,r.yaw+=1.6,r.off=0)}i<2.6&&!r.greet&&R.mode===`walk`&&V()<e*.7&&(r.greet=1,V()<.55&&!r.jog&&(r.wait=1.8,r.pose=`wave`,r.face=1,R.say?.(r))),r.pose===`wave`&&r.wait>0&&(r.yaw+=Ty(r.yaw,Math.atan2(n.x-r.x,n.z-r.z))*Math.min(1,e*7)),r.ph+=r.v*e*(r.kid?5.8:4.15-(r.jog?.9:0)),r.y=B(r.y||o3(r.x,r.z),o3(r.x,r.z),14,e)}else if(r.k===`toSeat`){let n=r.seat,i=n.x+Math.sin(n.yaw)*.35-r.x,a=n.z+Math.cos(n.yaw)*.35-r.z,o=Math.hypot(i,a);r.yaw+=Ty(r.yaw,Math.atan2(i,a))*Math.min(1,e*6),r.v=B(r.v,r.sp,4,e),r.x+=i/o*r.v*e,r.z+=a/o*r.v*e,r.ph+=r.v*e*4.1,r.y=o3(r.x,r.z),o<.3&&(r.k=`sit`,r.till=t+20+V()*60,r.x=n.x,r.z=n.z,r.yaw=n.yaw,r.y=n.y),o>14&&(r.k=`walk`,n.who=null,r.seat=null)}else if(r.k===`sit`){if(r.till<t&&!r.fix){r.k=`walk`,r.x+=Math.sin(r.yaw)*.5,r.z+=Math.cos(r.yaw)*.5,r.y=o3(r.x,r.z),r.seat.who=null,r.seat=null;let e=n5(r.x,r.z,25);e<0?r.dead=!0:(r.to=e,r.from=-1)}}else if(r.k===`cyc`){let t=U.cycle,a=t.x[r.to]-r.x,o=t.z[r.to]-r.z,s=Math.hypot(a,o)||1,c=-o/s*.65,l=a/s*.65;if(s<2.2){let e=o5(t,r);r.from=r.to,r.to=e}let u=r.sp;i<7&&Math.abs(Ty(r.yaw,Math.atan2(n.x-r.x,n.z-r.z)))<.6&&(u=Math.min(u,n.bike?n.speed:.6));let d=Math.atan2(a+c,o+l),f=Ty(r.yaw,d);r.yaw+=f*Math.min(1,e*3.2),r.v=B(r.v,u*(1-Math.min(.5,Math.abs(f)*.4)),1.5,e),r.x+=Math.sin(r.yaw)*r.v*e,r.z+=Math.cos(r.yaw)*r.v*e,r.y=o3(r.x,r.z),r.ph+=r.v*e*1.25,r.w+=r.v*e/.34,r.lean=B(r.lean||0,z(-f*.5,-.25,.25),5,e),_&&m<p.max&&u5(m++,r.x,r.y,r.z,r.yaw,r.w,r.ph,f*.5,r.lean,r.bc)}else r.k===`ghost`&&_&&m<p.max&&u5(m++,r.x,r.y,r.z,r.yaw,r.w,r.ph,0,0,r.bc);if(r.fn&&r.fn(r,e,t),!_||h>=415)continue;let a=r.fl;if(s&&r.k!==`cyc`&&!r.kid&&!r.fix&&(r.fl|=vx.UMB),r.J?r5.set(r.J):r.k===`sit`?_x(r5,r.act||`sit`,r.ph,2,t,r.h*9):r.k===`cyc`||r.k===`ghost`?_x(r5,`cycle`,r.ph):r.k===`still`?_x(r5,r.act||`move`,r.ph,0,t,r.h*9):(_x(r5,`move`,r.ph,r.v/(r.kid?1:1.35),t,r.h*9),r.wait>0&&r.pose?_x(r5,r.pose,r.ph,1,t,r.h*9):r.pose===`phone`&&(r5[5]=.75,r5[7]=1.7),r.fl&vx.UMB?(r5[5]=.55,r5[7]=1.45):r.fl&vx.CUP&&(r5[5]=.1,r5[7]=1.35)),Tx(h++,r.k===`cyc`?{...r,y:r.y}:r,r5),r.fl=a,r.dog){let n=r.dog,i=r.x-Math.cos(r.yaw)*.7+Math.sin(r.yaw)*.5,a=r.z+Math.sin(r.yaw)*.7+Math.cos(r.yaw)*.5,o=i-n.x,s=a-n.z,c=Math.hypot(o,s);if(c>.15){n.yaw+=Ty(n.yaw,Math.atan2(o,s))*Math.min(1,e*6);let t=Math.min(c*2.2,3.4);n.x+=o/c*t*e,n.z+=s/c*t*e,n.ph+=t*e*9,n.v=t}else n.v=0;f5(g++,n.x,o3(n.x,n.z),n.z,n.yaw,n.ph,Math.min(1,n.v*.7),0,n.sc,n.c,0,t)}}n.show&&_&&Tx(h++,n.body,n.J),n.bike&&_&&u5(m++,n.x,n.y,n.z,n.yaw,n.wheel,n.crank,n.steer,n.lean,n.bikeCol,n.pitch||0),J.people.flush(J.nh),J.peopleLo.flush(J.nl),p.flush(m),m5(e,t,n,r,g,_)}function c5(e,t,n=1,r,i){e5(J.sg,e,t,r?60:J.R,e=>{if(e.who||r&&e.tag!==r||J.agents.length>380)return;let t=i??(e.tag===`theatre`?R.E.hour>17&&R.E.hour<22.5?.16:.05:(e.tag,.1))*n*(H.uRain.value>.3?.1:1);if(V()>t)return;let a=V()<.1,o={...Cx(V,a),k:`sit`,x:e.x,z:e.z,y:e.y,yaw:e.yaw,seat:e,sp:1.2,v:0,ph:0,from:-1,to:-1,sc:a?.72:.95+V()*.1,hd:a?1.2:1,h:V(),till:R.t+40+V()*160,off:0,wait:0,tag:e.tag,kid:a};o.fl&=~vx.PACK,e.who=o,J.agents.push(o)})}function l5(e){let t=new fx,n=.34,r=-.5,i=.54,a=(e,n,r,i=0,a=0)=>t.tube(0,e[0],e[1],0,n[0],n[1],r,r,a,i,0,6);for(let[e,a]of[[r,1],[i,2]]){t.ring(0,n,e,.318,.022,a,1,26),t.ring(0,n,e,.29000000000000004,.01,a,2,22);for(let r=0;r<9;r++){let i=r/9*ux;t.tube(0,n,e,0,n+Math.cos(i)*.29000000000000004,e+Math.sin(i)*.29000000000000004,.0035,.0035,a,2,0,3)}t.tube(-.05,n,e,.05,n,e,.025,.025,a,2)}a([.3,-.06],[.8,-.2],.018),a([.3,-.06],[.72,.36],.021),a([.74,-.19],[.84,.33],.017);for(let e of[-.035,.035])t.tube(e,.3,-.06,e,n,r,.01,.01,0,0),t.tube(e,.74,-.18,e,n,r,.009,.009,0,0),t.tube(e,.7,.37,e,n,i,.012,.01,4,0);a([.68,.375],[.92,.3],.019,0,4),a([.8,-.2],[.93,-.235],.013,2),t.ell(0,.955,-.25,.065,.03,.135,0,1,0,9,5),t.tube(-.27,1,.27,.27,1,.27,.012,.012,4,2),a([.92,.3],[1,.28],.014,2,4);for(let e of[-1,1])t.tube(e*.27,1,.27,e*.3,.985,.16,.017,.017,4,1);t.ring(0,.3,-.06,.085,.008,3,2,16);for(let e of[1,-1])t.tube(e*.06,.3,-.06,e*.06,.3+e*.165,-.06,.012,.012,3,2),t.tube(e*.06,.3+e*.165,-.06,e*.15,.3+e*.165,-.06,.018,.018,3,1);for(let e of[-.16,.16])t.tube(e,.86,.4,e,.86,.62,.005,.005,4,2),t.tube(e,.7,.42,e,.7,.6,.005,.005,4,2),t.tube(e,.7,.42,e,.86,.4,.005,.005,4,2),t.tube(e,.7,.6,e,.86,.62,.005,.005,4,2);for(let e of[.4,.62])t.tube(-.16,.86,e,.16,.86,e,.006,.006,4,2);for(let e=0;e<5;e++)t.tube(-.16+e*.08,.7,.42,-.16+e*.08,.7,.6,.004,.004,4,2),t.tube(-.16+e*.08,.7,.61,-.16+e*.08,.86,.62,.004,.004,4,2);t.ell(0,.8,.655,.035,.035,.03,4,3),t.ell(0,.72,-.62,.022,.03,.015,0,4);for(let[e,a,o,s]of[[r,0,-.5,2],[i,4,-.9,1.1]])for(let r=0;r<7;r++){let i=Cy(o,s,r/7),c=Cy(o,s,(r+1)/7),l=.375;t.tri([[-.028,n+Math.cos(i)*l,e-Math.sin(i)*l],[.028,n+Math.cos(i)*l,e-Math.sin(i)*l],[.028,n+Math.cos(c)*l,e-Math.sin(c)*l],[-.028,n+Math.cos(c)*l,e-Math.sin(c)*l]],a,0)}J.bikes=new gx(e,t.geo(),{key:`bike`,vHead:`attribute vec3 aP; attribute vec4 iA,iB; attribute vec2 iD; varying vec3 vC; flat varying float vS; vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; } void spin(inout vec3 p,inout vec3 n,vec2 c0,float a){ float c=cos(a),s=sin(a); vec2 q=p.yz-c0; p.yz=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+c0; n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c); } void bk(inout vec3 p,inout vec3 n){ float a=aP.x; if(a==1.) spin(p,n,vec2(.34,-.5),iB.x); if(a==2.) spin(p,n,vec2(.34,.54),iB.x); if(a==3.) spin(p,n,vec2(.30,-.06),iB.y); if(a==2.||a==4.){ float s=sin(iB.z),c=cos(iB.z); vec2 q=p.xz-vec2(0.,.36); p.xz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+vec2(0.,.36); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); } { float s=sin(iD.y),c=cos(iD.y); vec2 q=p.yz-vec2(0.,-.5); p.yz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+vec2(0.,-.5); } { float s=sin(iB.w),c=cos(iB.w); p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c); n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c); } { float s=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); } p+=iA.xyz; }`,vNormal:`vec3 hp=position; bk(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); bk(hp,hn);`,vBegin:`transformed=hp; float sl=aP.y; vS=sl; vC=sl<.5?up(iD.x):sl<1.5?vec3(.025):sl<2.5?vec3(.55,.56,.57):sl<3.5?vec3(1.,.95,.8):vec3(.8,.05,.03);`,...hx,fColor:`diffuseColor.rgb=vC;`,fRough:`roughnessFactor=vS>1.5?.3:vS<.5?.35:.8;`,fMetal:`metalnessFactor=vS>1.5&&vS<2.5?.8:0.;`,fEmis:`if(vS>2.5) totalEmissiveRadiance+=vC*uNight*4.;`},260,{iA:4,iB:4,iD:2},{std:1});let o=Ey(12),s=U.world;J.parked=[];for(let[e,t,n,r,i]of s.docks)J.parked.push({x:e,z:-t,yaw:-i+(n<r?Math.PI/2:0)+Math.PI/2,c:dx(`#c9493f`),dock:!0});for(let[e,t,n,r,i]of s.racks)o()<.5&&J.parked.push({x:e+.16,z:-t,yaw:-i+(o()<.5?0:Math.PI)+Math.PI/2,c:dx(Sx([`#2f4858`,`#f0ece2`,`#d9a441`,`#5f7f73`,`#23262b`,`#9fb7c4`],o))});for(let e of J.parked)e.y=o3(e.x,e.z);J.parkedDraw=(e,t)=>{let n=0,r=[50,80,130,200][Sy.tier];for(let t of J.parked)t.gone||n>180||Math.hypot(t.x-e.position.x,t.z-e.position.z)<r&&u5(n++,t.x,t.y,t.z,t.yaw,t.x,1,.12,t.dock?0:.07,t.c);return n}}function u5(e,t,n,r,i,a,o,s,c,l,u=0){let d=J.bikes;d.put(`iA`,e,t,n,r,i),d.put(`iB`,e,a,o,s,c),d.put(`iD`,e,l,u)}function d5(e){let t=new fx;t.ell(0,.33,0,.095,.1,.25,0,0,0,10,6),t.ell(0,.35,.15,.092,.11,.12,0,0,0,10,5),t.tube(0,.37,.2,0,.5,.3,.06,.055,5,0),t.ell(0,.53,.33,.068,.066,.078,5,0,0,9,6),t.ell(0,.505,.405,.035,.032,.055,5,1,0,7,5),t.ell(0,.515,.455,.014,.012,.01,5,2,0,5,3);for(let e of[-1,1]){t.ell(e*.032,.55,.39,.01,.012,.008,5,2,0,5,3),t.tri([[e*.028,.58,.32],[e*.066,.572,.31],[e*.054,.655,.305]],5,0),t.tri([[e*.036,.582,.325],[e*.058,.577,.318],[e*.052,.635,.312]],5,1);for(let[n,r]of[[.17,e>0?1:2],[-.17,e>0?2:1]])t.tube(e*.055,.32,n,e*.058,.15,n,.036,.022,r,0),t.tube(e*.058,.16,n,e*.058,.015,n+.008,.021,.019,r,1),t.ell(e*.058,.018,n+.02,.024,.018,.034,r,1,0,6,3)}t.tube(0,.38,-.22,0,.46,-.36,.022,.018,6,0),t.tube(0,.46,-.36,0,.6,-.44,.018,.012,6,0),t.tube(0,.6,-.44,0,.69,-.43,.012,.01,6,1),J.quad=new gx(e,t.geo(),{key:`quad`,vHead:`attribute vec3 aP; attribute vec4 iA,iB,iC; varying vec3 vC; flat varying float vS; vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; } void rx(inout vec3 p,inout vec3 n,vec2 v,float f){ float c=cos(f),s=sin(f); vec2 q=p.yz-v; p.yz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+v; n.yz=vec2(n.y*c+n.z*s,-n.y*s+n.z*c); } void qd(inout vec3 p,inout vec3 n){ float a=aP.x,cat=iC.w,sit=iB.z; if(a==1.) rx(p,n,vec2(.32,p.z>0.?.17:-.17),sin(iB.x)*.55*iB.y); if(a==2.) rx(p,n,vec2(.32,p.z>0.?.17:-.17),-sin(iB.x)*.55*iB.y); if(a==6.){ float w=sin(uTime*(cat>.5?1.7:9.)+iA.x)*(cat>.5?.16:.30)*clamp((p.y-.38)*4.,0.,1.); p.x+=w*.5; } if(a==5.){ p.xyz+=vec3(0.); if(cat>.5) p.z=mix(p.z,.33,p.z>.38?.45:0.); } if(cat>.5&&aP.y<1.5&&a==5.&&p.y>.6) p.y+=0.; if(sit>.01&&a<5.5){ if(a<4.5&&a>0.){ p.y=mix(p.y,p.y*.25,sit*(p.z>0.?.85:1.)); } } if(sit>.01) p.y-=sit*(.20)*step(.10,p.y+.0)*(a>0.&&a<4.5?0.:1.); p*=iB.w; if(cat>.5) p*=vec3(.8,1.,.95); float s=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); p+=iA.xyz; }`,vNormal:`vec3 hp=position; qd(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); qd(hp,hn);`,vBegin:`float tb=iC.z*step(.5,sin(position.z*52.+sin(position.y*20.)))*(aP.x==0.||aP.x>4.5?1.:0.); transformed=hp; vS=aP.y; vC=aP.y<.5?up(iC.x)*(1.-.45*tb):aP.y<1.5?up(iC.y):vec3(.015);`,...hx,fColor:`diffuseColor.rgb=vC;`},60,{iA:4,iB:4,iC:4});let n=[[`#c98142`,`#f4e6cf`,1,`Mandalina`],[`#23211f`,`#f3eee4`,0,`Duman`],[`#efe7d8`,`#d9b48c`,0,`Pamuk`],[`#8d8272`,`#e9e0d0`,1,`Tekir`],[`#2a2726`,`#2a2726`,0,`Kömür`],[`#b98d5f`,`#fbf3e4`,1,`Simit`],[`#6f6a66`,`#f2ede4`,0,`Uludağ`]];[[-446,-147.5],[57.9,362],[-235,9],[-486,-186],[-60,-45],[212,262],[-305,-109]].forEach(([e,t],r)=>{let i=e,a=t;for(let n=0;n<60;n++){let r=n*2.4,o=Math.sqrt(n)*1.1,s=e+Math.cos(r)*o,c=t+Math.sin(r)*o,l=a3(s,c),u=o3(s,c);if(l>=8&&l<=12&&m3(s,c,u+3,0)-u<.05){i=s,a=c;break}}J.cats.push({x:i,z:a,y:o3(i,a),yaw:r*1.3,c:n[r],name:n[r][3],i:r,sit:1,st:`loaf`,ph:0,hx:i,hz:a,v:0,t:5+r})});let r=new fx;r.ell(0,0,0,.055,.05,.2,0,0,0,7,5),r.ell(0,.02,.21,.036,.036,.05,0,0,0,6,4),r.tri([[-.012,.02,.25],[.012,.02,.25],[0,.008,.36]],0,2),r.tri([[-.035,0,-.17],[.035,0,-.17],[.075,0,-.36],[0,0,-.32],[-.075,0,-.36]],0,1);for(let e of[-1,1])r.tri([[e*.04,.02,.1],[e*.3,.03,.13],[e*.3,.03,-.05],[e*.04,.02,-.1]],e>0?1:2,0),r.tri([[e*.3,.03,.13],[e*.62,.03,0],[e*.52,.03,-.05],[e*.3,.03,-.05]],e>0?3:4,1),r.tube(e*.015,-.01,-.12,e*.015,-.02,-.45,.008,.005,5,2);J.birds=new gx(e,r.geo(),{key:`bird`,vHead:`attribute vec3 aP; attribute vec4 iA,iB,iC; varying vec3 vC; flat varying float vS; vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; } void bd(inout vec3 p,inout vec3 n){ float a=aP.x; if(a==5.&&iC.w<.5) p=vec3(0.); float fl=iB.x; if(a>.5&&a<4.5){ float s=p.x>0.?1.:-1.; float x=abs(p.x)-.04; float an=fl; float ex=max(x-.26,0.); float x1=min(x,.26); vec2 q=vec2(x1*cos(an),x1*sin(an)); q+=ex*vec2(cos(an*1.5-.12),sin(an*1.5-.12)); if(iB.w>.5){ q=vec2(.02,-.0)+vec2(x*.10,0.); p.z-=x*.75; } p.x=s*(.04+q.x); p.y+=q.y; n=vec3(-s*sin(an),cos(an),0.); } float cp=cos(iB.y),sp=sin(iB.y); p.yz=vec2(p.y*cp+p.z*sp,-p.y*sp+p.z*cp); float cr=cos(iB.z),sr=sin(iB.z); p.xy=vec2(p.x*cr-p.y*sr,p.x*sr+p.y*cr); p*=iC.z; float s=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c); p+=iA.xyz; }`,vNormal:`vec3 hp=position; bd(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); bd(hp,hn);`,vBegin:`transformed=hp; vS=aP.y; vC=aP.y<.5?up(iC.x):aP.y<1.5?up(iC.y):iC.w>.5?vec3(.75,.10,.03):vec3(.06,.05,.04);`,...hx,fColor:`diffuseColor.rgb=vC;`},160,{iA:4,iB:4,iC:4});let i=new fx;for(let e of[-1,1]){let t=i.p.length/3;for(let[t,n]of[[0,.5],[1,.5],[1,-.5],[0,-.5]])i.p.push(e*t,0,n),i.a.push(e>0?1:2,t,n+.5);i.i.push(t,t+1,t+2,t,t+2,t+3)}i.tube(0,0,.28,0,0,-.25,.035,.02,0,5);let[a,o]=[document.createElement(`canvas`),null];a.width=640,a.height=128;let s=a.getContext(`2d`);[[`#5b7fd6`,`#22305c`,`#f4f0e6`],[`#f3f0e4`,`#3b3a36`,`#d9d2b8`],[`#e88a2c`,`#2b1b12`,`#f8e2a8`],[`#f2d24a`,`#1e1b18`,`#7f9ad6`],[`#8a4630`,`#f0c98a`,`#3c63b8`]].forEach(([e,t,n],r)=>{s.save(),s.translate(r*128,0);let i=(n,r,i,a,o)=>{s.save(),s.translate(n,r),s.rotate(o),s.fillStyle=t,s.beginPath(),s.ellipse(0,0,i,a,0,0,ux),s.fill(),s.fillStyle=e,s.beginPath(),s.ellipse(-3,0,i*.84,a*.8,0,0,ux),s.fill(),s.restore()};i(58,86,56,28,.42),i(42,38,38,28,-.35),s.strokeStyle=t,s.lineWidth=1.5;for(let e=0;e<6;e++)s.beginPath(),s.moveTo(2,64),s.lineTo(105,118-e*20),s.stroke();s.fillStyle=n;for(let e=0;e<5;e++)s.beginPath(),s.arc(92-e*5,112-e*11,3.4,0,ux),s.arc(66-e*9,22+e*6,2.8,0,ux),s.fill();s.restore()});let c=new _l(a);c.colorSpace=Tt,c.flipY=!1,J.bfly=new gx(e,i.geo(),{key:`bfly`,uniforms:{tB:{value:c}},vHead:`attribute vec3 aP; attribute vec4 iA,iB; varying vec2 vB; varying float vK; void bf(inout vec3 p,inout vec3 n){ float a=aP.x; if(a>.5){ float an=iB.x; float s=a<1.5?1.:-1.; float x=abs(p.x); p.x=s*x*cos(an); p.y=x*sin(an); n=vec3(-s*sin(an),cos(an),0.); } p*=iB.y; float sn=sin(iA.w),c=cos(iA.w); p.xz=vec2(p.x*c+p.z*sn,-p.x*sn+p.z*c); p+=iA.xyz; }`,vNormal:`vec3 hp=position; bf(hp,objectNormal);`,vNormalD:`vec3 hp=position; vec3 hn=vec3(0.); bf(hp,hn);`,vBegin:`transformed=hp; vK=aP.x; vB=vec2((iB.z+clamp(aP.y,.01,.99))/5.,1.-aP.z);`,fHead:`uniform sampler2D tB; varying vec2 vB; varying float vK;`,fColor:`if(vK<.5) diffuseColor=vec4(.03,.025,.02,1.); else { diffuseColor=texture2D(tB,vB); if(diffuseColor.a<.5) discard; }`,fPlan:`if(uPlan>.6) discard;`,fEnd:`gl_FragColor.rgb+=diffuseColor.rgb*uSunCol*.10;`},80,{iA:4,iB:4}),J.bf=[];let l=[-236,63.8];for(let e=0;e<34;e++){let t=e<24,n=l[0]+(V()-.5)*(t?34:200),r=l[1]+(V()-.5)*(t?26:160);J.bf.push({sp:e<10?0:1+e%4,hx:n,hz:r,x:n,z:r,y:0,yaw:V()*6,ph:V()*9,s:e<10?.042:.055+V()*.02,rest:0,tx:n,tz:r,ty:.7})}J.fl=[];let u=dx(`#1d232d`);dx(`#e8e4da`);for(let e=0;e<22;e++)J.fl.push({k:`swift`,a:V()*6,r:18+V()*45,h:14+V()*22,w:.25+V()*.3,ph:V()*6,c:u,d:u,s:.55});J.pig=[];for(let[e,t]of[[-373,-196],[-470,-150],[57,352],[-120,-243],[-300,-106],[464,-70]])for(let n=0;n<7;n++){let n=e+(V()-.5)*9,r=t+(V()-.5)*9;J.pig.push({hx:n,hz:r,x:n,z:r,y:o3(n,r),yaw:V()*6,fly:0,t:V()*5,ph:V()*6,s:.62+V()*.06,c:dx(Sx([`#6f7682`,`#8a8f98`,`#e9e4da`,`#54585f`])),d:dx(`#3d424b`)})}J.duck=[],J.stork={x:-125,z:12,y:0,st:`stand`,yaw:1,t:0,ph:0,met:!1}}function f5(e,t,n,r,i,a,o,s,c,l,u,d){let f=J.quad;e>=f.max||(f.put(`iA`,e,t,n,r,i),f.put(`iB`,e,a,o,s,c),f.put(`iC`,e,dx(l[0]),dx(l[1]),l[2]||0,u))}function p5(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=J.birds;p.put(`iA`,e,t,n,r,i),p.put(`iB`,e,a,o,s,c),p.put(`iC`,e,l,u,d,f)}function m5(e,t,n,r,i,a){for(let r of J.cats){let o=Math.hypot(r.x-n.x,r.z-n.z);if(!(o>120)){if(r.t-=e,r.st===`follow`){let t=n.x-r.x,i=n.z-r.z;if(o>1.6){let n=Math.min(3.2,o*.9);r.yaw+=Ty(r.yaw,Math.atan2(t,i))*Math.min(1,e*6),r.x+=Math.sin(r.yaw)*n*e,r.z+=Math.cos(r.yaw)*n*e,r.ph+=n*e*11,r.v=n,r.sit=B(r.sit,0,8,e)}else r.v=0,r.sit=B(r.sit,.9,2,e);r.t<0&&(r.st=`loaf`),r.y=o3(r.x,r.z)}else r.v=0,r.sit=B(r.sit,o<5?.15:1,3,e),o<5&&(r.yaw+=Ty(r.yaw,Math.atan2(n.x-r.x,n.z-r.z))*Math.min(1,e*3));a&&f5(i++,r.x,r.y,r.z,r.yaw,r.ph,Math.min(1,r.v),r.sit,.62,[r.c[0],r.c[1],r.c[2]],1,t)}}J.quad.flush(Math.min(i,60));let o=0,s=R.night<.5&&H.uRain.value<.4;if(a&&s)for(let r of J.fl){r.a+=r.w*e;let i=n.x+Math.sin(t*.05)*20,a=n.z+Math.cos(t*.04)*20,s=i+Math.cos(r.a)*r.r+Math.sin(r.a*2.3)*7,c=a+Math.sin(r.a)*r.r*.8,l=r.h+Math.sin(r.a*3+r.ph)*4,u=Math.sin(t*13+r.ph*3)*(Math.sin(t*.7+r.ph)>0?.7:.12);p5(o++,s,i3(s,c)+l,c,-r.a,u,0,.45,0,r.c,r.d,r.s,0)}if(a)for(let r of J.pig){let i=Math.hypot(r.x-n.x,r.z-n.z);if(i>90)continue;let a=i<(n.speed>3?7:3.4);if(r.fly<=0&&a&&(r.fly=5+V()*4,r.dir=Math.atan2(r.x-n.x,r.z-n.z)+(V()-.5),!R.pigT||t-R.pigT>1.2)&&(R.pigT=t,R.audio?.flutter()),r.fly>0){r.fly-=e;let n=o3(r.x,r.z),i=r.fly>2.2;i?(r.yaw+=Ty(r.yaw,r.dir)*e*5,r.dir+=e*.5,r.y+=e*3.2*z(1-(r.y-n)/12),r.x+=Math.sin(r.yaw)*7*e,r.z+=Math.cos(r.yaw)*7*e):(r.x=B(r.x,r.hx,1.6,e),r.z=B(r.z,r.hz,1.6,e),r.y=B(r.y,o3(r.hx,r.hz),1.7,e),r.y-n>.3&&(r.fly=Math.max(r.fly,.2)),r.yaw=Math.atan2(r.hx-r.x,r.hz-r.z)),p5(o++,r.x,r.y+.12,r.z,r.yaw,Math.sin(t*26+r.ph)*.95,i?-.35:.1,0,0,r.c,r.d,r.s,0),r.fly<=0&&(r.y=o3(r.x,r.z))}else{r.t-=e,r.t<0&&(r.t=.6+V()*3,r.yaw+=(V()-.5)*2.4,r.go=V()<.6?.35:0);let n=r.go*e;Math.hypot(r.x+Math.sin(r.yaw)*n-r.hx,r.z+Math.cos(r.yaw)*n-r.hz)<4&&(r.x+=Math.sin(r.yaw)*n,r.z+=Math.cos(r.yaw)*n),r.y=o3(r.x,r.z),p5(o++,r.x,r.y+.085,r.z,r.yaw,0,r.go?Math.max(0,Math.sin(t*9+r.ph))*.25:Math.max(0,Math.sin(t*3+r.ph))*.8,0,1,r.c,r.d,r.s,0)}if(o>90)break}o=h5(e,t,n,o,a),J.birds.flush(o);let c=0;if(R.night<.35&&H.uRain.value<.2&&H.uWinter.value<.5&&a)for(let i of J.bf){let a=Math.hypot(i.x-n.x,i.z-n.z);if(Math.hypot(i.x-r.position.x,i.z-r.position.z)>70)continue;i.rest-=e;let o=a<1.1&&n.speed>1.7;if(i.rest>0&&!o){let e=.25+.55*Math.abs(Math.sin(t*1.3+i.ph));J.bfly.put(`iA`,c,i.x,i.y,i.z,i.yaw),J.bfly.put(`iB`,c,e,i.s,i.sp,0),c++;continue}o&&(i.rest=0);let s=i.tx-i.x,l=i.tz-i.z;(Math.hypot(s,l)<.25||o)&&(!o&&V()<.5&&(i.rest=2+V()*5,i.y=i3(i.x,i.z)+.42),i.tx=i.hx+(V()-.5)*14,i.tz=i.hz+(V()-.5)*14,i.ty=.5+V()*.9),i.yaw+=Ty(i.yaw,Math.atan2(s,l)+Math.sin(t*3+i.ph)*.9)*Math.min(1,e*4),i.x+=Math.sin(i.yaw)*1.15*e,i.z+=Math.cos(i.yaw)*1.15*e,i.y=B(i.y,i3(i.x,i.z)+i.ty+Math.sin(t*5+i.ph)*.16,3,e),J.bfly.put(`iA`,c,i.x,i.y,i.z,i.yaw),J.bfly.put(`iB`,c,.25+.95*Math.abs(Math.sin(t*15+i.ph)),i.s,i.sp,0),c++}J.bfly.flush(c)}function h5(e,t,n,r,i){let a=J.stork;if(!i||R.night>.6||H.uWinter.value>.5)return r;let o=Math.hypot(a.x-n.x,a.z-n.z);if(o>260)return r;a.t-=e;let s=o3(a.x,a.z);if(a.st===`stand`)a.y=s+.62,a.t<0&&(a.t=2+V()*4,a.yaw+=V()-.5),o<4&&n.speed>2.4&&(a.st=`fly`,a.t=14,a.a=Math.atan2(a.x-n.x,a.z-n.z)),p5(r++,a.x,a.y,a.z,a.yaw,0,.05+Math.max(0,Math.sin(t*.8))*.3,0,1,dx(`#f2eee4`),dx(`#16171b`),1.45,1),J.legs=[a.x,s,a.z,a.yaw];else{let n=a.t;a.a+=e*.42,a.x+=Math.sin(a.a)*9*e,a.z+=Math.cos(a.a)*9*e,a.y=B(a.y,n>4?s+16:s+1,.7,e),p5(r++,a.x,a.y,a.z,a.a,Math.sin(t*5.5)*.55,-.05,-.25,0,dx(`#f2eee4`),dx(`#16171b`),1.45,1),n<0&&(a.st=`stand`,a.x=-125,a.z=12)}return r}var g5={},_5=2600,v5,y5=0;function b5(e){let t=_5;v5={x:new Float32Array(t*3),v:new Float32Array(t*3),l:new Float32Array(t),L:new Float32Array(t),k:new Uint8Array(t),c:new Float32Array(t*4),s:new Float32Array(t)};let n=new ls;n.setAttribute(`position`,new bo(v5.x,3).setUsage(an)),n.setAttribute(`c`,new bo(v5.c,4).setUsage(an)),n.setAttribute(`s`,new bo(v5.s,1).setUsage(an));let r=+!!R.direct,i=new Cf({uniforms:{...H,uPx:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 c; attribute float s; varying vec4 vc; uniform float uPx; void main(){ vc=c; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(s*uPx/max(-q.z,.1),160.); }`,fragmentShader:t2+`varying vec4 vc; void main(){ vec2 q=gl_PointCoord-.5; float r=length(q); if(r>.5||vc.a<.01) discard; vec3 c=vc.rgb; float a=vc.a*smoothstep(.5,.22,r); c=c*(${r}==1?1.:1.); gl_FragColor=vec4(${r}==1?grade(c):c,a*(1.-uPlan)); 
${r?`#include <colorspace_fragment>`:``}
}`});g5.m=i;let a=new ml(n,i);a.frustumCulled=!1,a.renderOrder=6,e.add(a),g5.g=n,g5.pts=a;let o=[1200,3e3,7e3,12e3][Sy.tier],s=new ym;s.setAttribute(`position`,new I([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);let c=new Float32Array(o*4);for(let e=0;e<o*4;e++)c[e]=V();s.setAttribute(`o`,new gc(c,4)),s.instanceCount=o,g5.rm=new Cf({uniforms:{...H,uAmt:{value:0},uSn:{value:0}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 o; uniform vec3 uCam; uniform vec2 uWindDir; uniform float uTime,uAmt,uSn,uWind; varying float a; varying vec2 u; void main(){ vec3 B=vec3(26.,16.,26.); float sp=mix(11.,1.5,uSn)*(.8+.4*o.w); vec3 w=vec3(uWindDir.x,0.,uWindDir.y)*uWind*mix(3.4,1.4,uSn); vec3 q=o.xyz*B+vec3(0.,-uTime*sp,0.)+w*uTime; q.xz+=uSn*vec2(sin(uTime*1.3+o.w*40.),cos(uTime*1.1+o.x*40.))*.35; vec3 c=mod(q-uCam+B*.5,B)-B*.5+uCam; vec3 vd=normalize(uCam-c); vec3 dir=normalize(vec3(w.x,-sp,w.z)); vec3 sd=normalize(cross(dir,vd)); vec3 pp; if(uSn>.5){ vec3 r=normalize(cross(vec3(0.,1.,0.),vd)); vec3 up=cross(vd,r); pp=c+(r*position.x+up*(position.y*2.-1.))*.021*(.6+o.w); } else pp=c+sd*position.x*.0042+dir*position.y*(.34+.25*o.w); u=vec2(position.x,position.y*2.-1.); a=step(o.w,uAmt)*smoothstep(13.,8.,distance(c,uCam)); gl_Position=projectionMatrix*viewMatrix*vec4(pp,1.); }`,fragmentShader:t2+`uniform float uSn; varying float a; varying vec2 u; void main(){ if(a<.01) discard; float k=uSn>.5?smoothstep(1.,.3,length(u))*.9:.26*(1.-abs(u.x)); vec3 c=uHor*(uSn>.5?1.05:.95)+vec3(1.,.7,.4)*uNight*.05; gl_FragColor=vec4(`+(r?`grade(c)`:`c`)+`,k*a);`+(r?`
#include <colorspace_fragment>
`:``)+`}`}),g5.rain=new fc(s,g5.rm),g5.rain.frustumCulled=!1,g5.rain.renderOrder=7,e.add(g5.rain)}function x5(e,t,n,r,i,a,o,s,c,l,u,d,f=1){let p=y5=(y5+1)%_5,m=p*3;v5.x[m]=t,v5.x[m+1]=n,v5.x[m+2]=r,v5.v[m]=i,v5.v[m+1]=a,v5.v[m+2]=o,v5.l[p]=v5.L[p]=s,v5.k[p]=e,v5.s[p]=c,v5.c.set([l,u,d,f],p*4)}function S5(e,t,n,r=1,i=16){let a=.35+.9*(1-R.night);for(let o=0;o<i;o++){let i=V()*6.28,o=(.5+V()*1.6)*r;x5(0,e+Math.cos(i)*.12,t,n+Math.sin(i)*.12,Math.cos(i)*o,1.4+V()*2.8*r,Math.sin(i)*o,.7+V()*.4,.035+V()*.05,.75*a,.85*a,.92*a,.7)}}function C5(e,t,n,r=90){let i=[[.9,.16,.12],[.95,.85,.3],[.2,.45,.75],[.35,.65,.3],[1,1,.95]];for(let a=0;a<r;a++){let r=V()*6.28,a=1+V()*4,o=i[V()*5|0];x5(3,e,t,n,Math.cos(r)*a,4+V()*5,Math.sin(r)*a,3+V()*2,.07+V()*.05,...o,1)}}function w5(e,t,n,r=[.6,.52,.4]){x5(2,e+(V()-.5)*.2,t+.04,n+(V()-.5)*.2,(V()-.5)*.5,.3+V()*.3,(V()-.5)*.5,.7,.28,...r,.22)}var T5=0;function E5(e,t,n,r){let i=v5.v,a=v5.x,o=H.uWindDir.value,s=H.uWind.value;for(T5+=e;T5>.05;){T5-=.05;let e=r.position.x+(V()-.5)*22*2,t=r.position.z+(V()-.5)*22*2,n=i3(e,t);if(r.position.y-n<25&&H.uPlan.value<.1){let r=H.uSpring.value>.5,i=H.uAutumn.value>.5;if(r&&V()<.2||i&&V()<.55){let i=a3(e,t);i!==14&&i!==0&&x5(1,e,n+2.5+V()*4,t,o.x*s*2,-.5,o.y*s*2,7,r?.055:.1,...r?[1,.8,.88]:V()<.5?[.75,.36,.06]:[.62,.16,.05],1)}if(R.night>.6&&H.uWinter.value<.5&&!i&&V()<.8){let r=a3(e,t);r>=1&&r<=7&&x5(4,e,n+.4+V()*1.4,t,0,0,0,3+V()*3,.11,1.6,2,.35,0)}}}for(let n=0;n<_5;n++){if(v5.l[n]<=0){v5.c[n*4+3]&&(v5.c[n*4+3]=0);continue}let r=n*3,c=v5.k[n];v5.l[n]-=e;let l=v5.l[n]/v5.L[n];if(c===0)i[r+1]-=9.8*e,v5.c[n*4+3]=.7*Math.min(1,l*3),a[r+1]<i3(a[r],a[r+2])-.02&&i[r+1]<0&&a3(a[r],a[r+2])!==18&&(v5.l[n]=0);else if(c===1||c===3){let u=c===3?1.6:1;i[r+1]=Math.max(i[r+1]-9*e,-.75*u),i[r]+=(o.x*s*1.6+Math.sin(t*2+n)*.5-i[r])*e*1.6,i[r+2]+=(o.y*s*1.6+Math.cos(t*1.7+n)*.5-i[r+2])*e*1.6,a[r+1]<i3(a[r],a[r+2])+.03&&(i[r]=i[r+1]=i[r+2]=0,v5.l[n]-=e),v5.c[n*4+3]=Math.min(1,l*4)}else c===2?(v5.s[n]+=e*.5,v5.c[n*4+3]=.22*l):c===4?(i[r]=Math.sin(t*.9+n)*.35,i[r+1]=Math.sin(t*1.3+n*2)*.22,i[r+2]=Math.cos(t*.8+n*3)*.35,v5.c[n*4+3]=Math.max(0,Math.sin(t*2.6+n*1.7))*Math.min(1,l*4,(1-l)*6)):c===6?(i[r+1]=.5,v5.c[n*4+3]=Math.min(1,l*2)):(i[r+1]-=3*e,v5.c[n*4+3]=l);a[r]+=i[r]*e,a[r+1]+=i[r+1]*e,a[r+2]+=i[r+2]*e}for(let e of[`position`,`c`,`s`])g5.g.attributes[e].needsUpdate=!0;g5.m.uniforms.uPx.value=(R.H||800)*.5*r.projectionMatrix.elements[5];let c=R.E.snow>.1;g5.rm.uniforms.uSn.value=+!!c;let l=c?R.E.snow:H.uRain.value;g5.rm.uniforms.uAmt.value=z(l*.75),g5.rain.visible=l>.03&&H.uPlan.value<.3}var Y={x:-470,y:0,z:-110,yaw:0,vx:0,vz:0,vy:0,speed:0,ground:!0,ph:0,bike:!1,wheel:0,crank:0,steer:0,lean:0,pitch:0,bikeCol:0xc9493f,show:!0,J:new Float32Array(12),body:{x:0,y:0,z:0,yaw:0,sc:1.02,hd:1,fl:0,top:0,bot:0,acc:0,sk:.22},act:null,dist:0,air:0,km:0},X={yaw:0,pitch:.16,dist:4.6,want:4.6,fp:!1,tx:0,ty:0,tz:0,cut:1,shake:0,fov:62},e7=[{top:0xc9493f,bot:2896960,acc:0xe8e2d3,sk:.22,fl:vx.LONG|vx.PACK},{top:0xe8e2d3,bot:3428459,acc:0xc9493f,sk:1.3,fl:vx.SHORT|vx.PACK},{top:3098712,bot:0xc4b69b,acc:0xd9a441,sk:.15,fl:vx.SCARF|vx.PACK},{top:0xd9a441,bot:4934213,acc:3098712,sk:2.6,fl:vx.BUN|vx.PACK|vx.TEE},{top:8231532,bot:0xd7d0c0,acc:0xc9493f,sk:1.75,fl:vx.SHORT|vx.CAP|vx.TEE|vx.SHORTS}];function t7(e){let t=e7[e%e7.length];Y.look=e;let n=Y.body;n.top=dx(t.top),n.bot=dx(t.bot),n.acc=dx(t.acc),n.sk=t.sk,n.fl0=t.fl}function n7(e,t,n=0){Y.x=e,Y.z=t,Y.y=m3(e,t,o3(e,t)+.3,.3),Y.yaw=n,X.yaw=n,Y.vx=Y.vz=Y.vy=Y.speed=0,Y.act=null,Y.ground=!0,X.cut=1,R.mode!==`walk`&&(R.mode=`walk`)}var r7=e=>e===15||e===13||e===14||e===16?1:e===9||e===10||e===23||e===11||e===12||e===17?.92:e===8?.78:e===18?.25:e===20?.35:.56,i7=(e,t,n)=>a3(e,t)===19&&n<i3(e,t)+.3;function a7(e,t){Y.bike=e,e?(Y.speed=Math.max(0,Y.speed),Y.steer=Y.lean=0,t&&(Y.bikeCol=t)):Y.speed=0,R.onMount?.(e)}function o7(e,t){let n=R.mode===`walk`&&!R.lock,r=n?W.mx:0,i=n?W.my:0,a=Y.ph,o=a3(Y.x,Y.z),s=o===18&&Y.y<i3(Y.x,Y.z)-.2;if(Y.inW=s,Y.act){Y.act.pose(e,t),s7(e,t,o);return}if(Y.bike){let t=r7(o),a=(W.run?9.6:6.4)*t,s=i,c=0;if(Math.hypot(r,i)>.1){if(W.touch||W.joy.on){let e=X.yaw+Math.atan2(-r,i);c=z(Ty(Y.yaw,e)*1.4,-1,1),i<-.6&&Y.speed>.5&&(c=0)}else c=-r}let l=s>.05||W.touch&&Math.hypot(r,i)>.15&&i>-.6?W.touch?Math.hypot(r,i):s:0;l?Y.speed+=(a*l-Y.speed)*e*(Y.speed<a?.85:.5):Y.speed=i<-.05?Y.speed>.1?Math.max(0,Y.speed-8*e):Math.max(-1.1,Y.speed-2*e):B(Y.speed,0,.16+(1-t)*.9,e);let u=(i3(Y.x+Math.sin(Y.yaw),Y.z+Math.cos(Y.yaw))-i3(Y.x-Math.sin(Y.yaw),Y.z-Math.cos(Y.yaw)))/2;Y.speed-=u*7*e,Y.steer=B(Y.steer,c*(.62/(1+Math.abs(Y.speed)*.2)),7,e);let d=Y.speed/1.04*Math.tan(Y.steer);Y.yaw+=d*e,Y.lean=B(Y.lean,z(-d*Y.speed/9.8,-.62,.62),7,e),Y.pitch=B(Y.pitch,Y.ground?0:z(Y.vy*.06,-.25,.4),8,e),W.jumpHit&&n&&Y.ground&&(Y.vy=3.5,Y.ground=!1,R.audio.pop?.()),Y.vx=Math.sin(Y.yaw)*Y.speed,Y.vz=Math.cos(Y.yaw)*Y.speed,Y.wheel+=Y.speed*e/.34,l?(Y.crank+=Math.max(Y.speed,.6)*e*1.25,Y.coast=!1):(Y.coast=!0,Y.rt=(Y.rt||0)-e*Y.speed,Y.rt<0&&Y.speed>1&&(Y.rt=.42,R.audio.ratchet?.())),Y.coast||(Y.rt=0),Y.speed>5&&o===8&&V()<e*14&&w5(Y.x-Math.sin(Y.yaw)*.5,Y.y,Y.z-Math.cos(Y.yaw)*.5),H.uWet.value>.5&&Y.speed>4&&V()<e*20&&x5(0,Y.x-Math.sin(Y.yaw)*.8,Y.y+.1,Y.z-Math.cos(Y.yaw)*.8,-Y.vx*.1,1.8,-Y.vz*.1,.5,.03,.7,.8,.85,.6),R.audio.roll?.(Y.ground?Y.speed:0,o)}else{let t=Math.hypot(r,i),a=(W.run?5.2:2.35)*Math.min(1,t*1.05);s&&(a*=.5),o===20&&(a*=.8);let c=0,l=0;if(t>.06){let t=X.yaw+Math.atan2(-r,i);c=Math.sin(t)*a,l=Math.cos(t)*a,Y.yaw+=Ty(Y.yaw,t)*Math.min(1,e*11)}let u=Y.ground?t>.06?9:11:1.8;Y.vx=B(Y.vx,c,u,e),Y.vz=B(Y.vz,l,u,e),Y.speed=Math.hypot(Y.vx,Y.vz),(W.jumpHit||W.jump&&Y.tr)&&Y.ground&&n&&(Y.vy=4.7,Y.ground=!1,Y.air=0),R.audio.roll?.(0,0)}let c=Y.x,l=Y.z,u=Y.x+Y.vx*e,d=Y.z+Y.vz*e,f=Y.bike?.42:.26,p=Y.bike?.22:.36,m=g3(u,d,f,Y.y,1.6,p);if(m[2]){let t=m[0]-u,n=m[1]-d;if(Y.bike){let r=Math.hypot(t,n)/Math.max(e,.004);r>3?(Y.speed*=.35,X.shake=Math.min(.5,r*.05),R.audio.kick?.()):Y.speed*=1-Math.min(.8,r*e*3)}if(u=m[0],d=m[1],!Y.bike){Y.vx=(u-c)/e,Y.vz=(d-l)/e;let t=Math.hypot(Y.vx,Y.vz);t>6&&(Y.vx*=6/t,Y.vz*=6/t)}}(i7(u,d,Y.y)||u<-1040||u>720||d<-720||d>720)&&(u=c,d=l,Y.speed*=Y.bike?.2:1),Y.x=u,Y.z=d;let h=Math.hypot(u-c,d-l);Y.dist+=h,Y.bike&&(Y.km+=h);let g=m3(Y.x,Y.z,Y.y,p);if(Y.tr=null,!Y.bike)for(let e of t8.tramp)Math.hypot(e.x-Y.x,e.z-Y.z)<e.r*.92&&(Y.tr=e);let _=Y.tr?Math.max(g,Y.tr.y):g;if(Y.ground)Y.y-_>.45?(Y.ground=!1,Y.vy=0):Y.y=Y.y>_?B(Y.y,_,16,e):B(Y.y,_,22,e),Y.tr&&W.jump&&(Y.vy=5.2,Y.ground=!1);else if(Y.vy-=11.5*e,Y.y+=Y.vy*e,Y.air+=e,Y.top=Math.max(Y.top||0,Y.y-_),Y.y<=_&&Y.vy<=0){Y.y=_;let e=-Y.vy;if(Y.tr){let t=W.jump;Y.vy=t?Math.min(10.4,e*.97+1.15):e*.55,Y.vy<1.3&&(Y.vy=0,Y.ground=!0),R.audio.boing?.(e/10),R.onBounce?.(Y.top,t),Y.top=0}else Y.ground=!0,Y.vy=0,Y.top=0,e>2&&R.audio.step?.(o,Math.min(2,e*.25)),e>7&&(X.shake=.2),a3(Y.x,Y.z)===18&&(S5(Y.x,Y.y+.3,Y.z,1.2,26),R.audio.splash?.(1))}s?(Y.speed>.5&&V()<e*9&&S5(Y.x,Y.y+.35,Y.z,.5,4),H.uFoot.value.z=B(H.uFoot.value.z,z(Y.speed*.5+.15),4,e)):H.uFoot.value.z=B(H.uFoot.value.z,0,2,e),Y.bike||(Y.ph+=Y.speed*e*(Y.speed>3?2.75:4.05),Y.ground&&Math.floor(Y.ph/Math.PI+.5)!==Math.floor(a/Math.PI+.5)&&Y.speed>.4&&(R.audio.step?.(o,Y.speed>3?1.5:1),Y.speed>3.5&&(o===8||o===20)&&w5(Y.x,Y.y,Y.z))),s7(e,t,o)}function s7(e,t,n){let r=Y.body,i=Y.J;r.x=Y.x,r.y=Y.y,r.z=Y.z,r.yaw=Y.yaw,r.fl=r.fl0|(H.uRain.value>.3&&!Y.act&&!Y.bike?vx.UMB:0),H.uFoot.value.x=Y.x,H.uFoot.value.y=Y.z,Y.act||(Y.bike?(_x(i,Y.coast?`coast`:`cycle`,Y.crank),r.x-=Math.cos(Y.yaw)*-Math.sin(Y.lean)*-0,i[10]=-Y.steer):Y.ground?(_x(i,`move`,Y.ph,Y.speed/1.9,t,1),Y.emote&&Y.emote.t>0?(Y.emote.t-=e,_x(i,Y.emote.k,0,1,t,0)):r.fl&vx.UMB&&(i[5]=.55,i[7]=1.45)):_x(i,`air`,0))}function c7(e,t=`sit`){R.mode=`seat`,e.who=Y,Y.ret=[Y.x,Y.z],Y.x=e.x,Y.z=e.z,Y.y=e.y,Y.yaw=e.yaw,Y.vx=Y.vz=Y.speed=0,Y.act={seat:e,pose:(e,n)=>{_x(Y.J,Y.sitPose||t,0,2,n,0),Y.J[10]=z(Ty(Y.yaw,X.yaw),-1,1)*.7},end:()=>{e.who=null,Y.x+=Math.sin(Y.yaw)*.55,Y.z+=Math.cos(Y.yaw)*.55,Y.y=m3(Y.x,Y.z,o3(Y.x,Y.z)+.5,.3)}}}function l7(){Y.act?.end?.(),Y.act=null,Y.sitPose=null,R.mode=`walk`,Y.ground=!0,Y.vy=0}var u7=new F;function d7(e){let t=(W.touch?.0031:.0024)*(R.sens||1);X.yaw-=W.dx*t,X.pitch=z(X.pitch+W.dy*t*.8*(R.invY?-1:1),-.75,1.35),X.want=z(X.want+W.zoom*(.5+X.want*.14),.3,16),X.idle=Math.abs(W.dx)+Math.abs(W.dy)>1?0:(X.idle||0)+e}function f7(e,t,n){d7(e);let r=innerHeight>innerWidth,i=X.want<.7;X.fp=i,Y.bike&&Y.speed>1.5&&X.idle>.8&&!i?X.yaw+=Ty(X.yaw,Y.yaw)*Math.min(1,e*1.7):W.touch&&W.joy.on&&Y.speed>1&&X.idle>.6&&(X.yaw+=Ty(X.yaw,Y.yaw)*Math.min(1,e*.75)),i&&Y.bike&&(X.yaw+=Ty(X.yaw,Y.yaw)*Math.min(1,e*(X.idle>.5?3:0)));let a=Y.act?R.mode===`seat`?.82:1.2:Y.bike?1.55:1.52;X.cut||1-Math.exp(-e*16);let o=X.cut?1:1-Math.exp(-e*(Y.tr?7:10));X.tx=Y.x,X.tz=Y.z,X.ty+=(Y.y+a-X.ty)*o,X.cut=0;let s=i?X.pitch:X.pitch<.02?.02+(X.pitch-.02)*.18:X.pitch,c=X.pitch-(X.tilt||0),l=Math.cos(s),u=Math.sin(s),d=Math.sin(X.yaw),f=Math.cos(X.yaw),p=X.want+(Y.bike?.8+Y.speed*.09:0);if(i&&(p=0),i)Y.show=!1,n.position.set(Y.x+d*.12,Y.y+(Y.act?.78:Y.bike?1.62:1.66)+(Y.ground&&!Y.bike?Math.abs(Math.sin(Y.ph))*.035*Math.min(1,Y.speed/2):0),Y.z+f*.12);else{Y.show=!0;let t=z((p-1.2)*.1,0,.42)*(r?.3:1),i=X.tx-f*t,a=X.tz+d*t,o=p;for(let e=1;e<=14;e++){let t=p*e/14+.2,n=i-d*l*t,r=a-f*l*t,s=X.ty+u*t;if(s<o3(n,r)+.22||_3(n,s,r)){o=Math.max(.7,p*(e-1)/14-.1);break}}X.dist=o<X.dist?B(X.dist,o,22,e):B(X.dist,o,4,e),o=X.dist,n.position.set(i-d*l*o,X.ty+u*o,a-f*l*o);let s=o3(n.position.x,n.position.z)+.18;n.position.y<s&&(n.position.y=s)}let m=i?0:.06;u7.set(d*Math.cos(c),-Math.sin(c)+m,f*Math.cos(c)).add(n.position),X.shake>.001&&(X.shake*=Math.exp(-e*7),n.position.x+=(V()-.5)*X.shake*.3,n.position.y+=(V()-.5)*X.shake*.3),n.up.set(0,1,0),n.lookAt(u7),Y.bike&&n.rotateZ(-Y.lean*.12);let h=(r?72:60)+(Y.bike?z(Y.speed-4,0,8)*1.6:z(Y.speed-3,0,3)*1.2);X.fov=B(X.fov,R.fovSet||h,4,e),Math.abs(n.fov-X.fov)>.02&&(n.fov=X.fov,n.updateProjectionMatrix())}var p7=[],m7,h7=(e,t,n,r,i={})=>{let a={x:e,z:t,from:n,to:r,on:!1,a:[],m:[],R:230,...i};return p7.push(a),a},g7=(e,t,n,r,i,a,o={})=>{let s=Cx(V,!!a),c={...s,fl:s.fl&~vx.PACK,k:`still`,act:i,x:t,z:n,y:m3(t,n,o3(t,n)+.5,.3),yaw:r,sc:a?.62+V()*.12:.96+V()*.09,hd:a?1.22:1,h:V(),v:0,ph:0,kid:a,keep:!0,fix:!0,hide:!0,...o};return e.a.push(c),J.agents.push(c),c},_7=(e,t)=>(t.visible=!1,e.m.push(t),m7.add(t),t);function v7(e,t,n,r=[1,2]){for(let i=0;i<160;i++){let a=i*2.4,o=Math.sqrt(i)*1.6,s=e+Math.cos(a)*o,c=t+Math.sin(a)*o,l=!0;for(let e=0;e<9&&l;e++){let t=e*.785,i=e?n:0,a=s+Math.cos(t)*i,o=c+Math.sin(t)*i,u=o3(a,o);(!r.includes(a3(a,o))||m3(a,o,u+3,0)-u>.06)&&(l=!1)}if(l&&U.trees.every(e=>Math.abs(e.x-s)>2.2||Math.abs(e.z-c)>2.2))return[s,c]}return null}var y7=(e,t,n,r,i)=>{let a=t-e.x,o=n-e.z,s=Math.hypot(a,o);return e.wait=1e9,e.k=`walk`,e.v=B(e.v,s>.3?r:0,5,i),s>.05&&(e.yaw+=Ty(e.yaw,Math.atan2(a,o))*Math.min(1,i*7),e.x+=a/s*Math.min(s,e.v*i),e.z+=o/s*Math.min(s,e.v*i)),s};function b7(e,t,n){m7=e;let r=t8.mat;{let e=t.jets,n=e.reduce((t,n)=>[t[0]+n.x/e.length,t[1]+n.z/e.length],[0,0]),r=h7(n[0],n[1],9.5,19.5,{warm:!0});for(let t=0;t<5;t++){let n=e[V()*e.length|0];g7(r,n.x+1,n.z+1,0,`move`,!0,{fn(n,r){(!n.g||(n.w-=r)<0)&&(n.g=e[V()*e.length|0],n.w=2+V()*4,n.cheer=+(V()<.4));let i=y7(n,n.g.x+Math.sin(t*2)*.5,n.g.z+Math.cos(t*2)*.5,2.1+t*.2,r);n.pose=i<.7&&n.cheer?`cheer`:null,i<.7&&n.v>.8&&V()<r*8&&Math.hypot(n.x-Y.x,n.z-Y.z)<40&&x5(0,n.x,n.y+.1,n.z,(V()-.5)*2,1.6,(V()-.5)*2,.5,.04,.8,.9,1,.7)}})}for(let[e,t]of[[-7,-5],[-6.2,-4.4],[8,4]]){let i=n[0]+e,a=n[1]+t;a3(i,a)<18&&g7(r,i,a,Math.atan2(-e,-t),e>0?`phone`:`move`)}}{let e=[...t8.tramp].sort((e,t)=>e.r-t.r).filter((e,t,n)=>t<n.length-1).slice(0,2);if(e.length){let t=h7(e[0].x,e[0].z,10,19.5);e.forEach((e,n)=>g7(t,e.x,e.z,n*2,`air`,!0,{fn(t,r,i){let a=.95+n*.13,o=(i+n*.4)%a/a,s=5*o*(1-o);t.y=e.y+s,t.act=s>.35?Math.floor((i+n*.4)/a)%3?`air`:`cheer`:`move`,t.yaw+=r*.5}}))}}{let e=t8.swings[1],t=h7(e.m.position.x,e.m.position.z,9,20,{flip:t=>e.busy=t}),n=new Float32Array(12);g7(t,e.m.position.x,e.m.position.z,0,`move`,!0,{J:n,fn(t,r,i){e.a=Math.sin(i*2.02)*.62,e.v=Math.cos(i*2.02)*1.25;let a=2.4;t.x=e.m.position.x,t.y=e.m.position.y-Math.cos(e.a)*a+.03-.47*t.sc,t.z=e.m.position.z+Math.sin(e.a)*a,t.yaw=0,_x(n,`swing`,0,Math.max(-.8,Math.min(.8,e.v*.5)),i)}})}let i=[`#c9493f`,`#34506b`,`#d9a441`,`#7d9a6c`,`#b98aa8`,`#e8e2d3`];[[-361,-20],[-340,-52],[-76,196],[-52,228],[-300,150],[-150,118],[-205,95],[20,-60]].forEach(([e,t],n)=>{let a=v7(e,t,2.4);if(!a)return;let o=h7(a[0],a[1],11,20,{warm:!0,R:190}),s=o3(...a),c=i[n%6],l=[{g:i8(1.9,.02,1.6),color:c,mt:4,m:r8(0,.1,0)}];for(let e=-2;e<=2;e++)l.push({g:i8(1.9,.004,.1),color:`#f1ede4`,mt:4,m:r8(0,.113,e*.34)});l.push({g:i8(.42,.24,.28),color:`#a87848`,mt:1,m:r8(.6,.23,.42,.4)},{g:a8(.05,.05,.26,8),color:`#5f7f73`,mt:0,m:r8(.2,.24,.45)},{g:a8(.13,.13,.02,12),color:`#f1ede4`,mt:0,m:r8(-.1,.12,.35)},{g:new uf(.05,1),color:`#c8382a`,mt:0,m:r8(-.12,.17,.36)});let u=_7(o,new fc(n8(l),r));u.castShadow=u.receiveShadow=!0,u.position.set(a[0],s,a[1]),u.rotation.y=n;let d=2+n%3;for(let e=0;e<d;e++){let t=n+e*6.28/d+.4,r=g7(o,a[0]+Math.sin(t)*.72,a[1]+Math.cos(t)*.72,t+Math.PI+(e%2?.3:-.2),`ground`,e===2);r.y=s+.1}});{n.stars;let e=h7(-287,115,7,10.8),t=[-286,111.6];for(let n=0;n<7;n++)g7(e,n?-289.6+(n-1)%3*2.2:t[0],n?115+((n-1)/3|0)*2:t[1],n?Math.PI:0,`stretch`,!1,{h:n*.01,fl:vx.TEE|vx.BUN})}{let e=v7(-370,-119,1.6,[9,10,8,11])||[-370,-119],t=h7(e[0],e[1],17.5,22.5);for(let n=0;n<6;n++){let r=n*1.047;g7(t,e[0]+Math.sin(r)*1.9,e[1]+Math.cos(r)*1.9,0,`dance`,!1,{h:n*.7,fn(t,n,i){let a=r+i*.35;t.x=e[0]+Math.sin(a)*1.9,t.z=e[1]+Math.cos(a)*1.9,t.yaw=a+Math.PI/2+Math.sin(i*1.3)*.5,t.y=o3(t.x,t.z)+Math.abs(Math.sin(i*5.2+t.h))*.05}})}}if(n.easel?.[1]){let e=n.easel[1];g7(h7(e.x,e.z,8.5,19),e.x+.15,e.z+.85,Math.PI,`paint`,!1,{fl:vx.CAP})}{let e=v7(-395,190,3)||v7(-68,235,3);if(e){let t=h7(e[0],e[1],10,19.5,{R:600}),n=H.uWindDir.value,r=Math.atan2(n.x,n.y),i=g7(t,e[0],e[1],r,`control`,!0),a=new ls;a.setAttribute(`position`,new I([0,1.3,0,-.85,.25,0,0,.25,.14,.85,.25,0,0,-1.3,0],3)),a.setAttribute(`color`,new I([.95,.65,.1,.1,.32,.55,.95,.9,.8,.95,.65,.1,.1,.32,.55],3)),a.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);let o=_7(t,new fc(a,new xs({vertexColors:!0,side:2})));o.scale.setScalar(1.3);let s=new ls().setFromPoints(Array.from({length:10},()=>new F)),c=_7(t,new il(s,new Cc({color:0xf4f1e8,transparent:!0,opacity:.6})));c.frustumCulled=!1,i.fn=(e,t,n)=>{let i=r+Math.sin(n*.37)*.35,a=.85+Math.sin(n*.53)*.14;o.position.set(e.x+Math.sin(i)*Math.cos(a)*30,e.y+Math.sin(a)*30,e.z+Math.cos(i)*Math.cos(a)*30),o.lookAt(e.x,e.y,e.z),o.rotateZ(Math.cos(n*.37)*.4+Math.sin(n*5)*.04),e.yaw=i;let c=s.attributes.position;for(let t=0;t<10;t++){let n=t/9;c.setXYZ(t,e.x+(o.position.x-e.x)*n,e.y+1+(o.position.y-e.y-1)*n-Math.sin(n*3.14)*1.2,e.z+(o.position.z-e.z)*n)}c.needsUpdate=!0}}}t.scenes=p7}function x7(){let e=R.E,t=H.uRain.value>.2||e.snow>.2;for(let n of p7){let r=Math.hypot(n.x-Y.x,n.z-Y.z),i=e.hour>n.from&&e.hour<n.to&&!t&&!(n.warm&&e.season===3)&&r<n.R*(R.mode===`walk`?1:2)&&H.uPlan.value<.5;if(i!==n.on){n.on=i,n.flip?.(i);for(let e of n.a)e.hide=!i;for(let e of n.m)e.visible=i}}}function S7(){let e=`#f2ede0`,t=`#b94a48`,n=`#2a2c2e`,r=[],i=(e,t,n,...i)=>r.push({g:e,color:t,mt:n,m:r8(...i)});i(a8(.075,.1,.62,10),e,0,0,0,.1,0,Math.PI/2),i(a8(.1,.035,.72,10),e,0,0,.005,-.56,0,-Math.PI/2+Math.PI),i(i8(1.62,.022,.27),t,0,0,.115,.08),i(i8(.5,.024,.272),e,0,0,.116,.08),i(i8(.56,.016,.15),t,0,0,.03,-.84),i(i8(.016,.22,.17),t,0,0,.13,-.85),i(i8(.12,.09,.22),`#9fc0cf`,0,0,.075,.12);for(let e of[-1,1])i(a8(.045,.045,.03,12),n,7,e*.17,-.17,.17,0,0,Math.PI/2),i(i8(.012,.14,.03),n,2,e*.11,-.1,.17,0,0,e*.8),i(i8(.012,.15,.02),n,2,e*.35,.05,.1,0,0,e*1.05);i(a8(.025,.025,.02,10),n,7,0,-.055,-.88,0,0,Math.PI/2),i(a8(.028,.001,.07,10),t,0,0,0,.46,0,Math.PI/2);let a=new ra,o=new fc(n8(r),t8.mat);o.castShadow=!0,a.add(o);let s=new fc(n8([{g:i8(.4,.03,.008),color:n,mt:0}]),t8.mat);s.position.z=.44,a.add(s),a.userData.prop=s;let c=new fc(new Sl(.2,20),new xs({color:0x999999,transparent:!0,opacity:.16,side:2,depthWrite:!1}));return c.position.z=.445,a.add(c),a.userData.disc=c,a}var C7=class{constructor(e,t,n){this.R=n,this.i=0,this.g=new ra,this.r=t.map((e,r)=>{let i=new fc(new mf(n,n*.035,8,40),new xs({color:0xffffff,transparent:!0,opacity:.85}));i.position.set(e[0],e[1],e[2]);let a=t[r+1]||t[r],o=t[r-1]||t[r];return i.rotation.y=e[3]??Math.atan2(a[0]-o[0],a[2]-o[2]),this.g.add(i),i}),e.add(this.g),this.sc=e}update(e,t){this.r.forEach((t,n)=>{t.visible=n>=this.i&&n<this.i+3,t.material.color.set(n===this.i?0xd9443c:0xffffff),t.material.opacity=n===this.i?.95:.4,n===this.i&&t.scale.setScalar(1+Math.sin(e*4)*.03)});let n=this.r[this.i];return n&&n.position.distanceTo(t)<this.R*1.2?(this.i++,R.audio.ring(),!0):!1}get done(){return this.i>=this.r.length}dispose(){this.sc.remove(this.g)}};new F;var w7=new ir,T7=new ui(0,0,0,`YXZ`),E7=class{constructor(e){Object.assign(this,{x:0,y:0,z:0,yaw:0,pitch:0,roll:0,v:0,th:0,ground:!0,vmin:7,vmax:17,...e}),this.vy=0,this.t=0}step(e){let t=null;this.t+=e;let n=W.mx,r=W.my*(R.invY?-1:1),i=this.big,a=W.jump?1:W.run?.16:this.ground&&!this.rolling||this.ground?0:.62;W.jump&&(this.rolling=!0),W.run&&this.ground&&(this.rolling=!1),this.th=B(this.th,a,2.4,e);let o=o3(this.x,this.z)+this.gear,s=(i?9:8.5)*this.th,c=e9(this)*this.v*this.v;if(this.v=Math.max(0,this.v+(s-c-9.8*Math.sin(this.pitch)*(this.ground?0:.55)-(this.ground?.35+(W.run?4.5:0)+(a3(this.x,this.z)<8?2.5:0):0)*Math.sign(this.v))*e),this.ground)this.yaw-=n*e*z(this.v*.25)*1.1,this.roll=B(this.roll,0,8,e),this.pitch=B(this.pitch,0,5,e),this.y=B(this.y,o,20,e),(this.v>this.vmin*1.12&&r>.1||this.v>this.vmin*1.75&&r>-.2&&this.rolling&&W.jump)&&(this.ground=!1,this.vy=1.7,this.pitch=.1,this.air=0,this.y=o+.06);else{let t=z(this.v/this.vmin,.3,1.15);this.roll=B(this.roll,n*(i?.85:1),i?1.7:3,e);let a=r*(i?.34:.5),o=z((this.vmin-this.v)/3);a=Cy(a,-.55,o),W.run&&(a-=.06),this.pitch=B(this.pitch,a,(i?1.5:2.6)*t,e),this.yaw-=9.8*Math.tan(z(this.roll,-1.2,1.2))/Math.max(this.v,5)*e*(i?1.6:.8),this.air+=e;let s=o*5+Math.abs(Math.sin(this.roll))*.6;this.vy=B(this.vy,Math.sin(this.pitch)*this.v-s,5,e),this.air<.7&&(this.vy=Math.max(this.vy,1.1)),this.y+=this.vy*e;let c=H.uWind.value;this.y+=Math.sin(this.t*1.7)*c*.12*e}let l=Math.cos(this.pitch);if(this.x+=Math.sin(this.yaw)*l*this.v*e,this.z+=Math.cos(this.yaw)*l*this.v*e,!this.ground&&this.air>.5&&this.y<=o){if(this.y=o,this.vy<(i?-5.5:-3.6)||Math.abs(this.roll)>.6||[18,19].includes(a3(this.x,this.z)))t=`crash`;else{this.ground=!0,this.rolling=!1,this.vyl=this.vy,this.vy=0,this.air>4&&(t=`land`),R.audio.step(13,2);for(let e=0;e<6;e++)x5(2,this.x,this.y,this.z,V()-.5,.4,V()-.5,.6,.3,.7,.68,.6,.3)}}this.v>2&&(_3(this.x,this.y,this.z)?t=`crash`:i||v3(this.x,this.z,.9)&&this.y-o3(this.x,this.z)<7&&(t=`crash`));let u=i?1300:260,d=i?-100:55,f=i?0:-320;return Math.hypot(this.x-d,this.z-f)>u?(this.yaw+=Ty(this.yaw,Math.atan2(d-this.x,f-this.z))*e*1.5,this.far=!0):this.far=!1,this.y>(i?700:110)&&(this.y=B(this.y,i?700:110,2,e)),t}quat(){return w7.setFromEuler(T7.set(-this.pitch,this.yaw,this.roll))}},e9=e=>(e.big?9:8.5)/(e.vmax*e.vmax)*.92,t9,n9,r9=new F,i9=new F,a9=Math.PI*2,Z={};R.jets=0;var o9=(e,t,n,r,i,a,o)=>e.push({id:t,ic:n,x:r,z:i,nm:a,ds:o}),s9=[];{let e=(...e)=>o9(s9,...e);e(`bike`,`bike`,-283,-148,[`Cycle hire`,`Bisiklet kiralama`],[`Take a red bicycle and ride 800 m`,`Kırmızı bir bisiklet al, 800 m sür`]),e(`loop`,`flag`,-262,-140,[`Avenue time trial`,`Cadde zaman denemesi`],[`Ride the whole avenue against the clock`,`Cadde boyunca zamana karşı sür`]),e(`rc`,`plane`,82,-291,[`RC runway`,`RC pisti`],[`Take off, fly the rings and land on 150 × 8 m`,`Kalk, halkalardan geç, 150 × 8 m piste in`]),e(`sim`,`sim`,-458,-236,[`Flight simulator lab`,`Uçuş simülatörü`],[`Fly over the whole plan from a cockpit`,`Kokpitten tüm planın üzerinde uç`]),e(`piano`,`music`,-452,-128,[`Campus theatre`,`Kampüs tiyatrosu`],[`Play the piano for a full house`,`Dolu tribüne piyano çal`]),e(`expo`,`board`,361,-68,[`Runway gallery`,`Pist galerisi`],[`Read three sheets of the real project`,`Gerçek projenin üç paftasını oku`]),e(`jets`,`water`,-219,-46,[`Water play`,`Su oyunu`],[`Step on twelve jets before time runs out`,`Süre bitmeden on iki fıskiyeye bas`]),e(`jump`,`jump`,280,-57,[`Trampolines`,`Trambolinler`],[`Bounce higher than 4 metres`,`4 metreden yükseğe zıpla`]),e(`swing`,`swing`,-228.6,-62.8,[`Play garden`,`Oyun bahçesi`],[`Get the swing above 60 degrees`,`Salıncağı 60 derecenin üstüne çıkar`]),e(`ball`,`ball`,-360,-38,[`Games lawn`,`Oyun çimi`],[`Win a match to three goals`,`Üç gollük maçı kazan`]),e(`kite`,`kite`,-68,209,[`Level lawn`,`Düz çim`],[`Fly a kite through six stars`,`Uçurtmayla altı yıldızdan geç`]),e(`photo`,`cam`,-236,63.8,[`Butterfly garden`,`Kelebek bahçesi`],[`Photograph all five species`,`Beş türün hepsini fotoğrafla`]),e(`paint`,`brush`,-58.5,-42.6,[`Field studio`,`Arazi atölyesi`],[`Paint the view that is in front of you`,`Önündeki manzarayı resmet`]),e(`grow`,`leaf`,210.5,285,[`Trial beds`,`Deneme yatakları`],[`Sow, water and harvest a bed`,`Bir yatağa ek, sula ve hasat et`]),e(`market`,`basket`,57,353,[`Produce market`,`Üretici pazarı`],[`Bring your harvest to a stall`,`Hasadını bir tezgâha getir`]),e(`water`,`valve`,566,18,[`Canal valve`,`Kanal vanası`],[`Open the valve and follow one drop`,`Vanayı aç, bir damlayı izle`]),e(`tea`,`tea`,-489,-190,[`Entrance café`,`Giriş kafesi`],[`Drink a glass of tea while the light changes`,`Işık değişirken bir bardak çay iç`]),e(`paper`,`paper`,-161.4,-241,[`Shaded worktables`,`Gölgeli çalışma masaları`],[`Throw a paper plane further than 40 m`,`Kâğıt uçağı 40 m’den uzağa at`]),e(`stars`,`star`,-287,112,[`Meadow stage`,`Çayır sahnesi`],[`Lie down after dark and find four constellations`,`Karanlıkta uzan, dört takımyıldızı bul`]),e(`stork`,`stork`,-122,9,[`Yaren the stork`,`Yaren leylek`],[`Walk up slowly. Storks dislike running`,`Yavaşça yaklaş. Leylekler koşanı sevmez`]),e(`cats`,`cat`,-446,-147,[`Seven park cats`,`Yedi park kedisi`],[`Find and stroke all seven`,`Yedisini de bul ve sev`]),e(`campus`,`door`,-377,-186,[`Campus schedule`,`Kampüs programı`],[`Read the door cards of eight buildings`,`Sekiz binanın kapı kartını oku`])}var c9=Object.fromEntries(s9.map(e=>[e.id,e]));function l9(e){if(t6.st[e])return!1;t6.st[e]=Date.now(),n6();let t=s9.filter(e=>t6.st[e.id]).length;return setTimeout(()=>{K.stamp(c9[e],t,s9.length),R.audio.stamp(),t===s9.length&&d9()},350),!0}function u9(e,t,n,r,i,a,o,s){Z.show?.(1e3);let c=[[0,0],[-7,-7],[7,-7],[-14,-14],[14,-14]].map(([e,t],n)=>{let r=S7();return r.scale.setScalar(1.9),t9.add(r),{m:r,x:e,z:t,i:n}}),l=Math.sin(r),u=Math.cos(r),d=0;Z.show=f=>{if((d+=f)>o){R.audio.engine(-1),c.forEach(e=>t9.remove(e.m)),Z.show=null;return}s?.(d,f);let p=i+d*a;for(let i of c){let o=p+i.z,s=e+l*o+u*i.x,c=t+u*o-l*i.x,m=n+Math.sin(d*1.3+i.i)*.5+Math.max(0,o)*.1;i.m.position.set(s,m,c),i.m.rotation.set(-z(o/40)*.1,r,Math.sin(d*.9+i.i)*.06,`YXZ`),i.m.userData.prop.rotation.z+=f*80;let h=i.i===0||i.i>2?[.96,.95,.92]:[.8,.16,.14];for(let e=0;e<3;e++){let t=1.4+e*a*.01;x5(2,s-l*t+(V()-.5)*.2,m,c-u*t+(V()-.5)*.2,(V()-.5)*.3,.05,(V()-.5)*.3,4.5,.75,...h,.55)}}R.audio.engine(.8,24,Math.hypot(p,20)*.8)}}function d9(){setTimeout(()=>{let e=q.hour,t=(18.55-e+24)%24,n=t>14?0:t;q.weather=`clear`,K.toast(G(`Every programme used. Runway Park is complete.`,`Her program kullanıldı. Runway Park tamamlandı.`),8e3),R.audio.clap(1,5);for(let e=0;e<6;e++)setTimeout(()=>C5(Y.x+(V()-.5)*8,Y.y+2,Y.z+(V()-.5)*8,90),e*600);u9(Y.x,Y.z,o3(Y.x,Y.z)+26,X.yaw+Math.PI,-247,27,15,(t,r)=>{q.hour=(e+n*wy(0,3.2,t))%24,t>1&&t<9&&!R.cur&&(X.pitch=B(X.pitch,-.38,1.2,r))})},3600)}var f9=(e,t,n,r)=>{let i=e+`V`,a=t6[i];return a===void 0||(r?t<a:t>a)?(t6[i]=t,t6.best[e]=n,n6(),a!==void 0):!1},p9=e=>{R.cur?.end?.(),R.cur=e,e.start?.()},m9=()=>{let e=R.cur;R.cur=null,e?.end?.(),R.lock=!1,K.task(null),K.instr(null),K.frame(!1),R.fovSet=0},h9=e=>{let t=Math.max(0,e);return`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,`0`)}`},g9=(e,t=0,n=0,r=0)=>{let i=new fc(n8(e),t8.mat);return i.castShadow=!0,i.receiveShadow=!0,i.position.set(t,n,r),t9.add(i),i},_9=(e,t,n)=>(Y.x-e)**2+(Y.z-t)**2<n*n;function v9(e,t){t9=e,n9=t;let n=U.world;Z.doors=n.buildings.filter(e=>e.n&&e.info).map(e=>{let[t,n,r,i,a]=e.o,o=1e9,s=null,c=Math.cos(a),l=Math.sin(a);for(let a=0;a<40;a++){let u=a/40*4,d=Math.floor(u),f=u%1-.5,p=d===0?f:d===1?.5:d===2?-f:-.5,m=d===0?-.5:d===1?f:d===2?.5:-f,h=p*r+(d===1?1.5:d===3?-1.5:0),g=m*i+(d===0?-1.5:d===2?1.5:0),_=t+h*c-g*l,v=-(n+h*l+g*c),y=n5(_,v,25);if(y<0)continue;let b=a3(_,v),x=Math.hypot(U.walk.x[y]-_,U.walk.z[y]-v)+Math.abs(f)*3+(b>=8&&b<=12?0:6);x<o&&(o=x,s={x:_,z:v,b:e})}return s}).filter(Boolean);let r=Z.doors.find(e=>e.b.n===`Flight simulator lab`);r&&(c9.sim.x=r.x,c9.sim.z=r.z),ES(),SS(),uS(),cC(),Z.ball=null,Z.route=w9(),Z.rest=[[79.2,-288.2,1.2],[84.6,-293.2,-.6]].map(([e,t,n])=>{let r=S7();return r.position.set(e,m3(e,t,o3(e,t)+2,0)+.22,t),r.rotation.y=n,t9.add(r),r}),Z.sky=S7(),Z.sky.scale.setScalar(1.15),t9.add(Z.sky),Z.skyT=0;let i=(e,t,n,r,i=0,a={})=>{let o=Cx(),s={...o,fl:o.fl&~vx.PACK|i,k:`still`,act:r,x:e,z:t,y:m3(e,t,o3(e,t)+.4,.3),yaw:n,sc:.97+V()*.08,hd:1,h:V(),v:0,ph:0,keep:!0,fix:!0,...a};return J.agents.push(s),s};for(let e of n.stalls){let t=-e[1],n=e[0]<55.5?-1:1;i(e[0]+n*1.15,t,n<0?Math.PI/2:-Math.PI/2,`move`,0,{stall:1})}Z.pilot=i(66.5,-330,-1.4,`control`,vx.CTRL),i(68.6,-331.5,-1.7,`move`),Z.keepers=null,Z.yaren=c9.stork;let a=(e,t,n,r,i)=>Object.assign(c9[e],{x:t,z:n,ux:t,uz:n,r,lk:i}),o=(e,t,n=e=>[e.x,e.z])=>e.map(n).sort((e,n)=>Math.hypot(e[0]-t.x,e[1]-t.z)-Math.hypot(n[0]-t.x,n[1]-t.z))[0];a(`bike`,...o(J.parked.filter(e=>e.dock),c9.bike),1.8),a(`loop`,Z.route.p[0][0],Z.route.p[0][1],5,Math.atan2(Z.route.all[2][0]-Z.route.all[0][0],Z.route.all[2][1]-Z.route.all[0][1])),a(`rc`,82,-291,4),a(`sim`,c9.sim.x,c9.sim.z,2.4),a(`piano`,u8.piano.x,u8.piano.z+.9,2.2);{let e=t8.boards.at(-1);a(`expo`,e.x,e.z+2.2,.9,Math.PI)}{let e=Z.jets.reduce((e,t)=>[e[0]+t.x/Z.jets.length,e[1]+t.z/Z.jets.length],[0,0]);a(`jets`,e[0],e[1],7),Z.jc=e}{let e=t8.tramp.reduce((e,t)=>!e||t.r>e.r?t:e,null);a(`jump`,e.x,e.z,e.r+2.2)}a(`swing`,u8.swing.x,u8.swing.z,2.8),a(`ball`,u8.lawn.x,u8.lawn.z,6),a(`kite`,-68,209,8,Math.PI),a(`photo`,-236,63.8,10);{let e=u8.easel[0];a(`paint`,e.x,e.z+.9,1.5)}a(`grow`,...o(Z.beds,c9.grow),1.9);{let e=n.stalls.reduce((e,t)=>!e||Math.hypot(t[0]-57,t[1]+353)<Math.hypot(e[0]-57,e[1]+353)?t:e,null);a(`market`,e[0],-e[1],2.8,e[0]<55.5?-Math.PI/2:Math.PI/2)}a(`water`,...o(u8.valves,c9.water),2.3),a(`tea`,-489,-190,6),a(`paper`,-161.4,-241,4.5),a(`stars`,-287,113,7),a(`campus`,...o(Z.doors.filter(e=>e.b.n!==`Flight simulator lab`),c9.campus),1.8)}function y9(e){if(e.id===`stork`&&(e.ux=J.stork.x,e.uz=J.stork.z,e.r=14),e.id===`cats`){let t=J.cats.filter(e=>!t6.cats.includes(e.i)&&e.st!==`follow`).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0]||J.cats[0];e.ux=t.x,e.uz=t.z,e.r=5}if(e.ux===void 0)return null;let t=null,n=1e9;for(let r of[.45,.62,.8,.93])for(let i=0;i<24;i++){let a=i*a9/24,o=e.r*r,s=e.ux+Math.sin(a)*o,c=e.uz+Math.cos(a)*o,l=o3(s,c),u=m3(s,c,l+2.6,0),d=e.id===`piano`&&u-l<.8?u:l,f=a3(s,c);if(f===18||f===19||_3(s,d+.5,c)||_3(s,d+1.4,c)||Math.abs(u-d)>.3)continue;let p=Math.abs(r-.62)*1.2+(f>=8?0:.5);v3(s,c,.9)&&(p+=4);let m=e.lk??Math.atan2(e.ux-s,e.uz-c);e.lk!==void 0&&(p+=Math.abs(Ty(a,e.lk+Math.PI))*.4);for(let e=1;e<5;e++){let t=s-Math.sin(m)*e,n=c-Math.cos(m)*e;_3(t,d+1.7,n)&&(p+=1.2/e),v3(t,n,1.1)&&(p+=.8/e),o3(t,n)>d+.5&&(p+=.5)}_3((s+e.ux)/2,d+.6,(c+e.uz)/2)&&(p+=.7);for(let e of J.seats)e.who&&Math.abs(e.x-s)<1&&Math.abs(e.z-c)<1&&(p+=2);p<n&&(n=p,t={x:s,z:c,yaw:m})}return t}function b9(){if(R.cur?.lockUse||R.mode===`plane`)return null;if(R.mode===`seat`&&!R.cur)return Y.act?.seat,{t:G(`Stand up`,`Kalk`),go:l7};if(Y.bike){let e=Z.route;return!R.cur&&_9(e.p[0][0],e.p[0][1],7)?{t:G(`Start the time trial`,`Zaman denemesini başlat`),s:t6.best.loop?G(`Best `,`En iyi `)+t6.best.loop:``,go:E9}:!R.cur&&Y.speed<2.6?{t:G(`Park the bicycle`,`Bisikleti bırak`),go:()=>{let e=Y.x,t=Y.z;a7(!1),J.parked.push({x:e,z:t,y:Y.y,yaw:Y.yaw,c:Y.bikeCol,dock:!1});let n=S9(e+Math.cos(Y.yaw)*.8,t-Math.sin(Y.yaw)*.8);Y.x=n[0],Y.z=n[1]}}:null}let e=[],t=(t,n,r,i,a,o=``,s=0)=>{let c=Math.hypot(Y.x-t,Y.z-n);c<r&&e.push({d:c-s,t:i,go:a,s:o,x:t,z:n})};if(R.cur)return R.cur.uses?.(t),x9(e);let n=null,r=1.9;for(let e of J.parked)if(!e.gone){let t=Math.hypot(e.x-Y.x,e.z-Y.z);t<r&&(e.dock||e.c===Y.bikeCol)&&(r=t,n=e)}!Y.bike&&_9(Z.route.p[0][0],Z.route.p[0][1],5.5)&&e.push({d:1.4,t:G(`Start the time trial`,`Zaman denemesini başlat`),s:t6.best.loop?G(`Best `,`En iyi `)+t6.best.loop:G(`bicycle provided`,`bisiklet bizden`),go:()=>{a7(!0,0),R.audio.bell(),E9()}}),n&&e.push({d:r-.4,t:G(`Ride the bicycle`,`Bisiklete bin`),go:()=>{if(n.gone=!0,n.dock){let e=n;setTimeout(()=>e.gone=!1,4e4)}Y.x=n.x,Y.z=n.z,Y.yaw=C9(n.x,n.z,n.yaw),X.yaw=Y.yaw,a7(!0,n.c),R.audio.bell(),t6.st.bike||K.toast(W.touch?G(`Follow the red cycle path. The bell is on the right.`,`Kırmızı bisiklet yolunu izle. Zil sağda.`):G(`Follow the red cycle path. B rings the bell.`,`Kırmızı bisiklet yolunu izle. B zili çalar.`))}}),t(82,-291,4.2,G(`Fly a model aircraft`,`Model uçak uçur`),eS,G(`booked session`,`randevulu seans`),1),t(67.7,-326.7,3,G(`Fly a model aircraft`,`Model uçak uçur`),eS,``,1);{let e=c9.sim;t(e.x,e.z,2.6,G(`Enter the flight simulator`,`Uçuş simülatörüne gir`),iS,``,1.5)}{let e=u8.piano;t(e.x,e.z+.9,2.4,G(`Play the piano`,`Piyano çal`),sS,``,1)}for(let e of t8.boards)t(e.x,e.z,3.2,G(`Look at the sheet`,`Paftaya bak`),()=>lS(e),``,1.6);t(Z.jc[0],Z.jc[1],8,G(`Catch the jets`,`Fıskiyeleri yakala`),fS,``,-3),t(u8.swing.x,u8.swing.z,3,G(`Sit on the swing`,`Salıncağa otur`),pS,``,1),t(u8.lawn.x,u8.lawn.z,9,G(`Start a match`,`Maç başlat`),hS,``,-4),t(-68,209,13,G(`Fly a kite`,`Uçurtma uçur`),gS,``,-8),t(-236,63.8,15,G(`Photograph butterflies`,`Kelebekleri fotoğrafla`),vS,`${t6.sp.length} / 5`,-9);for(let e of u8.easel)t(e.x,e.z+.9,1.7,G(`Paint this view`,`Bu manzarayı resmet`),()=>yS(e),``,.5);t(-161.4,-241,5,G(`Fold a paper plane`,`Kâğıt uçak katla`),oC,``,-1),t(-287,113,8,R.night>.55?G(`Lie down and look up`,`Uzan ve gökyüzüne bak`):G(`Wait for the night`,`Geceyi bekle`),uC,``,-4);for(let e of u8.valves)t(e.x,e.z,2.6,G(`Open the valve`,`Vanayı aç`),()=>eC(e),``,1);for(let e of J.cats)e.st!==`follow`&&t(e.x,e.z,1.9,G(`Stroke `,`Sev: `)+e.name,()=>rC(e),``,_9(-489,-190,8)?12:1.4);{let e=J.stork;e.st===`stand`&&t(e.x,e.z,2.6,G(`Greet Yaren`,`Yaren’i selamla`),iC,``,1.2)}t(-489,-190,7,G(`Order a glass of tea`,`Bir bardak çay iste`),nC,``,_9(-489,-190,6)?9:-4);for(let e of Z.beds)t(e.x,e.z,2.1,...CS(e));if(R.basket)for(let e of U.world.stalls)t(e[0],-e[1],3,G(`Hand over the harvest`,`Hasadı teslim et`),()=>TS(e),``,1);for(let e of Z.doors)t(e.x,e.z,2,G(`Read the door card`,`Kapı kartını oku`),()=>aC(e),e.b.n,0);let i=t5(Y.x,Y.z,1.35);return i&&e.push({d:Math.hypot(i.x-Y.x,i.z-Y.z)+.5,t:G(`Sit down`,`Otur`),s:``,go:()=>c7(i)}),x9(e)}var x9=e=>{let t=null;for(let n of e)(!t||n.d<t.d)&&(t=n);return t},S9=(e,t)=>[e,t];function C9(e,t,n){let r=n,i=-1;for(let a=0;a<16;a++){let o=n+a*Math.PI/8,s=0;for(let n=1;n<9;n++){let r=e+Math.sin(o)*n,i=t+Math.cos(o)*n;if(m3(r,i,Y.y+2,0)-Y.y>.3)break;let a=a3(r,i);s+=a===15?2:a>=8?1:.4}s>i&&(i=s,r=o)}return r}function w9(){let e=U.cycle,t=(t,n)=>{let r=0,i=1e9;return e.x.forEach((a,o)=>{let s=Math.hypot(a-t,e.z[o]-n);s<i&&(i=s,r=o)}),r},n=t(-262,-140),r=t(404,-76),i=new Float32Array(e.n).fill(1e9),a=new Int32Array(e.n).fill(-1),o=new Uint8Array(e.n);for(i[n]=0;;){let t=-1,n=1e9;for(let r=0;r<e.n;r++)!o[r]&&i[r]<n&&(n=i[r],t=r);if(t<0||t===r)break;o[t]=1;for(let n of e.adj[t]){let r=i[t]+Math.hypot(e.x[t]-e.x[n],e.z[t]-e.z[n]);r<i[n]&&(i[n]=r,a[n]=t)}}let s=[];for(let t=r;t>=0;t=a[t])s.unshift([e.x[t],e.z[t]]);let c=[s[0]],l=0;for(let e=1;e<s.length;e++)(l+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]))>58&&(c.push(s[e]),l=0);return c.length<3?c.push(s[s.length-1]):c[c.length-1]=s[s.length-1],c9.loop.x=s[0][0],c9.loop.z=s[0][1]+2.5,{p:c,all:s,len:i[r]}}function T9(e,t,n,r=`#b94a48`){let i=o3(e,t),a=g9([{g:a8(.05,.05,3.1,8),color:`#eee9dd`,mt:0,m:r8(-1.75,1.55,0)},{g:a8(.05,.05,3.1,8),color:`#eee9dd`,mt:0,m:r8(1.75,1.55,0)},{g:i8(3.6,.5,.04),color:r,mt:5,m:r8(0,2.85,0)}],e,i,t);return a.rotation.y=n,a}function E9(){let e=Z.route.p,t=1,n=-3,r=-4,i=e.map((t,n)=>{let r=e[Math.max(0,n-1)],i=e[Math.min(e.length-1,n+1)];return T9(t[0],t[1],Math.atan2(i[0]-r[0],i[1]-r[1]),n===e.length-1?`#24272a`:`#b94a48`)}),a=[],o=t6.ghost,s=null;Y.speed=0,Y.x=e[0][0],Y.z=e[0][1],Y.yaw=X.yaw=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]),o&&(s={...Cx(),k:`ghost`,x:Y.x,z:Y.z,y:Y.y,yaw:Y.yaw,sc:1,hd:1,h:0,w:0,ph:0,bc:dx(`#f0ece2`),keep:!0,fix:!0},J.agents.push(s)),p9({id:`loop`,noRide:!0,update(c){if((n+=c)<0){R.lock=!0;let e=Math.ceil(-n);e!==r&&(r=e,R.audio.piano(440,.2)),K.task(String(e),G(`Ready`,`Hazır`));return}if(R.lock&&(R.lock=!1,R.audio.piano(880,.3)),a.length<n*5&&a.push([+Y.x.toFixed(1),+Y.z.toFixed(1),+Y.yaw.toFixed(2)]),s){let e=n*5,t=Math.min(o.length-2,Math.floor(e)),r=z(e-t),i=o[t],a=o[t+1];s.x=Cy(i[0],a[0],r),s.z=Cy(i[1],a[1],r),s.yaw=i[2]+Ty(i[2],a[2])*r,s.y=o3(s.x,s.z),s.w+=c*18,s.ph+=c*7}let l=e[t];if(Math.hypot(Y.x-l[0],Y.z-l[1])<4.2&&(i[t].visible=!1,t++,R.audio.ring(),t>=e.length)){let e=f9(`loop`,n,h9(n),!0);(e||!o)&&(t6.ghost=a,n6()),K.toast(`<b>${h9(n)}</b> ${e?G(`New best time`,`Yeni en iyi süre`):G(`Finished`,`Bitti`)}`,5e3),C5(Y.x,Y.y+2,Y.z),R.audio.clap(.6),l9(`loop`),m9()}else K.task(h9(n),`${G(`Gate`,`Kapı`)} ${t} / ${e.length-1}`+(s?`
`+G(`The pale rider is your best run`,`Açık renkli sürücü en iyi turun`):``)),Y.bike||m9()},target:()=>{let n=e[Math.min(t,e.length-1)];return{x:n[0],y:o3(...n)+3.4,z:n[1],t:G(`Gate `,`Kapı `)+t}},end(){i.forEach(e=>t9.remove(e)),s&&(s.keep=!1,s.dead=!0)}})}function eS(){R.mode=`plane`;let e=S7();t9.add(e);let t=o3(55.4,-252),n=new E7({x:55.4,z:-251,y:t+.24,yaw:Math.PI,gear:.24}),r=new C7(t9,[[55,t+11,-352],[40,t+17,-404],[4,t+18,-372],[6,t+15,-318],[34,t+20,-276],[70,t+14,-262]],4.2),i=0,a=0,o=0,s=0,c=new F(n.x,n.y+1,n.z+5);Y.x=67.7,Y.z=-326.7,Y.y=o3(Y.x,Y.z),Y.yaw=-1.6,Y.act={pose:(e,t)=>{_x(Y.J,`control`,0,1,t),Y.yaw+=Ty(Y.yaw,Math.atan2(n.x-Y.x,n.z-Y.z))*e*3},end(){}},K.bikeBtn(!0,`cam`,()=>a=1-a),Z.dbg={f:n,R:r};let l=()=>{R.audio.kick();for(let e=0;e<26;e++)x5(3,n.x,n.y+.2,n.z,(V()-.5)*5,2+V()*4,(V()-.5)*5,2.5,.1,...V()<.5?[.9,.86,.78]:[.7,.1,.08]);o=2.2,e.visible=!1,K.toast(G(`Down in the grass. The club will glue it.`,`Çime düştü. Kulüp yapıştırır.`))};p9({id:`rc`,lockUse:!0,own:!0,update(c,u){if(s+=c,W.hit.has(`KeyV`)&&(a=1-a),o>0){(o-=c)<=0&&(Object.assign(n,{x:55.4,z:-251,y:t+.24,yaw:Math.PI,pitch:0,roll:0,v:0,th:0,ground:!0,rolling:!1}),r.i=0,e.visible=!0,i=0);return}let d=n.step(c);if(d===`crash`)return l();e.position.set(n.x,n.y,n.z),e.quaternion.copy(n.quat()),e.userData.prop.rotation.z+=c*(8+n.th*90),e.userData.prop.visible=n.th<.35,e.userData.disc.visible=n.th>.1,R.audio.engine(n.th,n.v,a?n9.position.distanceTo(e.position):5),r.update(u,e.position);let f=Math.abs(n.x-55.4)<4.6&&n.z<-245&&n.z>-398;if(d===`land`){if(f&&r.done){let e=Math.max(0,100-Math.abs(n.x-55.4)*14-Math.max(0,-n.vyl-.8)*18|0),t=f9(`rc`,e,e+` / 100`);K.toast(`<b>${e} / 100</b> ${G(`Landing score`,`İniş puanı`)}${t?`. `+G(`New best`,`Yeni en iyi`):``}`,5e3),R.audio.clap(.7),C5(n.x,n.y+1,n.z,60),l9(`rc`),i=2}else r.done&&K.toast(G(`Safe, but off the strip. Try again.`,`Sağlam ama pist dışı. Tekrar dene.`))}let p=n.y-o3(n.x,n.z);K.task(i===2?G(`Session complete`,`Seans tamam`):r.done?G(`Land on the strip`,`Piste in`):n.ground?G(`Take off to the north`,`Kuzeye doğru kalk`):`${G(`Ring`,`Halka`)} ${r.i+1} / ${r.r.length}`,n.ground&&!r.i?W.touch?G(`Hold the arrow for power, then stick up`,`Güç için oku basılı tut, sonra çubuğu yukarı it`):G(`Hold Space for power, then W to climb. A and D turn.`,`Güç için Boşluk, tırmanmak için W. A ve D döndürür.`):r.done&&!n.ground?W.touch?G(`Push the stick to its edge to cut power`,`Gücü kesmek için çubuğu sonuna kadar it`):G(`Shift cuts the power. Come in low and slow.`,`Shift gücü keser. Alçak ve yavaş gel.`):n.far?G(`Edge of the flying area`,`Uçuş alanının sınırı`):``),K.instr([[(n.v*3.6).toFixed(0),`km/h`],[Math.max(0,p-.2).toFixed(0),G(`m high`,`m yükseklik`)],[Math.round(n.th*100)+`%`,G(`power`,`güç`)],[`V`,G(`view`,`görünüm`)]])},cam(e){if(a)n9.position.set(Y.x+Math.sin(Y.yaw+.5)*-1.3,Y.y+2.1,Y.z+Math.cos(Y.yaw+.5)*-1.3),n9.lookAt(n.x,n.y,n.z),tS(z(70-Math.hypot(n.x-Y.x,n.z-Y.z)*.3,24,62),e);else{r9.set(n.x-Math.sin(n.yaw)*4.6,n.y+1.35-n.pitch*1.2,n.z-Math.cos(n.yaw)*4.6),c.lerp(r9,1-Math.exp(-e*6)),n9.position.copy(c);let t=o3(c.x,c.z)+.35;n9.position.y<t&&(n9.position.y=t),n9.up.set(0,1,0),n9.lookAt(n.x+Math.sin(n.yaw)*3,n.y+.35,n.z+Math.cos(n.yaw)*3),n9.rotateZ(-n.roll*.28),tS(64+n.v*.7,e)}return!0},focus:()=>o>0?null:n,end(){t9.remove(e),r.dispose(),R.audio.engine(-1),K.bikeBtn(!1),Y.act=null,R.mode=`walk`,X.cut=1,X.yaw=Y.yaw}})}var tS=(e,t)=>{n9.fov=B(n9.fov,e*(innerHeight>innerWidth?1.2:1),4,t),n9.updateProjectionMatrix()};function nS(){let e=new ra,[t,n]=[document.createElement(`canvas`),0];t.width=1024,t.height=256;let r=t.getContext(`2d`),i=new _l(t);i.colorSpace=Tt;let a=new xs({color:2303530}),o=new xs({map:i}),s=new fc(new df(1.5,.375),o);s.position.set(0,-.46,-.86),s.rotation.x=-.32,e.add(s);let c=new fc(new Cl(1.15,1.25,.05,40,1,!1,Math.PI*.72,Math.PI*.56),a);c.position.set(0,-.285,.18),e.add(c);for(let t of[-1,1]){let n=new fc(new xl(.05,1.9,.05),a);n.position.set(t*.98,.35,-.62),n.rotation.z=t*-.26,n.rotation.x=.25,e.add(n)}let l=new fc(new xl(2.6,.05,.05),a);return l.position.set(0,.86,-.42),e.add(l),e.traverse(e=>{e.renderOrder=50,e.material&&(e.material.depthTest=!0,e.frustumCulled=!1)}),{g:e,t:i,x:r}}function rS(e,t,n){e.fillStyle=`#1d2023`,e.fillRect(0,0,1024,256);let r=(t,n,r,i,a,o,s)=>{e.save(),e.translate(t,128),e.strokeStyle=`#e8e4d8`,e.lineWidth=3,e.beginPath(),e.arc(0,0,100,0,a9),e.stroke();for(let t=0;t<=10;t++){let n=Cy(i,a,t/10);e.beginPath(),e.moveTo(Math.cos(n)*86,Math.sin(n)*86),e.lineTo(Math.cos(n)*98,Math.sin(n)*98),e.stroke()}e.fillStyle=`#e8e4d8`,e.font=`600 20px Helvetica`,e.textAlign=`center`,e.fillText(n,0,54),e.font=`600 34px Helvetica`,e.fillText(s,0,86);let c=Cy(i,a,z(r/o));e.strokeStyle=`#d9443c`,e.lineWidth=6,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(c)*82,Math.sin(c)*82),e.stroke(),e.restore()};r(130,`KM/H`,t.v*3.6,2.3,7.1,260,(t.v*3.6).toFixed(0)),r(640,`M`,t.y%1e3,-Math.PI/2,1.5*Math.PI,1e3,t.y.toFixed(0)),r(894,`%`,t.th,2.3,7.1,1,(t.th*100).toFixed(0)),e.save(),e.translate(385,128),e.beginPath(),e.arc(0,0,100,0,a9),e.clip(),e.rotate(-t.roll),e.fillStyle=`#5b93c4`,e.fillRect(-150,-300,300,300+t.pitch*150),e.fillStyle=`#8a6a45`,e.fillRect(-150,t.pitch*150,300,400),e.fillStyle=`#fff`,e.fillRect(-150,t.pitch*150-1.5,300,3),e.restore(),e.strokeStyle=`#ffc34d`,e.lineWidth=6,e.beginPath(),e.moveTo(325,128),e.lineTo(365,128),e.moveTo(405,128),e.lineTo(445,128),e.stroke()}function iS(){K.dip(()=>{R.mode=`plane`;let e=nS();t9.add(e.g);let t=Z.route.all,n=[],r=e=>{let n=z(e*(t.length-1)|0,0,t.length-1);return t[n]};for(let e=0;e<6;e++){let t=r(e/5.2);n.push([t[0],66-e*5+e%2*8,t[1]])}n.length=0,n.push([-400,78,-128],[-200,64,-108],[0,54,-94],[205,48,-86],[405,52,-62],[552,62,90],[405,60,236],[195,50,262],[-20,46,226],[-235,52,132]);let i=new C7(t9,n,18),a=Math.atan2(n[0][0]- -640,n[0][2]- -190),o=new E7({x:-640,z:-190,y:96,yaw:a,big:!0,gear:1.4,vmin:20,vmax:52,v:38,th:.6,ground:!1});o.air=9,Z.dbg={f:o,R:i};let s=0,c=0;Y.keep=[Y.x,Y.z],p9({id:`sim`,lockUse:!0,own:!0,high:!0,update(t,n){s+=t,o.step(t)===`crash`&&(K.toast(G(`Simulator reset`,`Simülatör sıfırlandı`)),Object.assign(o,{x:-640,z:-190,y:96,yaw:a,pitch:0,roll:0,v:38,ground:!1}),i.i=0,s=0),o.y<o3(o.x,o.z)+20&&!o.ground&&(o.vy+=t*2),i.update(n,r9.set(o.x,o.y,o.z)),i.done&&!c&&(c=1,f9(`sim`,s,h9(s),!0),K.toast(`<b>${h9(s)}</b> ${G(`All rings flown. Keep flying as long as you like.`,`Tüm halkalar geçildi. İstediğin kadar uçabilirsin.`)}`,5e3),l9(`sim`)),R.audio.engine(o.th,o.v,4,1),K.task(i.done?G(`Free flight`,`Serbest uçuş`):`${G(`Ring`,`Halka`)} ${i.i+1} / ${i.r.length}`,s<9?W.touch?G(`Stick up climbs, sideways turns. Hold the arrow for power.`,`Çubuk yukarı tırmandırır, yana döndürür. Güç için oku basılı tut.`):G(`W climbs, S descends, A and D turn. Space gives full power.`,`W tırmanır, S alçalır, A ve D döndürür. Boşluk tam güç verir.`):o.far?G(`Turning back to the park`,`Parka dönülüyor`):``),this.g=(this.g||0)-t,this.g<0&&(this.g=.08,rS(e.x,o),e.t.needsUpdate=!0)},cam(t){n9.position.set(o.x,o.y,o.z);let n=X.lk||(X.lk={y:0,p:0});return n.y=z(n.y-W.dx*.0024,-1.9,1.9),n.p=z(n.p-W.dy*.002,-.9,.7),Math.abs(W.dx)<.5&&(n.y=B(n.y,0,.8,t),n.p=B(n.p,0,.8,t)),n9.quaternion.copy(o.quat()),n9.rotateY(Math.PI),e.g.position.copy(n9.position),e.g.quaternion.copy(n9.quaternion),n9.rotateY(n.y),n9.rotateX(n.p-.04),tS(66,t),!0},focus:()=>o,labels:!0,end(){t9.remove(e.g),i.dispose(),R.audio.engine(-1),R.mode=`walk`,X.cut=1}})})}var aS=e=>{let t=/([A-G])(#?)(\d)/.exec(e);return 440*2**(({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[t[1]]+ +!!t[2]+(t[3]-4)*12-9)/12)},oS=[{nm:`W. A. Mozart, Rondo alla Turca`,bt:.185,n:`B4 A4 G#4 A4 C5:4 D5 C5 B4 C5 E5:4 F5 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 C6:4 A5:2 C6:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 F#5:2 E5:4 B4 A4 G#4 A4 C5:4 D5 C5 B4 C5 E5:4 F5 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 C6:4 A5:2 C6:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 A5:2 B5:2 A5:2 G5:2 F#5:2 E5:4`,b:`A2 C3 E3`},{nm:`Erik Satie, Gymnopédie No. 1`,bt:.56,slow:1,n:`-:3 -:3 -:1 F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 F#4:3 -:3 -:3 -:1 F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 C#5:3 F#5:3 E4:3`}];function sS(){let e=oS[+(R.night>.4)],t=u8.piano;c5(u8.stage.x,u8.stage.z,1,`theatre`,.74),R.muteMusic=!0;let n=[],r=2.4;for(let t of e.n.split(` `)){let[i,a=`1`]=t.split(`:`);i!==`-`&&n.push({t:r,f:aS(i),d:+a*e.bt}),r+=+a*e.bt}if(e.slow)for(let t=0;t*3*e.bt<r-2.4;t++){let r=2.4+t*3*e.bt;n.push({t:r,f:aS(t%2?`D3`:`G2`),auto:1,d:2});for(let i of t%2?[`A3`,`C#4`,`F#4`]:[`B3`,`D4`,`F#4`])n.push({t:r+e.bt,f:aS(i),auto:1,d:2,q:.5})}else for(let t=0;t*4*e.bt*2<r-3.2;t++){let r=2.4+4*e.bt+t*8*e.bt;n.push({t:r,f:aS(t%4==3?`E3`:`A2`),auto:1,d:.8});for(let i=1;i<4;i++)for(let a of t%4==3?[`G3`,`B3`]:[`C4`,`E4`])n.push({t:r+i*2*e.bt,f:aS(a),auto:1,d:.4,q:.5})}let i=0,a=0;for(let e of n)e.auto||(e.ln=a&&e.f>a?Math.min(3,i+1):e.f<a?Math.max(0,i-1):i,e.ln===i&&e.f!==a&&(e.ln=(i+2)%4),i=e.ln,a=e.f);let o=-9,s=n.filter(t=>t.auto?!1:!e.slow&&t.d<.3&&t.t-o<e.bt*1.9?(t.ride=1,!1):(o=t.t,!0)),c=w3(`<div id="lanes">${[`D`,`F`,`J`,`K`].map(e=>`<div><div class="k">${e}</div></div>`).join(``)}</div>`);x3(`#panels`).appendChild(c),document.exitPointerLock?.();let l=()=>c.clientHeight,u=[...c.children],d=0,f=0,p=0,m=0,h=!1,g=e=>{u[e].firstChild.classList.add(`h`),setTimeout(()=>u[e].firstChild.classList.remove(`h`),110);let t=null;for(let n of s)!n.done&&n.ln===e&&Math.abs(n.t-d)<.2&&(!t||n.t<t.t)&&(t=n);t?(t.done=1,t.el?.remove(),f++,p++,m=Math.max(m,p),R.audio.piano(t.f,.3,Math.max(.9,t.d*1.8))):(p=0,R.audio.piano(110,.04,.2))};u.forEach((e,t)=>e.addEventListener(`pointerdown`,e=>{e.preventDefault(),g(t)}));let _=e=>{let t=[`KeyD`,`KeyF`,`KeyJ`,`KeyK`].indexOf(e.code);t>=0&&!e.repeat&&g(t)};addEventListener(`keydown`,_),Y.x=t.x+Math.sin(t.ry)*.95,Y.z=t.z+Math.cos(t.ry)*.95,Y.y=t.h,Y.yaw=t.ry+Math.PI,Y.act={pose:(e,n)=>{_x(Y.J,`sit`,0,2,n),Y.J[4]=Y.J[5]=.75,Y.J[6]=.95+Math.sin(n*13)*.12,Y.J[7]=.95+Math.cos(n*11)*.12,Y.y=t.h+.47},end(){}},R.lock=!0;let v=0;p9({id:`piano`,lockUse:!0,own:!0,update(t){d+=t;for(let e of n)!e.auto&&!e.ride||e.done||e.t>d||(e.done=1,e.ride&&p<1)||R.audio.piano(e.f,e.ride?.24:.12*(e.q||1.1),e.ride?.7:e.d);let i=e.slow?1.9:1.5;for(let e of s){if(e.done)continue;let t=e.t-d;t<i&&!e.el&&(e.el=w3(`<div class="n"></div>`),u[e.ln].insertBefore(e.el,u[e.ln].firstChild)),e.el&&(e.el.style.transform=`translateY(${(l()-66)*(1-t/i)}px)`),t<-.2&&(e.done=1,e.el?.remove(),p=0)}if(K.task(p>3?p+` ×`:``,e.nm),d>r+1.2&&!h){h=!0;let e=Math.round(f/s.length*100);f9(`piano`,e,e+`%`),R.audio.clap(e/90,4.5);for(let e of J.agents)e.tag===`theatre`&&(e.act=`clap`,e.till=R.t+30);K.toast(`<b>${e}%</b> ${e>85?G(`The whole theatre is standing in spirit`,`Bütün tiyatro ayakta`):e>55?G(`Warm applause`,`Sıcak bir alkış`):G(`Kind applause. Once more?`,`Nazik bir alkış. Bir daha?`)}`,4500),c.style.display=`none`,e>=50&&l9(`piano`),e>85&&C5(Y.x,Y.y+3,Y.z,120)}d>r+6&&m9()},cam(e){if(v+=e*.05,U.world.theatre.center,this.aq===void 0){let e=0,t=0,n=0;for(let r of J.seats)r.tag===`theatre`&&Math.hypot(r.x-Y.x,r.z-Y.z)<45&&(e+=r.x,t+=r.z,n++);this.aq=n?Math.atan2(Y.x-e/n,Y.z-t/n):.9}let t=this.aq+.42+Math.sin(v)*.35;return n9.position.set(Y.x+Math.sin(t)*4.6,Y.y+1.5+Math.sin(v*.7)*.5,Y.z+Math.cos(t)*4.6),n9.lookAt(Y.x-.3,Y.y+.72,Y.z),tS(58,e),!0},end(){c.remove(),removeEventListener(`keydown`,_),Y.act=null,R.mode=`walk`,R.muteMusic=!1,Y.y=t.h,Y.x+=.7;for(let e of J.agents)e.tag===`theatre`&&e.act===`clap`&&setTimeout(()=>e.act=null,3e3)}})}var cS={plan:[`Plan at 1:1000`,`1:1000 plan`],campus:[`Campus at 1:500`,`1:500 kampüs`],sections:[`Sections`,`Kesitler`],rooms:[`Outdoor rooms`,`Açık hava mekânları`],courts:[`Courts and lawns`,`Avlular ve çimler`],junctions:[`Junction details`,`Kavşak detayları`],gates:[`Gates and thresholds`,`Kapılar ve eşikler`],before:[`The site before`,`Alanın önceki hâli`]};function lS(e){K.board(e.n,C3(cS[e.n]||[e.n,e.n])+`. `+G(`Drag to move, scroll or pinch to zoom.`,`Sürükleyerek gez, kaydırarak yakınlaş.`)),t6.boards.includes(e.n)||(t6.boards.push(e.n),n6()),t6.boards.length>=3&&(K.onClose=()=>l9(`expo`))}function uS(){Z.jets=[];for(let[e,t,n,r]of t8.rills)for(let i=0;i<5;i++){let a=(i+.5)/5,o=Cy(e,n,a),s=-Cy(t,r,a);Z.jets.push({x:o,z:s,y:o3(o,s)+.03,h:0,on:0,ph:i*.8+o})}}function dS(e,t){let n=Math.hypot(Y.x+221,Y.z+46);if(R.jetsNear=z(1-n/34)*(R.E.season===3?0:1),n>90||H.uPlan.value>.3||R.E.season===3)return;let r=R.cur?.id===`jets`?R.cur:null;for(let n of Z.jets){let i=r?r.j===n?1:.1:.35+.65*Math.max(0,Math.sin(t*.9+n.ph));Math.hypot(Y.x-n.x,Y.z-n.z)<.45&&!r&&(i=.08),n.h=B(n.h,i,5,e);let a=2.2+n.h*5.2;n.ac=(n.ac||0)+e*(14+46*n.h)*[.4,.7,1,1.3][Sy.tier];let o=.5+.7*(1-R.night),s=r&&r.j===n;for(;n.ac>1;)n.ac--,x5(0,n.x,n.y,n.z,(V()-.5)*.34,a*(.9+V()*.12),(V()-.5)*.34,.95,.05+V()*.03,s?1:.8*o,s?.62:.9*o,s?.55:.96*o,.75)}}function fS(){let e=26,t=0,n=e=>{let t;do t=Z.jets[V()*Z.jets.length|0];while(t===e||Math.hypot(t.x-Y.x,t.z-Y.z)<2.4);return t};p9({id:`jets`,j:n(null),lockUse:!0,update(r){e-=r,Math.hypot(Y.x-this.j.x,Y.z-this.j.z)<.85&&(t++,S5(Y.x,Y.y+.3,Y.z,1.3,40),R.audio.splash(.7),R.audio.ring(),this.j=n(this.j)),K.task(`${t} / 12`,`${Math.max(0,e).toFixed(0)} s. ${G(`Run to the red jet`,`Kırmızı fıskiyeye koş`)}`),(e<=0||t>=12)&&(f9(`jets`,t,t+` / 12`),t>=12?(R.audio.good(),l9(`jets`)):K.toast(G(`${t} jets. Twelve wins the stamp.`,`${t} fıskiye. Damga için on iki gerekli.`)),m9())},target(){return{x:this.j.x,y:this.j.y+1.7,z:this.j.z,t:G(`Here`,`Burada`)}}})}R.onBounce=(e,t)=>{e>1&&(K.task(e.toFixed(1)+` m`,t?``:G(`Hold jump as you land`,`İnerken zıplamayı basılı tut`)),clearTimeout(Z.bt),Z.bt=setTimeout(()=>{R.cur||K.task(null)},1600)),e>1&&f9(`jump`,e,e.toFixed(1)+` m`),e>=4&&l9(`jump`)};function pS(){let e=t8.swings[0];e.busy=!0,e.v=0,R.lock=!0;let t=u8.swing.x-1.1;Y.act={pose:(n,r)=>{_x(Y.J,`swing`,0,z(e.v*.35,-.8,.8),r);let i=2.4;Y.x=t,Y.y=u8.swing.h+2.9-Math.cos(e.a)*i-.43,Y.z=u8.swing.z-Math.sin(e.a)*i*-1,Y.yaw=0},end(){e.busy=!1}},X.yaw=.9;let n=0;p9({id:`swing`,lockUse:!1,uses(t){t(Y.x,Y.z,9,G(`Jump off`,`Atla`),()=>{let t=e.v*2.4*Math.cos(e.a),n=e.v*2.4*Math.sin(e.a);m9(),Y.vz=t,Y.vy=Math.max(1.5,n+1),Y.ground=!1})},update(t){Math.abs(e.a)<.03&&Math.abs(e.v)<.08&&Math.abs(W.my)>.2&&(e.v+=Math.sign(W.my)*.6*t*8);let r=+(W.my*Math.sign(e.v||1)>.2&&Math.abs(e.a)>.02),i=+(W.my*Math.sign(e.v||1)<-.2);e.v+=(-9.8/2.4*Math.sin(e.a)+(r?Math.sign(e.v||1)*.3:0)-(i?Math.sign(e.v)*.5:0)-e.v*.035)*t,Math.abs(e.a)>1.45&&(e.v*=.97);let a=e.a;e.a+=e.v*t,Math.sign(a)!==Math.sign(e.a)&&R.audio.creak();let o=Math.abs(e.a)*57.3;n=Math.max(n,o),K.task(o.toFixed(0)+`°`,W.touch?G(`Stick up going forward, down going back`,`Öne giderken çubuk yukarı, geri giderken aşağı`):G(`W going forward, S going back`,`Öne giderken W, geri giderken S`)),f9(`swing`,n,n.toFixed(0)+`°`),n>60&&l9(`swing`)},end(){Y.act=null,e.busy=!1,R.lock=!1,Y.y=Math.max(Y.y-.3,m3(Y.x,Y.z,Y.y,.3))}})}function mS(e,t){for(let n of t8.swings)n.busy||(n.v+=(-9.8/2.4*Math.sin(n.a)-n.v*.25)*e+Math.sin(t*.8)*H.uWind.value*.02*e,n.a+=n.v*e),n.m.rotation.x=-n.a}function hS(){let e=u8.lawn,t=o3(e.x,e.z),[n,r]=[document.createElement(`canvas`),0];n.width=256,n.height=128;let i=n.getContext(`2d`);i.fillStyle=`#f7f5ee`,i.fillRect(0,0,256,128),i.fillStyle=`#24272a`;for(let e=0;e<6;e++)for(let t=0;t<3;t++)i.beginPath(),i.arc(e*43+t%2*21+12,t*43+21,9,0,a9),i.fill();let a=new _l(n);a.colorSpace=Tt;let o=new fc(new pf(.16,20,14),new Tf({map:a,roughness:.6}));o.castShadow=!0,t9.add(o);let s={x:e.x,z:e.z,y:t+.16,vx:0,vy:0,vz:0},c=()=>{Object.assign(s,{x:e.x,z:e.z,y:t+1.6,vx:0,vy:0,vz:0}),u=1.1,g.forEach(e=>{e.x=e.hx,e.z=e.hz})},l=[0,0],u=1,d=0,f=0,p=(n,r,i,a,o)=>{let s=Cx(V,!1),c={...s,fl:s.fl&(vx.SHORT|vx.BUN|vx.LONG)|vx.SHORTS|vx.TEE,top:dx(i),bot:dx(`#24272a`),k:`walk`,x:e.x+n,z:e.z+r,y:t,hx:e.x+n,hz:e.z+r,yaw:o>0?-1.57:1.57,sc:.96,hd:1,h:V(),v:0,ph:0,wait:1e9,keep:!0,fix:!0,role:a,side:o,cd:0};return c.fn=(e,t)=>v(e,t),J.agents.push(c),c},m=`#c9493f`,h=`#34506b`,g=[p(-17.8,0,m,`k`,-1),p(17.8,0,h,`k`,1),p(-6,4,m,`f`,-1),p(5,-3,h,`f`,1),p(9,4,h,`f`,1)],_=(e,t,n,r,i,a)=>{let o=Math.hypot(n-e,r-t)||1;s.vx=(n-e)/o*i,s.vz=(r-t)/o*i,s.vy=a,R.audio.kick()},v=(n,r)=>{if(n.wait=1e9,n.cd-=r,d){n.v=0;return}let i,a,o=3;if(n.role===`k`)i=n.hx,a=e.z+z((s.z-e.z)*.7,-1.6,1.6),o=2.35;else{let e=g.filter(e=>e.side===n.side&&e.role===`f`);if(e.reduce((e,t)=>Math.hypot(t.x-s.x,t.z-s.z)<Math.hypot(e.x-s.x,e.z-s.z)?t:e,e[0])===n&&!(n.side<0&&Math.hypot(Y.x-s.x,Y.z-s.z)<3)){let e=-n.side;i=s.x-e*.35,a=s.z,o=n.side>0?3.05:3.2}else i=Cy(s.x,n.hx,.5),a=n.hz+Math.sin(R.t*.6+n.h*9)*3,o=2.2}let c=i-n.x,l=a-n.z,f=Math.hypot(c,l),p=u>0?0:Math.min(o,f*3);n.vv=B(n.vv||0,p,5,r),f>.05&&(n.x+=c/f*n.vv*r,n.z+=l/f*n.vv*r),n.v=n.vv;let m=Math.atan2(s.x-n.x,s.z-n.z);if(n.yaw+=Ty(n.yaw,n.vv>1&&n.role!==`k`?Math.atan2(c,l):m)*Math.min(1,r*7),Math.hypot(s.x-n.x,s.z-n.z)<.62&&s.y-t<(n.role===`k`?1.9:.9)&&n.cd<0){n.cd=n.role===`k`?.5:.75;let t=e.x-n.side*-1*-1*0+(n.side>0?-19:19);n.role===`k`?_(n.x,n.z,e.x,e.z+(V()-.5)*14,8+V()*3,3):Math.abs(t-n.x)<10&&V()<.8?_(n.x,n.z,t,e.z+(V()-.5)*4.2,8.5+V()*2.5,.8+V()*1.4):_(n.x,n.z,t,e.z+(V()-.5)*10,4.2,.4)}};Z.dbg={b:s,C:e,team:g},K.bikeBtn(!0,`ball`,()=>W.hit.add(`KeyX`)),n7(e.x-4,e.z,Math.PI/2);let y=e=>{l[e]++,R.audio.clap(.6,2),R.audio.good(),C5(s.x,t+1,s.z,50),K.toast(e===0?G(`Goal!`,`Gol!`):G(`They scored`,`Rakip gol attı`),1600),l[e]>=3?(d=3,K.toast(e===0?G(`You win ${l[0]} : ${l[1]}`,`Kazandın ${l[0]} : ${l[1]}`):G(`Lost ${l[0]} : ${l[1]}. Rematch?`,`Kaybettin ${l[0]} : ${l[1]}. Rövanş?`),4e3),e===0&&(f9(`ball`,3-l[1],`${l[0]} : ${l[1]}`),l9(`ball`),g.forEach(e=>{e.side<0&&(e.k=`still`,e.act=`cheer`)}))):c()};p9({id:`ball`,lockUse:!0,update(n){if(u-=n,f-=n,d){(d-=n)<=0&&m9();return}let r=W.click||W.use||W.hit.has(`KeyX`);if(s.vy-=9.8*n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.y<t+.16){s.y=t+.16,s.vy<-1.2?(s.vy*=-.55,s.vy>1&&R.audio.step(1,2)):s.vy=0;let e=Math.exp(-n*.75);s.vx*=e,s.vz*=e}let i=s.x-Y.x,a=s.z-Y.z,c=Math.hypot(i,a);if(c<.55&&s.y-Y.y<1.2&&f<0){let e=Math.max(Y.speed*1.18,1.2);s.vx=Cy(s.vx,i/c*e,.8),s.vz=Cy(s.vz,a/c*e,.8)}if(r&&c<1.35&&f<0){f=.3;let e=X.yaw,t=W.run?14:11.5;s.vx=Math.sin(e)*t,s.vz=Math.cos(e)*t,s.vy=1.6+z(-X.pitch+.3,0,.6)*5,R.audio.kick()}let p=s.x-e.x,m=s.z-e.z;if(Math.abs(p)>19&&Math.abs(p)<20.2&&Math.abs(m)<1.65&&s.y-t<1.72)return y(p>0?0:1);Math.abs(p)>19.05&&Math.abs(p)<19.4&&Math.abs(m)<1.85&&s.y-t<1.85&&(s.vx*=-.6),(Math.abs(p)>21||Math.abs(m)>12)&&(s.vx*=Math.abs(p)>21?-.5:1,s.vz*=Math.abs(m)>12?-.5:1,s.x=e.x+z(p,-21,21),s.z=e.z+z(m,-12,12)),o.position.set(s.x,s.y,s.z);let h=Math.hypot(s.vx,s.vz);h>.05&&o.rotateOnWorldAxis(r9.set(s.vz/h,0,-s.vx/h),h*n/.16),K.task(`${l[0]} : ${l[1]}`,u>-4&&l[0]+l[1]===0?W.touch?G(`Run into the ball. The ball button shoots.`,`Topa koş. Top düğmesi şut çeker.`):G(`Run into the ball. Click or E shoots where you look.`,`Topa koş. Tıkla veya E, baktığın yere şut çeker.`):G(`You play red, towards the east goal`,`Kırmızısın, doğudaki kaleye hücum et`)),Math.hypot(Y.x-e.x,Y.z-e.z)>40&&m9()},target:()=>({x:s.x,y:s.y+.5,z:s.z,t:G(`Ball`,`Top`)}),end(){t9.remove(o),g.forEach(e=>{e.keep=!1,e.dead=!0}),K.bikeBtn(!1)}})}function gS(){let e=new ls;e.setAttribute(`position`,new I([0,.95,0,-.62,.18,0,0,.18,.1,.62,.18,0,0,-.95,0],3)),e.setAttribute(`color`,new I([.75,.07,.05,.9,.55,.1,.92,.88,.78,.1,.28,.42,.75,.07,.05],3)),e.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]),e.computeVertexNormals();let t=new fc(e,new xs({vertexColors:!0,side:2}));t.castShadow=!0,t.scale.setScalar(1.25),t9.add(t);let n=Array.from({length:26},()=>new F),r=new ls;r.setAttribute(`position`,new bo(new Float32Array(156),3));let i=[];for(let e=0;e<25;e++)i.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);r.setIndex(i);let a=new fc(r,new xs({color:0xb94a48,side:2}));a.frustumCulled=!1,t9.add(a);let o=new ls;o.setAttribute(`position`,new bo(new Float32Array(42),3));let s=new il(o,new Cc({color:0xf4f1e8,transparent:!0,opacity:.75}));s.frustumCulled=!1,t9.add(s);let c=H.uWindDir.value,l=Math.atan2(c.x,c.y),u=0,d=.35,f=0,p=0,m=0,h=0;Y.yaw=X.yaw=l,X.pitch=-.42;let g=new fc(new mf(1.35,.1,8,5),new xs({color:0xffd45c}));t9.add(g);let _=(e,t,n,r)=>r.set(Y.x+Math.sin(l+e)*Math.cos(t)*n,Y.y+1.3+Math.sin(t)*n,Y.z+Math.cos(l+e)*Math.cos(t)*n),v=.4,y=.9,b=()=>{let e,t;do e=(V()-.5)*(innerHeight>innerWidth?.7:1.5),t=.5+V()*.62;while(Math.hypot(e-u,t-d)<.45);v=e,y=t};R.lock=!0,Y.act={pose:(e,t)=>{_x(Y.J,`control`,0,1,t),Y.J[4]=1.1+f*.2,Y.J[5]=1.1-f*.2,Y.J[6]=Y.J[7]=.8,Y.J[8]=-.1},end(){}};let x=new F,S=new F;Z.dbg={get d(){return[v-u,y-d,f,p]}},p9({id:`kite`,lockUse:!0,update(e,i){let a=.75+.4*Math.sin(i*.7)*Math.sin(i*.31),s=.7+H.uWind.value*.8;f+=(W.mx*1.5*s-f*1.9-u*.3)*e,p+=((W.my*1.15+.25)*s*a-p*1.8-(d-.8)*.5)*e,u=z(u-f*e*-1*-1,-1.15,1.15),d=z(d+p*e,.12,1.35),Math.abs(u)>1.14&&(f*=.5),_(u,d,26,x),t.position.copy(x),h=B(h,z(-f*.9,-1.2,1.2),5,e),t.lookAt(Y.x,Y.y+1.3,Y.z),t.rotateZ(h*-1+Math.sin(i*6)*.05),t.rotateX(-.35),n[0].copy(t.localToWorld(i9.set(0,-.95,0)));for(let t=1;t<26;t++){let r=n[t],a=n[t-1];r.x+=c.x*3*s*e,r.z+=c.y*3*s*e,r.y+=(Math.sin(i*7-t*.7)*1.4-2)*e,i9.copy(r).sub(a);let o=i9.length()||1;r.copy(a).addScaledVector(i9,.17/o)}let C=r.attributes.position;for(let e=0;e<26;e++){let t=.06*(1-e/26*.6)+(e%4==0?.06:0);C.setXYZ(e*2,n[e].x-t*c.y,n[e].y+t,n[e].z+t*c.x),C.setXYZ(e*2+1,n[e].x+t*c.y,n[e].y-t,n[e].z-t*c.x)}C.needsUpdate=!0;let w=o.attributes.position,T=Y.x+Math.sin(Y.yaw)*.45,E=Y.y+1.35,D=Y.z+Math.cos(Y.yaw)*.45;for(let e=0;e<14;e++){let t=e/13;w.setXYZ(e,Cy(T,x.x,t),Cy(E,x.y,t)-Math.sin(t*Math.PI)*1.1,Cy(D,x.z,t))}w.needsUpdate=!0,_(v,y,25.8,S),g.position.copy(S),g.lookAt(Y.x,Y.y+1.3,Y.z),g.rotateZ(i),x.distanceTo(S)<1.9&&(m++,R.audio.ring(),C5(S.x,S.y,S.z,24),b(),m>=6&&(l9(`kite`),f9(`kite`,m,m+`★`))),X.yaw+=Ty(X.yaw,l+u*.8)*e*1.4,Y.yaw=l+u,X.pitch=B(X.pitch,.02,2,e),X.tilt=B(X.tilt||0,d*.52,1.6,e),R.fovSet=68,K.task(`${m} / 6`,W.touch?G(`Steer the kite with the stick`,`Uçurtmayı çubukla yönlendir`):G(`W A S D steer the kite. Esc packs it away.`,`W A S D uçurtmayı yönlendirir. Esc toplar.`)),m>0&&f9(`kite`,m,m+` ★`)},end(){for(let e of[t,a,s,g])t9.remove(e);Y.act=null,R.lock=!1,X.pitch=.16,X.tilt=0,R.fovSet=0}})}var _S=[[`Mazarine blue, Polyommatus semiargus`,`Çokgözlü mavi, Polyommatus semiargus`],[`Marbled white`,`Melike`],[`Painted lady`,`Diken kelebeği`],[`Swallowtail`,`Kırlangıçkuyruk`],[`Peacock`,`Tavus kelebeği`]];function vS(){let e=X.want;X.want=.3,p9({id:`photo`,lockUse:!0,update(e){R.fovSet=30,K.frame(!0);let t=null,n=9;n9.updateMatrixWorld();for(let e of J.bf){if(r9.set(e.x,e.y,e.z).project(n9),r9.z>1||Math.abs(r9.x)>.62||Math.abs(r9.y)>.66)continue;let r=Math.hypot(e.x-n9.position.x,e.y-n9.position.y,e.z-n9.position.z);r<5.2&&r<n&&(n=r,t=e)}K.task(t?G(`In focus`,`Net`):`${t6.sp.length} / 5`,t?``:W.touch?G(`Walk slowly. Tap the picture to take a photograph.`,`Yavaş yürü. Fotoğraf için ekrana dokun.`):G(`Walk slowly and click when one is in the frame.`,`Yavaş yürü, kelebek kadrajdayken tıkla.`)),(W.click||W.use)&&(R.audio.shutter(),x3(`#dip`).style.cssText+=`opacity:.8;transition:none`,setTimeout(()=>x3(`#dip`).style.cssText=`opacity:0;transition:opacity .35s`,40),t&&(t6.sp.includes(t.sp)||(t6.sp.push(t.sp),n6(),R.audio.good()),K.toast(`<b>${C3(_S[t.sp])}</b>${t.sp===0?`<br>`+G(`The host species this garden was planted for`,`Bu bahçenin dikim nedeni olan tür`):``}`,3600),t6.sp.length>=5&&(l9(`photo`),setTimeout(()=>R.cur?.id===`photo`&&m9(),1500)))),_9(-236,63.8,60)||m9()},end(){X.want=Math.max(3.4,e),R.fovSet=0,K.frame(!1)}})}function yS(e){R.snap(t=>{let n=document.createElement(`canvas`);n.width=960,n.height=640;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=t.width/t.height,a=1.5,o=t.width,s=t.height,c=0,l=0;i>a?(o=s*a,c=(t.width-o)/2):(s=o/a,l=(t.height-s)/2),r.drawImage(t,c,l,o,s,0,0,960,640);let u=r.getImageData(0,0,960,640).data,d=(e,t)=>{let n=(z(t|0,0,639)*960+z(e|0,0,959))*4;return u[n]*.3+u[n+1]*.59+u[n+2]*.11},f=w3(`<div id="easel" class="on"><canvas width="960" height="640"></canvas><div class="bar"><button class="go b" data-a="b">${G(`Smaller brush`,`Küçük fırça`)}</button><button class="go b" data-a="f">${G(`Finish for me`,`Benim için bitir`)}</button><button class="go b" data-a="s">${G(`Save picture`,`Resmi kaydet`)}</button><button class="go" data-a="d">${G(`Done`,`Bitti`)}</button></div></div>`);x3(`#panels`).appendChild(f),document.exitPointerLock?.(),R.freeMouse=!0,K.hud(!1);let p=x3(`canvas`,f),m=p.getContext(`2d`);m.fillStyle=`#f1e9d6`,m.fillRect(0,0,960,640);for(let e=0;e<9e3;e++)m.fillStyle=`rgba(${V()<.5?`120,100,60`:`255,255,255`},.05)`,m.fillRect(V()*960,V()*640,2,1);let h=26,g=0,_=0,v=!1,y=0,b=0,x=(e,t,n)=>{let r=d(e+4,t)-d(e-4,t),i=d(e,t+4)-d(e,t-4),a=Math.hypot(r,i)>7?Math.atan2(r,-i):(t<256?0:1.2)+(V()-.5)*.8,o=(z(t|0,0,639)*960+z(e|0,0,959))*4,s=(V()-.5)*22,c=n*(1.2+V());m.save(),m.translate(e,t),m.rotate(a),m.globalAlpha=.84,m.fillStyle=`rgb(${z(u[o]*1.05+s+4,0,255)|0},${z(u[o+1]*1.03+s,0,255)|0},${z(u[o+2]+s-3,0,255)|0})`,m.beginPath(),m.ellipse(0,0,c,n*.36,0,0,a9),m.fill(),m.globalAlpha=.16,m.fillStyle=`#fff`,m.fillRect(-c*.8,-n*.2,c*1.5,1.2),m.fillStyle=`#000`,m.fillRect(-c*.7,n*.17,c*1.4,1.2),m.restore(),g+=n*n},S=e=>{if(!v)return;let t=p.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*960,r=(e.clientY-t.top)/t.height*640,i=Math.hypot(n-y,r-b),a=Math.max(1,i/(h*.3));for(let e=0;e<a*3;e++){let e=V();x(Cy(y,n,e)+(V()-.5)*h*2.6,Cy(b,r,e)+(V()-.5)*h*2.6,h*(.6+V()*.5))}y=n,b=r,V()<.3&&R.audio.brush()};p.addEventListener(`pointerdown`,e=>{v=!0;let t=p.getBoundingClientRect();y=(e.clientX-t.left)/t.width*960,b=(e.clientY-t.top)/t.height*640,S(e)}),p.addEventListener(`pointermove`,S),addEventListener(`pointerup`,()=>v=!1);let C=()=>{let e=document.createElement(`a`);e.download=`runway-park-painting.png`,e.href=p.toDataURL(`image/png`),e.click()};f.querySelectorAll(`button`).forEach(t=>t.onclick=()=>{let n=t.dataset.a;if(R.audio.click(),n===`b`&&(h=h>20?12:h>10?7:26,t.textContent=h>20?G(`Smaller brush`,`Küçük fırça`):h>10?G(`Finest brush`,`En ince fırça`):G(`Large brush`,`Büyük fırça`)),n===`f`&&(_=1),n===`s`&&C(),n===`d`){if(g>307200){l9(`paint`);let t=new _l(p);t.colorSpace=Tt;let n=new fc(new df(.93,.62),new Tf({map:t,roughness:.9,side:2}));n.position.set(e.x,e.h+1.26,e.z+.155),n.rotation.x=-.12,t9.add(n)}else K.toast(G(`Cover more of the canvas for the stamp`,`Damga için tuvalin daha fazlasını boya`));m9()}}),p9({id:`paint`,lockUse:!0,update(e){if(_>0){_+=e;let t=_<2.2?30:_<4.6?15:7.5,n=_<2.2?26:_<4.6?80:190;for(let e=0;e<n;e++)x(V()*960,V()*640,t*(.7+V()*.6));V()<.3&&R.audio.brush(),_>8&&(_=0)}},end(){f.remove(),R.freeMouse=!1,K.hud(!0)}})},e)}var bS=[[`Tomatoes`,`Domates`],[`Sunflowers`,`Ayçiçeği`],[`Pumpkins`,`Kabak`],[`Lavender`,`Lavanta`]];function xS(e){let t=[],n=(e,n,r,...i)=>t.push({g:e,color:n,mt:r,m:r8(...i)});for(let t=0;t<6;t++){let r=(t%3-1)*.62,i=(t/3|0)*.7-.35;if(e===0){n(a8(.012,.012,1,5),`#c0a070`,1,r,.5,i);for(let e=0;e<7;e++)n(new uf(.12,0),e%2?`#5d7d3a`:`#6d8f42`,5,r+Math.sin(e*2.1)*.1,.22+e*.11,i+Math.cos(e*2.1)*.1);for(let e=0;e<5;e++)n(new uf(.05,1),`#c8382a`,5,r+Math.sin(e*2.6)*.17,.28+e*.13,i+Math.cos(e*2.6)*.17)}else if(e===1){n(a8(.016,.022,1.5,6),`#6d8f42`,5,r,.75,i);for(let e=0;e<4;e++)n(i8(.26,.01,.13),`#5d7d3a`,5,r+Math.sin(e*1.8)*.13,.35+e*.24,i+Math.cos(e*1.8)*.13,e*1.8,0,.4);n(a8(.17,.15,.03,14),`#e2ab2c`,5,r,1.52,i+.06,0,1.2),n(a8(.085,.085,.05,12),`#4a3120`,5,r,1.525,i+.075,0,1.2)}else if(e===2){for(let e=0;e<4;e++)n(a8(.16,.02,.05,7),`#5d7d3a`,5,r+Math.sin(e*1.7)*.2,.2+e%2*.07,i+Math.cos(e*1.7)*.2,0,.3);t%2==0&&n(new pf(.2,12,8),`#d9822b`,5,r+.1,.15,i+.05,0,0,0,1,.75,1)}else for(let e=0;e<12;e++){let t=e*.9,a=.14;n(a8(.005,.006,.4,3),`#8a9a70`,5,r+Math.sin(t)*a,.2,i+Math.cos(t)*a,0,Math.cos(t)*.3,-Math.sin(t)*.3),n(a8(.018,.024,.13,5),`#8470b5`,5,r+Math.sin(t)*a*1.45,.44,i+Math.cos(t)*a*1.45,0,Math.cos(t)*.3,-Math.sin(t)*.3)}}return n8(t)}function SS(){Z.beds=[];let e=[0,1,2,3].map(xS);for(let t=0;t<8;t++){let n=205.1+t%4*3.6,r=287.5+(t>3?3.2:0),i=o3(n,r);g9([{g:i8(2.3,.3,.07),color:`#a87848`,mt:1,m:r8(0,.15,.78)},{g:i8(2.3,.3,.07),color:`#a87848`,mt:1,m:r8(0,.15,-.78)},{g:i8(.07,.3,1.5),color:`#a87848`,mt:1,m:r8(1.12,.15,0)},{g:i8(.07,.3,1.5),color:`#a87848`,mt:1,m:r8(-1.12,.15,0)},{g:i8(2.2,.22,1.5),color:`#4a3526`,mt:5,m:r8(0,.11,0)}],n,i,r);let a=t%4,o=new fc(e[a],t8.mat);o.position.set(n,i+.22,r),o.castShadow=!0,t9.add(o);let s=t>1?3:0;o.scale.setScalar(s?.5+V()*.5:.001),Z.beds.push({x:n,z:r,h:i,c:a,m:o,st:s,g:s?o.scale.x:0,wet:0})}}function CS(e){let t=C3(bS[e.c]).toLocaleLowerCase(R.lang);return e.g>=1?[G(`Harvest the `,`Hasat et: `)+t,()=>{e.g=0,e.st=0,e.m.scale.setScalar(.001),R.basket=(R.basket||[]).concat(e.c),R.audio.dig(),R.audio.good(),l9(`grow`),K.toast(G(`${R.basket.length} in your basket. The Produce market is 150 m west.`,`Sepetinde ${R.basket.length} ürün var. Üretici pazarı 150 m batıda.`),3600)},``,.8]:e.st===0?[G(`Sow `,`Ek: `)+t,()=>{e.st=1,R.audio.dig()},``,.8]:e.st===1||e.wet<=0?[G(`Water the `,`Sula: `)+t,()=>{e.st=2,e.wet=14,R.audio.splash(.4);for(let t=0;t<40;t++)x5(0,e.x+(V()-.5)*1.8,e.h+1.3,e.z+(V()-.5)*1.1,0,-.5,0,.6,.035,.7,.8,.85,.8)},`${Math.round(e.g*100)}%`,.8]:[G(`Growing`,`Büyüyor`),()=>{},`${Math.round(e.g*100)}%`,0]}function wS(e){for(let t of Z.beds)if(t.wet>0&&t.g<1){t.wet-=e,t.g=Math.min(1,t.g+e/16);let n=Math.max(.05,t.g);t.m.scale.set(n,n,n),t.g>=1&&_9(t.x,t.z,12)&&R.audio.ring()}}function TS(e){let t=R.basket.length,n=R.basket[0],r=new fc(Z.beds.find(e=>e.c===n).m.geometry,t8.mat);r.scale.setScalar(.42),r.position.set(e[0],o3(e[0],-e[1])+.95,-e[1]+.4),t9.add(r),R.basket=null,C5(e[0],Y.y+2.2,-e[1],50),R.audio.good();let i=J.agents.filter(e=>e.stall).sort((e,t)=>Math.hypot(e.x-Y.x,e.z-Y.z)-Math.hypot(t.x-Y.x,t.z-Y.z))[0];i&&(K.say(i,G(`Fresh from the trial beds. Thank you!`,`Deneme yataklarından taptaze. Eline sağlık!`),4),i.act=`wave`,setTimeout(()=>i.act=`move`,2500)),f9(`market`,(t6.marketV||0)+t,(t6.marketV||0)+t+G(` delivered`,` teslim`)),l9(`market`)}function ES(){let e=[],t=[],n=[],r=[],i=0;for(let[a,...o]of U.world.pipes){let s=0;for(let c=0;c<o.length-1;c++){let l=o[c],u=o[c+1],d=Math.hypot(u[0]-l[0],u[1]-l[1]);if(d<.01)continue;let f=-(u[1]-l[1])/d,p=(u[0]-l[0])/d,m=a===1?.9:.5,h=Math.max(1,Math.ceil(d/12));for(let o=0;o<h;o++){let c=[o/h,(o+1)/h].map(e=>[Cy(l[0],u[0],e),Cy(l[1],u[1],e),s+d*e]);for(let[r,i,o]of c)for(let s of[1,-1])e.push(r+f*m*s,i3(r,-i)+.25,-(i+p*m*s)),t.push(o,s),n.push(a);r.push(i,i+1,i+2,i+1,i+3,i+2),i+=4}s+=d}}let a=new ls;a.setAttribute(`position`,new I(e,3)),a.setAttribute(`u`,new I(t,2)),a.setAttribute(`k`,new I(n,1)),a.setIndex(r);let o=new fc(a,new Cf({uniforms:H,transparent:!0,depthTest:!1,depthWrite:!1,side:2,vertexShader:`attribute vec2 u; attribute float k; varying vec2 q; varying float kk; void main(){ q=u; kk=k; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uTime,uLens; varying vec2 q; varying float kk; void main(){ vec3 c=kk<.5?vec3(.25,.55,.95):kk<1.5?vec3(.10,.80,.75):vec3(.45,.80,.30); float f=smoothstep(.45,.5,fract(q.x*.16-uTime*.9)); float e=1.-smoothstep(.6,1.,abs(q.y)); gl_FragColor=vec4(c*(.65+f*${+!!R.direct?`.5`:`1.1`}),uLens*e*(.45+.5*f)); }`}));o.frustumCulled=!1,o.renderOrder=30,o.visible=!1,t9.add(o),Z.pipes=o}function eC(e){let t=0,n=e.m;R.lock=!0,Y.yaw=Math.atan2(e.x-Y.x,e.z-Y.z),p9({id:`valve`,lockUse:!0,update(e){let r=Math.floor(t);t+=e*1.1,n&&(n.rotation.z+=e*4),Math.floor(t*3)!==Math.floor(r*3)&&V()<.2&&R.audio.valve(),K.task(Math.min(100,t/2*100).toFixed(0)+`%`,G(`Opening`,`Açılıyor`)),t>=2&&(q.valve=!0,setTimeout(()=>q.valve=!1,9e4),R.audio.splash(1),m9(),tC())}})}function tC(){let e=[[566,-.2,18,`The canal gives a small, metered share of its water`,`Kanal, ölçülü ve küçük bir pay su verir`],[454,6,51,`It leaves at the Canal link`,`Su, kanal bağlantısından ayrılır`],[300,9,130,`It runs under the lawns, out of sight`,`Çimlerin altından görünmeden akar`],[190,6,212,`Water treatment takes out the sediment`,`Su arıtma, tortuyu alır`],[211,4,250,`In the Polishing beds, reeds finish the cleaning`,`Parlatma yataklarında sazlar temizliği tamamlar`],[211,4,284,`The Trial beds use it to grow food`,`Deneme yatakları onunla ürün yetiştirir`],[58,9,60,`Rain takes another way, along the Rain garden`,`Yağmur başka bir yoldan, yağmur bahçesinden geçer`],[-60,7,20,`It is slowed, filtered and kept`,`Yavaşlar, süzülür ve saklanır`],[-118,5,8,`Seasonal pools rise and fall with the year`,`Mevsimlik havuzlar yılla birlikte dolar ve çekilir`],[-216,5,-30,`And some of it ends as play`,`Bir kısmı da oyuna dönüşür`]],t=new cu(e.map(e=>new F(e[0],i3(e[0],e[2])+e[1]+2,e[2])),!1,`centripetal`,.5),n=0,r=new F;Y.show,Z.lens=!0,R.mode=`tour`,K.hud(!1),K.bars(!0);let i=new fc(new pf(.16,16,12),new Tf({color:0x9fdcff,roughness:.05,metalness:.1,emissive:2258858,emissiveIntensity:.8}));t9.add(i),p9({id:`water`,lockUse:!0,own:!0,high:!0,skip:!0,update(t){n+=t/46;let r=Math.min(e.length-1,Math.floor(n*(e.length-1)+.5));K.cap(G(e[r][3],e[r][4])),n>=1&&(l9(`water`),m9())},cam(e){let a=z(n);t.getPoint(a,r9),t.getPoint(Math.min(1,a+.012),r),i.position.copy(r),i.position.y=i3(r.x,r.z)+.6+Math.abs(Math.sin(n*90))*.5,r9.y+=1.2;let o=o3(r9.x,r9.z)+1.4;return n9.position.set(r9.x,Math.max(o,r9.y),r9.z),i9.lerp(i.position,1-Math.exp(-e*4)),(i9.lengthSq()<1||n<.004)&&i9.copy(i.position),n9.up.set(0,1,0),n9.lookAt(i.position.x,i.position.y-.2,i.position.z),tS(64,e),!0},focus:()=>({x:n9.position.x,y:0,z:n9.position.z}),end(){t9.remove(i),Z.lens=!1,K.cap(null),K.bars(!1),K.hud(!0),R.mode=`walk`,X.cut=1}})}function nC(){let e=t5(-489,-190,14);if(!e){let t=1e9;for(let n of J.seats){let r=Math.hypot(n.x+489,n.z+190);r<t&&(t=r,e=n)}let n=J.agents.find(t=>t.seat===e);n&&(n.dead=!0,n.keep=!1,n.seat=null),e.who=null}c7(e),Y.sitPose=`sit`,Y.body.fl0|=vx.CUP;let t=q.speed,n=0,r=0;R.audio.pop(),X.want=3.4,p9({id:`tea`,lockUse:!0,update(e){n+=e,q.speed=Cy(q.speed,n<13?.3:t,e*2),Y.J[7]=1.35;let i=n%4/4;i>.55&&i<.8&&r<Math.floor(n/4)+1&&(r++,R.audio.sip()),Y.sipping=i>.5&&i<.85,V()<e*10&&x5(2,Y.x+Math.sin(Y.yaw)*.3,Y.y+.4,Y.z+Math.cos(Y.yaw)*.3,0,.22,0,.9,.06,.9,.9,.9,.12),K.task(K.hm(q.hour),G(`Nothing to do here. That is the point.`,`Burada yapacak bir şey yok. Güzelliği de bu.`)),n>14&&(l9(`tea`),m9())},end(){q.speed=t,Y.body.fl0&=~vx.CUP,Y.sipping=!1}})}function rC(e){R.audio.purr(),setTimeout(()=>R.audio.meow(),500),Y.emote={k:`crouch`,t:1.8},Y.yaw=Math.atan2(e.x-Y.x,e.z-Y.z);for(let t=0;t<9;t++)x5(6,e.x+(V()-.5)*.3,e.y+.4,e.z+(V()-.5)*.3,(V()-.5)*.2,.5,(V()-.5)*.2,1.4,.09,1,.35,.35);t6.cats.includes(e.i)||(t6.cats.push(e.i),n6(),t6.best.cats=t6.cats.length+` / 7`),e.st=`follow`,e.t=25,K.toast(`<b>${e.name}</b> ${t6.cats.length} / 7`),t6.cats.length>=7&&l9(`cats`)}function iC(){R.audio.clack(),Y.emote={k:`wave`,t:2},K.toast(G(`Yaren clatters back. Every spring the real one returns to a fisherman’s boat at Eskikaraağaç, on Lake Uluabat west of Bursa.`,`Yaren gagasını takırdatıyor. Gerçek Yaren her bahar, Bursa’nın batısında, Uluabat Gölü kıyısındaki Eskikaraağaç’ta bir balıkçının kayığına döner.`),6500),l9(`stork`)}function aC(e){let t=e.b,n=t.info;t6.doors.includes(t.n)||(t6.doors.push(t.n),t6.best.campus=Math.min(8,t6.doors.length)+` / 8`,n6());let r=t.n===`Flight simulator lab`;K.info(t.n,n.use,[[G(`Users`,`Kullananlar`),n.users],[G(`Outdoor space`,`Dış mekân`),n.outdoor],[G(`Busiest`,`En yoğun`),n.busy],[G(`Threshold`,`Eşik`),n.threshold&&n.threshold[0].toUpperCase()+n.threshold.slice(1)],[G(`Floor area`,`Taban alanı`),t.a+` m²`]].filter(e=>e[1]),r?G(`Start the simulator`,`Simülatörü başlat`):null,iS),t6.doors.length>=8&&(K.onClose=()=>l9(`campus`))}function oC(){let e=new ls;e.setAttribute(`position`,new I([0,0,.34,-.17,.03,-.24,0,0,-.24,.17,.03,-.24,0,-.08,-.22],3)),e.setIndex([0,1,2,0,2,3,0,2,4]),e.computeVertexNormals();let t=new fc(e,new Tf({color:0xfffdf5,side:2,flatShading:!0,roughness:.9}));t.castShadow=!0,t.scale.setScalar(1.2),t9.add(t);let n=0,r=0,i=0,a=0,o=0,s={x:0,y:0,z:0,yaw:0,p:0,v:0,r:0},c=[];for(let e=0;e<24;e++){let t=e/24*a9,n=0;for(;n<70&&!(m3(Y.x+Math.sin(t)*n,Y.z+Math.cos(t)*n,Y.y+9,0)-Y.y>2.2);n+=2);c.push([n,t])}X.yaw=c.sort((e,t)=>t[0]-e[0])[0][1],X.pitch=.05,R.lock=!0,p9({id:`paper`,lockUse:!0,own:!1,update(e,c){if(n===0)Y.yaw=X.yaw,Y.emote={k:`paint`,t:.1},t.position.set(Y.x+Math.sin(Y.yaw-.5)*.5,Y.y+1.55,Y.z+Math.cos(Y.yaw-.5)*.5),t.rotation.set(-.2,Y.yaw,0,`YXZ`),W.down||W.jump||W.key.has(`KeyE`)?(o+=e,r=.5-.5*Math.cos(o*2.6)):o>.08&&(n=1,Object.assign(s,{x:t.position.x,y:t.position.y,z:t.position.z,yaw:X.yaw,p:.2,v:6+r*8,r:0,x0:Y.x,z0:Y.z}),o=0,R.audio.whoosh()),K.task(r>.02&&o?`▮`.repeat(Math.round(r*12)).padEnd(12,`▯`):`${i+1} / 3`,W.touch?G(`Hold, then let go at full power`,`Basılı tut, güç doluyken bırak`):G(`Hold the mouse or Space, let go at full power`,`Fare veya Boşluk basılı, güç doluyken bırak`));else if(n===1){let r=.05+s.v*s.v*.0016;s.v+=(-9.8*Math.sin(s.p)-r*s.v*.5)*e,s.v=Math.max(2,s.v);let i=z((s.v-6.4)*.16,-.6,.34)+W.my*.12;s.p=B(s.p,i,1.7,e),s.r=B(s.r,W.mx*.7,3,e),s.yaw-=(s.r*1.1+Math.sin(c*1.3)*.06)*e,s.x+=Math.sin(s.yaw)*Math.cos(s.p)*s.v*e+H.uWindDir.value.x*H.uWind.value*.5*e,s.z+=Math.cos(s.yaw)*Math.cos(s.p)*s.v*e+H.uWindDir.value.y*H.uWind.value*.5*e,s.y+=(Math.sin(s.p)*s.v-.35)*e,t.position.set(s.x,s.y,s.z),t.rotation.set(-s.p,s.yaw,s.r,`YXZ`);let l=Math.hypot(s.x-s.x0,s.z-s.z0);K.task(l.toFixed(1)+` m`,G(`A and D steer`,`A ve D yönlendirir`)),(s.y<m3(s.x,s.z,s.y+.1,.1)+.05||_3(s.x,s.y,s.z))&&(n=2,o=1.6,a=Math.max(a,l),f9(`paper`,l,l.toFixed(1)+` m`),K.toast(`<b>${l.toFixed(1)} m</b>`),l>40&&(R.audio.good(),l9(`paper`)))}else if((o-=e)<=0){if(++i>=3)return m9();n=0,o=0,r=0,X.cut=1}},cam(e){if(n===0)return!1;r9.set(s.x-Math.sin(s.yaw)*2.3,s.y+.75,s.z-Math.cos(s.yaw)*2.3),n9.position.lerp(r9,1-Math.exp(-e*6));let t=o3(n9.position.x,n9.position.z)+.3;return n9.position.y<t&&(n9.position.y=t),n9.up.set(0,1,0),n9.lookAt(s.x,s.y,s.z),!0},end(){t9.remove(t),R.lock=!1,X.cut=1}})}var sC=[[`Büyük Ayı`,`The Great Bear`,.3,.95,[[-.3,.1],[-.2,.13],[-.1,.09],[0,.04],[.02,-.08],[.16,-.1],[.18,.05]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]],[`Kraliçe`,`Cassiopeia`,2.2,.85,[[-.18,.06],[-.08,-.05],[0,.04],[.09,-.06],[.19,.05]],[[0,1],[1,2],[2,3],[3,4]]],[`Kuğu`,`The Swan`,3.9,.95,[[0,.22],[0,.06],[0,-.18],[-.16,.02],[.16,.08]],[[0,1],[1,2],[3,1],[1,4]]],[`Pist`,`The Runway`,5.3,.8,[[-.05,-.25],[.05,-.25],[-.05,.25],[.05,.25],[0,0],[-.18,.02],[.18,-.02],[0,.11]],[[0,2],[1,3],[4,5],[4,6],[4,7]]]];function cC(){Z.con=sC.map(([e,t,n,r,i,a])=>{let o=new F(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r)),s=new F().crossVectors(new F(0,1,0),o).normalize(),c=new F().crossVectors(o,s),l=i.map(([e,t])=>o.clone().addScaledVector(s,e).addScaledVector(c,t).normalize().multiplyScalar(900)),u=new cl(new ls().setFromPoints(a.flatMap(([e,t])=>[l[e],l[t]])),new Cc({color:0xffd9a0,transparent:!0,opacity:0,depthWrite:!1})),d=new ml(new ls().setFromPoints(l),new ll({color:0xffffff,size:5,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1}));return u.frustumCulled=d.frustumCulled=!1,t9.add(u,d),{c:o,ln:u,pt:d,nm:[t,e],on:0}})}function lC(e){let t=+(R.night>.5&&H.uCloud.value<.7);for(let n of Z.con)n.pt.material.opacity=B(n.pt.material.opacity,t*(R.cur?.id===`stars`||n.on?.95:.35),2,e),n.ln.material.opacity=B(n.ln.material.opacity,n.on?.8*t:0,2,e),n.pt.visible=n.pt.material.opacity>.02,n.ln.visible=n.ln.material.opacity>.02,n.pt.position.copy(n9.position),n.ln.position.copy(n9.position)}function uC(){if(R.night<.55){let e=q.speed;R.lock=!0,p9({id:`wait`,lockUse:!0,update(t){q.speed=.9,K.task(K.hm(q.hour),G(`Waiting for the stars`,`Yıldızlar bekleniyor`)),(q.hour>21.2||q.hour<4)&&(q.speed=e,m9(),uC())},end(){q.speed=e}});return}q.weather=`clear`,Z.con.forEach(e=>e.on=0);let e=0,t=0,n=0;X.lk={y:0,p:0},Y.yaw;let r=0,i=.9;R.lock=!0,Y.show=!1,p9({id:`stars`,lockUse:!0,own:!0,update(a){t+=a,r-=W.dx*.0022+(W.mx||0)*-a*-1.1,i=z(i-W.dy*.002+(W.my||0)*a*.8,.2,1.5),n9.getWorldDirection(r9);let o=null;for(let e of Z.con)!e.on&&r9.dot(e.c)>.984&&(o=e);o?(n+=a,K.frame(!0),n>.9&&(o.on=1,e++,n=0,R.audio.piano(440*1.335**e,.2,3),K.toast(`<b>${C3(o.nm)}</b>`),e>=4&&(l9(`stars`),setTimeout(()=>R.cur?.id===`stars`&&m9(),5e3)))):(n=0,K.frame(!1)),K.task(`${e} / 4`,G(`Look around slowly and rest on a bright group of stars`,`Yavaşça bak, parlak bir yıldız grubunda dur`))},cam(e){return n9.position.set(Y.x,Y.y+.45,Y.z),n9.up.set(0,1,0),r9.set(Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)).add(n9.position),n9.lookAt(r9),tS(62,e),!0},end(){Y.show=!0,X.cut=1}})}function dC(e,t){Z.show?.(e),mS(e,t),dS(e,t),wS(e),lC(e),H.uLens.value=B(H.uLens.value,+!!Z.lens,4,e),Z.pipes.visible=H.uLens.value>.02,Y.bike&&Y.km>800&&l9(`bike`);{let t=Z.sky,n=Math.hypot(Y.x-55,Y.z+320)<420&&R.cur?.id!==`rc`&&H.uPlan.value<.4&&R.E.hour>8&&R.E.hour<19.5&&H.uRain.value<.3;if(t.visible=n,n){Z.skyT+=e*.33;let n=Z.skyT,r=40+Math.cos(n)*46,i=-330+Math.sin(n)*62,a=o3(55,-320)+21+Math.sin(n*2.3)*7;t.position.set(r,a,i),t.rotation.set(Math.cos(n*2.3)*-.2,Math.atan2(-Math.sin(n)*46,Math.cos(n)*62),-.55,`YXZ`),t.userData.prop.rotation.z+=e*80,Z.pilot.yaw=Math.atan2(r-Z.pilot.x,i-Z.pilot.z)}}}var fC,pC,mC,hC,gC,_C,vC,yC,Q={on:!0,music:!0};R.audio=Q;var bC=()=>fC.currentTime;function xC(e,t=0){let n=fC.createBuffer(1,fC.sampleRate*e,fC.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++){let n=Math.random()*2-1;t?(i=(i+.02*n)/1.02,r[e]=i*3.5):r[e]=n}return n}var SC=(e,t)=>{let n=fC.createGain();return n.gain.value=e,n.connect(t),n},CC=(e,t,n,r)=>{let i=fC.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i.connect(r),i};function wC(e,t){let n=fC.createBufferSource();return n.buffer=e,n.loop=!0,n.connect(t),n.start(0,Math.random()*e.duration),n}Q.start=()=>{if(fC){fC.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;fC=new e,Q.C=fC,pC=SC(Q.on?.8:0,fC.destination),Q.out=pC;let t=fC.createDynamicsCompressor();t.threshold.value=-14,t.connect(pC),mC=SC(.9,t),hC=SC(1.05,t),gC=SC(Q.music?.5:0,t),vC=xC(3),yC=xC(4,1),_C=fC.createConvolver();let n=fC.createBuffer(2,fC.sampleRate*2.2,fC.sampleRate);for(let e=0;e<2;e++){let t=n.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**2.8}_C.buffer=n,_C.connect(SC(.3,t)),Q.w=CC(`lowpass`,420,.4,Q.wg=SC(0,hC)),wC(yC,Q.w),Q.lv=CC(`bandpass`,3200,.5,Q.lg=SC(0,hC)),wC(vC,Q.lv),Q.rf=CC(`highpass`,1400,.3,Q.rg=SC(0,hC)),wC(vC,Q.rf),Q.wf=CC(`bandpass`,900,.7,Q.wtg=SC(0,hC)),wC(vC,Q.wf),Q.rdg=SC(0,hC),wC(yC,CC(`lowpass`,170,.5,Q.rdg)),Q.crg=SC(0,hC);let r=fC.createOscillator();r.frequency.value=4300;let i=fC.createGain();i.gain.value=0;let a=fC.createOscillator();a.type=`square`,a.frequency.value=17;let o=fC.createGain();o.gain.value=.5,a.connect(o),o.connect(i.gain);let s=fC.createOscillator();s.frequency.value=1.4;let c=fC.createGain();c.gain.value=.5,s.connect(c),c.connect(Q.crg.gain),r.connect(i),i.connect(Q.crg),r.start(),a.start(),s.start(),Q.crl=c,Q.rl=CC(`bandpass`,700,.8,Q.rlg=SC(0,mC)),wC(vC,Q.rl);let l=Q.eng={};l.g=SC(0,mC),l.f=CC(`lowpass`,1500,1,l.g),l.o=fC.createOscillator(),l.o.type=`sawtooth`,l.o2=fC.createOscillator(),l.o2.type=`square`,l.o.connect(l.f);let u=SC(.35,l.f);l.o2.connect(u),l.o.start(),l.o2.start()},Q.setOn=e=>{Q.on=e,fC&&pC.gain.setTargetAtTime(e?.8:0,bC(),.1)},Q.setMusic=e=>{Q.music=e,fC&&gC.gain.setTargetAtTime(e?.5:0,bC(),.4)};var TC=(e,t,n,r)=>{let i=bC();e.gain.setValueAtTime(1e-4,i),e.gain.linearRampToValueAtTime(r,i+t),e.gain.exponentialRampToValueAtTime(1e-4,i+t+n)},EC=(e,t,n,r,i,a,o=mC,s)=>{if(!fC)return;let c=fC.createGain();c.connect(o);let l=CC(e,t,n,c);s&&l.frequency.exponentialRampToValueAtTime(s,bC()+r+i);let u=fC.createBufferSource();u.buffer=vC,u.connect(l),TC(c,r,i,a),u.start(0,Math.random()*2),u.stop(bC()+r+i+.05)},ew=(e,t,n,r,i,a=mC,o,s=0)=>{if(!fC)return;let c=fC.createGain();c.connect(a),s&&c.connect(_C);let l=fC.createOscillator();l.type=e,l.frequency.value=t,o&&l.frequency.exponentialRampToValueAtTime(o,bC()+n+r),l.connect(c),TC(c,n,r,i),l.start(),l.stop(bC()+n+r+.05)};Q.step=(e,t=1)=>{fC&&(e===18?EC(`bandpass`,900+V()*400,1,.01,.22,.24*t):e===11?(ew(`sine`,120+V()*30,.002,.09,.2*t),EC(`bandpass`,700,2,.002,.05,.13*t)):e===8||e===20?EC(`bandpass`,2400+V()*900,.8,.004,.1,.1*t):e>=1&&e<=7||e===21?EC(`bandpass`,1500+V()*700,.6,.012,.12,.055*t):EC(`lowpass`,900+V()*300,.7,.002,.055,.13*t))},Q.bell=()=>{for(let e of[2093,2637])ew(`sine`,e,.002,.9,.1,mC,0,1);setTimeout(()=>{for(let e of[2093,2637])ew(`sine`,e,.002,.8,.08,mC,0,1)},130)},Q.click=()=>ew(`sine`,660,.002,.05,.05,mC,880),Q.hover=()=>ew(`sine`,520,.002,.03,.02),Q.stamp=()=>{EC(`lowpass`,500,.5,.002,.12,.5),ew(`sine`,90,.002,.18,.4,mC,50),[523,659,784,1047].forEach((e,t)=>setTimeout(()=>Q.piano(e,.16),200+t*90))},Q.good=()=>{ew(`triangle`,784,.004,.22,.1,mC,0,1),setTimeout(()=>ew(`triangle`,1175,.004,.3,.1,mC,0,1),90)},Q.bad=()=>ew(`triangle`,220,.004,.25,.1,mC,160),Q.ring=()=>{ew(`sine`,1319,.003,.5,.09,mC,0,1),ew(`sine`,1760,.003,.6,.06,mC,0,1)},Q.shutter=()=>{EC(`highpass`,2500,.5,.001,.03,.22),setTimeout(()=>EC(`highpass`,1800,.5,.001,.04,.18),70)},Q.splash=(e=1)=>{EC(`bandpass`,1100,.5,.01,.45*e+.1,.3*e),EC(`lowpass`,500,.5,.01,.3,.2*e)},Q.boing=(e=1)=>{ew(`sine`,130,.005,.28,.32,mC,260+90*e),EC(`bandpass`,400,1,.005,.1,.06)},Q.kick=()=>{ew(`sine`,150,.002,.13,.5,mC,60),EC(`lowpass`,900,.5,.002,.05,.2)},Q.pop=()=>ew(`sine`,380,.002,.07,.13,mC,760),Q.whoosh=()=>EC(`bandpass`,500,.7,.12,.35,.14,mC,1600),Q.flutter=()=>{for(let e=0;e<9;e++)setTimeout(()=>EC(`bandpass`,1200,.8,.004,.035,.07),e*48+V()*20)},Q.creak=()=>ew(`triangle`,300+V()*40,.04,.16,.012,mC,340),Q.brush=()=>EC(`bandpass`,2600,.8,.02,.09,.03),Q.dig=()=>{EC(`lowpass`,700,.6,.01,.16,.25)},Q.valve=()=>{ew(`sawtooth`,190+V()*60,.02,.12,.025,mC,150)},Q.sip=()=>EC(`bandpass`,2600,2,.05,.25,.03),Q.meow=()=>{if(!fC)return;let e=fC.createGain(),t=CC(`bandpass`,1300,2.2,e);e.connect(mC),e.connect(_C);let n=fC.createOscillator();n.type=`sawtooth`;let r=bC(),i=520+V()*140;n.frequency.setValueAtTime(i*.85,r),n.frequency.linearRampToValueAtTime(i*1.25,r+.16),n.frequency.linearRampToValueAtTime(i*.78,r+.55),t.frequency.setValueAtTime(900,r),t.frequency.linearRampToValueAtTime(2100,r+.2),t.frequency.linearRampToValueAtTime(800,r+.55),n.connect(t),TC(e,.06,.52,.28),n.start(),n.stop(r+.7)},Q.purr=()=>{for(let e=0;e<22;e++)setTimeout(()=>EC(`lowpass`,160,1,.008,.035,.42),e*42)},Q.clack=()=>{for(let e=0;e<16;e++)setTimeout(()=>EC(`bandpass`,1900,5,.001,.02,.35),e*62)},Q.thunder=()=>{fC&&setTimeout(()=>{EC(`lowpass`,240,.5,.05,2.8,.9,hC,50)},500+V()*1500)},Q.piano=(e,t=.22,n=1.5)=>{if(!fC)return;let r=bC(),i=fC.createGain();i.connect(mC),i.connect(_C),i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(t,r+.004),i.gain.exponentialRampToValueAtTime(t*.32,r+.28),i.gain.exponentialRampToValueAtTime(1e-4,r+n);let a=CC(`lowpass`,Math.min(9e3,e*7),.3,i);a.frequency.exponentialRampToValueAtTime(e*2.2,r+n*.7),[[1,1,`triangle`],[2.001,.28,`sine`],[3.003,.12,`sine`],[.999,.5,`sine`]].forEach(([t,i,o])=>{let s=fC.createOscillator();s.type=o,s.frequency.value=e*t;let c=SC(i,a);s.connect(c),s.start(r),s.stop(r+n+.05)}),EC(`lowpass`,1800,.5,.001,.02,.04)},Q.clap=(e=1,t=2.5)=>{if(!fC)return;let n=t*60*e;for(let e=0;e<n;e++){let e=V();setTimeout(()=>EC(`bandpass`,1100+V()*900,1.6,.001,.028,.055+V()*.05,V()<.4?_C:mC),e*e*t*1e3+V()*200)}},Q.engine=(e,t,n=0,r=0)=>{if(!fC)return;let i=Q.eng,a=bC();if(e<0){i.g.gain.setTargetAtTime(0,a,.15);return}let o=r?58+e*46+t*.4:105+e*150+t*2.4;i.o.frequency.setTargetAtTime(o,a,.08),i.o2.frequency.setTargetAtTime(o*1.503,a,.08),i.f.frequency.setTargetAtTime(r?420+e*500:900+e*1600,a,.1),i.g.gain.setTargetAtTime((.05+e*.08)/(1+n*.022),a,.1)},Q.roll=(e,t)=>{fC&&(Q.rlg.gain.setTargetAtTime(e<.2?0:z(e*.01,0,.1)*(t===8?1.9:t>=1&&t<=7?1.2:.7),bC(),.08),Q.rl.frequency.setTargetAtTime(400+e*(t===8?190:80),bC(),.1))},Q.ratchet=()=>EC(`bandpass`,4200,6,.001,.012,.06);function tw(){let e=V(),t=fC.createStereoPanner?fC.createStereoPanner():null,n=fC.createGain();n.gain.value=.5+V()*.5,t?(t.pan.value=V()*1.8-.9,n.connect(t),t.connect(hC),t.connect(_C)):n.connect(hC);let r=bC(),i=(e,t,i,a,o)=>{let s=fC.createOscillator(),c=fC.createGain();s.frequency.setValueAtTime(t,r+e),s.frequency.exponentialRampToValueAtTime(i,r+e+a),c.gain.setValueAtTime(0,r+e),c.gain.linearRampToValueAtTime(o,r+e+a*.25),c.gain.linearRampToValueAtTime(0,r+e+a),s.connect(c),c.connect(n),s.start(r+e),s.stop(r+e+a+.02)};if(e<.35){let e=3+V()*5|0,t=2900+V()*900;for(let n=0;n<e;n++)i(n*.13,t*(1+.2*Math.sin(n*2)),t*1.3,.07,.05)}else if(e<.6){let e=2300+V()*500;i(0,e,e*1.5,.12,.05),i(.18,e*1.4,e*.95,.2,.05),i(.44,e*1.1,e*1.3,.1,.04)}else if(e<.82)for(let e=0;e<12;e++)i(e*.045,4200-e*60,5e3-e*60,.03,.03);else i(0,520,520*.92,.32,.06),i(.42,561.6,468,.5,.07),i(1,520,520*.92,.3,.05)}var nw=[146.83,164.81,185,220,246.94,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880],rw=4,iw=1,aw=6,ow=0,sw=[[73.42,110,185],[98,146.83,246.94],[82.41,123.47,196],[110,164.81,277.18]];function cw(e){for(let t of e){let e=fC.createOscillator(),n=fC.createOscillator(),r=fC.createGain(),i=CC(`lowpass`,520+R.night*-160,.4,r);r.connect(gC),r.connect(_C),e.type=`triangle`,n.type=`sawtooth`,e.frequency.value=t,n.frequency.value=t*1.004,e.connect(i);let a=SC(.22,i);n.connect(a);let o=bC();r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(.055,o+4.5),r.gain.linearRampToValueAtTime(0,o+12.5),e.start(),n.start(),e.stop(o+13),n.stop(o+13)}}function lw(e,t){let n=SC(1,gC),r=bC(),i=fC.createGain();i.connect(n),i.connect(_C),i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(t,r+.012),i.gain.exponentialRampToValueAtTime(1e-4,r+3.2);let a=CC(`lowpass`,1400,.3,i);for(let[t,n]of[[1,1],[2,.2],[3,.07]]){let i=fC.createOscillator();i.type=t===1?`triangle`:`sine`,i.frequency.value=e*t,i.connect(SC(n,a)),i.start(),i.stop(r+3.3)}}function uw(e,t,n,r){if(!fC||fC.state!==`running`)return;let i=bC(),a=H.uRain.value,o=H.uWind.value;a3(r.position.x,r.position.z);let s=1-R.night,c=Math.max(0,r.position.y-10),l=(e,t,n=.4)=>e.gain.setTargetAtTime(t,i,n),u=.7+.3*Math.sin(t*.37)*Math.sin(t*.21+1);if(l(Q.wg,(.1+o*.3+Math.min(c,80)*.004)*u),l(Q.lg,(.006+o*.018)*u*(H.uWinter.value>.5?.4:1)),l(Q.rg,a*.11),Q.w.frequency.setTargetAtTime(280+o*340,i,.5),Q.scan=(Q.scan||0)-e,Q.scan<0){Q.scan=.5;let e=60,t=90;for(let n=0;n<8;n++)for(let i of[4,10,20,38]){let a=a3(r.position.x+Math.cos(n*.785)*i,r.position.z+Math.sin(n*.785)*i);(a===18||a===19)&&(e=Math.min(e,i)),a===14&&(t=Math.min(t,i))}Q.wd=e,Q.rd=t}l(Q.wtg,z(1-Q.wd/40)*.022+(R.jetsNear||0)*.09),l(Q.rdg,z(1-Q.rd/80)*.18*(.3+.7*s));let d=R.night*(1-H.uWinter.value)*(a>.2?0:1);if(Q.crg.gain.setTargetAtTime(d*.007,i,1),Q.crl.gain.setTargetAtTime(d*.007,i,1),(iw-=e)<0){let e=R.E.hour>5&&R.E.hour<9?.45:1;iw=(.7+V()*3.2)*e*(H.uWinter.value>.5?3:1),s>.4&&a<.4&&c<40&&tw()}if((rw-=e)<0&&Q.music&&!R.muteMusic){rw=12,ow=(ow+1+(V()*2|0))%4,cw(sw[ow]);let e=3+V()*4|0;for(let t=0;t<e;t++)setTimeout(()=>{R.muteMusic||(aw=z(aw+(V()*5|0)-2,0,nw.length-1),lw(nw[aw],.07+V()*.05))},900+t*(700+(V()*3|0)*700))}}var dw=new URLSearchParams(location.search),fw=dw.has(`dev`);R.E=q,R.t=0,R.mode=`title`,R.muteMusic=!1;var pw=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100,mw=``;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e.getExtension(`WEBGL_debug_renderer_info`);mw=e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)||``,e.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}var hw=pw?/Apple|Adreno \(TM\) [678]\d\d|Mali-G[67]\d|Immortalis|Xclipse/i.test(mw)&&!(navigator.deviceMemory<4)?1:0:/Intel|SwiftShader|llvmpipe|HD Graphics|UHD/i.test(mw)&&!/Arc/.test(mw)?1:2;Sy.tier=z((dw.get(`q`)??t6.tier??hw)|0,0,3),R.direct=Sy.tier===0;var gw=x3(`#c`),_w;try{_w=new xy({canvas:gw,antialias:R.direct,powerPreference:`high-performance`,stencil:!1})}catch{throw document.body.innerHTML=`<div style="padding:12vh 8vw;font:18px/1.5 Helvetica,Arial;max-width:36em"><b>Runway Park needs WebGL 2.</b><br>Please open it in a current version of Chrome, Safari, Edge or Firefox.<br><br>Runway Park için WebGL 2 gerekir. Lütfen güncel bir tarayıcıyla açın.</div>`,Error(`WebGL2`)}pw&&(document.body.classList.add(`touch`),W.touch=!0),_w.setPixelRatio(1),_w.shadowMap.enabled=!0,_w.shadowMap.type=1,_w.outputColorSpace=Tt,_w.info.autoReset=!1,R.r=_w,gw.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),K.toast(`Reloading`),setTimeout(()=>location.reload(),800)});var vw=new fa,$=new hm(60,innerWidth/innerHeight,.1,16e3),yw=null,bw=1,xw=[1e6,15e5,33e5,6e6][Sy.tier],Sw=Math.min(devicePixelRatio||1,[1.25,1.6,2,2][Sy.tier]);function Cw(e){e&&(bw=e);let t=innerWidth,n=innerHeight,r=bw,i=Math.max(2,t*r|0),a=Math.max(2,n*r|0);_w.setSize(i,a,!1),R.H=a,yw?.size(i,a),$.aspect=t/n,$.updateProjectionMatrix()}var ww=()=>Math.min(Sw,Math.sqrt(xw/(innerWidth*innerHeight)));(function(e){K.h=e,S3().innerHTML=`<div id="seq"></div><div id="tags"></div><div id="hud" class="fade hide"><div id="place"><b></b><span></span></div><div id="btns" class="on"></div><button id="quit" class="on"></button><div id="task" class="hide"><b></b><span></span></div><div id="prompt" class="on hide"><kbd>E</kbd><span></span></div><div id="joy"><i></i></div><div id="tb"><button id="tA" class="hide"></button><button id="tJ" class="ic"></button><button id="tB" class="ic hide"></button></div></div><div id="frame"></div><div id="instr" class="hide"></div><div id="cap" class="hide"></div><div id="toast"></div><div id="stampFx" class="hide"></div><div id="panels"></div>`,document.body.appendChild(w3(`<div id="dip"></div>`)),x3(`#prompt`).onclick=()=>W.tUse=!0,x3(`#quit`).onclick=()=>W.hit.add(`Escape`);let t=(e,t,n)=>{let r=x3(e);r.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),t()},{passive:!1}),r.addEventListener(`touchend`,e=>{e.preventDefault(),n?.()},{passive:!1}),r.addEventListener(`mousedown`,t),r.addEventListener(`mouseup`,()=>n?.())};t(`#tJ`,()=>{W.tJump=!0,W.tJumpHit=!0},()=>W.tJump=!1),t(`#tA`,()=>W.tUse=!0),t(`#tB`,()=>{K.tb2?K.tb2():W.tBell=!0}),x3(`#tJ`).innerHTML=E3(`up`),R.joyUI=(e,t,n,r,i)=>{let a=x3(`#joy`);a.style.opacity=+!!e,e&&(a.style.left=t+`px`,a.style.top=n+`px`,a.firstChild.style.transform=`translate(${r*36}px,${i*36}px)`)},K.lang()})({act:ST}),function(e){let t=W.key;addEventListener(`keydown`,e=>{e.target.tagName!==`INPUT`&&([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(e.code)&&e.preventDefault(),e.metaKey||e.ctrlKey||(t.has(e.code)||W.hit.add(e.code),t.add(e.code),W.any=performance.now()))}),addEventListener(`keyup`,e=>t.delete(e.code)),addEventListener(`blur`,()=>t.clear());let n=null;e.addEventListener(`mousedown`,t=>{W.touch||(W.down=!0,W.click=!0,W.cx=t.clientX,W.cy=t.clientY,R.freeMouse||(n=1,e.requestPointerLock?.()?.catch?.(()=>{})))}),addEventListener(`mouseup`,()=>{n=null,W.down=!1}),addEventListener(`mousemove`,t=>{W.cx=t.clientX,W.cy=t.clientY,(document.pointerLockElement===e||n)&&(W.dx+=z(t.movementX,-120,120),W.dy+=z(t.movementY,-120,120))}),e.addEventListener(`wheel`,e=>{e.preventDefault(),W.zoom+=z(e.deltaY,-60,60)*.012},{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault());let r=new Map;e.addEventListener(`touchstart`,e=>{e.cancelable&&e.preventDefault()},{passive:!1});let i=()=>[...r.values()].filter(e=>!e.left),a=e=>Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`)return;W.touch=!0,document.body.classList.add(`touch`),W.any=performance.now();let n=t.clientX,i=t.clientY,a=n<innerWidth*.42&&i>innerHeight*.25&&!W.joy.on&&!R.freeMouse;r.set(t.pointerId,{x:n,y:i,sx:n,sy:i,left:a});try{e.setPointerCapture(t.pointerId)}catch{}a?(W.joy={x:0,y:0,on:!0,id:t.pointerId,sx:n,sy:i},R.joyUI?.(!0,n,i,0,0)):(W.click=!0,W.down=!0,W.cx=n,W.cy=i)}),e.addEventListener(`pointermove`,e=>{let t=r.get(e.pointerId);if(!t)return;let n=i(),o=n.length===2?a(n):0;if(t.left){let n=(e.clientX-t.sx)/52,r=(e.clientY-t.sy)/52,i=Math.hypot(n,r);i>1&&(n/=i,r/=i),W.joy.x=n,W.joy.y=r,R.joyUI?.(!0,t.sx,t.sy,n,r)}else n.length<2&&(W.dx+=(e.clientX-t.x)*1.9,W.dy+=(e.clientY-t.y)*1.9),W.cx=e.clientX,W.cy=e.clientY;t.x=e.clientX,t.y=e.clientY,n.length===2&&(W.zoom-=(a(n)-o)*.02)});let o=e=>{let t=r.get(e.pointerId);t&&(t.left?(W.joy.on=!1,W.joy.x=W.joy.y=0,R.joyUI?.(!1)):W.down=i().length>1,r.delete(e.pointerId))};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,o);addEventListener(`blur`,()=>{r.clear(),W.joy.on=!1,W.joy.x=W.joy.y=0,W.down=!1,R.joyUI?.(!1)})}(gw);var Tw=w3(`<div id="title" class="on"></div>`);x3(`#panels`).before(Tw),document.querySelector(`#pre`)?.remove();var Ew=!1;function eT(e=0){Tw.innerHTML=`<div class="sh"></div><div class="top"><span>${G(`Landscape Design IV`,`Peyzaj Tasarımı IV`)}</span><span class="row"><button class="opt ${R.lang===`en`?`s`:``}" data-l="en">EN</button><button class="opt ${R.lang===`tr`?`s`:``}" data-l="tr">TR</button></span></div><div><h1>Runway<br>Park</h1><p>${G(`A former airfield in Bursa, redrawn as a campus park. This is the real plan at 1:1000. Step into it: every path, tree, bench and pool stands where it was drawn.`,`Bursa’da eski bir havaalanı, kampüs parkı olarak yeniden çizildi. Bu, projenin gerçek 1:1000 planı. İçine girin: her yol, ağaç, bank ve havuz çizildiği yerde.`)}</p><div><button class="go" id="gE" ${Ew?``:`disabled`}>${Ew?G(`Enter the park`,`Parka gir`):G(`Drawing the park`,`Park çiziliyor`)}</button><button class="go b ${Ew?``:`hide`}" id="gT">${G(`Watch the tour, 2 min`,`Turu izle, 2 dk`)}</button></div><div id="bar" class="${Ew?`hide`:``}"><i style="width:${e*100}%"></i></div></div><div class="ft"><span><b>Y. Emre Gürer</b></span><span>${G(`Bursa, Türkiye, 40.2° N`,`Bursa, Türkiye, 40,2° K`)}</span><span>${G(`Best with sound`,`Sesli daha iyi`)}</span></div>`;for(let e of Tw.querySelectorAll(`[data-l]`))e.onclick=()=>{R.lang=t6.lang=e.dataset.l,n6(),K.lang(),eT(1)};x3(`#gE`).onclick=()=>fT(!1),x3(`#gT`).onclick=()=>fT(!0)}eT();async function tT(){let e=new fa,t=new Set;vw.traverse(n=>{let r=n.customDepthMaterial;if(r&&!t.has(r)){t.add(r);let i=new fc(n.geometry,r);i.frustumCulled=!1,e.add(i)}});let n=[];vw.traverse(e=>{e.visible||(n.push(e),e.visible=!0)});let r=performance.now();try{_w.setRenderTarget(yw?yw.rt:null);let t=_w.compileAsync(vw,$);_w.setRenderTarget(R.sun.shadow.map||null);let n=_w.compileAsync(e,$);_w.setRenderTarget(null),await Promise.all([t,n])}catch(e){console.warn(e)}n.forEach(e=>e.visible=!1),e.clear(),console.log(`load shaders`,performance.now()-r|0)}async function nT(e){let t=[];vw.traverse(e=>{(e.isMesh||e.isPoints||e.isLine)&&t.push([e,e.visible])});let n=new Map;for(let[e]of t){let t=e.material.uuid;n.has(t)||n.set(t,e)}t.forEach(([e])=>e.visible=!1);let r=[...n.values()],i=0;_w.shadowMap.enabled;for(let t of r){let n=performance.now(),a=[];for(let e=t.parent;e;e=e.parent)e.visible||(a.push(e),e.visible=!0);t.visible=!0;let o=t.geometry.instanceCount;t.geometry.isInstancedBufferGeometry&&!(o<1e9&&o>0)&&(t.geometry.instanceCount=1);let s=t.frustumCulled;t.frustumCulled=!1,_w.setRenderTarget(yw?yw.rt:null),_w.render(vw,$),_w.getContext().finish(),t.visible=!1,t.frustumCulled=s,t.geometry.isInstancedBufferGeometry&&(t.geometry.instanceCount=o),a.forEach(e=>e.visible=!1);let c=performance.now()-n;fw&&c>60&&console.log(`load warm`,t.material.customProgramCacheKey?.().slice(0,24)||t.material.type,c|0),await e(.95+.05*(++i/r.length))}t.forEach(([e,t])=>e.visible=t),_w.setRenderTarget(null)}var rT=()=>{$.updateMatrixWorld()},iT=null,aT=new ir,oT=new ir,sT=new F,cT=new F;new ei;var lT=new F,uT={x:-150,z:0,h:820};function dT(e=uT){$.position.set(e.x,e.h,e.z),$.up.set(0,0,-1),$.lookAt(e.x,0,e.z),$.up.set(0,1,0)}function fT(e){R.audio.start(),R.audio.good?.(),Tw.classList.add(`hide`),setTimeout(()=>Tw.remove(),900),pw&&document.documentElement.requestFullscreen?.().catch(()=>{}),e?gT():(pT(!1,5.2),setTimeout(()=>{K.hud(!0),t6.st.bike||setTimeout(()=>K.toast(W.touch||pw?G(`Left thumb walks, right thumb looks`,`Sol başparmak yürür, sağ başparmak bakar`):G(`W A S D to walk, mouse to look, E to use, M for the plan`,`Yürümek için W A S D, bakmak için fare, kullanmak için E, plan için M`),6500),700)},4600))}function pT(e,t=2.6){sT.copy($.position),aT.copy($.quaternion),iT={t:0,dur:t,toPlan:e,f0:$.fov,u0:H.uPlan.value},R.mode=`morph`,e&&(uT.x=Y.x,uT.z=Y.z,uT.h=330)}function mT(e){iT.t+=e/iT.dur;let t=wy(0,1,iT.t);iT.toPlan?(dT(),cT.copy($.position),oT.copy($.quaternion)):(X.cut=1,f7(0,R.t,$),cT.copy($.position),oT.copy($.quaternion));let n=iT.toPlan?t:t**.8,r=iT.toPlan?t**.7:1-(1-t)**1.6;$.position.lerpVectors(sT,cT,n),$.position.y=Cy(sT.y,cT.y,r),$.quaternion.slerpQuaternions(aT,oT,wy(.12,.96,iT.t)),$.fov=Cy(iT.f0,(iT.toPlan,60),t),$.updateProjectionMatrix(),H.uPlan.value=iT.toPlan?Math.max(iT.u0,wy(.35,1,iT.t)):Math.min(iT.u0,1-wy(.05,.62,iT.t)),iT.t>=1&&(R.mode=iT.toPlan?`plan`:`walk`,iT=null,R.mode===`plan`&&K.toast(W.touch?G(`Drag to move, pinch to zoom, tap the plan button to return`,`Sürükle, iki parmakla yakınlaş, dönmek için plan düğmesi`):G(`Drag to move, scroll to zoom, P to return`,`Sürükle, kaydırarak yakınlaş, dönmek için P`)))}var hT=[[8,[-150,700,1],[-150,420,60],[-150,0,0],[-170,0,-10],{plan:[1,1],h:9},[`Runway Park, the plan at 1:1000`,`Runway Park, 1:1000 plan`]],[9,[-420,160,230],[-250,46,70],[-200,0,-60],[-120,0,-70],{plan:[1,0],h:9.3},[`Everything that follows is built from that drawing`,`Buradan sonrası o çizimden kuruldu`]],[9,[-330,2.6,-86],[-190,3.4,-72],[-200,3,-76],[0,2,-50],{h:9.6},[`The old runway stays as the spine, with a cycle path beside it`,`Eski pist omurga olarak kalır, yanında bisiklet yolu vardır`]],[9,[-478,9,-92],[-428,7,-98],[-446,1,-136],[-446,1.5,-136],{h:17.6},[`The Campus theatre looks inward, six timber tiers around one stage`,`Kampüs tiyatrosu içe bakar: tek sahne çevresinde altı ahşap basamak`]],[8,[-150,2.2,22],[-108,2.6,16],[-118,.4,4],[-90,.6,-4],{h:18.6},[`Seasonal pools rise and fall with the rain`,`Mevsimlik havuzlar yağmurla dolar ve çekilir`]],[8,[-200,1.9,47],[-209,1.15,51.5],[-218,.7,57],[-219,.75,57],{h:10},[`The Butterfly garden is planted for one species, the mazarine blue`,`Kelebek bahçesi tek bir tür için dikildi: çokgözlü mavi`]],[8,[66,2,-238],[62,9,-290],[55,1,-300],[55,4,-370],{h:15},[`A 150 metre strip keeps flying alive, at model scale`,`150 metrelik şerit, uçuşu model ölçeğinde yaşatır`]],[8,[55.4,2,374],[55.6,1.75,361],[54.6,1.3,350],[57,1.2,349],{h:11},[`Food from the Trial beds is sold at the Produce market`,`Deneme yataklarının ürünü üretici pazarında satılır`]],[8,[-220,26,150],[-300,14,160],[-250,2,60],[-280,4,110],{h:14,s:2},[`In autumn the groves turn`,`Sonbaharda korular renk değiştirir`]],[10,[-196,13,176],[-236,8,120],[-250,6,70],[-240,3,50],{h:15.5,s:0,age:[.18,1]},[`Year 1 to year 30: the groves grow into the size drawn`,`1. yıldan 30. yıla: korular çizilen boya ulaşır`]],[9,[-520,30,-66],[-404,13,-92],[-450,2,-160],[-448,1,-136],{h:20.1,s:0},[`At night the campus lights the park`,`Gece, kampüs parkı aydınlatır`]],[9,[-330,5,160],[-420,120,330],[-290,2,100],[-150,0,0],{h:18.3,s:0,plan:[0,0],fly:[-300,130,52,2.3,-90,30,14]},[`Now walk it yourself`,`Şimdi kendiniz yürüyün`]]];function gT(){let e=-1,t=0,n=null,r=q.hour,i=q.season,a=q.weather;R.mode=`tour`,K.hud(!1),K.bars(!0);let o=new F,s=new F,c=()=>{if(e++,t=0,n=hT[e]){if(n[5].fly&&u9(...n[5].fly),q.hour=n[5].h,n[5].s!==void 0&&n[5].s!==q.season){fb(n[5].s),H.uSpring.value=+(n[5].s===0),H.uAutumn.value=+(n[5].s===2);for(let e=0;e<20;e++)Eb(.5)}g8.acc=9,J.booted=!1,K.cap(C3(n[6]))}};p9({id:`tour`,lockUse:!0,own:!0,high:!0,skip:!0,update(e){n||c(),(t+=e/n[0])>=1&&c(),n||m9()},cam(){if(!n)return!0;let e=wy(0,1,t)*.6+t*.4;$.position.set(Cy(n[1][0],n[2][0],e),0,Cy(n[1][2],n[2][2],e));let r=Math.max(0,i3($.position.x,$.position.z));$.position.y=Cy(n[1][1],n[2][1],e)+r,o.set(...n[3]),s.set(...n[4]),o.lerp(s,e),o.y+=Math.max(0,i3(o.x,o.z));let i=n[5].age;H.uAge.value=q.age=i?Cy(i[0],i[1],wy(.08,.85,t)):1;let a=n[5].plan;return H.uPlan.value=a?Cy(a[0],a[1],wy(0,.55,t)):0,$.up.set(0,1,0),$.lookAt(o),$.fov=innerHeight>innerWidth?74:56,$.updateProjectionMatrix(),!0},focus:()=>({x:Cy($.position.x,o.x,.5),y:0,z:Cy($.position.z,o.z,.5)}),end(){H.uPlan.value=0,q.age=H.uAge.value=1,K.cap(null),K.bars(!1),q.hour=r,q.weather=a,q.season!==i&&fb(i),R.mode=`walk`,X.cut=1,J.booted=!1,K.hud(!0)}})}var _T={x:0,y:0,z:0,yaw:0,p:0,f:50};function vT(){if(R.mode===`photo`){R.mode=_T.back,K.hud(!0),K.frame(!1),K.cap(null),X.cut=1,Y.show=!0;return}if(R.cur)return;_T.back=R.mode,R.mode=`photo`,$.getWorldDirection(lT),Object.assign(_T,{x:$.position.x,y:$.position.y,z:$.position.z,yaw:Math.atan2(lT.x,lT.z),p:Math.asin(lT.y),f:50}),K.hud(!1),K.frame(!0),K.cap(``,``),K.toast(W.touch?G(`Move and look as usual, pinch to zoom`,`Her zamanki gibi gez, yakınlaşmak için iki parmak`):G(`W A S D and R F move, scroll zooms, click saves, C leaves`,`W A S D ve R F hareket, kaydırma yakınlaştırır, tıkla kaydeder, C çıkar`),4500);let e=x3(`#phb`);e||(e=w3(`<div id="phb" class="on" style="position:absolute;right:20px;bottom:calc(24px + var(--sb));display:flex;gap:8px"><button class="go" data-a="s" style="margin:0"></button><button class="go b" data-a="x" style="margin:0;background:var(--bg)"></button></div>`),x3(`#panels`).before(e),e.children[0].onclick=()=>bT(),e.children[1].onclick=()=>vT()),e.children[0].textContent=G(`Save photo`,`Fotoğrafı kaydet`),e.children[1].textContent=G(`Leave`,`Çık`)}var yT=null,bT=()=>{R.audio.shutter(),yT=e=>e.toBlob(e=>{let t=new File([e],`runway-park.jpg`,{type:`image/jpeg`}),n=()=>{let n=document.createElement(`a`),r=URL.createObjectURL(e);n.download=t.name,n.href=r,n.click(),setTimeout(()=>URL.revokeObjectURL(r),9e3)};W.touch&&navigator.canShare?.({files:[t]})?navigator.share({files:[t]}).catch(e=>{e.name!==`AbortError`&&n()}):n()},`image/jpeg`,.93)};R.snap=(e,t)=>{let n=$.position.clone(),r=$.quaternion.clone(),i=$.fov;$.position.set(t.x+.2,t.h+1.9,t.z-1.2),$.up.set(0,1,0),$.lookAt(t.x-26,t.h+2.4,t.z-60),$.fov=52,$.updateProjectionMatrix(),$.updateMatrixWorld(),g8.acc=9,sx(1,$),fE(),e(gw),$.position.copy(n),$.quaternion.copy(r),$.fov=i,$.updateProjectionMatrix(),g8.acc=9};var xT=e=>K.dip(()=>{R.cur&&m9(),Y.act&&l7(),Y.bike&&a7(!1);let t=y9(e);if(t){H.uPlan.value=0,n7(t.x,t.z,t.yaw),J.booted=!1,K.hud(!0);return}let n=n5(e.x,e.z,14),r=e.x,i=e.z,a=a3(r,i);(m3(r,i,o3(r,i)+3,0)-o3(r,i)>.3||a===18||a===19)&&n>=0&&(r=U.walk.x[n],i=U.walk.z[n]);let o=Math.hypot(r-e.x,i-e.z)>.8?Math.atan2(e.x-r,e.z-i):Y.yaw;H.uPlan.value=0,n7(r,i,o),J.booted=!1,K.hud(!0)});function ST(e){if(R.mode===`title`||R.mode===`morph`)return;let t={x:Y.x,z:Y.z,yaw:Y.yaw};K.open?.id===e?K.close():e===`map`?K.map(s9,t,xT):e===`pass`?K.pass(s9,xT):e===`sky`?K.sky(q,(e,t)=>{e===`hour`&&(q.hour=t),e===`speed`&&(q.speed=+t),e===`season`&&fb(+t),e===`weather`&&(q.weather=t),e===`age`&&(q.age=+t)}):e===`set`?K.set(t6,(e,t)=>{e===`lang`&&(R.lang=t6.lang=t,n6(),K.lang(),K.close(),ST(`set`)),e===`tier`&&(t6.tier=+t,t6.pos=[Y.x,Y.z,Y.yaw],n6(),location.href=location.pathname),e===`sound`&&R.audio.setOn(t===`1`),e===`music`&&R.audio.setMusic(t===`1`),e===`sens`&&(R.sens=+t),e===`look`&&(t6.look=+t,n6(),t7(+t))}):e===`photo`?(K.close(),vT()):e===`plan`?(K.close(),R.mode===`plan`?pT(!1,2.4):R.mode===`walk`&&!R.cur&&pT(!0,2.6)):e===`tour`&&gT()}var CT=[[`Merhaba!`,`Merhaba!`],[`Lovely light today.`,`Bugün ışık çok güzel.`],[`The pools are full this week.`,`Bu hafta havuzlar dolu.`],[`Have you seen the stork?`,`Leyleği gördün mü?`],[`I am off to the Produce market.`,`Üretici pazarına gidiyorum.`],[`There is a cat behind the theatre.`,`Tiyatronun arkasında bir kedi var.`],[`We used to watch planes land here.`,`Eskiden burada uçakların inişini izlerdik.`],[`The café has fresh simit.`,`Kafede taze simit var.`],[`Look, Uludağ is clear.`,`Bak, Uludağ net görünüyor.`],[`They are flying at the RC strip.`,`RC pistinde uçuruyorlar.`],[`Try the piano in the theatre.`,`Tiyatrodaki piyanoyu dene.`],[`Meet you at the Forum steps.`,`Forum basamaklarında buluşalım.`],[`Is that your bicycle?`,`O bisiklet senin mi?`],[`Clover smells best after rain.`,`Yonca en güzel yağmurdan sonra kokar.`]];R.say=e=>{let t=H.uRain.value>.3?[`Good that you have an umbrella.`,`Şemsiyen iyi ki var.`]:R.night>.6?[`The stars are out at the Meadow stage.`,`Çayır sahnesinde yıldızlar çıktı.`]:q.season===3?[`Careful, it is icy.`,`Dikkat, yer buzlu.`]:null;K.say(e,C3(t&&Math.random()<.5?t:CT[Math.random()*CT.length|0]))};var wT=0,TT=[],ET=()=>({clear:R.night>.6?G(`Clear night`,`Açık gece`):G(`Clear`,`Açık`),cloudy:G(`Cloudy`,`Bulutlu`),rain:q.season===3?G(`Snow`,`Kar`):G(`Rain`,`Yağmur`),mist:G(`Mist`,`Sis`),storm:G(`Storm`,`Fırtına`)})[q.weather],eE={"West gate":`Batı kapısı`,"Grove court":`Koru avlusu`,"Boulevard entrance":`Bulvar girişi`,"Water treatment":`Su arıtma`,"Meadow stage":`Çayır sahnesi`,"Seasonal pools":`Mevsimlik havuzlar`,"Open-air workshop":`Açık hava atölyesi`,"Produce market":`Üretici pazarı`,"Runway gallery":`Pist galerisi`,"Play garden":`Oyun bahçesi`,"Rain garden":`Yağmur bahçesi`,"Cycle hire":`Bisiklet kiralama`,"Pilot bays":`Pilot bölmeleri`,"Flight preparation":`Uçuş hazırlık`,"Open-air exhibition":`Açık hava sergisi`,"Campus theatre":`Kampüs tiyatrosu`,"Gathering terrace":`Buluşma terası`,"Garden gallery":`Bahçe galerisi`,"Butterfly garden":`Kelebek bahçesi`,"Level lawn":`Düz çim`,"Water crossing":`Su geçişi`,"Games lawn":`Oyun çimi`,"Outdoor studio":`Açık hava stüdyosu`,"Water play":`Su oyunu`,"Field studio":`Arazi atölyesi`,"Shaded worktables":`Gölgeli çalışma masaları`,"Shaded stop":`Gölgeli durak`,"Polishing beds":`Parlatma yatakları`,"Trial beds":`Deneme yatakları`,"Staff grove":`Personel korusu`,"Canal link":`Kanal bağlantısı`,"Session gate":`Seans kapısı`,"Covered stands":`Örtülü tribün`,"Transfer line":`Geçiş çizgisi`,Valve:`Vana`,Gatehouse:`Danışma`,"Community hall":`Topluluk salonu`,"Entrance café":`Giriş kafesi`,"Flight simulator lab":`Uçuş simülatörü laboratuvarı`,"Cycle hub":`Bisiklet merkezi`,"Indoor flight hall":`Kapalı uçuş salonu`,"First aid":`İlk yardım`,"Study hall":`Çalışma salonu`,"Park office":`Park ofisi`,"Radio lab":`Radyo laboratuvarı`,"Airframe shop":`Gövde atölyesi`,"Flight gallery":`Uçuş galerisi`,"Timber shop":`Ahşap atölyesi`,"Campus parking":`Kampüs otoparkı`},tE=e=>R.lang===`tr`&&eE[e]||e;function nE(){let e=[],t=R.mode===`plan`||R.cur?.labels,n=t?$.position.x:Y.x,r=t?$.position.z:Y.z;if(R.mode===`plan`){for(let t of U.world.labels){let i=t[1],a=-t[2];Math.abs(i-n)<uT.h*$.aspect*.5&&Math.abs(a-r)<uT.h*.5&&uT.h<520&&e.push({x:i,z:a,y:i3(i,a),t:tE(t[0]),o:1})}return e.slice(0,40)}if(R.mode!==`walk`&&!R.cur)return e;let i=R.cur?.target?.();if(i&&e.push({...i,o:1,d:1}),R.cur&&!R.cur.labels)return e;if(t){for(let t of U.world.labels){let i=t[1],a=-t[2],o=Math.hypot(i-n,a-r);o<330&&e.push({x:i,z:a,y:i3(i,a)+4,t:tE(t[0]),o:1,dd:o})}return e.sort((e,t)=>e.dd-t.dd).slice(0,9)}for(let t of s9){if(t.id===`cats`){let t=null,n=60;for(let e of J.cats)if(!t6.cats.includes(e.i)){let r=Math.hypot(e.x-Y.x,e.z-Y.z);r<n&&(n=r,t=e)}if(!t)continue;n<22&&n>1.8&&e.push({x:t.x,z:t.z,y:t.y+.55,t:t.name,d:1,o:.9,dd:n});continue}t.id===`stork`&&(t.x=J.stork.x,t.z=J.stork.z);let n=Math.hypot(t.x-Y.x,t.z-Y.z);n<75&&n>4&&e.push({x:t.x,z:t.z,y:i3(t.x,t.z)+2.3,t:C3(t.nm)+`<small>${n|0} m</small>`,d:!t6.st[t.id],o:n>62?.5:1,dd:n})}return e.sort((e,t)=>e.dd-t.dd).slice(0,4)}function rE(){let e=null,t=48;for(let n of U.world.labels){let r=Math.hypot(n[1]-Y.x,-n[2]-Y.z);r<t&&(t=r,e=n[0])}if(t>9){let e=null,t=13;for(let n of Z.doors){let r=Math.hypot(n.x-Y.x,n.z-Y.z);r<t&&(t=r,e=n.b.n)}if(e)return tE(e)}return e?tE(e.split(`  /`)[0]):`Runway Park`}var iE=0,aE=0,oE=0,sE=0,cE=new F;R.focus=cE;var lE=null,uE=0,dE=!1;function fE(e=null){yw?yw.render(vw,$,e):(_w.setRenderTarget(null),_w.render(vw,$))}function pE(){let e=W.hit;if(R.mode!==`title`&&(e.has(`Escape`)&&(K.open?K.close():R.mode===`photo`?vT():R.mode===`plan`?ST(`plan`):R.cur?m9():Y.act&&l7()),e.has(`KeyM`)&&ST(`map`),e.has(`Tab`)&&ST(`pass`),e.has(`KeyT`)&&ST(`sky`),e.has(`KeyO`)&&ST(`set`),e.has(`KeyP`)&&ST(`plan`),e.has(`KeyC`)&&(R.mode===`walk`||R.mode===`photo`)&&!R.cur&&ST(`photo`),e.has(`KeyL`)&&(Z.lens=!Z.lens,Z.lens&&K.toast(G(`Water lens: blue is rainwater, teal is the canal trial, green is irrigation`,`Su merceği: mavi yağmur suyu, turkuaz kanal denemesi, yeşil sulama`),4200)),e.has(`KeyN`)&&K.dip(()=>{R.mode=`walk`,tC()}),R.cur?.skip&&(W.click||e.has(`Space`)||e.has(`Enter`))&&R.cur.age>1.5&&m9(),W.bell&&R.mode===`walk`)){if(Y.bike)R.audio.bell(),R.bell=2;else if(Y.ground){Y.emote={k:`wave`,t:1.6};for(let e of J.agents)Math.hypot(e.x-Y.x,e.z-Y.z)<8&&e.k===`walk`&&!e.fix&&e.wait<=0&&(e.wait=2,e.pose=`wave`)}}}function mE(e,t){let n=Math.min(.05,Math.max(.001,(e-iE)/1e3));iE=e,t&&(n=.016);let r=R.t+=n;H.uTime.value=r,vE&&(vE=!1,bw=Math.min(Math.max(bw,.55),ww()),Cw()),b3(),fw&&window.bot&&window.bot(n,W),pE(),R.cur&&(R.cur.age=(R.cur.age||0)+n),R.bell>0&&(R.bell-=n);let i=K.open&&K.open.id!==`sky`;if(i||(R.cur?.update?.(n,r),(R.mode===`walk`||R.mode===`seat`||R.mode===`plane`||Y.act)&&o7(n,r),x7(),dC(n,r)),R.mode===`title`){let e=r*.02;dT({x:(innerWidth>760?-330:-200)+Math.sin(e)*60,z:-20+Math.cos(e)*26+(innerWidth>760?0:190),h:innerWidth>760?520:620}),$.fov=60,$.updateProjectionMatrix()}else if(R.mode===`morph`)mT(n);else if(R.mode===`plan`){let e=uT.h*1.15/innerHeight;(W.down||document.pointerLockElement)&&(uT.x-=W.dx*e,uT.z-=W.dy*e),uT.x+=W.mx*n*uT.h*.6,uT.z-=W.my*n*uT.h*.6,uT.h=z(uT.h*Math.exp(W.zoom*.12),60,830),dT(),H.uPlan.value=1}else if(R.mode===`photo`){let e=n*(W.run?14:4.5),t=Math.cos(_T.yaw),r=Math.sin(_T.yaw);_T.yaw-=W.dx*.0022,_T.p=z(_T.p-W.dy*.0019,-1.5,1.5),_T.x+=(r*W.my*Math.cos(_T.p)-t*W.mx)*e,_T.z+=(t*W.my*Math.cos(_T.p)+r*W.mx)*e,_T.y+=(W.up+Math.sin(_T.p)*W.my)*e,_T.y=z(_T.y,o3(_T.x,_T.z)+.25,400),_T.f=z(_T.f+W.zoom*3,12,95),$.position.set(_T.x,_T.y,_T.z),lT.set(Math.sin(_T.yaw)*Math.cos(_T.p),Math.sin(_T.p),Math.cos(_T.yaw)*Math.cos(_T.p)).add($.position),$.up.set(0,1,0),$.lookAt(lT),$.fov=_T.f,$.updateProjectionMatrix(),(W.hit.has(`Enter`)||W.click&&!W.touch&&document.pointerLockElement)&&bT()}else R.cur?.cam&&R.cur.cam(n,r,$)||f7(n,r,$);$.updateMatrixWorld(),H.uCam.value.copy($.position),R.cur?.focus?.(),$.getWorldDirection(lT);let a=i3($.position.x,$.position.z),o=Math.max(0,$.position.y-a-4),s=Math.min(260,(R.shadowR||[32,42,62,72][Sy.tier])*.62*(1+o/30));R.mode===`title`||R.mode===`plan`?cE.set($.position.x,0,$.position.z):cE.set($.position.x+lT.x*s,0,$.position.z+lT.z*s),cE.y=i3(cE.x,cE.z),R.fastCam=!!R.cur?.high;let c=R.mode!==`title`||t,l=R.cur?.high||R.mode===`photo`?{...Y,x:$.position.x+lT.x*20,z:$.position.z+lT.z*20,show:R.mode===`photo`}:Y;if(c&&H.uPlan.value<.97){if(R.cur?.high||R.mode===`photo`){let e=Y.x,t=Y.z;Y.x=l.x,Y.z=l.z;let i=Y.show;Y.show=R.mode===`photo`,s5(n,r,Y,$),Y.x=e,Y.z=t,Y.show=i}else s5(n,r,Y,$);E5(n,r,Y,$)}else J.people.flush(0),J.peopleLo.flush(0),J.bikes.flush(0),J.quad.flush(0),J.birds.flush(0),J.bfly.flush(0);pb(i?0:n,cE,o),Eb(n),sx(n,$),g8.sym.visible=H.uPlan.value>.3,uw(n,r,Y,$),oE%40==0&&(m8($.position),R.mode===`walk`&&!R.cur&&Y.ground&&(t6.pos=[+Y.x.toFixed(1),+Y.z.toFixed(1),+Y.yaw.toFixed(2)],oE%400==0&&n6()));let u=!!R.cur&&!K.open;if(u!==dE&&(dE=u,document.body.classList.toggle(`busy`,u),document.body.dataset.act=u?R.cur.id:``),((uE-=n)<0||W.use)&&(uE=.12,lE=(R.mode===`walk`||R.mode===`seat`)&&!K.open?b9():null,K.prompt(lE?.t,lE?.s),!R.cur||R.cur.noRide)&&K.bikeBtn(Y.bike||R.mode===`walk`&&!Y.bike&&!R.cur,(Y.bike,`bell`)),W.use&&lE&&!K.open){let e=lE;lE=null,K.prompt(null),R.audio.click?.(),e.go()}(wT-=n)<0&&(wT=.1,K.place(rE(),`${K.hm(q.hour)}  ${ET()}`),TT=K.open?[]:nE()),K.tags(R.mode===`photo`||R.mode===`title`||R.mode===`tour`||R.mode===`morph`?[]:TT,$),K.updateSays(n,$),yw&&(yw.fin.uniforms.vig.value=R.mode===`title`?0:.26),_w.info.reset(),Sy.tier<2&&(_w.shadowMap.autoUpdate=!1,oE%2==0||X.cut||t)&&(_w.shadowMap.needsUpdate=!0),fE(),yT&&(yT(gw),yT=null),W.dx=W.dy=W.zoom=0,W.hit.clear(),W.click=!1,oE++}function hE(e){let t=e-iE;gE&&t<1e3/gE-2||(mE(e),!document.hidden&&t<250&&(_E.push(t),_E.length>=75&&(aE=_E.sort((e,t)=>e-t)[40],_E.length=0,oE>150&&!dw.has(`fix`)&&(aE>22&&bw>.55?(bw=Math.max(.55,bw*.86),vE=!0,sE++,yE=e+9e3*2**Math.min(sE,6)):aE<17.6&&bw<ww()&&e>yE&&(bw=Math.min(ww(),bw*1.12),vE=!0,yE=e+9e3*2**Math.min(sE,6)))))),requestAnimationFrame(hE)}var gE=0,_E=[],vE=!1,yE=0;addEventListener(`resize`,()=>vE=!0),addEventListener(`orientationchange`,()=>setTimeout(()=>vE=!0,300)),document.addEventListener(`visibilitychange`,()=>{iE=performance.now(),document.hidden?(n6(),R.audio.C?.suspend()):R.audio.C?.resume()}),fw&&(window.G={P:Y,Cm:X,E:q,S:R,U:H,L:J,A:Z,I:W,B:t8,V:g8,D:U,ACTS:s9,Save:t6,cam:$,place:n7,act:ST,go:xT,quit:m9,arrive:y9,r:_w,hAt:i3,groundY:o3,floorAt:m3,mAt:a3,ui:K,setSeason:fb,spots:u8,startTour:gT,enter:fT,frame:mE,get scale(){return bw},get acc(){return aE},resize:Cw},window.shot=e=>{q.hour=e.h??10,(e.s??0)!==q.season&&fb(e.s??0),q.weather=e.w??`clear`;let t=$;document.querySelector(`#title`)?.remove(),R.mode=`shot`,window.hold=e,t.position.set(...e.p),e.rel!==0&&(t.position.y+=i3(e.p[0],e.p[2])),t.up.set(0,1,0),t.lookAt(e.t[0],e.t[1]+(e.rel===0?0:i3(e.t[0],e.t[2])),e.t[2]),t.fov=e.f??62,t.updateProjectionMatrix(),H.uPlan.value=e.plan||0,Y.x,Y.z,e.who?(n7(...e.who),R.mode=`shot`):(Y.x=e.p[0],Y.z=e.p[2]),J.booted=!1;let n=t.quaternion.clone(),r=t.position.clone(),i=R.cur;R.cur={cam(){return t.position.copy(r),t.quaternion.copy(n),!0},own:1};let a=q.speed;q.speed=0;for(let t=0;t<24;t++)pb(.5,cE,Math.max(0,e.p[1]-3));for(let e=0;e<12;e++)Eb(.5);e.wet||(q.wet=0);let o=e.n||50;for(let e=0;e<o;e++)if(g8.acc=9,e<o-1){let e=_w.render;_w.render=()=>{},mE(performance.now(),!0),_w.render=e}else mE(performance.now(),!0);let s={tris:_w.info.render.triangles,calls:_w.info.render.calls,ppl:J.agents.length};return R.cur=i,gE=1,q.speed=a,s}),async function(){H.uNoise.value=a2();let e=e=>{let t=x3(`#bar i`);return t&&(t.style.width=e*100+`%`),new Promise(e=>setTimeout(e,0))},t=performance.now();await r3(t=>e(t*.7)),window.stage?.(`data`),u3(),sb(_w,vw,$),await e(.74),Tb(vw),await e(.8),c8(vw),await e(.86),rx(vw),function(e){g8.grassO.uniforms.uCol=e,g8.flO.uniforms.uCol=e}(hb.uCol),await e(.9),wx(vw),b5(vw),await e(.93),t7(t6.look||0),v9(vw,$),b7(vw,Z,u8),R.direct||(yw=new mb(_w)),Cw(ww()),q.hour=9.4,q.season=+(dw.get(`season`)??0),fb(q.season),q.cloud=_6.clear.cloud,H.uSpring.value=+(q.season===0);for(let e=0;e<30;e++)Eb(.5);let n=t6.pos;n7(...n&&Math.abs(n[0])<900?n:[-512,-84,1.5]),n||n7(-512,-84,1.5),R.mode=`title`,H.uPlan.value=1,await e(.95);let r=e=>console.log(`load mark`,e,performance.now()-t|0);r(`built`),H.uPlan.value=0,$.position.set(Y.x,Y.y+3,Y.z),$.lookAt(Y.x+10,Y.y+2,Y.z),rT(),pb(.01,cE,0),r(`env`),await tT(),r(`compiled`),await nT(e),r(`warm`),H.uPlan.value=.5,mE(performance.now(),!0),_w.getContext().finish(),r(`frame1`),H.uPlan.value=0,mE(performance.now(),!0),_w.getContext().finish(),r(`frame2`),H.uPlan.value=1,g8.acc=9,Ew=!0,eT(1),console.log(`load`,performance.now()-t|0,`ms tier`,Sy.tier,mw),window.ready=1,document.body.classList.add(`ready`),iE=performance.now(),requestAnimationFrame(hE),`serviceWorker`in navigator&&location.protocol===`https:`&&navigator.serviceWorker.register(`sw.js`).then(()=>navigator.serviceWorker.ready).then(e=>setTimeout(()=>e.active?.postMessage(`fill`),4e3)).catch(()=>{})}().catch(e=>{console.error(e),x3(`#gE`).textContent=G(`Could not load. Please reload the page.`,`Yüklenemedi. Lütfen sayfayı yenileyin.`)});