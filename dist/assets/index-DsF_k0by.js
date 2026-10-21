(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ro="160",Dc=0,jo=1,Ic=2,El=1,Tl=2,Rn=3,Jn=0,Ht=1,yt=2,Yn=0,Yi=1,lr=2,Ko=3,Zo=4,Uc=5,li=100,Nc=101,Fc=102,Jo=103,Qo=104,Oc=200,Bc=201,zc=202,Gc=203,ho=204,uo=205,Hc=206,kc=207,Vc=208,Wc=209,Xc=210,qc=211,Yc=212,$c=213,jc=214,Kc=0,Zc=1,Jc=2,cr=3,Qc=4,eh=5,th=6,nh=7,Co=0,ih=1,sh=2,$n=0,rh=1,oh=2,ah=3,bl=4,lh=5,ch=6,Al=300,Ki=301,Zi=302,fo=303,po=304,xr=306,mo=1e3,pn=1001,go=1002,zt=1003,ea=1004,Pr=1005,nn=1006,hh=1007,Es=1008,jn=1009,uh=1010,dh=1011,Po=1012,Rl=1013,kn=1014,Vn=1015,Ts=1016,Cl=1017,Pl=1018,fi=1020,fh=1021,mn=1023,ph=1024,mh=1025,pi=1026,Ji=1027,gh=1028,Ll=1029,_h=1030,Dl=1031,Il=1033,Lr=33776,Dr=33777,Ir=33778,Ur=33779,ta=35840,na=35841,ia=35842,sa=35843,Ul=36196,ra=37492,oa=37496,aa=37808,la=37809,ca=37810,ha=37811,ua=37812,da=37813,fa=37814,pa=37815,ma=37816,ga=37817,_a=37818,va=37819,xa=37820,Ma=37821,Nr=36492,Sa=36494,ya=36495,vh=36283,wa=36284,Ea=36285,Ta=36286,Nl=3e3,mi=3001,xh=3200,Mh=3201,Lo=0,Sh=1,rn="",Pt="srgb",Ln="srgb-linear",Do="display-p3",Mr="display-p3-linear",hr="linear",ht="srgb",ur="rec709",dr="p3",vi=7680,ba=519,yh=512,wh=513,Eh=514,Fl=515,Th=516,bh=517,Ah=518,Rh=519,Aa=35044,Ra="300 es",_o=1035,Pn=2e3,fr=2001;class ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ca=1234567;const vs=Math.PI/180,bs=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function Io(n,e){return(n%e+e)%e}function Ch(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ph(n,e,t){return n!==e?(t-n)/(e-n):0}function xs(n,e,t){return(1-t)*n+t*e}function Lh(n,e,t,i){return xs(n,e,1-Math.exp(-t*i))}function Dh(n,e=1){return e-Math.abs(Io(n,e*2)-e)}function Ih(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Uh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Fh(n,e){return n+Math.random()*(e-n)}function Oh(n){return n*(.5-Math.random())}function Bh(n){n!==void 0&&(Ca=n);let e=Ca+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zh(n){return n*vs}function Gh(n){return n*bs}function vo(n){return(n&n-1)===0&&n!==0}function Hh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kh(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*d,l*f,o*h);break;case"YZY":n.set(l*f,o*c,l*d,o*h);break;case"ZXZ":n.set(l*d,l*f,o*c,o*h);break;case"XZX":n.set(o*c,l*g,l*m,o*h);break;case"YXY":n.set(l*m,o*c,l*g,o*h);break;case"ZYZ":n.set(l*g,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Kt={DEG2RAD:vs,RAD2DEG:bs,generateUUID:ns,clamp:Gt,euclideanModulo:Io,mapLinear:Ch,inverseLerp:Ph,lerp:xs,damp:Lh,pingpong:Dh,smoothstep:Ih,smootherstep:Uh,randInt:Nh,randFloat:Fh,randFloatSpread:Oh,seededRandom:Bh,degToRad:zh,radToDeg:Gh,isPowerOfTwo:vo,ceilPowerOfTwo:Hh,floorPowerOfTwo:pr,setQuaternionFromProperEuler:kh,normalize:Ft,denormalize:Oi};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,i,s,r,a,o,l,h){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],f=i[2],m=i[5],g=i[8],_=s[0],p=s[3],u=s[6],y=s[1],v=s[4],x=s[7],R=s[2],b=s[5],A=s[8];return r[0]=a*_+o*y+l*R,r[3]=a*p+o*v+l*b,r[6]=a*u+o*x+l*A,r[1]=h*_+c*y+d*R,r[4]=h*p+c*v+d*b,r[7]=h*u+c*x+d*A,r[2]=f*_+m*y+g*R,r[5]=f*p+m*v+g*b,r[8]=f*u+m*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*a-o*h,f=o*l-c*r,m=h*r-a*l,g=t*d+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*h-c*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(c*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(i*l-h*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fr.makeScale(e,t)),this}rotate(e){return this.premultiply(Fr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fr=new je;function Ol(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vh(){const n=mr("canvas");return n.style.display="block",n}const Pa={};function Ms(n){n in Pa||(Pa[n]=!0,console.warn(n))}const La=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Da=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Us={[Ln]:{transfer:hr,primaries:ur,toReference:n=>n,fromReference:n=>n},[Pt]:{transfer:ht,primaries:ur,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Mr]:{transfer:hr,primaries:dr,toReference:n=>n.applyMatrix3(Da),fromReference:n=>n.applyMatrix3(La)},[Do]:{transfer:ht,primaries:dr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Da),fromReference:n=>n.applyMatrix3(La).convertLinearToSRGB()}},Wh=new Set([Ln,Mr]),ot={enabled:!0,_workingColorSpace:Ln,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Wh.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Us[e].toReference,s=Us[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Us[n].primaries},getTransfer:function(n){return n===rn?hr:Us[n].transfer}};function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xi;class Bl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xi===void 0&&(xi=mr("canvas")),xi.width=e.width,xi.height=e.height;const i=xi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xh=0;class zl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=ns(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Br(s[a].image)):r.push(Br(s[a]))}else r=Br(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Br(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qh=0;class Zt extends ts{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=pn,s=pn,r=nn,a=Es,o=mn,l=jn,h=Zt.DEFAULT_ANISOTROPY,c=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ns(),this.name="",this.source=new zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===mi?Pt:rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pt?mi:Nl}set encoding(e){Ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===mi?Pt:rn}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Al;Zt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,s=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,h=l[0],c=l[4],d=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(h+1)/2,x=(m+1)/2,R=(u+1)/2,b=(c+f)/4,A=(d+_)/4,O=(g+p)/4;return v>x&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=A/i):x>R?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=b/s,r=O/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=O/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(f-c)/y,this.w=Math.acos((h+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yh extends ts{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const s={width:e,height:t,depth:1};i.encoding!==void 0&&(Ms("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===mi?Pt:rn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Zt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new zl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Yh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gl extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $h extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3];const f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||h!==m||c!==g){let p=1-o;const u=l*f+h*m+c*g+d*_,y=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){const R=Math.sqrt(v),b=Math.atan2(R,u*y);p=Math.sin(p*b)/R,o=Math.sin(o*b)/R}const x=o*y;if(l=l*p+f*x,h=h*p+m*x,c=c*p+g*x,d=d*p+_*x,p===1-o){const R=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=R,h*=R,c*=R,d*=R}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+c*d+l*m-h*f,e[t+1]=l*g+c*f+h*d-o*m,e[t+2]=h*g+c*m+o*f-l*d,e[t+3]=c*g-o*d-l*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),d=o(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*c*d+h*m*g,this._y=h*m*d-f*c*g,this._z=h*c*g+f*m*d,this._w=h*c*d-f*m*g;break;case"YXZ":this._x=f*c*d+h*m*g,this._y=h*m*d-f*c*g,this._z=h*c*g-f*m*d,this._w=h*c*d+f*m*g;break;case"ZXY":this._x=f*c*d-h*m*g,this._y=h*m*d+f*c*g,this._z=h*c*g+f*m*d,this._w=h*c*d-f*m*g;break;case"ZYX":this._x=f*c*d-h*m*g,this._y=h*m*d+f*c*g,this._z=h*c*g-f*m*d,this._w=h*c*d+f*m*g;break;case"YZX":this._x=f*c*d+h*m*g,this._y=h*m*d+f*c*g,this._z=h*c*g-f*m*d,this._w=h*c*d-f*m*g;break;case"XZY":this._x=f*c*d-h*m*g,this._y=h*m*d-f*c*g,this._z=h*c*g+f*m*d,this._w=h*c*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],f=i+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(c-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+c)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-t)*c)/h,f=Math.sin(t*c)/h;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ia.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ia.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*h+a*d-o*c,this.y=i+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zr.copy(this).projectOnVector(e),this.sub(zr)}reflect(e){return this.sub(zr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zr=new F,Ia=new Cs;class _i{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ns.copy(i.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Fs.subVectors(this.max,os),Mi.subVectors(e.a,os),Si.subVectors(e.b,os),yi.subVectors(e.c,os),Nn.subVectors(Si,Mi),Fn.subVectors(yi,Si),ni.subVectors(Mi,yi);let t=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-ni.z,ni.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,ni.z,0,-ni.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-ni.y,ni.x,0];return!Gr(t,Mi,Si,yi,Fs)||(t=[1,0,0,0,1,0,0,0,1],!Gr(t,Mi,Si,yi,Fs))?!1:(Os.crossVectors(Nn,Fn),t=[Os.x,Os.y,Os.z],Gr(t,Mi,Si,yi,Fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wn=[new F,new F,new F,new F,new F,new F,new F,new F],cn=new F,Ns=new _i,Mi=new F,Si=new F,yi=new F,Nn=new F,Fn=new F,ni=new F,os=new F,Fs=new F,Os=new F,ii=new F;function Gr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ii.fromArray(n,r);const o=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=e.dot(ii),h=t.dot(ii),c=i.dot(ii);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const jh=new _i,as=new F,Hr=new F;class Ps{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):jh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(as,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Hr)),this.expandByPoint(as.copy(e.center).sub(Hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new F,kr=new F,Bs=new F,On=new F,Vr=new F,zs=new F,Wr=new F;class Kh{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kr.copy(e).add(t).multiplyScalar(.5),Bs.copy(t).sub(e).normalize(),On.copy(this.origin).sub(kr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Bs),o=On.dot(this.direction),l=-On.dot(Bs),h=On.lengthSq(),c=Math.abs(1-a*a);let d,f,m,g;if(c>0)if(d=a*l-o,f=a*o-l,g=r*c,d>=0)if(f>=-g)if(f<=g){const _=1/c;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+h}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+h):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+h):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+h);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kr).addScaledVector(Bs,f),m}intersectSphere(e,t){En.subVectors(e.center,this.origin);const i=En.dot(this.direction),s=En.dot(En)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,i,s,r){Vr.subVectors(t,e),zs.subVectors(i,e),Wr.crossVectors(Vr,zs);let a=this.direction.dot(Wr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,e);const l=o*this.direction.dot(zs.crossVectors(On,zs));if(l<0)return null;const h=o*this.direction.dot(Vr.cross(On));if(h<0||l+h>a)return null;const c=-o*On.dot(Wr);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,s,r,a,o,l,h,c,d,f,m,g,_,p){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,d,f,m,g,_,p)}set(e,t,i,s,r,a,o,l,h,c,d,f,m,g,_,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*c,m=a*d,g=o*c,_=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=m+g*h,t[5]=f-_*h,t[9]=-o*l,t[2]=_-f*h,t[6]=g+m*h,t[10]=a*l}else if(e.order==="YXZ"){const f=l*c,m=l*d,g=h*c,_=h*d;t[0]=f+_*o,t[4]=g*o-m,t[8]=a*h,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*c,m=l*d,g=h*c,_=h*d;t[0]=f-_*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*c,t[9]=_-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*c,m=a*d,g=o*c,_=o*d;t[0]=l*c,t[4]=g*h-m,t[8]=f*h+_,t[1]=l*d,t[5]=_*h+f,t[9]=m*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*h,g=o*l,_=o*h;t[0]=l*c,t[4]=_-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=m*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,m=a*h,g=o*l,_=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=f*d+_,t[5]=a*c,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*c,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zh,e,Jh)}lookAt(e,t,i){const s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Bn.crossVectors(i,qt),Bn.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Bn.crossVectors(i,qt)),Bn.normalize(),Gs.crossVectors(qt,Bn),s[0]=Bn.x,s[4]=Gs.x,s[8]=qt.x,s[1]=Bn.y,s[5]=Gs.y,s[9]=qt.y,s[2]=Bn.z,s[6]=Gs.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],f=i[9],m=i[13],g=i[2],_=i[6],p=i[10],u=i[14],y=i[3],v=i[7],x=i[11],R=i[15],b=s[0],A=s[4],O=s[8],M=s[12],w=s[1],z=s[5],G=s[9],q=s[13],P=s[2],U=s[6],I=s[10],Y=s[14],j=s[3],K=s[7],J=s[11],se=s[15];return r[0]=a*b+o*w+l*P+h*j,r[4]=a*A+o*z+l*U+h*K,r[8]=a*O+o*G+l*I+h*J,r[12]=a*M+o*q+l*Y+h*se,r[1]=c*b+d*w+f*P+m*j,r[5]=c*A+d*z+f*U+m*K,r[9]=c*O+d*G+f*I+m*J,r[13]=c*M+d*q+f*Y+m*se,r[2]=g*b+_*w+p*P+u*j,r[6]=g*A+_*z+p*U+u*K,r[10]=g*O+_*G+p*I+u*J,r[14]=g*M+_*q+p*Y+u*se,r[3]=y*b+v*w+x*P+R*j,r[7]=y*A+v*z+x*U+R*K,r[11]=y*O+v*G+x*I+R*J,r[15]=y*M+v*q+x*Y+R*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],u=e[15];return g*(+r*l*d-s*h*d-r*o*f+i*h*f+s*o*m-i*l*m)+_*(+t*l*m-t*h*f+r*a*f-s*a*m+s*h*c-r*l*c)+p*(+t*h*d-t*o*m-r*a*d+i*a*m+r*o*c-i*h*c)+u*(-s*o*c-t*l*d+t*o*f+s*a*d-i*a*f+i*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],u=e[15],y=d*p*h-_*f*h+_*l*m-o*p*m-d*l*u+o*f*u,v=g*f*h-c*p*h-g*l*m+a*p*m+c*l*u-a*f*u,x=c*_*h-g*d*h+g*o*m-a*_*m-c*o*u+a*d*u,R=g*d*l-c*_*l-g*o*f+a*_*f+c*o*p-a*d*p,b=t*y+i*v+s*x+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=y*A,e[1]=(_*f*r-d*p*r-_*s*m+i*p*m+d*s*u-i*f*u)*A,e[2]=(o*p*r-_*l*r+_*s*h-i*p*h-o*s*u+i*l*u)*A,e[3]=(d*l*r-o*f*r-d*s*h+i*f*h+o*s*m-i*l*m)*A,e[4]=v*A,e[5]=(c*p*r-g*f*r+g*s*m-t*p*m-c*s*u+t*f*u)*A,e[6]=(g*l*r-a*p*r-g*s*h+t*p*h+a*s*u-t*l*u)*A,e[7]=(a*f*r-c*l*r+c*s*h-t*f*h-a*s*m+t*l*m)*A,e[8]=x*A,e[9]=(g*d*r-c*_*r-g*i*m+t*_*m+c*i*u-t*d*u)*A,e[10]=(a*_*r-g*o*r+g*i*h-t*_*h-a*i*u+t*o*u)*A,e[11]=(c*o*r-a*d*r-c*i*h+t*d*h+a*i*m-t*o*m)*A,e[12]=R*A,e[13]=(c*_*s-g*d*s+g*i*f-t*_*f-c*i*p+t*d*p)*A,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*p-t*o*p)*A,e[15]=(a*d*s-c*o*s+c*i*l-t*d*l-a*i*f+t*o*f)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,d=o+o,f=r*h,m=r*c,g=r*d,_=a*c,p=a*d,u=o*d,y=l*h,v=l*c,x=l*d,R=i.x,b=i.y,A=i.z;return s[0]=(1-(_+u))*R,s[1]=(m+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(m-x)*b,s[5]=(1-(f+u))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(g+v)*A,s[9]=(p-y)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=wi.set(s[0],s[1],s[2]).length();const a=wi.set(s[4],s[5],s[6]).length(),o=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hn.copy(this);const h=1/r,c=1/a,d=1/o;return hn.elements[0]*=h,hn.elements[1]*=h,hn.elements[2]*=h,hn.elements[4]*=c,hn.elements[5]*=c,hn.elements[6]*=c,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,t.setFromRotationMatrix(hn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Pn){const l=this.elements,h=2*r/(t-e),c=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,g;if(o===Pn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Pn){const l=this.elements,h=1/(t-e),c=1/(i-s),d=1/(a-r),f=(t+e)*h,m=(i+s)*c;let g,_;if(o===Pn)g=(a+r)*d,_=-2*d;else if(o===fr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const wi=new F,hn=new _t,Zh=new F(0,0,0),Jh=new F(1,1,1),Bn=new F,Gs=new F,qt=new F,Ua=new _t,Na=new Cs;class Sr{constructor(e=0,t=0,i=0,s=Sr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ua.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ua,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Na.setFromEuler(this),this.setFromQuaternion(Na,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sr.DEFAULT_ORDER="XYZ";class Hl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qh=0;const Fa=new F,Ei=new Cs,Tn=new _t,Hs=new F,ls=new F,eu=new F,tu=new Cs,Oa=new F(1,0,0),Ba=new F(0,1,0),za=new F(0,0,1),nu={type:"added"},iu={type:"removed"};class Et extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new F,t=new Sr,i=new Cs,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Oa,e)}rotateY(e){return this.rotateOnAxis(Ba,e)}rotateZ(e){return this.rotateOnAxis(za,e)}translateOnAxis(e,t){return Fa.copy(e).applyQuaternion(this.quaternion),this.position.add(Fa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oa,e)}translateY(e){return this.translateOnAxis(Ba,e)}translateZ(e){return this.translateOnAxis(za,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hs.copy(e):Hs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ls,Hs,this.up):Tn.lookAt(Hs,ls,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(nu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iu)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++){const r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Et.DEFAULT_UP=new F(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new F,bn=new F,Xr=new F,An=new F,Ti=new F,bi=new F,Ga=new F,qr=new F,Yr=new F,$r=new F;let ks=!1;class fn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){un.subVectors(s,t),bn.subVectors(i,t),Xr.subVectors(e,t);const a=un.dot(un),o=un.dot(bn),l=un.dot(Xr),h=bn.dot(bn),c=bn.dot(Xr),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(h*l-o*c)*f,g=(a*c-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getUV(e,t,i,s,r,a,o,l){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static isFrontFacing(e,t,i,s){return un.subVectors(i,t),bn.subVectors(e,t),un.cross(bn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),un.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),fn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return fn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ti.subVectors(s,i),bi.subVectors(r,i),qr.subVectors(e,i);const l=Ti.dot(qr),h=bi.dot(qr);if(l<=0&&h<=0)return t.copy(i);Yr.subVectors(e,s);const c=Ti.dot(Yr),d=bi.dot(Yr);if(c>=0&&d<=c)return t.copy(s);const f=l*d-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(Ti,a);$r.subVectors(e,r);const m=Ti.dot($r),g=bi.dot($r);if(g>=0&&m<=g)return t.copy(r);const _=m*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(bi,o);const p=c*g-m*d;if(p<=0&&d-c>=0&&m-g>=0)return Ga.subVectors(r,s),o=(d-c)/(d-c+(m-g)),t.copy(s).addScaledVector(Ga,o);const u=1/(p+_+f);return a=_*u,o=f*u,t.copy(i).addScaledVector(Ti,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function jr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ue{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=Io(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=jr(a,r,e+1/3),this.g=jr(a,r,e),this.b=jr(a,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const i=kl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ot.fromWorkingColorSpace(Ut.copy(this),e),Math.round(Gt(Ut.r*255,0,255))*65536+Math.round(Gt(Ut.g*255,0,255))*256+Math.round(Gt(Ut.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Ut.copy(this),t);const i=Ut.r,s=Ut.g,r=Ut.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Pt){ot.fromWorkingColorSpace(Ut.copy(this),e);const t=Ut.r,i=Ut.g,s=Ut.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Vs);const i=xs(zn.h,Vs.h,t),s=xs(zn.s,Vs.s,t),r=xs(zn.l,Vs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Ue;Ue.NAMES=kl;let su=0;class is extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Yi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ba,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ho&&(i.blendSrc=this.blendSrc),this.blendDst!==uo&&(i.blendDst=this.blendDst),this.blendEquation!==li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ba&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xt extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new F,Ws=new Ke;class an{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Aa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Aa&&(e.usage=this.usage),e}}class Vl extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wl extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ru=0;const Qt=new _t,Kr=new Et,Ai=new F,Yt=new _i,cs=new _i,Ct=new F;class Wt extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ol(e)?Wl:Vl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,i){return Qt.makeTranslation(e,t,i),this.applyMatrix4(Qt),this}scale(e,t,i){return Qt.makeScale(e,t,i),this.applyMatrix4(Qt),this}lookAt(e){return Kr.lookAt(e),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Yt.min,cs.min),Yt.expandByPoint(Ct),Ct.addVectors(Yt.max,cs.max),Yt.expandByPoint(Ct)):(Yt.expandByPoint(cs.min),Yt.expandByPoint(cs.max))}Yt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ct.fromBufferAttribute(o,h),l&&(Ai.fromBufferAttribute(e,h),Ct.add(Ai)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,h=[],c=[];for(let w=0;w<o;w++)h[w]=new F,c[w]=new F;const d=new F,f=new F,m=new F,g=new Ke,_=new Ke,p=new Ke,u=new F,y=new F;function v(w,z,G){d.fromArray(s,w*3),f.fromArray(s,z*3),m.fromArray(s,G*3),g.fromArray(a,w*2),_.fromArray(a,z*2),p.fromArray(a,G*2),f.sub(d),m.sub(d),_.sub(g),p.sub(g);const q=1/(_.x*p.y-p.x*_.y);isFinite(q)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(q),y.copy(m).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(q),h[w].add(u),h[z].add(u),h[G].add(u),c[w].add(y),c[z].add(y),c[G].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let w=0,z=x.length;w<z;++w){const G=x[w],q=G.start,P=G.count;for(let U=q,I=q+P;U<I;U+=3)v(i[U+0],i[U+1],i[U+2])}const R=new F,b=new F,A=new F,O=new F;function M(w){A.fromArray(r,w*3),O.copy(A);const z=h[w];R.copy(z),R.sub(A.multiplyScalar(A.dot(z))).normalize(),b.crossVectors(O,z);const q=b.dot(c[w])<0?-1:1;l[w*4]=R.x,l[w*4+1]=R.y,l[w*4+2]=R.z,l[w*4+3]=q}for(let w=0,z=x.length;w<z;++w){const G=x[w],q=G.start,P=G.count;for(let U=q,I=q+P;U<I;U+=3)M(i[U+0]),M(i[U+1]),M(i[U+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,h=new F,c=new F,d=new F;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,d=o.normalized,f=new h.constructor(l.length*c);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*c;for(let u=0;u<c;u++)f[g++]=h[m++]}return new an(f,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=e(l,i);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){const f=h[c],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){const m=h[d];c.push(m.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],d=r[h];for(let f=0,m=d.length;f<m;f++)c.push(d[f].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ha=new _t,si=new Kh,Xs=new Ps,ka=new F,Ri=new F,Ci=new F,Pi=new F,Zr=new F,qs=new F,Ys=new Ke,$s=new Ke,js=new Ke,Va=new F,Wa=new F,Xa=new F,Ks=new F,Zs=new F;class D extends Et{constructor(e=new Wt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){qs.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],d=r[l];c!==0&&(Zr.fromBufferAttribute(d,e),a?qs.addScaledVector(Zr,c):qs.addScaledVector(Zr.sub(t),c))}t.add(qs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(Xs.containsPoint(si.origin)===!1&&(si.intersectSphere(Xs,ka)===null||si.origin.distanceToSquared(ka)>(e.far-e.near)**2))&&(Ha.copy(r).invert(),si.copy(e.ray).applyMatrix4(Ha),!(i.boundingBox!==null&&si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],u=a[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,R=v;x<R;x+=3){const b=o.getX(x),A=o.getX(x+1),O=o.getX(x+2);s=Js(this,u,e,i,h,c,d,b,A,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const y=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);s=Js(this,a,e,i,h,c,d,y,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],u=a[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,R=v;x<R;x+=3){const b=x,A=x+1,O=x+2;s=Js(this,u,e,i,h,c,d,b,A,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const y=p,v=p+1,x=p+2;s=Js(this,a,e,i,h,c,d,y,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function ou(n,e,t,i,s,r,a,o){let l;if(e.side===Ht?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Jn,o),l===null)return null;Zs.copy(o),Zs.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Zs);return h<t.near||h>t.far?null:{distance:h,point:Zs.clone(),object:n}}function Js(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,Ri),n.getVertexPosition(l,Ci),n.getVertexPosition(h,Pi);const c=ou(n,e,t,i,Ri,Ci,Pi,Ks);if(c){s&&(Ys.fromBufferAttribute(s,o),$s.fromBufferAttribute(s,l),js.fromBufferAttribute(s,h),c.uv=fn.getInterpolation(Ks,Ri,Ci,Pi,Ys,$s,js,new Ke)),r&&(Ys.fromBufferAttribute(r,o),$s.fromBufferAttribute(r,l),js.fromBufferAttribute(r,h),c.uv1=fn.getInterpolation(Ks,Ri,Ci,Pi,Ys,$s,js,new Ke),c.uv2=c.uv1),a&&(Va.fromBufferAttribute(a,o),Wa.fromBufferAttribute(a,l),Xa.fromBufferAttribute(a,h),c.normal=fn.getInterpolation(Ks,Ri,Ci,Pi,Va,Wa,Xa,new F),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new F,materialIndex:0};fn.getNormal(Ri,Ci,Pi,d.normal),c.face=d}return c}class Je extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(d,2));function g(_,p,u,y,v,x,R,b,A,O,M){const w=x/A,z=R/O,G=x/2,q=R/2,P=b/2,U=A+1,I=O+1;let Y=0,j=0;const K=new F;for(let J=0;J<I;J++){const se=J*z-q;for(let Q=0;Q<U;Q++){const B=Q*w-G;K[_]=B*y,K[p]=se*v,K[u]=P,h.push(K.x,K.y,K.z),K[_]=0,K[p]=0,K[u]=b>0?1:-1,c.push(K.x,K.y,K.z),d.push(Q/A),d.push(1-J/O),Y+=1}}for(let J=0;J<O;J++)for(let se=0;se<A;se++){const Q=f+se+U*J,B=f+se+U*(J+1),ee=f+(se+1)+U*(J+1),ce=f+(se+1)+U*J;l.push(Q,B,ce),l.push(B,ee,ce),j+=6}o.addGroup(m,j,M),m+=j,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ot(n){const e={};for(let t=0;t<n.length;t++){const i=Qi(n[t]);for(const s in i)e[s]=i[s]}return e}function au(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xl(n){return n.getRenderTarget()===null?n.outputColorSpace:ot.workingColorSpace}const lu={clone:Qi,merge:Ot};var cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ql extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class sn extends ql{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Di=1;class uu extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Li,Di,e,t);s.layers=this.layers,this.add(s);const r=new sn(Li,Di,e,t);r.layers=this.layers,this.add(r);const a=new sn(Li,Di,e,t);a.layers=this.layers,this.add(a);const o=new sn(Li,Di,e,t);o.layers=this.layers,this.add(o);const l=new sn(Li,Di,e,t);l.layers=this.layers,this.add(l);const h=new sn(Li,Di,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const h of t)this.remove(h);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(d,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Yl extends Zt{constructor(e,t,i,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class du extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Ms("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===mi?Pt:rn),this.texture=new Yl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Yn});r.uniforms.tEquirect.value=t;const a=new D(s,r),o=t.minFilter;return t.minFilter===Es&&(t.minFilter=nn),new uu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Jr=new F,fu=new F,pu=new je;class oi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Jr.subVectors(i,t).cross(fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Jr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||pu.getNormalMatrix(e),s=this.coplanarPoint(Jr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Ps,Qs=new F;class Uo{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],u=s[12],y=s[13],v=s[14],x=s[15];if(i[0].setComponents(l-r,f-h,p-m,x-u).normalize(),i[1].setComponents(l+r,f+h,p+m,x+u).normalize(),i[2].setComponents(l+a,f+c,p+g,x+y).normalize(),i[3].setComponents(l-a,f-c,p-g,x-y).normalize(),i[4].setComponents(l-o,f-d,p-_,x-v).normalize(),t===Pn)i[5].setComponents(l+o,f+d,p+_,x+v).normalize();else if(t===fr)i[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Qs.x=s.normal.x>0?e.max.x:e.min.x,Qs.y=s.normal.y>0?e.max.y:e.min.y,Qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $l(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function mu(n,e){const t=e.isWebGL2,i=new WeakMap;function s(h,c){const d=h.array,f=h.usage,m=d.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,d,f),h.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,c,d){const f=c.array,m=c._updateRange,g=c.updateRanges;if(n.bindBuffer(d,h),m.count===-1&&g.length===0&&n.bufferSubData(d,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){const u=g[_];t?n.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):n.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}c.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){const f=i.get(h);(!f||f.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const d=i.get(h);if(d===void 0)i.set(h,s(h,c));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,c),d.version=h.version}}return{get:a,remove:o,update:l}}class Kn extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,d=e/o,f=t/l,m=[],g=[],_=[],p=[];for(let u=0;u<c;u++){const y=u*f-a;for(let v=0;v<h;v++){const x=v*d-r;g.push(x,-y,0),_.push(0,0,1),p.push(v/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){const v=y+h*u,x=y+h*(u+1),R=y+1+h*(u+1),b=y+1+h*u;m.push(v,x,b),m.push(x,R,b)}this.setIndex(m),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.width,e.height,e.widthSegments,e.heightSegments)}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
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
#endif`,vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yu=`#ifdef USE_AOMAP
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
#endif`,wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eu=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zu=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Gu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hu=`vec3 transformedNormal = objectNormal;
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
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yu=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$u=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,id=`#ifdef USE_GRADIENTMAP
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
}`,sd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ld=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,cd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pd=`PhysicalMaterial material;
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
#endif`,md=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,gd=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,yd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,Ad=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ef=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uf=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`#include <common>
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
}`,wf=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Ef=`#define DISTANCE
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
}`,Tf=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pf=`#include <common>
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
}`,Lf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Df=`#define LAMBERT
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
}`,If=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Uf=`#define MATCAP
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
}`,Nf=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ff=`#define NORMAL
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
}`,Of=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bf=`#define PHONG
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
}`,zf=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gf=`#define STANDARD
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
}`,Hf=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kf=`#define TOON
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
}`,Vf=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Yf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,jf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,We={alphahash_fragment:gu,alphahash_pars_fragment:_u,alphamap_fragment:vu,alphamap_pars_fragment:xu,alphatest_fragment:Mu,alphatest_pars_fragment:Su,aomap_fragment:yu,aomap_pars_fragment:wu,batching_pars_vertex:Eu,batching_vertex:Tu,begin_vertex:bu,beginnormal_vertex:Au,bsdfs:Ru,iridescence_fragment:Cu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Fu,color_pars_vertex:Ou,color_vertex:Bu,common:zu,cube_uv_reflection_fragment:Gu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:ku,displacementmap_vertex:Vu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:qu,colorspace_pars_fragment:Yu,envmap_fragment:$u,envmap_common_pars_fragment:ju,envmap_pars_fragment:Ku,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:cd,envmap_vertex:Ju,fog_vertex:Qu,fog_pars_vertex:ed,fog_fragment:td,fog_pars_fragment:nd,gradientmap_pars_fragment:id,lightmap_fragment:sd,lightmap_pars_fragment:rd,lights_lambert_fragment:od,lights_lambert_pars_fragment:ad,lights_pars_begin:ld,lights_toon_fragment:hd,lights_toon_pars_fragment:ud,lights_phong_fragment:dd,lights_phong_pars_fragment:fd,lights_physical_fragment:pd,lights_physical_pars_fragment:md,lights_fragment_begin:gd,lights_fragment_maps:_d,lights_fragment_end:vd,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:yd,map_fragment:wd,map_pars_fragment:Ed,map_particle_fragment:Td,map_particle_pars_fragment:bd,metalnessmap_fragment:Ad,metalnessmap_pars_fragment:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Pd,morphtarget_pars_vertex:Ld,morphtarget_vertex:Dd,normal_fragment_begin:Id,normal_fragment_maps:Ud,normal_pars_fragment:Nd,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:Gd,clearcoat_pars_fragment:Hd,iridescence_pars_fragment:kd,opaque_fragment:Vd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:$d,roughnessmap_fragment:jd,roughnessmap_pars_fragment:Kd,shadowmap_pars_fragment:Zd,shadowmap_pars_vertex:Jd,shadowmap_vertex:Qd,shadowmask_pars_fragment:ef,skinbase_vertex:tf,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:of,specularmap_pars_fragment:af,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:_f,backgroundCube_vert:vf,backgroundCube_frag:xf,cube_vert:Mf,cube_frag:Sf,depth_vert:yf,depth_frag:wf,distanceRGBA_vert:Ef,distanceRGBA_frag:Tf,equirect_vert:bf,equirect_frag:Af,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:Pf,meshbasic_frag:Lf,meshlambert_vert:Df,meshlambert_frag:If,meshmatcap_vert:Uf,meshmatcap_frag:Nf,meshnormal_vert:Ff,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:zf,meshphysical_vert:Gf,meshphysical_frag:Hf,meshtoon_vert:kf,meshtoon_frag:Vf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:Yf,sprite_vert:$f,sprite_frag:jf},le={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},xn={basic:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ot([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ot([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ot([le.points,le.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ot([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ot([le.common,le.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ot([le.sprite,le.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ot([le.common,le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ot([le.lights,le.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};xn.physical={uniforms:Ot([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const er={r:0,b:0,g:0};function Kf(n,e,t,i,s,r,a){const o=new Ue(0);let l=r===!0?0:1,h,c,d=null,f=0,m=null;function g(p,u){let y=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?t:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),y=!0);const x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===xr)?(c===void 0&&(c=new D(new Je(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Qi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=ot.getTransfer(v.colorSpace)!==ht,(d!==v||f!==v.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new D(new Kn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Qi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=ot.getTransfer(v.colorSpace)!==ht,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function _(p,u){p.getRGB(er,Xl(n)),i.buffers.color.setClear(er.r,er.g,er.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(p,u=1){o.set(p),l=u,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:g}}function Zf(n,e,t,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null);let h=l,c=!1;function d(P,U,I,Y,j){let K=!1;if(a){const J=_(Y,I,U);h!==J&&(h=J,m(h.object)),K=u(P,Y,I,j),K&&y(P,Y,I,j)}else{const J=U.wireframe===!0;(h.geometry!==Y.id||h.program!==I.id||h.wireframe!==J)&&(h.geometry=Y.id,h.program=I.id,h.wireframe=J,K=!0)}j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(K||c)&&(c=!1,O(P,U,I,Y),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,U,I){const Y=I.wireframe===!0;let j=o[P.id];j===void 0&&(j={},o[P.id]=j);let K=j[U.id];K===void 0&&(K={},j[U.id]=K);let J=K[Y];return J===void 0&&(J=p(f()),K[Y]=J),J}function p(P){const U=[],I=[],Y=[];for(let j=0;j<s;j++)U[j]=0,I[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:Y,object:P,attributes:{},index:null}}function u(P,U,I,Y){const j=h.attributes,K=U.attributes;let J=0;const se=I.getAttributes();for(const Q in se)if(se[Q].location>=0){const ee=j[Q];let ce=K[Q];if(ce===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(ce=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(ce=P.instanceColor)),ee===void 0||ee.attribute!==ce||ce&&ee.data!==ce.data)return!0;J++}return h.attributesNum!==J||h.index!==Y}function y(P,U,I,Y){const j={},K=U.attributes;let J=0;const se=I.getAttributes();for(const Q in se)if(se[Q].location>=0){let ee=K[Q];ee===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));const ce={};ce.attribute=ee,ee&&ee.data&&(ce.data=ee.data),j[Q]=ce,J++}h.attributes=j,h.attributesNum=J,h.index=Y}function v(){const P=h.newAttributes;for(let U=0,I=P.length;U<I;U++)P[U]=0}function x(P){R(P,0)}function R(P,U){const I=h.newAttributes,Y=h.enabledAttributes,j=h.attributeDivisors;I[P]=1,Y[P]===0&&(n.enableVertexAttribArray(P),Y[P]=1),j[P]!==U&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,U),j[P]=U)}function b(){const P=h.newAttributes,U=h.enabledAttributes;for(let I=0,Y=U.length;I<Y;I++)U[I]!==P[I]&&(n.disableVertexAttribArray(I),U[I]=0)}function A(P,U,I,Y,j,K,J){J===!0?n.vertexAttribIPointer(P,U,I,j,K):n.vertexAttribPointer(P,U,I,Y,j,K)}function O(P,U,I,Y){if(i.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();const j=Y.attributes,K=I.getAttributes(),J=U.defaultAttributeValues;for(const se in K){const Q=K[se];if(Q.location>=0){let B=j[se];if(B===void 0&&(se==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),se==="instanceColor"&&P.instanceColor&&(B=P.instanceColor)),B!==void 0){const ee=B.normalized,ce=B.itemSize,ge=t.get(B);if(ge===void 0)continue;const fe=ge.buffer,Re=ge.type,Pe=ge.bytesPerElement,Te=i.isWebGL2===!0&&(Re===n.INT||Re===n.UNSIGNED_INT||B.gpuType===Rl);if(B.isInterleavedBufferAttribute){const Ye=B.data,H=Ye.stride,ut=B.offset;if(Ye.isInstancedInterleavedBuffer){for(let ye=0;ye<Q.locationSize;ye++)R(Q.location+ye,Ye.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let ye=0;ye<Q.locationSize;ye++)x(Q.location+ye);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let ye=0;ye<Q.locationSize;ye++)A(Q.location+ye,ce/Q.locationSize,Re,ee,H*Pe,(ut+ce/Q.locationSize*ye)*Pe,Te)}else{if(B.isInstancedBufferAttribute){for(let Ye=0;Ye<Q.locationSize;Ye++)R(Q.location+Ye,B.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Ye=0;Ye<Q.locationSize;Ye++)x(Q.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Ye=0;Ye<Q.locationSize;Ye++)A(Q.location+Ye,ce/Q.locationSize,Re,ee,ce*Pe,ce/Q.locationSize*Ye*Pe,Te)}}else if(J!==void 0){const ee=J[se];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(Q.location,ee);break;case 3:n.vertexAttrib3fv(Q.location,ee);break;case 4:n.vertexAttrib4fv(Q.location,ee);break;default:n.vertexAttrib1fv(Q.location,ee)}}}}b()}function M(){G();for(const P in o){const U=o[P];for(const I in U){const Y=U[I];for(const j in Y)g(Y[j].object),delete Y[j];delete U[I]}delete o[P]}}function w(P){if(o[P.id]===void 0)return;const U=o[P.id];for(const I in U){const Y=U[I];for(const j in Y)g(Y[j].object),delete Y[j];delete U[I]}delete o[P.id]}function z(P){for(const U in o){const I=o[U];if(I[P.id]===void 0)continue;const Y=I[P.id];for(const j in Y)g(Y[j].object),delete Y[j];delete I[P.id]}}function G(){q(),c=!0,h!==l&&(h=l,m(h.object))}function q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:q,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:z,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function Jf(n,e,t,i){const s=i.isWebGL2;let r;function a(c){r=c}function o(c,d){n.drawArrays(r,c,d),t.update(d,r,1)}function l(c,d,f){if(f===0)return;let m,g;if(s)m=n,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,c,d,f),t.update(d,r,f)}function h(c,d,f){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(c[g],d[g]);else{m.multiDrawArraysWEBGL(r,c,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Qf(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=t.precision!==void 0?t.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const h=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,x=a||e.has("OES_texture_float"),R=v&&x,b=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:R,maxSamples:b}}function ep(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new oi,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=c(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?c(null):h();else{const y=r?0:i,v=y*4;let x=u.clippingState||null;l.value=x,x=c(g,f,v,m);for(let R=0;R!==v;++R)x[R]=t[R];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,f,m,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const u=m+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,x=m;v!==_;++v,x+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function tp(n){let e=new WeakMap;function t(a,o){return o===fo?a.mapping=Ki:o===po&&(a.mapping=Zi),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===fo||o===po)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new du(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class jl extends ql{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Bi=4,qa=[.125,.215,.35,.446,.526,.582],ci=20,Qr=new jl,Ya=new Ue;let eo=null,to=0,no=0;const ai=(1+Math.sqrt(5))/2,Ii=1/ai,$a=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,ai,Ii),new F(0,ai,-Ii),new F(Ii,0,ai),new F(-Ii,0,ai),new F(ai,Ii,0),new F(-ai,Ii,0)];class ja{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eo,to,no),e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Ts,format:mn,colorSpace:Ln,depthBuffer:!1},s=Ka(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ka(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=np(r)),this._blurMaterial=ip(r,e,t)}return s}_compileMaterial(e){const t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Qr)}_sceneToCubeUV(e,t,i,s){const o=new sn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(Ya),c.toneMapping=$n,c.autoClear=!1;const m=new xt({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new D(new Je,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(Ya),_=!0);for(let u=0;u<6;u++){const y=u%3;y===0?(o.up.set(0,l[u],0),o.lookAt(h[u],0,0)):y===1?(o.up.set(0,0,l[u]),o.lookAt(0,h[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,h[u]));const v=this._cubeSize;tr(s,y*v,u>2?v:0,v,v),c.setRenderTarget(s),_&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ki||e.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Za());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new D(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;tr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Qr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$a[(s-1)%$a.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new D(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ci-1),_=r/g,p=isFinite(r)?1+Math.floor(c*_):ci;p>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ci}`);const u=[];let y=0;for(let A=0;A<ci;++A){const O=A/_,M=Math.exp(-O*O/2);u.push(M),A===0?y+=M:A<p&&(y+=2*M)}for(let A=0;A<u.length;A++)u[A]=u[A]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const x=this._sizeLods[s],R=3*x*(s>v-Bi?s-v+Bi:0),b=4*(this._cubeSize-x);tr(t,R,b,3*x,2*x),l.setRenderTarget(t),l.render(d,Qr)}}function np(n){const e=[],t=[],i=[];let s=n;const r=n-Bi+1+qa.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Bi?l=qa[a-n+Bi-1]:a===0&&(l=0),i.push(l);const h=1/(o-2),c=-h,d=1+h,f=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,g=6,_=3,p=2,u=1,y=new Float32Array(_*g*m),v=new Float32Array(p*g*m),x=new Float32Array(u*g*m);for(let b=0;b<m;b++){const A=b%3*2/3-1,O=b>2?0:-1,M=[A,O,0,A+2/3,O,0,A+2/3,O+1,0,A,O,0,A+2/3,O+1,0,A,O+1,0];y.set(M,_*g*b),v.set(f,p*g*b);const w=[b,b,b,b,b,b];x.set(w,u*g*b)}const R=new Wt;R.setAttribute("position",new an(y,_)),R.setAttribute("uv",new an(v,p)),R.setAttribute("faceIndex",new an(x,u)),e.push(R),s>Bi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ka(n,e,t){const i=new gi(n,e,t);return i.texture.mapping=xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ip(n,e,t){const i=new Float32Array(ci),s=new F(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:No(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Za(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ja(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function No(){return`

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
	`}function sp(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,h=l===fo||l===po,c=l===Ki||l===Zi;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new ja(n)),d=h?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{const d=o.image;if(h&&d&&d.height>0||c&&d&&s(d)){t===null&&(t=new ja(n));const f=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function rp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function op(n,e,t,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const _=m[g];for(let p=0,u=_.length;p<u;p++)e.update(_[p],n.ARRAY_BUFFER)}}function h(d){const f=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let v=0,x=y.length;v<x;v+=3){const R=y[v+0],b=y[v+1],A=y[v+2];f.push(R,b,b,A,A,R)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const R=v+0,b=v+1,A=v+2;f.push(R,b,b,A,A,R)}}else return;const p=new(Ol(f)?Wl:Vl)(f,1);p.version=_;const u=r.get(d);u&&e.remove(u),r.set(d,p)}function c(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function ap(n,e,t,i){const s=i.isWebGL2;let r;function a(m){r=m}let o,l;function h(m){o=m.type,l=m.bytesPerElement}function c(m,g){n.drawElements(r,g,o,m*l),t.update(g,r,1)}function d(m,g,_){if(_===0)return;let p,u;if(s)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,g,o,m*l,_),t.update(g,r,_)}function f(m,g,_){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/l,g[u]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,_);let u=0;for(let y=0;y<_;y++)u+=g[y];t.update(u,r,1)}}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=d,this.renderMultiDraw=f}function lp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function cp(n,e){return n[0]-e[0]}function hp(n,e){return Math.abs(e[1])-Math.abs(n[1])}function up(n,e,t){const i={},s=new Float32Array(8),r=new WeakMap,a=new wt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,d){const f=h.morphTargetInfluences;if(e.isWebGL2===!0){const g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=g!==void 0?g.length:0;let p=r.get(c);if(p===void 0||p.count!==_){let U=function(){q.dispose(),r.delete(c),c.removeEventListener("dispose",U)};var m=U;p!==void 0&&p.texture.dispose();const v=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],A=c.morphAttributes.normal||[],O=c.morphAttributes.color||[];let M=0;v===!0&&(M=1),x===!0&&(M=2),R===!0&&(M=3);let w=c.attributes.position.count*M,z=1;w>e.maxTextureSize&&(z=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const G=new Float32Array(w*z*4*_),q=new Gl(G,w,z,_);q.type=Vn,q.needsUpdate=!0;const P=M*4;for(let I=0;I<_;I++){const Y=b[I],j=A[I],K=O[I],J=w*z*4*I;for(let se=0;se<Y.count;se++){const Q=se*P;v===!0&&(a.fromBufferAttribute(Y,se),G[J+Q+0]=a.x,G[J+Q+1]=a.y,G[J+Q+2]=a.z,G[J+Q+3]=0),x===!0&&(a.fromBufferAttribute(j,se),G[J+Q+4]=a.x,G[J+Q+5]=a.y,G[J+Q+6]=a.z,G[J+Q+7]=0),R===!0&&(a.fromBufferAttribute(K,se),G[J+Q+8]=a.x,G[J+Q+9]=a.y,G[J+Q+10]=a.z,G[J+Q+11]=K.itemSize===4?a.w:1)}}p={count:_,texture:q,size:new Ke(w,z)},r.set(c,p),c.addEventListener("dispose",U)}let u=0;for(let v=0;v<f.length;v++)u+=f[v];const y=c.morphTargetsRelative?1:1-u;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}else{const g=f===void 0?0:f.length;let _=i[c.id];if(_===void 0||_.length!==g){_=[];for(let x=0;x<g;x++)_[x]=[x,0];i[c.id]=_}for(let x=0;x<g;x++){const R=_[x];R[0]=x,R[1]=f[x]}_.sort(hp);for(let x=0;x<8;x++)x<g&&_[x][1]?(o[x][0]=_[x][0],o[x][1]=_[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(cp);const p=c.morphAttributes.position,u=c.morphAttributes.normal;let y=0;for(let x=0;x<8;x++){const R=o[x],b=R[0],A=R[1];b!==Number.MAX_SAFE_INTEGER&&A?(p&&c.getAttribute("morphTarget"+x)!==p[b]&&c.setAttribute("morphTarget"+x,p[b]),u&&c.getAttribute("morphNormal"+x)!==u[b]&&c.setAttribute("morphNormal"+x,u[b]),s[x]=A,y+=A):(p&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),u&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),s[x]=0)}const v=c.morphTargetsRelative?1:1-y;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function dp(n,e,t,i){let s=new WeakMap;function r(l){const h=i.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}class Kl extends Zt{constructor(e,t,i,s,r,a,o,l,h,c){if(c=c!==void 0?c:pi,c!==pi&&c!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===pi&&(i=kn),i===void 0&&c===Ji&&(i=fi),super(null,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Zl=new Zt,Jl=new Kl(1,1);Jl.compareFunction=Fl;const Ql=new Gl,ec=new $h,tc=new Yl,Qa=[],el=[],tl=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function ss(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Qa[s];if(r===void 0&&(r=new Float32Array(s),Qa[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yr(n,e){let t=el[e];t===void 0&&(t=new Int32Array(e),el[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function mp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function gp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function _p(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Tt(t,i))return;il.set(i),n.uniformMatrix2fv(this.addr,!1,il),bt(t,i)}}function vp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Tt(t,i))return;nl.set(i),n.uniformMatrix3fv(this.addr,!1,nl),bt(t,i)}}function xp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Tt(t,i))return;tl.set(i),n.uniformMatrix4fv(this.addr,!1,tl),bt(t,i)}}function Mp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function yp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function wp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function Ep(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function bp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function Ap(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function Rp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Jl:Zl;t.setTexture2D(e||r,s)}function Cp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ec,s)}function Pp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||tc,s)}function Lp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ql,s)}function Dp(n){switch(n){case 5126:return fp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return _p;case 35675:return vp;case 35676:return xp;case 5124:case 35670:return Mp;case 35667:case 35671:return Sp;case 35668:case 35672:return yp;case 35669:case 35673:return wp;case 5125:return Ep;case 36294:return Tp;case 36295:return bp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Lp}}function Ip(n,e){n.uniform1fv(this.addr,e)}function Up(n,e){const t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function Np(n,e){const t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function Fp(n,e){const t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function Op(n,e){const t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bp(n,e){const t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zp(n,e){const t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Gp(n,e){n.uniform1iv(this.addr,e)}function Hp(n,e){n.uniform2iv(this.addr,e)}function kp(n,e){n.uniform3iv(this.addr,e)}function Vp(n,e){n.uniform4iv(this.addr,e)}function Wp(n,e){n.uniform1uiv(this.addr,e)}function Xp(n,e){n.uniform2uiv(this.addr,e)}function qp(n,e){n.uniform3uiv(this.addr,e)}function Yp(n,e){n.uniform4uiv(this.addr,e)}function $p(n,e,t){const i=this.cache,s=e.length,r=yr(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zl,r[a])}function jp(n,e,t){const i=this.cache,s=e.length,r=yr(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ec,r[a])}function Kp(n,e,t){const i=this.cache,s=e.length,r=yr(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||tc,r[a])}function Zp(n,e,t){const i=this.cache,s=e.length,r=yr(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ql,r[a])}function Jp(n){switch(n){case 5126:return Ip;case 35664:return Up;case 35665:return Np;case 35666:return Fp;case 35674:return Op;case 35675:return Bp;case 35676:return zp;case 5124:case 35670:return Gp;case 35667:case 35671:return Hp;case 35668:case 35672:return kp;case 35669:case 35673:return Vp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Zp}}class Qp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dp(t.type)}}class em{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jp(t.type)}}class tm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const io=/(\w+)(\])?(\[|\.)?/g;function sl(n,e){n.seq.push(e),n.map[e.id]=e}function nm(n,e,t){const i=n.name,s=i.length;for(io.lastIndex=0;;){const r=io.exec(i),a=io.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){sl(t,h===void 0?new Qp(o,n,e):new em(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new tm(o),sl(t,d)),t=d}}}class sr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);nm(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function rl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const im=37297;let sm=0;function rm(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function om(n){const e=ot.getPrimaries(ot.workingColorSpace),t=ot.getPrimaries(n);let i;switch(e===t?i="":e===dr&&t===ur?i="LinearDisplayP3ToLinearSRGB":e===ur&&t===dr&&(i="LinearSRGBToLinearDisplayP3"),n){case Ln:case Mr:return[i,"LinearTransferOETF"];case Pt:case Do:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ol(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+rm(n.getShaderSource(e),a)}else return s}function am(n,e){const t=om(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function lm(n,e){let t;switch(e){case rh:t="Linear";break;case oh:t="Reinhard";break;case ah:t="OptimizedCineon";break;case bl:t="ACESFilmic";break;case ch:t="AgX";break;case lh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function cm(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zi).join(`
`)}function hm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zi).join(`
`)}function um(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zi(n){return n!==""}function al(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ll(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(n){return n.replace(fm,mm)}const pm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function mm(n,e){let t=We[e];if(t===void 0){const i=pm.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xo(t)}const gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(n){return n.replace(gm,_m)}function _m(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===El?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function xm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ki:case Zi:e="ENVMAP_TYPE_CUBE";break;case xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Zi:e="ENVMAP_MODE_REFRACTION";break}return e}function Sm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Co:e="ENVMAP_BLENDING_MULTIPLY";break;case ih:e="ENVMAP_BLENDING_MIX";break;case sh:e="ENVMAP_BLENDING_ADD";break}return e}function ym(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function wm(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=vm(t),h=xm(t),c=Mm(t),d=Sm(t),f=ym(t),m=t.isWebGL2?"":cm(t),g=hm(t),_=um(r),p=s.createProgram();let u,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(zi).join(`
`),u.length>0&&(u+=`
`),y=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(zi).join(`
`),y.length>0&&(y+=`
`)):(u=[hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),y=[m,hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?We.tonemapping_pars_fragment:"",t.toneMapping!==$n?lm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,am("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zi).join(`
`)),a=xo(a),a=al(a,t),a=ll(a,t),o=xo(o),o=al(o,t),o=ll(o,t),a=cl(a),o=cl(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Ra?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ra?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const x=v+u+a,R=v+y+o,b=rl(s,s.VERTEX_SHADER,x),A=rl(s,s.FRAGMENT_SHADER,R);s.attachShader(p,b),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function O(G){if(n.debug.checkShaderErrors){const q=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(b).trim(),U=s.getShaderInfoLog(A).trim();let I=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,A);else{const j=ol(s,b,"vertex"),K=ol(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+j+`
`+K)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(P===""||U==="")&&(Y=!1);Y&&(G.diagnostics={runnable:I,programLog:q,vertexShader:{log:P,prefix:u},fragmentShader:{log:U,prefix:y}})}s.deleteShader(b),s.deleteShader(A),M=new sr(s,p),w=dm(s,p)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(p,im)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sm++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}let Em=0;class Tm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bm(e),t.set(e,i)),i}}class bm{constructor(e){this.id=Em++,this.code=e,this.usedTimes=0}}function Am(n,e,t,i,s,r,a){const o=new Hl,l=new Tm,h=[],c=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,w,z,G,q){const P=G.fog,U=q.geometry,I=M.isMeshStandardMaterial?G.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||I),j=Y&&Y.mapping===xr?Y.image.height:null,K=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=J!==void 0?J.length:0;let Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let B,ee,ce,ge;if(K){const St=xn[K];B=St.vertexShader,ee=St.fragmentShader}else B=M.vertexShader,ee=M.fragmentShader,l.update(M),ce=l.getVertexShaderID(M),ge=l.getFragmentShaderID(M);const fe=n.getRenderTarget(),Re=q.isInstancedMesh===!0,Pe=q.isBatchedMesh===!0,Te=!!M.map,Ye=!!M.matcap,H=!!Y,ut=!!M.aoMap,ye=!!M.lightMap,Ce=!!M.bumpMap,_e=!!M.normalMap,rt=!!M.displacementMap,Ne=!!M.emissiveMap,T=!!M.metalnessMap,S=!!M.roughnessMap,k=M.anisotropy>0,$=M.clearcoat>0,Z=M.iridescence>0,ie=M.sheen>0,Se=M.transmission>0,ue=k&&!!M.anisotropyMap,pe=$&&!!M.clearcoatMap,be=$&&!!M.clearcoatNormalMap,Be=$&&!!M.clearcoatRoughnessMap,re=Z&&!!M.iridescenceMap,nt=Z&&!!M.iridescenceThicknessMap,Ve=ie&&!!M.sheenColorMap,De=ie&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,me=!!M.specularColorMap,ze=!!M.specularIntensityMap,tt=Se&&!!M.transmissionMap,ct=Se&&!!M.thicknessMap,Ge=!!M.gradientMap,te=!!M.alphaMap,C=M.alphaTest>0,oe=!!M.alphaHash,ae=!!M.extensions,xe=!!U.attributes.uv1,Me=!!U.attributes.uv2,et=!!U.attributes.uv3;let Qe=$n;return M.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Qe=n.toneMapping),{isWebGL2:c,shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:B,fragmentShader:ee,defines:M.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Pe,instancing:Re,instancingColor:Re&&q.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Ln,map:Te,matcap:Ye,envMap:H,envMapMode:H&&Y.mapping,envMapCubeUVHeight:j,aoMap:ut,lightMap:ye,bumpMap:Ce,normalMap:_e,displacementMap:f&&rt,emissiveMap:Ne,normalMapObjectSpace:_e&&M.normalMapType===Sh,normalMapTangentSpace:_e&&M.normalMapType===Lo,metalnessMap:T,roughnessMap:S,anisotropy:k,anisotropyMap:ue,clearcoat:$,clearcoatMap:pe,clearcoatNormalMap:be,clearcoatRoughnessMap:Be,iridescence:Z,iridescenceMap:re,iridescenceThicknessMap:nt,sheen:ie,sheenColorMap:Ve,sheenRoughnessMap:De,specularMap:Ee,specularColorMap:me,specularIntensityMap:ze,transmission:Se,transmissionMap:tt,thicknessMap:ct,gradientMap:Ge,opaque:M.transparent===!1&&M.blending===Yi,alphaMap:te,alphaTest:C,alphaHash:oe,combine:M.combine,mapUv:Te&&_(M.map.channel),aoMapUv:ut&&_(M.aoMap.channel),lightMapUv:ye&&_(M.lightMap.channel),bumpMapUv:Ce&&_(M.bumpMap.channel),normalMapUv:_e&&_(M.normalMap.channel),displacementMapUv:rt&&_(M.displacementMap.channel),emissiveMapUv:Ne&&_(M.emissiveMap.channel),metalnessMapUv:T&&_(M.metalnessMap.channel),roughnessMapUv:S&&_(M.roughnessMap.channel),anisotropyMapUv:ue&&_(M.anisotropyMap.channel),clearcoatMapUv:pe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&_(M.sheenRoughnessMap.channel),specularMapUv:Ee&&_(M.specularMap.channel),specularColorMapUv:me&&_(M.specularColorMap.channel),specularIntensityMapUv:ze&&_(M.specularIntensityMap.channel),transmissionMapUv:tt&&_(M.transmissionMap.channel),thicknessMapUv:ct&&_(M.thicknessMap.channel),alphaMapUv:te&&_(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||k),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:xe,vertexUv2s:Me,vertexUv3s:et,pointsUvs:q.isPoints===!0&&!!U.attributes.uv&&(Te||te),fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:q.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Q,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Te&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yt,flipSided:M.side===Ht,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ae&&M.extensions.derivatives===!0,extensionFragDepth:ae&&M.extensions.fragDepth===!0,extensionDrawBuffers:ae&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ae&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ae&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const z in M.defines)w.push(z),w.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(y(w,M),v(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function x(M){const w=g[M.type];let z;if(w){const G=xn[w];z=lu.clone(G.uniforms)}else z=M.uniforms;return z}function R(M,w){let z;for(let G=0,q=h.length;G<q;G++){const P=h[G];if(P.cacheKey===w){z=P,++z.usedTimes;break}}return z===void 0&&(z=new wm(n,w,M,r),h.push(z)),z}function b(M){if(--M.usedTimes===0){const w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:x,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:O}}function Rm(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Cm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ul(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dl(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,m,g,_,p){let u=n[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=p),e++,u}function o(d,f,m,g,_,p){const u=a(d,f,m,g,_,p);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,g,_,p){const u=a(d,f,m,g,_,p);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function h(d,f){t.length>1&&t.sort(d||Cm),i.length>1&&i.sort(f||ul),s.length>1&&s.sort(f||ul)}function c(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Pm(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new dl,n.set(i,[a])):s>=r.length?(a=new dl,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ue};break;case"SpotLight":t={position:new F,direction:new F,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Dm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Im=0;function Um(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Nm(n,e){const t=new Lm,i=Dm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new F);const r=new F,a=new _t,o=new _t;function l(c,d){let f=0,m=0,g=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let _=0,p=0,u=0,y=0,v=0,x=0,R=0,b=0,A=0,O=0,M=0;c.sort(Um);const w=d===!0?Math.PI:1;for(let G=0,q=c.length;G<q;G++){const P=c[G],U=P.color,I=P.intensity,Y=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=U.r*I*w,m+=U.g*I*w,g+=U.b*I*w;else if(P.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(P.sh.coefficients[K],I);M++}else if(P.isDirectionalLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity*w),P.castShadow){const J=P.shadow,se=i.get(P);se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,s.directionalShadow[_]=se,s.directionalShadowMap[_]=j,s.directionalShadowMatrix[_]=P.shadow.matrix,x++}s.directional[_]=K,_++}else if(P.isSpotLight){const K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(U).multiplyScalar(I*w),K.distance=Y,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,s.spot[u]=K;const J=P.shadow;if(P.map&&(s.spotLightMap[A]=P.map,A++,J.updateMatrices(P),P.castShadow&&O++),s.spotLightMatrix[u]=J.matrix,P.castShadow){const se=i.get(P);se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,s.spotShadow[u]=se,s.spotShadowMap[u]=j,b++}u++}else if(P.isRectAreaLight){const K=t.get(P);K.color.copy(U).multiplyScalar(I),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=K,y++}else if(P.isPointLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity*w),K.distance=P.distance,K.decay=P.decay,P.castShadow){const J=P.shadow,se=i.get(P);se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,s.pointShadow[p]=se,s.pointShadowMap[p]=j,s.pointShadowMatrix[p]=P.shadow.matrix,R++}s.point[p]=K,p++}else if(P.isHemisphereLight){const K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(I*w),K.groundColor.copy(P.groundColor).multiplyScalar(I*w),s.hemi[v]=K,v++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=le.LTC_FLOAT_1,s.rectAreaLTC2=le.LTC_FLOAT_2):(s.rectAreaLTC1=le.LTC_HALF_1,s.rectAreaLTC2=le.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=le.LTC_FLOAT_1,s.rectAreaLTC2=le.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=le.LTC_HALF_1,s.rectAreaLTC2=le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;const z=s.hash;(z.directionalLength!==_||z.pointLength!==p||z.spotLength!==u||z.rectAreaLength!==y||z.hemiLength!==v||z.numDirectionalShadows!==x||z.numPointShadows!==R||z.numSpotShadows!==b||z.numSpotMaps!==A||z.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=y,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=b+A-O,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=M,z.directionalLength=_,z.pointLength=p,z.spotLength=u,z.rectAreaLength=y,z.hemiLength=v,z.numDirectionalShadows=x,z.numPointShadows=R,z.numSpotShadows=b,z.numSpotMaps=A,z.numLightProbes=M,s.version=Im++)}function h(c,d){let f=0,m=0,g=0,_=0,p=0;const u=d.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){const x=c[y];if(x.isDirectionalLight){const R=s.directional[f];R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(u),f++}else if(x.isSpotLight){const R=s.spot[g];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(u),R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(u),g++}else if(x.isRectAreaLight){const R=s.rectArea[_];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(u),o.identity(),a.copy(x.matrixWorld),a.premultiply(u),o.extractRotation(a),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const R=s.point[m];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(u),m++}else if(x.isHemisphereLight){const R=s.hemi[p];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(u),p++}}}return{setup:l,setupView:h,state:s}}function fl(n,e){const t=new Nm(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){t.setup(i,d)}function h(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Fm(n,e){let t=new WeakMap;function i(r,a=0){const o=t.get(r);let l;return o===void 0?(l=new fl(n,e),t.set(r,[l])):a>=o.length?(l=new fl(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}class Om extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bm extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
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
}`;function Hm(n,e,t){let i=new Uo;const s=new Ke,r=new Ke,a=new wt,o=new Om({depthPacking:Mh}),l=new Bm,h={},c=t.maxTextureSize,d={[Jn]:Ht,[Ht]:Jn,[yt]:yt},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:zm,fragmentShader:Gm}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Wt;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new D(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let u=this.type;this.render=function(b,A,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const M=n.getRenderTarget(),w=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Yn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const q=u!==Rn&&this.type===Rn,P=u===Rn&&this.type!==Rn;for(let U=0,I=b.length;U<I;U++){const Y=b[U],j=Y.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const K=j.getFrameExtents();if(s.multiply(K),r.copy(j.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/K.x),s.x=r.x*K.x,j.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/K.y),s.y=r.y*K.y,j.mapSize.y=r.y)),j.map===null||q===!0||P===!0){const se=this.type!==Rn?{minFilter:zt,magFilter:zt}:{};j.map!==null&&j.map.dispose(),j.map=new gi(s.x,s.y,se),j.map.texture.name=Y.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const J=j.getViewportCount();for(let se=0;se<J;se++){const Q=j.getViewport(se);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),G.viewport(a),j.updateMatrices(Y,se),i=j.getFrustum(),x(A,O,j.camera,Y,this.type)}j.isPointLightShadow!==!0&&this.type===Rn&&y(j,O),j.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(M,w,z)};function y(b,A){const O=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gi(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,O,f,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,O,m,_,null)}function v(b,A,O,M){let w=null;const z=O.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)w=z;else if(w=O.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=w.uuid,q=A.uuid;let P=h[G];P===void 0&&(P={},h[G]=P);let U=P[q];U===void 0&&(U=w.clone(),P[q]=U,A.addEventListener("dispose",R)),w=U}if(w.visible=A.visible,w.wireframe=A.wireframe,M===Rn?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:d[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const G=n.properties.get(w);G.light=O}return w}function x(b,A,O,M,w){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Rn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld);const q=e.update(b),P=b.material;if(Array.isArray(P)){const U=q.groups;for(let I=0,Y=U.length;I<Y;I++){const j=U[I],K=P[j.materialIndex];if(K&&K.visible){const J=v(b,K,M,w);b.onBeforeShadow(n,b,A,O,q,J,j),n.renderBufferDirect(O,null,q,J,b,j),b.onAfterShadow(n,b,A,O,q,J,j)}}}else if(P.visible){const U=v(b,P,M,w);b.onBeforeShadow(n,b,A,O,q,U,null),n.renderBufferDirect(O,null,q,U,b,null),b.onAfterShadow(n,b,A,O,q,U,null)}}const G=b.children;for(let q=0,P=G.length;q<P;q++)x(G[q],A,O,M,w)}function R(b){b.target.removeEventListener("dispose",R);for(const O in h){const M=h[O],w=b.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function km(n,e,t){const i=t.isWebGL2;function s(){let C=!1;const oe=new wt;let ae=null;const xe=new wt(0,0,0,0);return{setMask:function(Me){ae!==Me&&!C&&(n.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){C=Me},setClear:function(Me,et,Qe,pt,St){St===!0&&(Me*=pt,et*=pt,Qe*=pt),oe.set(Me,et,Qe,pt),xe.equals(oe)===!1&&(n.clearColor(Me,et,Qe,pt),xe.copy(oe))},reset:function(){C=!1,ae=null,xe.set(-1,0,0,0)}}}function r(){let C=!1,oe=null,ae=null,xe=null;return{setTest:function(Me){Me?Pe(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(Me){oe!==Me&&!C&&(n.depthMask(Me),oe=Me)},setFunc:function(Me){if(ae!==Me){switch(Me){case Kc:n.depthFunc(n.NEVER);break;case Zc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case eh:n.depthFunc(n.GEQUAL);break;case th:n.depthFunc(n.GREATER);break;case nh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=Me}},setLocked:function(Me){C=Me},setClear:function(Me){xe!==Me&&(n.clearDepth(Me),xe=Me)},reset:function(){C=!1,oe=null,ae=null,xe=null}}}function a(){let C=!1,oe=null,ae=null,xe=null,Me=null,et=null,Qe=null,pt=null,St=null;return{setTest:function(st){C||(st?Pe(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(st){oe!==st&&!C&&(n.stencilMask(st),oe=st)},setFunc:function(st,At,gn){(ae!==st||xe!==At||Me!==gn)&&(n.stencilFunc(st,At,gn),ae=st,xe=At,Me=gn)},setOp:function(st,At,gn){(et!==st||Qe!==At||pt!==gn)&&(n.stencilOp(st,At,gn),et=st,Qe=At,pt=gn)},setLocked:function(st){C=st},setClear:function(st){St!==st&&(n.clearStencil(st),St=st)},reset:function(){C=!1,oe=null,ae=null,xe=null,Me=null,et=null,Qe=null,pt=null,St=null}}}const o=new s,l=new r,h=new a,c=new WeakMap,d=new WeakMap;let f={},m={},g=new WeakMap,_=[],p=null,u=!1,y=null,v=null,x=null,R=null,b=null,A=null,O=null,M=new Ue(0,0,0),w=0,z=!1,G=null,q=null,P=null,U=null,I=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,K=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=K>=1):J.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=K>=2);let se=null,Q={};const B=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ce=new wt().fromArray(B),ge=new wt().fromArray(ee);function fe(C,oe,ae,xe){const Me=new Uint8Array(4),et=n.createTexture();n.bindTexture(C,et),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<ae;Qe++)i&&(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)?n.texImage3D(oe,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(oe+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return et}const Re={};Re[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Re[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Pe(n.DEPTH_TEST),l.setFunc(cr),Ne(!1),T(jo),Pe(n.CULL_FACE),_e(Yn);function Pe(C){f[C]!==!0&&(n.enable(C),f[C]=!0)}function Te(C){f[C]!==!1&&(n.disable(C),f[C]=!1)}function Ye(C,oe){return m[C]!==oe?(n.bindFramebuffer(C,oe),m[C]=oe,i&&(C===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=oe),C===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=oe)),!0):!1}function H(C,oe){let ae=_,xe=!1;if(C)if(ae=g.get(oe),ae===void 0&&(ae=[],g.set(oe,ae)),C.isWebGLMultipleRenderTargets){const Me=C.texture;if(ae.length!==Me.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Qe=Me.length;et<Qe;et++)ae[et]=n.COLOR_ATTACHMENT0+et;ae.length=Me.length,xe=!0}}else ae[0]!==n.COLOR_ATTACHMENT0&&(ae[0]=n.COLOR_ATTACHMENT0,xe=!0);else ae[0]!==n.BACK&&(ae[0]=n.BACK,xe=!0);xe&&(t.isWebGL2?n.drawBuffers(ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ae))}function ut(C){return p!==C?(n.useProgram(C),p=C,!0):!1}const ye={[li]:n.FUNC_ADD,[Nc]:n.FUNC_SUBTRACT,[Fc]:n.FUNC_REVERSE_SUBTRACT};if(i)ye[Jo]=n.MIN,ye[Qo]=n.MAX;else{const C=e.get("EXT_blend_minmax");C!==null&&(ye[Jo]=C.MIN_EXT,ye[Qo]=C.MAX_EXT)}const Ce={[Oc]:n.ZERO,[Bc]:n.ONE,[zc]:n.SRC_COLOR,[ho]:n.SRC_ALPHA,[Xc]:n.SRC_ALPHA_SATURATE,[Vc]:n.DST_COLOR,[Hc]:n.DST_ALPHA,[Gc]:n.ONE_MINUS_SRC_COLOR,[uo]:n.ONE_MINUS_SRC_ALPHA,[Wc]:n.ONE_MINUS_DST_COLOR,[kc]:n.ONE_MINUS_DST_ALPHA,[qc]:n.CONSTANT_COLOR,[Yc]:n.ONE_MINUS_CONSTANT_COLOR,[$c]:n.CONSTANT_ALPHA,[jc]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(C,oe,ae,xe,Me,et,Qe,pt,St,st){if(C===Yn){u===!0&&(Te(n.BLEND),u=!1);return}if(u===!1&&(Pe(n.BLEND),u=!0),C!==Uc){if(C!==y||st!==z){if((v!==li||b!==li)&&(n.blendEquation(n.FUNC_ADD),v=li,b=li),st)switch(C){case Yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.ONE,n.ONE);break;case Ko:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ko:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}x=null,R=null,A=null,O=null,M.set(0,0,0),w=0,y=C,z=st}return}Me=Me||oe,et=et||ae,Qe=Qe||xe,(oe!==v||Me!==b)&&(n.blendEquationSeparate(ye[oe],ye[Me]),v=oe,b=Me),(ae!==x||xe!==R||et!==A||Qe!==O)&&(n.blendFuncSeparate(Ce[ae],Ce[xe],Ce[et],Ce[Qe]),x=ae,R=xe,A=et,O=Qe),(pt.equals(M)===!1||St!==w)&&(n.blendColor(pt.r,pt.g,pt.b,St),M.copy(pt),w=St),y=C,z=!1}function rt(C,oe){C.side===yt?Te(n.CULL_FACE):Pe(n.CULL_FACE);let ae=C.side===Ht;oe&&(ae=!ae),Ne(ae),C.blending===Yi&&C.transparent===!1?_e(Yn):_e(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),l.setFunc(C.depthFunc),l.setTest(C.depthTest),l.setMask(C.depthWrite),o.setMask(C.colorWrite);const xe=C.stencilWrite;h.setTest(xe),xe&&(h.setMask(C.stencilWriteMask),h.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),h.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),k(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Pe(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(C){G!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),G=C)}function T(C){C!==Dc?(Pe(n.CULL_FACE),C!==q&&(C===jo?n.cullFace(n.BACK):C===Ic?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),q=C}function S(C){C!==P&&(j&&n.lineWidth(C),P=C)}function k(C,oe,ae){C?(Pe(n.POLYGON_OFFSET_FILL),(U!==oe||I!==ae)&&(n.polygonOffset(oe,ae),U=oe,I=ae)):Te(n.POLYGON_OFFSET_FILL)}function $(C){C?Pe(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function Z(C){C===void 0&&(C=n.TEXTURE0+Y-1),se!==C&&(n.activeTexture(C),se=C)}function ie(C,oe,ae){ae===void 0&&(se===null?ae=n.TEXTURE0+Y-1:ae=se);let xe=Q[ae];xe===void 0&&(xe={type:void 0,texture:void 0},Q[ae]=xe),(xe.type!==C||xe.texture!==oe)&&(se!==ae&&(n.activeTexture(ae),se=ae),n.bindTexture(C,oe||Re[C]),xe.type=C,xe.texture=oe)}function Se(){const C=Q[se];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function be(){try{n.texSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Be(){try{n.texSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function re(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function nt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ve(){try{n.texStorage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function De(){try{n.texStorage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ee(){try{n.texImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function me(){try{n.texImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ze(C){ce.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),ce.copy(C))}function tt(C){ge.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function ct(C,oe){let ae=d.get(oe);ae===void 0&&(ae=new WeakMap,d.set(oe,ae));let xe=ae.get(C);xe===void 0&&(xe=n.getUniformBlockIndex(oe,C.name),ae.set(C,xe))}function Ge(C,oe){const xe=d.get(oe).get(C);c.get(oe)!==xe&&(n.uniformBlockBinding(oe,xe,C.__bindingPointIndex),c.set(oe,xe))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},se=null,Q={},m={},g=new WeakMap,_=[],p=null,u=!1,y=null,v=null,x=null,R=null,b=null,A=null,O=null,M=new Ue(0,0,0),w=0,z=!1,G=null,q=null,P=null,U=null,I=null,ce.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Pe,disable:Te,bindFramebuffer:Ye,drawBuffers:H,useProgram:ut,setBlending:_e,setMaterial:rt,setFlipSided:Ne,setCullFace:T,setLineWidth:S,setPolygonOffset:k,setScissorTest:$,activeTexture:Z,bindTexture:ie,unbindTexture:Se,compressedTexImage2D:ue,compressedTexImage3D:pe,texImage2D:Ee,texImage3D:me,updateUBOMapping:ct,uniformBlockBinding:Ge,texStorage2D:Ve,texStorage3D:De,texSubImage2D:be,texSubImage3D:Be,compressedTexSubImage2D:re,compressedTexSubImage3D:nt,scissor:ze,viewport:tt,reset:te}}function Vm(n,e,t,i,s,r,a){const o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return m?new OffscreenCanvas(T,S):mr("canvas")}function _(T,S,k,$){let Z=1;if((T.width>$||T.height>$)&&(Z=$/Math.max(T.width,T.height)),Z<1||S===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const ie=S?pr:Math.floor,Se=ie(Z*T.width),ue=ie(Z*T.height);d===void 0&&(d=g(Se,ue));const pe=k?g(Se,ue):d;return pe.width=Se,pe.height=ue,pe.getContext("2d").drawImage(T,0,0,Se,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Se+"x"+ue+")."),pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return vo(T.width)&&vo(T.height)}function u(T){return o?!1:T.wrapS!==pn||T.wrapT!==pn||T.minFilter!==zt&&T.minFilter!==nn}function y(T,S){return T.generateMipmaps&&S&&T.minFilter!==zt&&T.minFilter!==nn}function v(T){n.generateMipmap(T)}function x(T,S,k,$,Z=!1){if(o===!1)return S;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ie=S;if(S===n.RED&&(k===n.FLOAT&&(ie=n.R32F),k===n.HALF_FLOAT&&(ie=n.R16F),k===n.UNSIGNED_BYTE&&(ie=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ie=n.R8UI),k===n.UNSIGNED_SHORT&&(ie=n.R16UI),k===n.UNSIGNED_INT&&(ie=n.R32UI),k===n.BYTE&&(ie=n.R8I),k===n.SHORT&&(ie=n.R16I),k===n.INT&&(ie=n.R32I)),S===n.RG&&(k===n.FLOAT&&(ie=n.RG32F),k===n.HALF_FLOAT&&(ie=n.RG16F),k===n.UNSIGNED_BYTE&&(ie=n.RG8)),S===n.RGBA){const Se=Z?hr:ot.getTransfer($);k===n.FLOAT&&(ie=n.RGBA32F),k===n.HALF_FLOAT&&(ie=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ie=Se===ht?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function R(T,S,k){return y(T,k)===!0||T.isFramebufferTexture&&T.minFilter!==zt&&T.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function b(T){return T===zt||T===ea||T===Pr?n.NEAREST:n.LINEAR}function A(T){const S=T.target;S.removeEventListener("dispose",A),M(S),S.isVideoTexture&&c.delete(S)}function O(T){const S=T.target;S.removeEventListener("dispose",O),z(S)}function M(T){const S=i.get(T);if(S.__webglInit===void 0)return;const k=T.source,$=f.get(k);if($){const Z=$[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(T),Object.keys($).length===0&&f.delete(k)}i.remove(T)}function w(T){const S=i.get(T);n.deleteTexture(S.__webglTexture);const k=T.source,$=f.get(k);delete $[S.__cacheKey],a.memory.textures--}function z(T){const S=T.texture,k=i.get(T),$=i.get(S);if($.__webglTexture!==void 0&&(n.deleteTexture($.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(k.__webglFramebuffer[Z]))for(let ie=0;ie<k.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(k.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(k.__webglFramebuffer[Z]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[Z])}else{if(Array.isArray(k.__webglFramebuffer))for(let Z=0;Z<k.__webglFramebuffer.length;Z++)n.deleteFramebuffer(k.__webglFramebuffer[Z]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let Z=0;Z<k.__webglColorRenderbuffer.length;Z++)k.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[Z]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let Z=0,ie=S.length;Z<ie;Z++){const Se=i.get(S[Z]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(S[Z])}i.remove(S),i.remove(T)}let G=0;function q(){G=0}function P(){const T=G;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),G+=1,T}function U(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function I(T,S){const k=i.get(T);if(T.isVideoTexture&&rt(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,T,S);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function Y(T,S){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ce(k,T,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function j(T,S){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ce(k,T,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function K(T,S){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ge(k,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}const J={[mo]:n.REPEAT,[pn]:n.CLAMP_TO_EDGE,[go]:n.MIRRORED_REPEAT},se={[zt]:n.NEAREST,[ea]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[hh]:n.LINEAR_MIPMAP_NEAREST,[Es]:n.LINEAR_MIPMAP_LINEAR},Q={[yh]:n.NEVER,[Rh]:n.ALWAYS,[wh]:n.LESS,[Fl]:n.LEQUAL,[Eh]:n.EQUAL,[Ah]:n.GEQUAL,[Th]:n.GREATER,[bh]:n.NOTEQUAL};function B(T,S,k){if(k?(n.texParameteri(T,n.TEXTURE_WRAP_S,J[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,J[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,J[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,se[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,se[S.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==pn||S.wrapT!==pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,b(S.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,b(S.minFilter)),S.minFilter!==zt&&S.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const $=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===zt||S.minFilter!==Pr&&S.minFilter!==Es||S.type===Vn&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===Ts&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function ee(T,S){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",A));const $=S.source;let Z=f.get($);Z===void 0&&(Z={},f.set($,Z));const ie=U(S);if(ie!==T.__cacheKey){Z[ie]===void 0&&(Z[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[ie].usedTimes++;const Se=Z[T.__cacheKey];Se!==void 0&&(Z[T.__cacheKey].usedTimes--,Se.usedTimes===0&&w(S)),T.__cacheKey=ie,T.__webglTexture=Z[ie].texture}return k}function ce(T,S,k){let $=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=n.TEXTURE_3D);const Z=ee(T,S),ie=S.source;t.bindTexture($,T.__webglTexture,n.TEXTURE0+k);const Se=i.get(ie);if(ie.version!==Se.__version||Z===!0){t.activeTexture(n.TEXTURE0+k);const ue=ot.getPrimaries(ot.workingColorSpace),pe=S.colorSpace===rn?null:ot.getPrimaries(S.colorSpace),be=S.colorSpace===rn||ue===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Be=u(S)&&p(S.image)===!1;let re=_(S.image,Be,!1,s.maxTextureSize);re=Ne(S,re);const nt=p(re)||o,Ve=r.convert(S.format,S.colorSpace);let De=r.convert(S.type),Ee=x(S.internalFormat,Ve,De,S.colorSpace,S.isVideoTexture);B($,S,nt);let me;const ze=S.mipmaps,tt=o&&S.isVideoTexture!==!0&&Ee!==Ul,ct=Se.__version===void 0||Z===!0,Ge=R(S,re,nt);if(S.isDepthTexture)Ee=n.DEPTH_COMPONENT,o?S.type===Vn?Ee=n.DEPTH_COMPONENT32F:S.type===kn?Ee=n.DEPTH_COMPONENT24:S.type===fi?Ee=n.DEPTH24_STENCIL8:Ee=n.DEPTH_COMPONENT16:S.type===Vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===pi&&Ee===n.DEPTH_COMPONENT&&S.type!==Po&&S.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=kn,De=r.convert(S.type)),S.format===Ji&&Ee===n.DEPTH_COMPONENT&&(Ee=n.DEPTH_STENCIL,S.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=fi,De=r.convert(S.type))),ct&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Ee,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ee,re.width,re.height,0,Ve,De,null));else if(S.isDataTexture)if(ze.length>0&&nt){tt&&ct&&t.texStorage2D(n.TEXTURE_2D,Ge,Ee,ze[0].width,ze[0].height);for(let te=0,C=ze.length;te<C;te++)me=ze[te],tt?t.texSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,Ve,De,me.data):t.texImage2D(n.TEXTURE_2D,te,Ee,me.width,me.height,0,Ve,De,me.data);S.generateMipmaps=!1}else tt?(ct&&t.texStorage2D(n.TEXTURE_2D,Ge,Ee,re.width,re.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Ve,De,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ee,re.width,re.height,0,Ve,De,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,Ee,ze[0].width,ze[0].height,re.depth);for(let te=0,C=ze.length;te<C;te++)me=ze[te],S.format!==mn?Ve!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,re.depth,Ve,me.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Ee,me.width,me.height,re.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,re.depth,Ve,De,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Ee,me.width,me.height,re.depth,0,Ve,De,me.data)}else{tt&&ct&&t.texStorage2D(n.TEXTURE_2D,Ge,Ee,ze[0].width,ze[0].height);for(let te=0,C=ze.length;te<C;te++)me=ze[te],S.format!==mn?Ve!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,Ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Ee,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,Ve,De,me.data):t.texImage2D(n.TEXTURE_2D,te,Ee,me.width,me.height,0,Ve,De,me.data)}else if(S.isDataArrayTexture)tt?(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,Ee,re.width,re.height,re.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ve,De,re.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,re.width,re.height,re.depth,0,Ve,De,re.data);else if(S.isData3DTexture)tt?(ct&&t.texStorage3D(n.TEXTURE_3D,Ge,Ee,re.width,re.height,re.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ve,De,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,re.width,re.height,re.depth,0,Ve,De,re.data);else if(S.isFramebufferTexture){if(ct)if(tt)t.texStorage2D(n.TEXTURE_2D,Ge,Ee,re.width,re.height);else{let te=re.width,C=re.height;for(let oe=0;oe<Ge;oe++)t.texImage2D(n.TEXTURE_2D,oe,Ee,te,C,0,Ve,De,null),te>>=1,C>>=1}}else if(ze.length>0&&nt){tt&&ct&&t.texStorage2D(n.TEXTURE_2D,Ge,Ee,ze[0].width,ze[0].height);for(let te=0,C=ze.length;te<C;te++)me=ze[te],tt?t.texSubImage2D(n.TEXTURE_2D,te,0,0,Ve,De,me):t.texImage2D(n.TEXTURE_2D,te,Ee,Ve,De,me);S.generateMipmaps=!1}else tt?(ct&&t.texStorage2D(n.TEXTURE_2D,Ge,Ee,re.width,re.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ve,De,re)):t.texImage2D(n.TEXTURE_2D,0,Ee,Ve,De,re);y(S,nt)&&v($),Se.__version=ie.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ge(T,S,k){if(S.image.length!==6)return;const $=ee(T,S),Z=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const ie=i.get(Z);if(Z.version!==ie.__version||$===!0){t.activeTexture(n.TEXTURE0+k);const Se=ot.getPrimaries(ot.workingColorSpace),ue=S.colorSpace===rn?null:ot.getPrimaries(S.colorSpace),pe=S.colorSpace===rn||Se===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const be=S.isCompressedTexture||S.image[0].isCompressedTexture,Be=S.image[0]&&S.image[0].isDataTexture,re=[];for(let te=0;te<6;te++)!be&&!Be?re[te]=_(S.image[te],!1,!0,s.maxCubemapSize):re[te]=Be?S.image[te].image:S.image[te],re[te]=Ne(S,re[te]);const nt=re[0],Ve=p(nt)||o,De=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),me=x(S.internalFormat,De,Ee,S.colorSpace),ze=o&&S.isVideoTexture!==!0,tt=ie.__version===void 0||$===!0;let ct=R(S,nt,Ve);B(n.TEXTURE_CUBE_MAP,S,Ve);let Ge;if(be){ze&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,me,nt.width,nt.height);for(let te=0;te<6;te++){Ge=re[te].mipmaps;for(let C=0;C<Ge.length;C++){const oe=Ge[C];S.format!==mn?De!==null?ze?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C,0,0,oe.width,oe.height,De,oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C,me,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C,0,0,oe.width,oe.height,De,Ee,oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C,me,oe.width,oe.height,0,De,Ee,oe.data)}}}else{Ge=S.mipmaps,ze&&tt&&(Ge.length>0&&ct++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,me,re[0].width,re[0].height));for(let te=0;te<6;te++)if(Be){ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,re[te].width,re[te].height,De,Ee,re[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,me,re[te].width,re[te].height,0,De,Ee,re[te].data);for(let C=0;C<Ge.length;C++){const ae=Ge[C].image[te].image;ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C+1,0,0,ae.width,ae.height,De,Ee,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C+1,me,ae.width,ae.height,0,De,Ee,ae.data)}}else{ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,De,Ee,re[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,me,De,Ee,re[te]);for(let C=0;C<Ge.length;C++){const oe=Ge[C];ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C+1,0,0,De,Ee,oe.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,C+1,me,De,Ee,oe.image[te])}}}y(S,Ve)&&v(n.TEXTURE_CUBE_MAP),ie.__version=Z.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function fe(T,S,k,$,Z,ie){const Se=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),pe=x(k.internalFormat,Se,ue,k.colorSpace);if(!i.get(S).__hasExternalTextures){const Be=Math.max(1,S.width>>ie),re=Math.max(1,S.height>>ie);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,ie,pe,Be,re,S.depth,0,Se,ue,null):t.texImage2D(Z,ie,pe,Be,re,0,Se,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),_e(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Z,i.get(k).__webglTexture,0,Ce(S)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Z,i.get(k).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(T,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let $=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(k||_e(S)){const Z=S.depthTexture;Z&&Z.isDepthTexture&&(Z.type===Vn?$=n.DEPTH_COMPONENT32F:Z.type===kn&&($=n.DEPTH_COMPONENT24));const ie=Ce(S);_e(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,$,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,$,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){const $=Ce(S);k&&_e(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$,n.DEPTH24_STENCIL8,S.width,S.height):_e(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{const $=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let Z=0;Z<$.length;Z++){const ie=$[Z],Se=r.convert(ie.format,ie.colorSpace),ue=r.convert(ie.type),pe=x(ie.internalFormat,Se,ue,ie.colorSpace),be=Ce(S);k&&_e(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,pe,S.width,S.height):_e(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,pe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);const $=i.get(S.depthTexture).__webglTexture,Z=Ce(S);if(S.depthTexture.format===pi)_e(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(S.depthTexture.format===Ji)_e(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Te(T){const S=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Pe(S.__webglFramebuffer,T)}else if(k){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]=n.createRenderbuffer(),Re(S.__webglDepthbuffer[$],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),Re(S.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(T,S,k){const $=i.get(T);S!==void 0&&fe($.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Te(T)}function H(T){const S=T.texture,k=i.get(T),$=i.get(S);T.addEventListener("dispose",O),T.isWebGLMultipleRenderTargets!==!0&&($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=S.version,a.memory.textures++);const Z=T.isWebGLCubeRenderTarget===!0,ie=T.isWebGLMultipleRenderTargets===!0,Se=p(T)||o;if(Z){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(o&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let pe=0;pe<S.mipmaps.length;pe++)k.__webglFramebuffer[ue][pe]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ie)if(s.drawBuffers){const ue=T.texture;for(let pe=0,be=ue.length;pe<be;pe++){const Be=i.get(ue[pe]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&_e(T)===!1){const ue=ie?S:[S];k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pe=0;pe<ue.length;pe++){const be=ue[pe];k.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);const Be=r.convert(be.format,be.colorSpace),re=r.convert(be.type),nt=x(be.internalFormat,Be,re,be.colorSpace,T.isXRRenderTarget===!0),Ve=Ce(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,nt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,k.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),B(n.TEXTURE_CUBE_MAP,S,Se);for(let ue=0;ue<6;ue++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)fe(k.__webglFramebuffer[ue][pe],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,pe);else fe(k.__webglFramebuffer[ue],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(S,Se)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){const ue=T.texture;for(let pe=0,be=ue.length;pe<be;pe++){const Be=ue[pe],re=i.get(Be);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),B(n.TEXTURE_2D,Be,Se),fe(k.__webglFramebuffer,T,Be,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),y(Be,Se)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,$.__webglTexture),B(ue,S,Se),o&&S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)fe(k.__webglFramebuffer[pe],T,S,n.COLOR_ATTACHMENT0,ue,pe);else fe(k.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,ue,0);y(S,Se)&&v(ue),t.unbindTexture()}T.depthBuffer&&Te(T)}function ut(T){const S=p(T)||o,k=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let $=0,Z=k.length;$<Z;$++){const ie=k[$];if(y(ie,S)){const Se=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(ie).__webglTexture;t.bindTexture(Se,ue),v(Se),t.unbindTexture()}}}function ye(T){if(o&&T.samples>0&&_e(T)===!1){const S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],k=T.width,$=T.height;let Z=n.COLOR_BUFFER_BIT;const ie=[],Se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(T),pe=T.isWebGLMultipleRenderTargets===!0;if(pe)for(let be=0;be<S.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let be=0;be<S.length;be++){ie.push(n.COLOR_ATTACHMENT0+be),T.depthBuffer&&ie.push(Se);const Be=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(Be===!1&&(T.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[be]),Be===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Se]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Se])),pe){const re=i.get(S[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,k,$,0,0,k,$,Z,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<S.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,ue.__webglColorRenderbuffer[be]);const Be=i.get(S[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function Ce(T){return Math.min(s.maxSamples,T.samples)}function _e(T){const S=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function rt(T){const S=a.render.frame;c.get(T)!==S&&(c.set(T,S),T.update())}function Ne(T,S){const k=T.colorSpace,$=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===_o||k!==Ln&&k!==rn&&(ot.getTransfer(k)===ht?o===!1?e.has("EXT_sRGB")===!0&&$===mn?(T.format=_o,T.minFilter=nn,T.generateMipmaps=!1):S=Bl.sRGBToLinear(S):($!==mn||Z!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}this.allocateTextureUnit=P,this.resetTextureUnits=q,this.setTexture2D=I,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=K,this.rebindTextures=Ye,this.setupRenderTarget=H,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=_e}function Wm(n,e,t){const i=t.isWebGL2;function s(r,a=rn){let o;const l=ot.getTransfer(a);if(r===jn)return n.UNSIGNED_BYTE;if(r===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Pl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===uh)return n.BYTE;if(r===dh)return n.SHORT;if(r===Po)return n.UNSIGNED_SHORT;if(r===Rl)return n.INT;if(r===kn)return n.UNSIGNED_INT;if(r===Vn)return n.FLOAT;if(r===Ts)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===fh)return n.ALPHA;if(r===mn)return n.RGBA;if(r===ph)return n.LUMINANCE;if(r===mh)return n.LUMINANCE_ALPHA;if(r===pi)return n.DEPTH_COMPONENT;if(r===Ji)return n.DEPTH_STENCIL;if(r===_o)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===gh)return n.RED;if(r===Ll)return n.RED_INTEGER;if(r===_h)return n.RG;if(r===Dl)return n.RG_INTEGER;if(r===Il)return n.RGBA_INTEGER;if(r===Lr||r===Dr||r===Ir||r===Ur)if(l===ht)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Lr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ir)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Lr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ir)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ur)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ta||r===na||r===ia||r===sa)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===na)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ia)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ul)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ra||r===oa)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ra)return l===ht?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===oa)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===aa||r===la||r===ca||r===ha||r===ua||r===da||r===fa||r===pa||r===ma||r===ga||r===_a||r===va||r===xa||r===Ma)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===aa)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===la)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ca)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ha)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ua)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===da)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fa)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pa)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ma)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ga)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_a)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===va)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xa)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ma)return l===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Nr||r===Sa||r===ya)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Nr)return l===ht?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ya)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vh||r===wa||r===Ea||r===Ta)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Nr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===wa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ea)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ta)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class Xm extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ie extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qm={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),u=this._getHandJoint(h,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=c.position.distanceTo(d.position),m=.02,g=.005;h.inputState.pinching&&f>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ym extends ts{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,f=null,m=null,g=null;const _=t.getContextAttributes();let p=null,u=null;const y=[],v=[],x=new Ke;let R=null;const b=new sn;b.layers.enable(1),b.viewport=new wt;const A=new sn;A.layers.enable(2),A.viewport=new wt;const O=[b,A],M=new Xm;M.layers.enable(1),M.layers.enable(2);let w=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ee=y[B];return ee===void 0&&(ee=new so,y[B]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(B){let ee=y[B];return ee===void 0&&(ee=new so,y[B]=ee),ee.getGripSpace()},this.getHand=function(B){let ee=y[B];return ee===void 0&&(ee=new so,y[B]=ee),ee.getHandSpace()};function G(B){const ee=v.indexOf(B.inputSource);if(ee===-1)return;const ce=y[ee];ce!==void 0&&(ce.update(B.inputSource,B.frame,h||a),ce.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",P);for(let B=0;B<y.length;B++){const ee=v[B];ee!==null&&(v[B]=null,y[B].disconnect(ee))}w=null,z=null,e.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(B){h=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(x),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ee={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new gi(m.framebufferWidth,m.framebufferHeight,{format:mn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ee=null,ce=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?Ji:pi,ce=_.stencil?fi:kn);const fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new gi(f.textureWidth,f.textureHeight,{format:mn,type:jn,depthTexture:new Kl(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Re=e.properties.get(u);Re.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(B){for(let ee=0;ee<B.removed.length;ee++){const ce=B.removed[ee],ge=v.indexOf(ce);ge>=0&&(v[ge]=null,y[ge].disconnect(ce))}for(let ee=0;ee<B.added.length;ee++){const ce=B.added[ee];let ge=v.indexOf(ce);if(ge===-1){for(let Re=0;Re<y.length;Re++)if(Re>=v.length){v.push(ce),ge=Re;break}else if(v[Re]===null){v[Re]=ce,ge=Re;break}if(ge===-1)break}const fe=y[ge];fe&&fe.connect(ce)}}const U=new F,I=new F;function Y(B,ee,ce){U.setFromMatrixPosition(ee.matrixWorld),I.setFromMatrixPosition(ce.matrixWorld);const ge=U.distanceTo(I),fe=ee.projectionMatrix.elements,Re=ce.projectionMatrix.elements,Pe=fe[14]/(fe[10]-1),Te=fe[14]/(fe[10]+1),Ye=(fe[9]+1)/fe[5],H=(fe[9]-1)/fe[5],ut=(fe[8]-1)/fe[0],ye=(Re[8]+1)/Re[0],Ce=Pe*ut,_e=Pe*ye,rt=ge/(-ut+ye),Ne=rt*-ut;ee.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ne),B.translateZ(rt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();const T=Pe+rt,S=Te+rt,k=Ce-Ne,$=_e+(ge-Ne),Z=Ye*Te/S*T,ie=H*Te/S*T;B.projectionMatrix.makePerspective(k,$,Z,ie,T,S),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function j(B,ee){ee===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ee.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;M.near=A.near=b.near=B.near,M.far=A.far=b.far=B.far,(w!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,z=M.far);const ee=B.parent,ce=M.cameras;j(M,ee);for(let ge=0;ge<ce.length;ge++)j(ce[ge],ee);ce.length===2?Y(M,b,A):M.projectionMatrix.copy(b.projectionMatrix),K(B,M,ee)};function K(B,ee,ce){ce===null?B.matrix.copy(ee.matrixWorld):(B.matrix.copy(ce.matrixWorld),B.matrix.invert(),B.matrix.multiply(ee.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ee.projectionMatrix),B.projectionMatrixInverse.copy(ee.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=bs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)};let J=null;function se(B,ee){if(c=ee.getViewerPose(h||a),g=ee,c!==null){const ce=c.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let ge=!1;ce.length!==M.cameras.length&&(M.cameras.length=0,ge=!0);for(let fe=0;fe<ce.length;fe++){const Re=ce[fe];let Pe=null;if(m!==null)Pe=m.getViewport(Re);else{const Ye=d.getViewSubImage(f,Re);Pe=Ye.viewport,fe===0&&(e.setRenderTargetTextures(u,Ye.colorTexture,f.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(u))}let Te=O[fe];Te===void 0&&(Te=new sn,Te.layers.enable(fe),Te.viewport=new wt,O[fe]=Te),Te.matrix.fromArray(Re.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Re.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),fe===0&&(M.matrix.copy(Te.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ge===!0&&M.cameras.push(Te)}}for(let ce=0;ce<y.length;ce++){const ge=v[ce],fe=y[ce];ge!==null&&fe!==void 0&&fe.update(ge,ee,h||a)}J&&J(B,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Q=new $l;Q.setAnimationLoop(se),this.setAnimationLoop=function(B){J=B},this.dispose=function(){}}}function $m(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Xl(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,y,v,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),c(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,x)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,y,v):u.isSpriteMaterial?h(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ht&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ht&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const y=e.get(u).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,y,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*y,p.scale.value=v*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,y){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ht&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){const y=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jm(n,e,t,i){let s={},r={},a=[];const o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){const x=v.program;i.uniformBlockBinding(y,x)}function h(y,v){let x=s[y.id];x===void 0&&(g(y),x=c(y),s[y.id]=x,y.addEventListener("dispose",p));const R=v.program;i.updateUBOMapping(y,R);const b=e.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function c(y){const v=d();y.__bindingPointIndex=v;const x=n.createBuffer(),R=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=s[y.id],x=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,A=x.length;b<A;b++){const O=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,w=O.length;M<w;M++){const z=O[M];if(m(z,b,M,R)===!0){const G=z.__offset,q=Array.isArray(z.value)?z.value:[z.value];let P=0;for(let U=0;U<q.length;U++){const I=q[U],Y=_(I);typeof I=="number"||typeof I=="boolean"?(z.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,G+P,z.__data)):I.isMatrix3?(z.__data[0]=I.elements[0],z.__data[1]=I.elements[1],z.__data[2]=I.elements[2],z.__data[3]=0,z.__data[4]=I.elements[3],z.__data[5]=I.elements[4],z.__data[6]=I.elements[5],z.__data[7]=0,z.__data[8]=I.elements[6],z.__data[9]=I.elements[7],z.__data[10]=I.elements[8],z.__data[11]=0):(I.toArray(z.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,v,x,R){const b=y.value,A=v+"_"+x;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:R[A]=b.clone(),!0;{const O=R[A];if(typeof b=="number"||typeof b=="boolean"){if(O!==b)return R[A]=b,!0}else if(O.equals(b)===!1)return O.copy(b),!0}return!1}function g(y){const v=y.uniforms;let x=0;const R=16;for(let A=0,O=v.length;A<O;A++){const M=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,z=M.length;w<z;w++){const G=M[w],q=Array.isArray(G.value)?G.value:[G.value];for(let P=0,U=q.length;P<U;P++){const I=q[P],Y=_(I),j=x%R;j!==0&&R-j<Y.boundary&&(x+=R-j),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=Y.storage}}}const b=x%R;return b>0&&(x+=R-b),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){const v=y.target;v.removeEventListener("dispose",p);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:u}}class nc{constructor(e={}){const{canvas:t=Vh(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const u=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this._useLegacyLights=!1,this.toneMapping=$n,this.toneMappingExposure=1;const v=this;let x=!1,R=0,b=0,A=null,O=-1,M=null;const w=new wt,z=new wt;let G=null;const q=new Ue(0);let P=0,U=t.width,I=t.height,Y=1,j=null,K=null;const J=new wt(0,0,U,I),se=new wt(0,0,U,I);let Q=!1;const B=new Uo;let ee=!1,ce=!1,ge=null;const fe=new _t,Re=new Ke,Pe=new F,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return A===null?Y:1}let H=i;function ut(E,N){for(let W=0;W<E.length;W++){const X=E[W],V=t.getContext(X,N);if(V!==null)return V}return null}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ro}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",C,!1),t.addEventListener("webglcontextcreationerror",oe,!1),H===null){const N=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&N.shift(),H=ut(N,E),H===null)throw ut(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ye,Ce,_e,rt,Ne,T,S,k,$,Z,ie,Se,ue,pe,be,Be,re,nt,Ve,De,Ee,me,ze,tt;function ct(){ye=new rp(H),Ce=new Qf(H,ye,e),ye.init(Ce),me=new Wm(H,ye,Ce),_e=new km(H,ye,Ce),rt=new lp(H),Ne=new Rm,T=new Vm(H,ye,_e,Ne,Ce,me,rt),S=new tp(v),k=new sp(v),$=new mu(H,Ce),ze=new Zf(H,ye,$,Ce),Z=new op(H,$,rt,ze),ie=new dp(H,Z,$,rt),Ve=new up(H,Ce,T),Be=new ep(Ne),Se=new Am(v,S,k,ye,Ce,ze,Be),ue=new $m(v,Ne),pe=new Pm,be=new Fm(ye,Ce),nt=new Kf(v,S,k,_e,ie,f,l),re=new Hm(v,ie,Ce),tt=new jm(H,rt,Ce,_e),De=new Jf(H,ye,rt,Ce),Ee=new ap(H,ye,rt,Ce),rt.programs=Se.programs,v.capabilities=Ce,v.extensions=ye,v.properties=Ne,v.renderLists=pe,v.shadowMap=re,v.state=_e,v.info=rt}ct();const Ge=new Ym(v,H);this.xr=Ge,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(U,I,!1))},this.getSize=function(E){return E.set(U,I)},this.setSize=function(E,N,W=!0){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,I=N,t.width=Math.floor(E*Y),t.height=Math.floor(N*Y),W===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(U*Y,I*Y).floor()},this.setDrawingBufferSize=function(E,N,W){U=E,I=N,Y=W,t.width=Math.floor(E*W),t.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,N,W,X){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,N,W,X),_e.viewport(w.copy(J).multiplyScalar(Y).floor())},this.getScissor=function(E){return E.copy(se)},this.setScissor=function(E,N,W,X){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,N,W,X),_e.scissor(z.copy(se).multiplyScalar(Y).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(E){_e.setScissorTest(Q=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(E=!0,N=!0,W=!0){let X=0;if(E){let V=!1;if(A!==null){const de=A.texture.format;V=de===Il||de===Dl||de===Ll}if(V){const de=A.texture.type,we=de===jn||de===kn||de===Po||de===fi||de===Cl||de===Pl,Le=nt.getClearColor(),Oe=nt.getClearAlpha(),Xe=Le.r,He=Le.g,ke=Le.b;we?(m[0]=Xe,m[1]=He,m[2]=ke,m[3]=Oe,H.clearBufferuiv(H.COLOR,0,m)):(g[0]=Xe,g[1]=He,g[2]=ke,g[3]=Oe,H.clearBufferiv(H.COLOR,0,g))}else X|=H.COLOR_BUFFER_BIT}N&&(X|=H.DEPTH_BUFFER_BIT),W&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",C,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),pe.dispose(),be.dispose(),Ne.dispose(),S.dispose(),k.dispose(),ie.dispose(),ze.dispose(),tt.dispose(),Se.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",St),Ge.removeEventListener("sessionend",st),ge&&(ge.dispose(),ge=null),At.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const E=rt.autoReset,N=re.enabled,W=re.autoUpdate,X=re.needsUpdate,V=re.type;ct(),rt.autoReset=E,re.enabled=N,re.autoUpdate=W,re.needsUpdate=X,re.type=V}function oe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ae(E){const N=E.target;N.removeEventListener("dispose",ae),xe(N)}function xe(E){Me(E),Ne.remove(E)}function Me(E){const N=Ne.get(E).programs;N!==void 0&&(N.forEach(function(W){Se.releaseProgram(W)}),E.isShaderMaterial&&Se.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,X,V,de){N===null&&(N=Te);const we=V.isMesh&&V.matrixWorld.determinant()<0,Le=Rc(E,N,W,X,V);_e.setMaterial(X,we);let Oe=W.index,Xe=1;if(X.wireframe===!0){if(Oe=Z.getWireframeAttribute(W),Oe===void 0)return;Xe=2}const He=W.drawRange,ke=W.attributes.position;let vt=He.start*Xe,Xt=(He.start+He.count)*Xe;de!==null&&(vt=Math.max(vt,de.start*Xe),Xt=Math.min(Xt,(de.start+de.count)*Xe)),Oe!==null?(vt=Math.max(vt,0),Xt=Math.min(Xt,Oe.count)):ke!=null&&(vt=Math.max(vt,0),Xt=Math.min(Xt,ke.count));const Rt=Xt-vt;if(Rt<0||Rt===1/0)return;ze.setup(V,X,Le,W,Oe);let yn,dt=De;if(Oe!==null&&(yn=$.get(Oe),dt=Ee,dt.setIndex(yn)),V.isMesh)X.wireframe===!0?(_e.setLineWidth(X.wireframeLinewidth*Ye()),dt.setMode(H.LINES)):dt.setMode(H.TRIANGLES);else if(V.isLine){let $e=X.linewidth;$e===void 0&&($e=1),_e.setLineWidth($e*Ye()),V.isLineSegments?dt.setMode(H.LINES):V.isLineLoop?dt.setMode(H.LINE_LOOP):dt.setMode(H.LINE_STRIP)}else V.isPoints?dt.setMode(H.POINTS):V.isSprite&&dt.setMode(H.TRIANGLES);if(V.isBatchedMesh)dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)dt.renderInstances(vt,Rt,V.count);else if(W.isInstancedBufferGeometry){const $e=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,br=Math.min(W.instanceCount,$e);dt.renderInstances(vt,Rt,br)}else dt.render(vt,Rt)};function et(E,N,W){E.transparent===!0&&E.side===yt&&E.forceSinglePass===!1?(E.side=Ht,E.needsUpdate=!0,Is(E,N,W),E.side=Jn,E.needsUpdate=!0,Is(E,N,W),E.side=yt):Is(E,N,W)}this.compile=function(E,N,W=null){W===null&&(W=E),p=be.get(W),p.init(),y.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==W&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights(v._useLegacyLights);const X=new Set;return E.traverse(function(V){const de=V.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){const Le=de[we];et(Le,W,V),X.add(Le)}else et(de,W,V),X.add(de)}),y.pop(),p=null,X},this.compileAsync=function(E,N,W=null){const X=this.compile(E,N,W);return new Promise(V=>{function de(){if(X.forEach(function(we){Ne.get(we).currentProgram.isReady()&&X.delete(we)}),X.size===0){V(E);return}setTimeout(de,10)}ye.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Qe=null;function pt(E){Qe&&Qe(E)}function St(){At.stop()}function st(){At.start()}const At=new $l;At.setAnimationLoop(pt),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(E){Qe=E,Ge.setAnimationLoop(E),E===null?At.stop():At.start()},Ge.addEventListener("sessionstart",St),Ge.addEventListener("sessionend",st),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(N),N=Ge.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,A),p=be.get(E,y.length),p.init(),y.push(p),fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),B.setFromProjectionMatrix(fe),ce=this.localClippingEnabled,ee=Be.init(this.clippingPlanes,ce),_=pe.get(E,u.length),_.init(),u.push(_),gn(E,N,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(j,K),this.info.render.frame++,ee===!0&&Be.beginShadows();const W=p.state.shadowsArray;if(re.render(W,E,N),ee===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(_,E),p.setupLights(v._useLegacyLights),N.isArrayCamera){const X=N.cameras;for(let V=0,de=X.length;V<de;V++){const we=X[V];Vo(_,E,we,we.viewport)}}else Vo(_,E,N);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(v,E,N),ze.resetDefaultState(),O=-1,M=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function gn(E,N,W,X){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||B.intersectsSprite(E)){X&&Pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);const we=ie.update(E),Le=E.material;Le.visible&&_.push(E,we,Le,W,Pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||B.intersectsObject(E))){const we=ie.update(E),Le=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pe.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Pe.copy(we.boundingSphere.center)),Pe.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(Le)){const Oe=we.groups;for(let Xe=0,He=Oe.length;Xe<He;Xe++){const ke=Oe[Xe],vt=Le[ke.materialIndex];vt&&vt.visible&&_.push(E,we,vt,W,Pe.z,ke)}}else Le.visible&&_.push(E,we,Le,W,Pe.z,null)}}const de=E.children;for(let we=0,Le=de.length;we<Le;we++)gn(de[we],N,W,X)}function Vo(E,N,W,X){const V=E.opaque,de=E.transmissive,we=E.transparent;p.setupLightsView(W),ee===!0&&Be.setGlobalState(v.clippingPlanes,W),de.length>0&&Ac(V,de,N,W),X&&_e.viewport(w.copy(X)),V.length>0&&Ds(V,N,W),de.length>0&&Ds(de,N,W),we.length>0&&Ds(we,N,W),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ac(E,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;const de=Ce.isWebGL2;ge===null&&(ge=new gi(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")?Ts:jn,minFilter:Es,samples:de?4:0})),v.getDrawingBufferSize(Re),de?ge.setSize(Re.x,Re.y):ge.setSize(pr(Re.x),pr(Re.y));const we=v.getRenderTarget();v.setRenderTarget(ge),v.getClearColor(q),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear();const Le=v.toneMapping;v.toneMapping=$n,Ds(E,W,X),T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge);let Oe=!1;for(let Xe=0,He=N.length;Xe<He;Xe++){const ke=N[Xe],vt=ke.object,Xt=ke.geometry,Rt=ke.material,yn=ke.group;if(Rt.side===yt&&vt.layers.test(X.layers)){const dt=Rt.side;Rt.side=Ht,Rt.needsUpdate=!0,Wo(vt,W,X,Xt,Rt,yn),Rt.side=dt,Rt.needsUpdate=!0,Oe=!0}}Oe===!0&&(T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge)),v.setRenderTarget(we),v.setClearColor(q,P),v.toneMapping=Le}function Ds(E,N,W){const X=N.isScene===!0?N.overrideMaterial:null;for(let V=0,de=E.length;V<de;V++){const we=E[V],Le=we.object,Oe=we.geometry,Xe=X===null?we.material:X,He=we.group;Le.layers.test(W.layers)&&Wo(Le,N,W,Oe,Xe,He)}}function Wo(E,N,W,X,V,de){E.onBeforeRender(v,N,W,X,V,de),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(v,N,W,X,E,de),V.transparent===!0&&V.side===yt&&V.forceSinglePass===!1?(V.side=Ht,V.needsUpdate=!0,v.renderBufferDirect(W,N,X,V,E,de),V.side=Jn,V.needsUpdate=!0,v.renderBufferDirect(W,N,X,V,E,de),V.side=yt):v.renderBufferDirect(W,N,X,V,E,de),E.onAfterRender(v,N,W,X,V,de)}function Is(E,N,W){N.isScene!==!0&&(N=Te);const X=Ne.get(E),V=p.state.lights,de=p.state.shadowsArray,we=V.state.version,Le=Se.getParameters(E,V.state,de,N,W),Oe=Se.getProgramCacheKey(Le);let Xe=X.programs;X.environment=E.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(E.isMeshStandardMaterial?k:S).get(E.envMap||X.environment),Xe===void 0&&(E.addEventListener("dispose",ae),Xe=new Map,X.programs=Xe);let He=Xe.get(Oe);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===we)return qo(E,Le),He}else Le.uniforms=Se.getUniforms(E),E.onBuild(W,Le,v),E.onBeforeCompile(Le,v),He=Se.acquireProgram(Le,Oe),Xe.set(Oe,He),X.uniforms=Le.uniforms;const ke=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=Be.uniform),qo(E,Le),X.needsLights=Pc(E),X.lightsStateVersion=we,X.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function Xo(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=sr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function qo(E,N){const W=Ne.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Rc(E,N,W,X,V){N.isScene!==!0&&(N=Te),T.resetTextureUnits();const de=N.fog,we=X.isMeshStandardMaterial?N.environment:null,Le=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ln,Oe=(X.isMeshStandardMaterial?k:S).get(X.envMap||we),Xe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!W.morphAttributes.position,vt=!!W.morphAttributes.normal,Xt=!!W.morphAttributes.color;let Rt=$n;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Rt=v.toneMapping);const yn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,dt=yn!==void 0?yn.length:0,$e=Ne.get(X),br=p.state.lights;if(ee===!0&&(ce===!0||E!==M)){const Jt=E===M&&X.id===O;Be.setState(X,E,Jt)}let mt=!1;X.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==br.state.version||$e.outputColorSpace!==Le||V.isBatchedMesh&&$e.batching===!1||!V.isBatchedMesh&&$e.batching===!0||V.isInstancedMesh&&$e.instancing===!1||!V.isInstancedMesh&&$e.instancing===!0||V.isSkinnedMesh&&$e.skinning===!1||!V.isSkinnedMesh&&$e.skinning===!0||V.isInstancedMesh&&$e.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&$e.instancingColor===!1&&V.instanceColor!==null||$e.envMap!==Oe||X.fog===!0&&$e.fog!==de||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Be.numPlanes||$e.numIntersection!==Be.numIntersection)||$e.vertexAlphas!==Xe||$e.vertexTangents!==He||$e.morphTargets!==ke||$e.morphNormals!==vt||$e.morphColors!==Xt||$e.toneMapping!==Rt||Ce.isWebGL2===!0&&$e.morphTargetsCount!==dt)&&(mt=!0):(mt=!0,$e.__version=X.version);let ei=$e.currentProgram;mt===!0&&(ei=Is(X,N,V));let Yo=!1,rs=!1,Ar=!1;const Dt=ei.getUniforms(),ti=$e.uniforms;if(_e.useProgram(ei.program)&&(Yo=!0,rs=!0,Ar=!0),X.id!==O&&(O=X.id,rs=!0),Yo||M!==E){Dt.setValue(H,"projectionMatrix",E.projectionMatrix),Dt.setValue(H,"viewMatrix",E.matrixWorldInverse);const Jt=Dt.map.cameraPosition;Jt!==void 0&&Jt.setValue(H,Pe.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&Dt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Dt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,rs=!0,Ar=!0)}if(V.isSkinnedMesh){Dt.setOptional(H,V,"bindMatrix"),Dt.setOptional(H,V,"bindMatrixInverse");const Jt=V.skeleton;Jt&&(Ce.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),Dt.setValue(H,"boneTexture",Jt.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(Dt.setOptional(H,V,"batchingTexture"),Dt.setValue(H,"batchingTexture",V._matricesTexture,T));const Rr=W.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0&&Ce.isWebGL2===!0)&&Ve.update(V,W,ei),(rs||$e.receiveShadow!==V.receiveShadow)&&($e.receiveShadow=V.receiveShadow,Dt.setValue(H,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ti.envMap.value=Oe,ti.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),rs&&(Dt.setValue(H,"toneMappingExposure",v.toneMappingExposure),$e.needsLights&&Cc(ti,Ar),de&&X.fog===!0&&ue.refreshFogUniforms(ti,de),ue.refreshMaterialUniforms(ti,X,Y,I,ge),sr.upload(H,Xo($e),ti,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(sr.upload(H,Xo($e),ti,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Dt.setValue(H,"center",V.center),Dt.setValue(H,"modelViewMatrix",V.modelViewMatrix),Dt.setValue(H,"normalMatrix",V.normalMatrix),Dt.setValue(H,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Jt=X.uniformsGroups;for(let Cr=0,Lc=Jt.length;Cr<Lc;Cr++)if(Ce.isWebGL2){const $o=Jt[Cr];tt.update($o,ei),tt.bind($o,ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ei}function Cc(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Pc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,N,W){Ne.get(E.texture).__webglTexture=N,Ne.get(E.depthTexture).__webglTexture=W;const X=Ne.get(E);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,N){const W=Ne.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,W=0){A=E,R=N,b=W;let X=!0,V=null,de=!1,we=!1;if(E){const Oe=Ne.get(E);Oe.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(H.FRAMEBUFFER,null),X=!1):Oe.__webglFramebuffer===void 0?T.setupRenderTarget(E):Oe.__hasExternalTextures&&T.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);const Xe=E.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(we=!0);const He=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[N])?V=He[N][W]:V=He[N],de=!0):Ce.isWebGL2&&E.samples>0&&T.useMultisampledRTT(E)===!1?V=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[W]:V=He,w.copy(E.viewport),z.copy(E.scissor),G=E.scissorTest}else w.copy(J).multiplyScalar(Y).floor(),z.copy(se).multiplyScalar(Y).floor(),G=Q;if(_e.bindFramebuffer(H.FRAMEBUFFER,V)&&Ce.drawBuffers&&X&&_e.drawBuffers(E,V),_e.viewport(w),_e.scissor(z),_e.setScissorTest(G),de){const Oe=Ne.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+N,Oe.__webglTexture,W)}else if(we){const Oe=Ne.get(E.texture),Xe=N||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.__webglTexture,W||0,Xe)}O=-1},this.readRenderTargetPixels=function(E,N,W,X,V,de,we){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){_e.bindFramebuffer(H.FRAMEBUFFER,Le);try{const Oe=E.texture,Xe=Oe.format,He=Oe.type;if(Xe!==mn&&me.convert(Xe)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ke=He===Ts&&(ye.has("EXT_color_buffer_half_float")||Ce.isWebGL2&&ye.has("EXT_color_buffer_float"));if(He!==jn&&me.convert(He)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(He===Vn&&(Ce.isWebGL2||ye.has("OES_texture_float")||ye.has("WEBGL_color_buffer_float")))&&!ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-X&&W>=0&&W<=E.height-V&&H.readPixels(N,W,X,V,me.convert(Xe),me.convert(He),de)}finally{const Oe=A!==null?Ne.get(A).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(E,N,W=0){const X=Math.pow(2,-W),V=Math.floor(N.image.width*X),de=Math.floor(N.image.height*X);T.setTexture2D(N,0),H.copyTexSubImage2D(H.TEXTURE_2D,W,0,0,E.x,E.y,V,de),_e.unbindTexture()},this.copyTextureToTexture=function(E,N,W,X=0){const V=N.image.width,de=N.image.height,we=me.convert(W.format),Le=me.convert(W.type);T.setTexture2D(W,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment),N.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,X,E.x,E.y,V,de,we,Le,N.image.data):N.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,X,E.x,E.y,N.mipmaps[0].width,N.mipmaps[0].height,we,N.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,X,E.x,E.y,we,Le,N.image),X===0&&W.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(E,N,W,X,V=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const de=E.max.x-E.min.x+1,we=E.max.y-E.min.y+1,Le=E.max.z-E.min.z+1,Oe=me.convert(X.format),Xe=me.convert(X.type);let He;if(X.isData3DTexture)T.setTexture3D(X,0),He=H.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)T.setTexture2DArray(X,0),He=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);const ke=H.getParameter(H.UNPACK_ROW_LENGTH),vt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Xt=H.getParameter(H.UNPACK_SKIP_PIXELS),Rt=H.getParameter(H.UNPACK_SKIP_ROWS),yn=H.getParameter(H.UNPACK_SKIP_IMAGES),dt=W.isCompressedTexture?W.mipmaps[V]:W.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,dt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,dt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,E.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,E.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,E.min.z),W.isDataTexture||W.isData3DTexture?H.texSubImage3D(He,V,N.x,N.y,N.z,de,we,Le,Oe,Xe,dt.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(He,V,N.x,N.y,N.z,de,we,Le,Oe,dt.data)):H.texSubImage3D(He,V,N.x,N.y,N.z,de,we,Le,Oe,Xe,dt),H.pixelStorei(H.UNPACK_ROW_LENGTH,ke),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Xt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Rt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,yn),V===0&&X.generateMipmaps&&H.generateMipmap(He),_e.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){R=0,b=0,A=null,_e.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Do?"display-p3":"srgb",t.unpackColorSpace=ot.workingColorSpace===Mr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pt?mi:Nl}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===mi?Pt:Ln}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Km extends nc{}Km.prototype.isWebGL1Renderer=!0;class Fo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new Fo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zm extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class gr extends an{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ui=new _t,pl=new _t,nr=[],ml=new _i,Jm=new _t,hs=new D,us=new Ps;class ic extends D{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ui),ml.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(ml)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ui),us.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(i),e.ray.intersectsSphere(us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),pl.multiplyMatrices(i,Ui),hs.matrixWorld=pl,hs.raycast(e,nr);for(let a=0,o=nr.length;a<o;a++){const l=nr[a];l.instanceId=r,l.object=this,t.push(l)}nr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],h=new F,c=new Ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const m=i+d/t*s;h.x=e*Math.cos(m),h.y=e*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/e+1)/2,c.y=(a[f+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ve extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],d=[],f=[],m=[];let g=0;const _=[],p=i/2;let u=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(m,2));function y(){const x=new F,R=new F;let b=0;const A=(t-e)/i;for(let O=0;O<=r;O++){const M=[],w=O/r,z=w*(t-e)+e;for(let G=0;G<=s;G++){const q=G/s,P=q*l+o,U=Math.sin(P),I=Math.cos(P);R.x=z*U,R.y=-w*i+p,R.z=z*I,d.push(R.x,R.y,R.z),x.set(U,A,I).normalize(),f.push(x.x,x.y,x.z),m.push(q,1-w),M.push(g++)}_.push(M)}for(let O=0;O<s;O++)for(let M=0;M<r;M++){const w=_[M][O],z=_[M+1][O],G=_[M+1][O+1],q=_[M][O+1];c.push(w,z,q),c.push(z,G,q),b+=6}h.addGroup(u,b,0),u+=b}function v(x){const R=g,b=new Ke,A=new F;let O=0;const M=x===!0?e:t,w=x===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*w,0),f.push(0,w,0),m.push(.5,.5),g++;const z=g;for(let G=0;G<=s;G++){const P=G/s*l+o,U=Math.cos(P),I=Math.sin(P);A.x=M*I,A.y=p*w,A.z=M*U,d.push(A.x,A.y,A.z),f.push(0,w,0),b.x=U*.5+.5,b.y=I*.5*w+.5,m.push(b.x,b.y),g++}for(let G=0;G<s;G++){const q=R+G,P=z+G;x===!0?c.push(P,P+1,q):c.push(P+1,P,q),O+=3}h.addGroup(u,O,x===!0?1:2),u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ve(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ft extends ve{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ft(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ls extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),h(i),c(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const v=new F,x=new F,R=new F;for(let b=0;b<t.length;b+=3)m(t[b+0],v),m(t[b+1],x),m(t[b+2],R),l(v,x,R,y)}function l(y,v,x,R){const b=R+1,A=[];for(let O=0;O<=b;O++){A[O]=[];const M=y.clone().lerp(x,O/b),w=v.clone().lerp(x,O/b),z=b-O;for(let G=0;G<=z;G++)G===0&&O===b?A[O][G]=M:A[O][G]=M.clone().lerp(w,G/z)}for(let O=0;O<b;O++)for(let M=0;M<2*(b-O)-1;M++){const w=Math.floor(M/2);M%2===0?(f(A[O][w+1]),f(A[O+1][w]),f(A[O][w])):(f(A[O][w+1]),f(A[O+1][w+1]),f(A[O+1][w]))}}function h(y){const v=new F;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function c(){const y=new F;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const x=p(y)/2/Math.PI+.5,R=u(y)/Math.PI+.5;a.push(x,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const v=a[y+0],x=a[y+2],R=a[y+4],b=Math.max(v,x,R),A=Math.min(v,x,R);b>.9&&A<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,v){const x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){const y=new F,v=new F,x=new F,R=new F,b=new Ke,A=new Ke,O=new Ke;for(let M=0,w=0;M<r.length;M+=9,w+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),b.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),O.set(a[w+4],a[w+5]),R.copy(y).add(v).add(x).divideScalar(3);const z=p(R);_(b,w+0,y,z),_(A,w+2,v,z),_(O,w+4,x,z)}}function _(y,v,x,R){R<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.vertices,e.indices,e.radius,e.details)}}class Zn extends Ls{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zn(e.radius,e.detail)}}class es extends Ls{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new es(e.radius,e.detail)}}class Oo extends Ls{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Oo(e.radius,e.detail)}}class qe extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let h=0;const c=[],d=new F,f=new F,m=[],g=[],_=[],p=[];for(let u=0;u<=i;u++){const y=[],v=u/i;let x=0;u===0&&a===0?x=.5/t:u===i&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){const b=R/t;d.x=-e*Math.cos(s+b*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+b*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(b+x,1-v),y.push(h++)}c.push(y)}for(let u=0;u<i;u++)for(let y=0;y<t;y++){const v=c[u][y+1],x=c[u][y],R=c[u+1][y],b=c[u+1][y+1];(u!==0||a>0)&&m.push(v,x,b),(u!==i-1||l<Math.PI)&&m.push(x,R,b)}this.setIndex(m),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qe(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class on extends Wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],h=[],c=new F,d=new F,f=new F;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(d,c).normalize(),l.push(f.x,f.y,f.z),h.push(g/s),h.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,u=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(_,p,y),a.push(p,u,y)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class $t extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class he extends is{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sc extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Qm extends sc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ro=new _t,gl=new F,_l=new F;class e0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;gl.setFromMatrixPosition(e.matrixWorld),t.position.copy(gl),_l.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_l),t.updateMatrixWorld(),ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ro),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class t0 extends e0{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class n0 extends sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new t0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class i0 extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class s0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=vl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vl(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ro);const Wn=document.getElementById("game-canvas"),Un=new nc({canvas:Wn,antialias:!0,preserveDrawingBuffer:!0});Un.setSize(window.innerWidth,window.innerHeight);Un.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Un.shadowMap.enabled=!0;Un.shadowMap.type=Tl;Un.toneMapping=bl;Un.toneMappingExposure=1.06;const Ae=new Zm;Ae.background=new Ue(1988520);Ae.fog=new Fo(9356796,85e-5);const Lt=new sn(65,window.innerWidth/window.innerHeight,.1,1600);Lt.up.set(0,1,0);Lt.rotation.order="YXZ";const Er=new F(-48,56,44).normalize(),rc=new Qm(16776171,3897016,.96);rc.position.set(0,120,0);Ae.add(rc);const ln=new n0(16774097,1.45);ln.position.set(-72,84,64);ln.castShadow=!0;ln.shadow.mapSize.width=2048;ln.shadow.mapSize.height=2048;ln.shadow.camera.near=5;ln.shadow.camera.far=240;const Tr=62;ln.shadow.camera.left=-Tr;ln.shadow.camera.right=Tr;ln.shadow.camera.top=Tr;ln.shadow.camera.bottom=-Tr;Ae.add(ln);window.addEventListener("resize",()=>{Lt.aspect=window.innerWidth/window.innerHeight,Lt.updateProjectionMatrix(),Un.setSize(window.innerWidth,window.innerHeight)});const xl={1:"Chapter 1: The Sleeping Guardian",2:"Chapter 2: The Missing Sky & Windmills",3:"Chapter 3: The Forgotten Makers",4:"Chapter 4: The Garden Above the World",5:"Chapter 5: The Last Star"},Ml=[{name:"☀️ Warm Afternoon",top:799866,mid:3307727,hor:14479615,cloudCrown:16776949,cloudSun:16774614,cloudLav:10405368,cloudMid:5803985,cloudDeep:3103119,sunInt:1.45},{name:"🌅 Golden Sunset",top:3874142,mid:12730636,hor:16639626,cloudCrown:16775149,cloudSun:16701354,cloudLav:16486972,cloudMid:12730636,cloudDeep:8138002,sunInt:1.25},{name:"🌌 Starlit Twilight",top:132631,mid:1976635,hor:3718648,cloudCrown:14742270,cloudSun:12248829,cloudLav:4674921,cloudMid:3359061,cloudDeep:988970,sunInt:.58},{name:"🌫️ Morning Cloud Mist",top:3359061,mid:6583435,hor:14870768,cloudCrown:16777215,cloudSun:15857145,cloudLav:13358561,cloudMid:9741240,cloudDeep:4674921,sunInt:.98}],Dn=[{id:"biplane",isCoreStar:!0,starIndex:1,title:"1. Crashed Biplane",region:"The Sunlit Hilltop",x:-7.5,z:10.5,found:!1,desc:"Your weathered cream-and-crimson biplane resting nose-down in the clover."},{id:"hat_stone",isCoreStar:!0,starIndex:2,title:"2. Hat-Shaped Stone",region:"The Sunlit Hilltop",x:8.2,z:9.2,found:!1,desc:"Grown-ups see only a hat, yet it is clearly a boa constrictor digesting an elephant."},{id:"baobab",isCoreStar:!0,starIndex:3,title:"3. Baobab Sprout",region:"The Sunlit Hilltop",x:-11.2,z:1.8,found:!1,desc:"A stubborn sprout that can be tended carefully and grown into a majestic landmark."},{id:"fox",isCoreStar:!0,starIndex:4,title:"4. The Quiet Fox",region:"The Sunlit Hilltop",x:11.8,z:1.2,found:!1,desc:"A russet fox sitting in the wildflowers who asks to be tamed across three patient visits."},{id:"rose",isCoreStar:!0,starIndex:5,title:"5. Rose Under a Glass Dome",region:"The Sunlit Hilltop",x:-5.2,z:-7.8,found:!1,desc:"A single crimson rose sheltered beneath a crystal bell jar."},{id:"sheep",isCoreStar:!0,starIndex:6,title:"6. The Little Sheep",region:"The Sunlit Hilltop",x:6.4,z:-8.5,found:!1,desc:"A woolly cloud-colored lamb grazing near the clover."},{id:"empty_box",isCoreStar:!0,starIndex:7,title:"7. Box with Three Air Holes",region:"The Sunlit Hilltop",x:9.5,z:-6,found:!1,desc:"A joined wooden crate pierced with three breathing holes for whatever you hold dear."},{id:"tapir",isCoreStar:!0,starIndex:8,title:"8. Dream-Eating Malayan Tapir",region:"The Sunlit Hilltop",x:-10.8,z:-8.8,found:!1,desc:"A gentle black-and-white tapir that dines on heavy dreams and leaves light ones behind."},{id:"shoebill",isCoreStar:!0,starIndex:9,title:"9. Contemplative Shoebill",region:"The Sunlit Hilltop",x:.6,z:-13.5,found:!1,desc:"A tall slate-blue bird that has been standing still thinking one deep thought for three days."},{id:"guardian_hand",isCoreStar:!0,starIndex:10,title:"10. The Sleeping Guardian’s Hand",region:"The Sunlit Hilltop",x:1.75,z:3.15,found:!1,desc:"The moss-covered stubby hand of the ancient robot resting on the summit grass."},{id:"sheep_bell",isCoreStar:!1,title:"Lost Silver Flock Bell",region:"The Sunlit Hilltop",x:14.8,z:-4.2,found:!1,desc:"A tiny silver bell chiming softly in the eastern grass for the little sheep."},{id:"pilot_compass",isCoreStar:!1,title:"Pilot’s Brass Compass & Logbook",region:"The Sunlit Hilltop",x:-14.2,z:8.2,found:!1,desc:"A brass sky-compass suggesting you have flown toward this hill in an older dream."},{id:"whisper_tree",isCoreStar:!1,title:"The Tree That Forgot a Name",region:"The Whispering Forest",x:-36,z:4,found:!1,desc:"An ancient emerald-barked tree whose leaves hum with a half-remembered lullaby."},{id:"forest_dream",isCoreStar:!1,title:"The Tapir’s Lost Forest Dream",region:"The Whispering Forest",x:-43,z:-4,found:!1,desc:"A floating orb of silver-emerald mist holding a forgotten dream of rain and starlight."},{id:"windmill_1",isCoreStar:!1,title:"First Sky-Windmill",region:"The Windmill Valley",x:34,z:5.5,found:!1,desc:"An old timber windmill whose cloth sails govern the eastern cloud currents."},{id:"windmill_2",isCoreStar:!1,title:"Second Sky-Windmill",region:"The Windmill Valley",x:42.5,z:-2,found:!1,desc:"The middle windmill overlooking the rolling sea of cumulus clouds."},{id:"windmill_3",isCoreStar:!1,title:"Third Sky-Windmill",region:"The Windmill Valley",x:36.5,z:-9,found:!1,desc:"The southern windmill that anchors the high cloud bridges."},{id:"observatory_scope",isCoreStar:!1,title:"The Great Brass Telescope",region:"The Broken Observatory",x:-24,z:-32,found:!1,desc:"An ancient brass telescope aimed at the constellations of the Guardian’s makers."},{id:"village_gardener",isCoreStar:!1,title:"Lina & Soren of the Cloud Village",region:"The Cloud Village",x:24,z:-31,found:!1,desc:"The cloud gardener and the old musician tending wind chimes above the cloud sea."},{id:"ruins_mural",isCoreStar:!1,title:"Ancient Mural of Ten Stars",region:"The Undercloud Ruins",x:28.5,z:-38,found:!1,desc:"Carved stone arches revealing that the ten stars are living memories left for the Guardian."},{id:"dream_altar",isCoreStar:!1,title:"Core Memory Altar",region:"The Guardian’s Dream World",x:0,z:-4,found:!1,desc:"The luminous heart of the Guardian’s dream where its final memory and future await."},{id:"lighthouse_beacon",isCoreStar:!1,title:"The Starfall Lighthouse Beacon",region:"The Starfall Lighthouse",x:-34,z:40,found:!1,desc:"An ancient rotating brass lantern casting a warm beam across the cloud peaks."},{id:"keeper_astrolabe",isCoreStar:!1,title:"The Sky-Keeper’s Astrolabe",region:"The Starfall Lighthouse",x:-36.5,z:43.5,found:!1,desc:"An engraved brass astrolabe tracing the flight paths of ancient cloud-ships."},{id:"radiant_lotus",isCoreStar:!1,title:"Radiant Cloud Lotus",region:"The Glass Conservatory",x:34,z:40,found:!1,desc:"A luminous indigo-and-gold lotus floating peacefully in the conservatory fountain."},{id:"botanist_log",isCoreStar:!1,title:"Botanist’s Log & Star-Seed Press",region:"The Glass Conservatory",x:36.5,z:37.5,found:!1,desc:"Pressed celestial flora and notes explaining how the islands bloom without soil."},{id:"celestial_skiff",isCoreStar:!1,title:"The Celestial Skiff “Zephyr”",region:"The Sky-Barge Docks",x:-2.5,z:-61,found:!1,desc:"A slender timber sky-boat with folded crimson canvas sails moored over the clouds."},{id:"station_gramophone",isCoreStar:!1,title:"Stationmaster’s Horn Gramophone",region:"The Sky-Barge Docks",x:3.5,z:-57.5,found:!1,desc:"A polished brass horn gramophone playing gentle waltzes across the empty pier."},{id:"resonant_bowl",isCoreStar:!1,title:"Resonant Bronze Cloud-Bowl",region:"The Cloud Hermit’s Pagoda",x:-3.5,z:63.5,found:!1,desc:"A hammered bronze bowl that hums harmonic frequencies when gently struck."},{id:"cherry_tea_set",isCoreStar:!1,title:"Steaming Jasmine Tea Set",region:"The Cloud Hermit’s Pagoda",x:2.5,z:61.5,found:!1,desc:"Two porcelain tea bowls and a cedar teapot under falling pink cherry blossoms."}],oc=[{id:1,title:"Memory I: Built by Star-Travelers",desc:"Gentle hands riveted warm white plates and tied a red ribbon on its head as a promise."},{id:2,title:"Memory II: Protector of the Hill",desc:"Through a hundred seasons of wind, the Guardian sheltered wildflowers from storms."},{id:3,title:"Memory III: Friend to Small Creatures",desc:"Foxes, lambs, and migratory birds slept safely beneath its mossy shoulders."},{id:4,title:"Memory IV: Keeper of the Cloud Bridges",desc:"Together with the three windmills, its hum kept the floating islands linked."},{id:5,title:"Memory V: Watching the Horizon",desc:"At the observatory it watched its makers sail into the deep cosmos, promising to return."},{id:6,title:"Memory VI: When the Chimes Grew Quiet",desc:"As centuries passed and the village quieted, the robot folded its hands in the clover."},{id:7,title:"Memory VII: Why the Ten Stars Were Scattered",desc:"Before dozing, it hid its favorite memories in ten simple things so a kind traveler might wake it."},{id:8,title:"Memory VIII: A New Dawn Above the Clouds",desc:"Woken by your voice, the Guardian realizes waiting is no longer lonely when shared."},{id:9,title:"Memory IX: The High Beacons & Sky-Barges",desc:"Long ago, the Starfall Lighthouse steered drifting celestial skiffs through rolling storm clouds to safety."},{id:10,title:"Memory X: The Garden of Rebirth",desc:"In the glass conservatory and cherry grove, seeds of light were kept warm so the islands would forever bloom."}],L={started:!1,paused:!1,inDialogue:!1,photoMode:!1,playerName:"Aria",chapter:1,starsFoundCount:0,guardianAwakened:!1,guardianAwakeningProgress:0,foxVisits:0,foxFollowing:!1,baobabPulled:!1,baobabStage:0,windmillsRepaired:0,observatoryRepaired:!1,villageRestoredCount:0,ruinsSolved:!1,inDreamWorld:!1,currentRegion:"The Sunlit Hilltop",weatherIndex:0,sensitivity:1,fov:65,invertY:!1,reducedMotion:!1,forceTouchUI:!1,isTouchDevice:typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0),tutorialSteps:{move:!1,look:!1,run:!1,interact:!1},memoriesFound:{},questsCompleted:{},endingChosen:null};function In(){const n=(L.playerName||"Traveler").trim();return n.length>0?n:"Traveler"}function dn(n,e){if(!L.memoriesFound[n]){L.memoriesFound[n]=!0;const t=oc.find(i=>i.id===n);t&&e&&e(`🌙 Unlocked ${t.title}`)}}function As(n,e=!1){try{const t={playerName:L.playerName,chapter:L.chapter,starsFoundCount:L.starsFoundCount,guardianAwakened:L.guardianAwakened,foxVisits:L.foxVisits,foxFollowing:L.foxFollowing,baobabStage:L.baobabStage,windmillsRepaired:L.windmillsRepaired,observatoryRepaired:L.observatoryRepaired,memoriesFound:L.memoriesFound,questsCompleted:L.questsCompleted,foundIds:Dn.filter(i=>i.found).map(i=>i.id)};localStorage.setItem("sleeping_guardian_save_v2",JSON.stringify(t)),!e&&n&&n("💾 Journey saved above the clouds!")}catch(t){console.warn("Could not save progress to localStorage",t)}}function r0(n,e,t=!1){try{const i=localStorage.getItem("sleeping_guardian_save_v2");if(!i){t&&n&&n(!1);return}const s=JSON.parse(i);L.playerName=s.playerName||"Aria",L.chapter=s.chapter||1,L.starsFoundCount=s.starsFoundCount||0,L.guardianAwakened=!!s.guardianAwakened,L.foxVisits=s.foxVisits||0,L.foxFollowing=!!s.foxFollowing,L.baobabStage=s.baobabStage||0,L.windmillsRepaired=s.windmillsRepaired||0,L.observatoryRepaired=!!s.observatoryRepaired,L.memoriesFound=s.memoriesFound||{},L.questsCompleted=s.questsCompleted||{};const r=new Set(s.foundIds||[]);Dn.forEach(a=>{a.found=r.has(a.id)}),e&&e(`Welcome back to the hill, ${In()}!`),t&&n&&n(!0)}catch(i){console.warn("Could not load progress from localStorage",i),t&&n&&n(!1)}}function o0(){Dn.forEach(n=>{n.found=!1}),L.starsFoundCount=0,L.chapter=1,L.guardianAwakened=!1,L.guardianAwakeningProgress=0,L.foxVisits=0,L.foxFollowing=!1,L.baobabPulled=!1,L.baobabStage=0,L.windmillsRepaired=0,L.observatoryRepaired=!1,L.villageRestoredCount=0,L.ruinsSolved=!1,L.inDreamWorld=!1,L.memoriesFound={},L.questsCompleted={}}const gt={ctx:null,muted:!1,windGain:null,windFilter:null,musicTimer:null,init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const n=window.AudioContext||window.webkitAudioContext;if(!n)return;this.ctx=new n;const e=this.ctx.sampleRate*3,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);let s=0,r=0,a=0,o=0,l=0,h=0,c=0;for(let m=0;m<e;m++){const g=Math.random()*2-1;s=.99886*s+g*.0555179,r=.99332*r+g*.0750759,a=.969*a+g*.153852,o=.8665*o+g*.3104856,l=.55*l+g*.5329522,h=-.7616*h-g*.016898,i[m]=(s+r+a+o+l+h+c+g*.5362)*.03,c=g*.115926}const d=this.ctx.createBufferSource();d.buffer=t,d.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=320,this.windFilter.Q.value=1.8,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.14,d.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ctx.destination),d.start(0);const f=[261.63,293.66,329.63,392,440,523.25,587.33,659.25];this.musicTimer=setInterval(()=>{if(!(this.muted||!L.started||L.paused)&&Math.random()<.68){const m=f[Math.floor(Math.random()*f.length)];this.playSoftNote(m,2.7,.035)}},2600)},updateWindSound(n){if(!this.ctx||this.muted||!this.windFilter||!this.windGain)return;const e=this.ctx.currentTime;this.windFilter.frequency.setTargetAtTime(230+n*270,e,.25),this.windGain.gain.setTargetAtTime(.08+n*.11,e,.25)},playSoftNote(n,e=1.8,t=.05){if(!this.ctx||this.muted)return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n,i),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(t,i+.08),r.gain.exponentialRampToValueAtTime(1e-4,i+e),s.connect(r),r.connect(this.ctx.destination),s.start(i),s.stop(i+e+.05)},playStarChime(){!this.ctx||this.muted||[523.25,659.25,783.99,1046.5].forEach((n,e)=>{setTimeout(()=>this.playSoftNote(n,1.9,.075),e*130)})},playGuardianAwakenChord(){!this.ctx||this.muted||[261.63,329.63,392,493.88,587.33,783.99].forEach((n,e)=>{setTimeout(()=>this.playSoftNote(n,3.8,.065),e*180)})},playFootstepGrass(n=!1){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(n?135:105,e),t.frequency.exponentialRampToValueAtTime(48,e+.09),i.gain.setValueAtTime(.028,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.1),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.11)},setGliding(n){if(!this.ctx||this.muted||!this.windGain||!this.windFilter)return;const e=this.ctx.currentTime;n?(this.windGain.gain.setTargetAtTime(.24,e,.15),this.windFilter.frequency.setTargetAtTime(480,e,.15)):(this.windGain.gain.setTargetAtTime(.12,e,.35),this.windFilter.frequency.setTargetAtTime(320,e,.35))},playLighthouseBell(){!this.ctx||this.muted||[220,440,554.37,659.25].forEach((n,e)=>{setTimeout(()=>this.playSoftNote(n,3.6,.06),e*140)})},playSingingBowl(){if(!this.ctx||this.muted)return;const n=this.ctx.currentTime;[380,382.4].forEach(e=>{const t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(e,n),i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(.045,n+.3),i.gain.exponentialRampToValueAtTime(1e-4,n+4.5),t.connect(i),i.connect(this.ctx.destination),t.start(n),t.stop(n+4.6)})},playGramophoneTune(){if(!this.ctx||this.muted)return;[392,493.88,587.33,783.99,659.25,587.33,493.88].forEach((e,t)=>{setTimeout(()=>this.playSoftNote(e,1.4,.04),t*260)})},playCloudBounce(){if(!this.ctx||this.muted)return;[329.63,440,554.37,659.25,880].forEach((e,t)=>{setTimeout(()=>this.playSoftNote(e,2.2,.07),t*90)})},toggleMute(n){return this.init(),this.muted=!this.muted,this.windGain&&this.ctx&&this.windGain.gain.setValueAtTime(this.muted?0:.12,this.ctx.currentTime),n&&(n.textContent=this.muted?"🔇 Muted":"🔊 Wind & Music"),this.muted}};function Bo(n,e){const t=Math.hypot(n,e),i=12.2*Math.exp(-(t*t)/265)+.25*Math.sin(n*.32)*Math.cos(e*.32),s=Math.hypot(n+38,e),r=7.6*Math.exp(-(s*s)/160);let a=-15;if(n>=-32&&n<=-13&&Math.abs(e)<3.4){const Q=(n+13)/-19;a=5.5+Math.sin(Q*Math.PI)*.85}const o=Math.hypot(n-38,e+2),l=7.9*Math.exp(-(o*o)/180);let h=-15;if(n>=13&&n<=32&&Math.abs(e+.5)<3.4){const Q=(n-13)/19;h=5.5+Math.sin(Q*Math.PI)*.85}const c=Math.hypot(n+24,e+32),d=8.5*Math.exp(-(c*c)/135);let f=-15;const m=((n+10)*-14+(e+10)*-22)/(14*14+22*22);if(m>=-.08&&m<=1.08){const Q=-10-14*m,B=-10-22*m;Math.hypot(n-Q,e-B)<3.3&&(f=5.3+Math.sin(Math.max(0,Math.min(1,m))*Math.PI)*1.1)}const g=Math.hypot(n-25,e+33),_=8.1*Math.exp(-(g*g)/155);let p=-15;const u=((n-10)*15+(e+10)*-23)/(15*15+23*23);if(u>=-.08&&u<=1.08){const Q=10+15*u,B=-10-23*u;Math.hypot(n-Q,e-B)<3.3&&(p=5.3+Math.sin(Math.max(0,Math.min(1,u))*Math.PI)*1.1)}const y=Math.hypot(n+34,e-40),v=8.4*Math.exp(-(y*y)/165);let x=-15;const R=((n+8)*-26+(e-12)*28)/(26*26+28*28);if(R>=-.06&&R<=1.06){const Q=-8-26*R,B=12+28*R;Math.hypot(n-Q,e-B)<3.3&&(x=5.4+Math.sin(Math.max(0,Math.min(1,R))*Math.PI)*1.1)}const b=Math.hypot(n-34,e-40),A=8.5*Math.exp(-(b*b)/175);let O=-15;const M=((n-8)*26+(e-12)*28)/(26*26+28*28);if(M>=-.06&&M<=1.06){const Q=8+26*M,B=12+28*M;Math.hypot(n-Q,e-B)<3.3&&(O=5.4+Math.sin(Math.max(0,Math.min(1,M))*Math.PI)*1.1)}const w=Math.hypot(n,e+58),z=7.9*Math.exp(-(w*w)/195);let G=-15;const q=((n+20)*20+(e+32)*-26)/(20*20+26*26);if(q>=-.06&&q<=1.06){const Q=-20+20*q,B=-32-26*q;Math.hypot(n-Q,e-B)<3.3&&(G=5.4+Math.sin(Math.max(0,Math.min(1,q))*Math.PI)*.95)}let P=-15;const U=((n-20)*-20+(e+32)*-26)/(20*20+26*26);if(U>=-.06&&U<=1.06){const Q=20-20*U,B=-32-26*U;Math.hypot(n-Q,e-B)<3.3&&(P=5.4+Math.sin(Math.max(0,Math.min(1,U))*Math.PI)*.95)}const I=Math.hypot(n,e-62),Y=8.2*Math.exp(-(I*I)/185);let j=-15;const K=((n+30)*30+(e-44)*18)/(30*30+18*18);if(K>=-.06&&K<=1.06){const Q=-30+30*K,B=44+18*K;Math.hypot(n-Q,e-B)<3.3&&(j=5.5+Math.sin(Math.max(0,Math.min(1,K))*Math.PI)*1.15)}let J=-15;const se=((n-30)*-30+(e-44)*18)/(30*30+18*18);if(se>=-.06&&se<=1.06){const Q=30-30*se,B=44+18*se;Math.hypot(n-Q,e-B)<3.3&&(J=5.5+Math.sin(Math.max(0,Math.min(1,se))*Math.PI)*1.15)}return Math.max(i,r,a,l,h,d,f,_,p,v,x,A,O,z,G,P,Y,j,J)}function Fe(n,e){if(L.inDreamWorld){const i=Math.hypot(n,e);return 42+Math.max(0,1.2-i*.05)}const t=Bo(n,e);return Math.max(1.2,t)}const ac={uTime:{value:0},uSunDir:{value:Er.clone()}};function a0(){const n=new Kn(210,210,210,210);n.rotateX(-Math.PI/2);const e=n.attributes.position,t=[];for(let c=0;c<e.count;c++){const d=e.getX(c),f=e.getZ(c),m=Bo(d,f);let g;if(m<1.85){const u=(1.85-m)*14.5;g=Math.max(-16.5,m-u)}else g=m;e.setY(c,g);const _=new Ue,p=.045*Math.sin(d*.65+g*1.4)*Math.cos(f*.65);g<2.15?_.setHSL(.58,.2,.38+p):d>=-31&&d<=-14&&Math.abs(f)<3.2||d>=14&&d<=31&&Math.abs(f+.5)<3.2?_.setHSL(.1,.34,.64+p):d<-22&&f>-16&&f<20?_.setHSL(.36,.54,.24+g/12*.12+p):f>52?_.setHSL(.95,.4,.42+p):d>20&&f>26?_.setHSL(.28,.62,.3+p):f<-48?_.setHSL(.08,.28,.45+p):_.setHSL(.26-g/14*.04,.6,.28+g/14*.16+p),t.push(_.r,_.g,_.b)}n.setAttribute("color",new lt(t,3)),n.computeVertexNormals();const i=new he({vertexColors:!0});i.onBeforeCompile=c=>{c.uniforms.uTime=ac.uTime,c.vertexShader=`varying vec3 vTerrainWorldPos;
`+c.vertexShader,c.vertexShader=c.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=`uniform float uTime;
varying vec3 vTerrainWorldPos;
`+c.fragmentShader,c.fragmentShader=c.fragmentShader.replace("#include <dithering_fragment>",`
      // Drifting cloud shadows across the island terrain and bridges
      float cloudShad = sin(vTerrainWorldPos.x * 0.065 - uTime * 0.28) * cos(vTerrainWorldPos.z * 0.065 + uTime * 0.18);
      float shadowMask = smoothstep(-0.2, 0.55, cloudShad);
      gl_FragColor.rgb *= mix(0.78, 1.06, shadowMask);
      #include <dithering_fragment>
      `)};const s=new D(n,i);s.receiveShadow=!0,s.castShadow=!0,Ae.add(s);const r=new he({color:5663104});[{x:0,z:0,r:21,d:19},{x:-38,z:0,r:13.5,d:15},{x:38,z:-2,r:14.5,d:16},{x:-24,z:-32,r:12.5,d:14},{x:25,z:-33,r:13.5,d:15},{x:-34,z:40,r:13.5,d:15},{x:34,z:40,r:14,d:15},{x:0,z:-58,r:15,d:17},{x:0,z:62,r:14.5,d:16}].forEach(c=>{const d=new D(new ft(c.r,c.d,20),r);d.rotation.x=Math.PI,d.position.set(c.x,1.5-c.d*.5,c.z),Ae.add(d)});const o=new he({color:14078929}),l=new he({color:7877903}),h=new xt({color:16707722});for(let c=-29;c<=-15;c+=3.5)[-2.4,2.4].forEach(d=>{const f=new D(new Je(.46,1.35,.46),o);if(f.position.set(c,Fe(c,d)+.55,d),f.castShadow=!0,Ae.add(f),Math.abs(c)%7===0){const m=new D(new qe(.16,10,10),h);m.position.set(c,Fe(c,d)+1.32,d),Ae.add(m)}});for(let c=15;c<=29;c+=3.5)[-2.9,1.9].forEach(d=>{const f=new D(new Je(.46,1.35,.46),o);if(f.position.set(c,Fe(c,d)+.55,d),f.castShadow=!0,Ae.add(f),Math.abs(c-1)%7===0){const m=new D(new qe(.16,10,10),h);m.position.set(c,Fe(c,d)+1.32,d),Ae.add(m)}});for(let c=.15;c<=.85;c+=.18){const d=-8-26*c,f=12+28*c,m=Fe(d,f),g=new D(new Je(.42,1.3,.42),o);g.position.set(d-1.8,m+.5,f);const _=new D(new qe(.15,8,8),h);_.position.set(d-1.8,m+1.25,f),Ae.add(g,_);const p=8+26*c,u=12+28*c,y=Fe(p,u),v=new D(new Je(.42,1.3,.42),o);v.position.set(p+1.8,y+.5,u);const x=new D(new qe(.15,8,8),h);x.position.set(p+1.8,y+1.25,u),Ae.add(v,x)}for(let c=.2;c<=.8;c+=.25){const d=-30+30*c,f=44+18*c,m=Fe(d,f),g=new D(new ve(.12,.12,1.2,8),l);g.position.set(d,m+.5,f),Ae.add(g);const _=30-30*c,p=44+18*c,u=Fe(_,p),y=new D(new ve(.12,.12,1.2,8),l);y.position.set(_,u+.5,p),Ae.add(y)}}let Ni=null,_n=null;const Mo=16,_r=[];for(let n=0;n<Mo;n++)_r.push(new wt(9999,9999,0,0));const Nt=[],So={uTime:{value:0},uWindDir:{value:new Ke(.85,-.52)},uWindStrength:{value:.65},uSunDir:{value:Er.clone()},uPlayerTrail:{value:_r}};function l0(n,e){for(let t=Nt.length-1;t>=0;t--)Nt[t].strength-=n*.48,Nt[t].strength<=0&&Nt.splice(t,1);(Nt.length===0||Math.hypot(e.x-Nt[Nt.length-1].x,e.z-Nt[Nt.length-1].z)>.42)&&(Nt.push({x:e.x,z:e.z,strength:1}),Nt.length>Mo&&Nt.shift());for(let t=0;t<Mo;t++)t<Nt.length?_r[t].set(Nt[t].x,Nt[t].z,Nt[t].strength,0):_r[t].set(9999,9999,0,0)}function c0(){const e=[],t=[],i=[],s=[],r=[{ox:0,oz:0,yaw:0,w:.064,h:.84,arch:.16},{ox:.035,oz:-.025,yaw:1.15,w:.056,h:.72,arch:.19}];let a=0;r.forEach(l=>{const h=Math.cos(l.yaw),c=Math.sin(l.yaw);for(let d=0;d<=6;d++){const f=d/6,m=l.w*(1-Math.pow(f,1.45)*.92),g=f*l.h,_=f*f*l.arch,p=(1-f)*.012,u=-m,y=_,v=m,x=_+p;e.push(l.ox+u*h-y*c,g,l.oz+u*c+y*h,l.ox+v*h-x*c,g,l.oz+v*c+x*h);const R=-.45*h-.88*c,b=-.45*c+.88*h,A=.45*h-.88*c,O=.45*c+.88*h;if(t.push(R,.25,b,A,.25,O),i.push(0,f,1,f),d<6){const M=a+d*2;s.push(M,M+1,M+2),s.push(M+1,M+3,M+2)}}a+=7*2});const o=new i0;return o.setAttribute("position",new lt(e,3)),o.setAttribute("normal",new lt(t,3)),o.setAttribute("uv",new lt(i,2)),o.setIndex(s),o}function fs(n=48e3,e=2200){Ni&&(Ae.remove(Ni),Ni.geometry.dispose()),_n&&(Ae.remove(_n),_n.geometry.dispose());const t=c0(),i=new Float32Array(n*4),s=new Float32Array(n*4),r=[];for(let f=0;f<n;f++){let m,g,_=0;const p=f/n;if(p<.38){const x=1.5+Math.sqrt(Math.random())*19.4,R=Math.random()*Math.PI*2;m=Math.cos(R)*x,g=Math.sin(R)*x}else if(p<.48){const x=Math.sqrt(Math.random())*11.4,R=Math.random()*Math.PI*2;m=-38+Math.cos(R)*x,g=Math.sin(R)*x,_=1}else if(p<.58){const x=Math.sqrt(Math.random())*12,R=Math.random()*Math.PI*2;m=38+Math.cos(R)*x,g=-2+Math.sin(R)*x}else if(p<.66){const x=Math.sqrt(Math.random())*9.6,R=Math.random()*Math.PI*2;m=-24+Math.cos(R)*x,g=-32+Math.sin(R)*x}else if(p<.74){const x=Math.sqrt(Math.random())*9.6,R=Math.random()*Math.PI*2;m=25+Math.cos(R)*x,g=-33+Math.sin(R)*x}else if(p<.82){const x=Math.sqrt(Math.random())*10.5,R=Math.random()*Math.PI*2;m=-34+Math.cos(R)*x,g=40+Math.sin(R)*x}else if(p<.9){const x=Math.sqrt(Math.random())*11,R=Math.random()*Math.PI*2;m=34+Math.cos(R)*x,g=40+Math.sin(R)*x}else if(p<.95){const x=Math.sqrt(Math.random())*9.5,R=Math.random()*Math.PI*2;m=0+Math.cos(R)*x,g=-58+Math.sin(R)*x}else{const x=Math.sqrt(Math.random())*10.8,R=Math.random()*Math.PI*2;m=0+Math.cos(R)*x,g=62+Math.sin(R)*x,_=2}const u=Fe(m,g),y=.82+.32*Math.sin(m*.45)*Math.cos(g*.45),v=(.68+Math.random()*.68)*y;i[f*4+0]=m,i[f*4+1]=u,i[f*4+2]=g,i[f*4+3]=v,s[f*4+0]=Math.random()*Math.PI*2,s[f*4+1]=Math.random()*Math.PI*2,s[f*4+2]=(Math.random()-.5)*.16,s[f*4+3]=_,r.length<e&&f%Math.max(1,Math.floor(n/e))===0&&r.push({x:m,y:u,z:g,hScale:v})}t.setAttribute("aOffset",new gr(i,4)),t.setAttribute("aOrient",new gr(s,4));const a=new Mn({uniforms:So,side:yt,vertexShader:`
      attribute vec4 aOffset;
      attribute vec4 aOrient;
      uniform float uTime;
      uniform vec2 uWindDir;
      uniform float uWindStrength;
      uniform vec4 uPlayerTrail[16];

      varying float vHeightRatio;
      varying float vWindWave;
      varying float vHueShift;
      varying float vIslandType;
      varying vec3 vWorldPos;
      varying vec3 vBladeNormal;
      varying float vEdgeCoord;

      // 2D procedural wind-gust field for organic rolling Ghibli meadow waves
      float windField(vec2 p) {
        return sin(p.x * 0.24 + p.y * 0.18 - uTime * 2.8) * 0.55
             + cos(p.x * 0.48 - p.y * 0.36 - uTime * 4.1) * 0.28
             + sin((p.x + p.y) * 0.12 - uTime * 1.6) * 0.17;
      }

      void main() {
        vHeightRatio = uv.y;
        vEdgeCoord = uv.x;
        vHueShift = aOrient.z;
        vIslandType = aOrient.w;

        float yaw = aOrient.x;
        float phase = aOrient.y;
        float hScale = aOffset.w;

        float c = cos(yaw);
        float s = sin(yaw);
        vec3 localPos = position;
        localPos.y *= hScale;

        vec3 rotated = vec3(
          localPos.x * c - localPos.z * s,
          localPos.y,
          localPos.x * s + localPos.z * c
        );

        vec3 rotNormal = vec3(
          normal.x * c - normal.z * s,
          normal.y,
          normal.x * s + normal.z * c
        );

        // Macro wind waves + individual blade rhythm flutter
        float bendFactor = pow(vHeightRatio, 1.6);
        vec2 windSamplePos = vec2(aOffset.x * uWindDir.x, aOffset.z * uWindDir.y);
        float gustWave = windField(aOffset.xz + vec2(phase * 0.4)) * 0.5 + 0.5;
        float microFlutter = sin(uTime * 5.2 + phase * 3.1) * 0.075;
        vWindWave = gustWave;

        float totalWindBend = (0.12 + gustWave * 0.44 * uWindStrength + microFlutter) * bendFactor;
        rotated.x += uWindDir.x * totalWindBend;
        rotated.z += uWindDir.y * totalWindBend;
        // Arc-length preservation: blade dips slightly as it bends in strong gusts
        rotated.y *= (1.0 - totalWindBend * 0.24);

        // Tilt normal toward the sky as the blade bends so gusts flash with golden sky-sheen
        rotNormal = normalize(rotNormal + vec3(uWindDir.x, 0.65 * gustWave, uWindDir.y) * totalWindBend);

        // GPU Footstep Trail Flattening (springs back smoothly as trail decays)
        for (int t = 0; t < 16; t++) {
          vec2 d = aOffset.xz - uPlayerTrail[t].xy;
          float distSq = dot(d, d);
          if (distSq < 1.65 && uPlayerTrail[t].z > 0.01) {
            float press = (1.0 - distSq / 1.65) * uPlayerTrail[t].z * bendFactor;
            vec2 pushDir = normalize(d + vec2(0.001));
            rotated.xz += pushDir * press * 0.58;
            rotated.y *= (1.0 - press * 0.70);
          }
        }

        vec3 worldPos = aOffset.xyz + rotated;
        vWorldPos = worldPos;
        vBladeNormal = rotNormal;
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      varying float vHeightRatio;
      varying float vWindWave;
      varying float vHueShift;
      varying float vIslandType;
      varying vec3 vWorldPos;
      varying vec3 vBladeNormal;
      varying float vEdgeCoord;
      uniform vec3 uSunDir;
      uniform float uTime;

      void main() {
        // Rich 3-stop hand-painted meadow palette with island biome adaptability
        vec3 rootColor = (vIslandType > 1.5)
          ? vec3(0.18, 0.12, 0.16)
          : (vIslandType > 0.5 ? vec3(0.05, 0.26, 0.19) : vec3(0.11, 0.30, 0.08));
        vec3 midColor = (vIslandType > 1.5)
          ? vec3(0.48, 0.32, 0.40)
          : (vIslandType > 0.5 ? vec3(0.16, 0.58, 0.40) : vec3(0.32, 0.64, 0.15));
        vec3 tipColor = (vIslandType > 1.5)
          ? vec3(0.96, 0.72, 0.82)
          : (vIslandType > 0.5 ? vec3(0.42, 0.88, 0.64) : vec3(0.68, 0.89, 0.26));

        // Subtle meadow patch hue warmth
        float patchWarmth = sin(vWorldPos.x * 0.22) * cos(vWorldPos.z * 0.22) * 0.06;
        tipColor.r += vHueShift * 0.42 + patchWarmth;
        tipColor.g += vHueShift * 0.24 + patchWarmth * 0.5;

        vec3 col = mix(rootColor, midColor, smoothstep(0.0, 0.48, vHeightRatio));
        col = mix(col, tipColor, smoothstep(0.42, 0.96, vHeightRatio));

        // 3D Rounded Spine Shading across the blade width + root ambient occlusion
        float spineHighlight = 1.0 - abs(vEdgeCoord - 0.5) * 0.32;
        float rootAO = smoothstep(0.0, 0.28, vHeightRatio) * 0.38 + 0.62;
        col *= spineHighlight * rootAO;

        // Directional sun lighting & anisotropic golden wind-ripple sheen
        vec3 N = normalize(vBladeNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndl = max(dot(N, L), 0.0) * 0.5 + 0.5;
        col *= (0.78 + 0.34 * ndl);

        // Travelling silver-gold gust highlight across the hilltop waves
        float gustSheen = pow(vWindWave, 2.3) * pow(vHeightRatio, 1.4);
        col += vec3(0.28, 0.30, 0.10) * gustSheen;

        // Warm translucent sun backlighting when looking toward the sun
        float sunBacklight = pow(max(dot(-V, L), 0.0), 2.8);
        col += vec3(0.36, 0.30, 0.07) * sunBacklight * vHeightRatio;

        // Drifting cloud shadows matching the terrain below
        float cloudShad = sin(vWorldPos.x * 0.065 - uTime * 0.28) * cos(vWorldPos.z * 0.065 + uTime * 0.18);
        float shadowMask = smoothstep(-0.2, 0.55, cloudShad);
        col *= mix(0.76, 1.05, shadowMask);

        gl_FragColor = vec4(col, 1.0);
      }
    `});Ni=new D(t,a),Ni.frustumCulled=!1,Ae.add(Ni);const o=new Zn(.115,1);o.scale(1.38,.56,1.38);const l=new he({color:16777215});_n=new ic(o,l,r.length);const h=new Et,c=new Ue,d=[16707722,16502760,9684477,16777215,16638023,16622767];for(let f=0;f<r.length;f++){const m=r[f];h.position.set(m.x,m.y+.52*m.hScale,m.z),h.scale.setScalar(.88+Math.random()*.68),h.rotation.set((Math.random()-.5)*.3,Math.random()*Math.PI,(Math.random()-.5)*.3),h.updateMatrix(),_n.setMatrixAt(f,h.matrix),c.setHex(d[f%d.length]),_n.setColorAt(f,c)}_n.instanceMatrix.needsUpdate=!0,_n.instanceColor&&(_n.instanceColor.needsUpdate=!0),Ae.add(_n)}const kt={};let ir=!1;const Gi={x:0,y:0};let rr=!1,yo=!1,wo=!1,oo=!1,jt=null,Eo=null,Rs=null,ps=null,ms=null,Cn=null,To=null;function h0({tutorialStep:n,advanceDialogue:e,triggerInteraction:t,togglePause:i,togglePhoto:s,useAbility:r,startNewGame:a}){jt=n,Eo=e,Rs=t,ps=i,ms=s,Cn=r,To=a}function u0(n,e){window.addEventListener("blur",()=>{ir=!1}),window.addEventListener("keydown",t=>{if(document.activeElement&&document.activeElement.tagName==="INPUT"){t.key==="Enter"&&!L.started&&To&&To();return}kt[t.code]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&jt&&jt("move"),(t.code==="ShiftLeft"||t.code==="ShiftRight")&&jt&&jt("run"),t.code==="Space"&&(L.started&&!L.paused&&!L.inDialogue&&t.preventDefault(),jt&&jt("run")),t.code==="KeyE"&&(t.preventDefault(),L.inDialogue?Eo&&Eo():L.started&&!L.paused&&Rs&&Rs()),t.code==="KeyM"&&L.started&&!L.inDialogue&&ps&&ps("map"),(t.code==="KeyO"||t.code==="KeyH")&&L.started&&!L.inDialogue&&!L.paused&&ms&&ms(),t.code==="Digit1"&&Cn&&Cn("pulse"),t.code==="Digit2"&&Cn&&Cn("wind"),t.code==="Digit3"&&Cn&&Cn("bloom"),t.code==="Digit5"&&Cn&&Cn("dream"),(t.code==="Escape"||t.code==="KeyP")&&(L.photoMode&&ms?ms():L.started&&ps&&ps("journal"))}),window.addEventListener("keyup",t=>{kt[t.code]=!1}),Wn.addEventListener("mousedown",()=>{if(!(!L.started||L.paused||L.inDialogue)&&(ir=!0,!L.isTouchDevice&&Wn.requestPointerLock))try{Wn.requestPointerLock()}catch{}}),window.addEventListener("mouseup",()=>{ir=!1}),window.addEventListener("mousemove",t=>{if(!(!L.started||L.paused||L.inDialogue)&&(document.pointerLockElement===Wn||ir)){const i=t.movementX||0,s=t.movementY||0;if(Math.abs(i)>160||Math.abs(s)>160)return;const r=Kt.clamp(i,-70,70),a=Kt.clamp(s,-70,70),o=.0022*L.sensitivity,l=L.invertY?1:-1;n.yaw-=r*o,n.pitch=Kt.clamp(n.pitch+l*a*o,-1.2,1.2),e(0),jt&&jt("look")}}),d0(n,e)}function d0(n,e){const t=document.getElementById("touch-controls");(L.isTouchDevice||L.forceTouchUI)&&(t.classList.remove("hidden"),t.classList.add("flex"));const i=document.getElementById("joystick-zone"),s=document.getElementById("joystick-knob");if(!i||!s)return;let r=null;i.addEventListener("touchstart",g=>{g.preventDefault();const _=g.changedTouches[0];r=_.identifier,o(_)},{passive:!1}),i.addEventListener("touchmove",g=>{g.preventDefault();for(let _=0;_<g.changedTouches.length;_++)g.changedTouches[_].identifier===r&&o(g.changedTouches[_])},{passive:!1});const a=()=>{r=null,Gi.x=0,Gi.y=0,s.style.transform="translate(0px, 0px)"};i.addEventListener("touchend",a),i.addEventListener("touchcancel",a);function o(g){const _=i.getBoundingClientRect(),p=_.left+_.width/2,u=_.top+_.height/2,y=_.width*.38;let v=g.clientX-p,x=g.clientY-u;const R=Math.hypot(v,x);R>y&&(v=v/R*y,x=x/R*y),s.style.transform=`translate(${v}px, ${x}px)`,Gi.x=v/y,Gi.y=x/y,jt&&jt("move")}let l=null,h=0,c=0;Wn.addEventListener("touchstart",g=>{if(!L.started||L.paused||L.inDialogue)return;const _=g.changedTouches[0];l=_.identifier,h=_.clientX,c=_.clientY},{passive:!0}),Wn.addEventListener("touchmove",g=>{if(!(!L.started||L.paused||L.inDialogue))for(let _=0;_<g.changedTouches.length;_++){const p=g.changedTouches[_];if(p.identifier===l){const u=Kt.clamp(p.clientX-h,-60,60),y=Kt.clamp(p.clientY-c,-60,60);h=p.clientX,c=p.clientY;const v=.0042*L.sensitivity,x=L.invertY?1:-1;n.yaw-=u*v,n.pitch=Kt.clamp(n.pitch+x*y*v,-1.2,1.2),e(0),jt&&jt("look")}}},{passive:!0});const d=document.getElementById("touch-btn-run"),f=document.getElementById("touch-btn-jump"),m=document.getElementById("touch-btn-glider");d&&d.addEventListener("touchstart",g=>{g.preventDefault(),rr=!rr,d.classList.toggle("bg-amber-500/40",rr)}),f&&f.addEventListener("touchstart",g=>{g.preventDefault(),yo=!0}),m&&m.addEventListener("touchstart",g=>{g.preventDefault(),wo=!0})}function f0(){const n=yo;return yo=!1,n}function p0(){const n=wo;return wo=!1,n}function m0(n,e){const t=navigator.getGamepads?navigator.getGamepads():[],i=t&&t[0];let s=0,r=0,a=!1;if(i){if(Math.abs(i.axes[0])>.15&&(s+=i.axes[0]),Math.abs(i.axes[1])>.15&&(r-=i.axes[1]),Math.abs(i.axes[2])>.15&&(e.yaw-=i.axes[2]*2.1*n*L.sensitivity),Math.abs(i.axes[3])>.15){const o=L.invertY?1:-1;e.pitch=Kt.clamp(e.pitch+o*i.axes[3]*1.7*n*L.sensitivity,-1.2,1.2)}i.buttons[0]&&i.buttons[0].pressed&&(a=!0),i.buttons[2]&&i.buttons[2].pressed?oo||(oo=!0,Rs&&Rs()):oo=!1}return{gpMoveRight:s,gpMoveForward:r,gpJump:a}}let Sl=null;function Qn(){const n=document.getElementById("star-pips-container");if(n){n.innerHTML="";for(let s=1;s<=10;s++){const r=document.createElement("span"),a=s<=L.starsFoundCount;r.className=`star-pip ${a?"lit":"unlit"}`,r.textContent="★",n.appendChild(r)}}const e=document.getElementById("star-count-text");e&&(e.textContent=`${L.starsFoundCount} / 10`);const t=document.getElementById("hud-chapter-badge");t&&(t.textContent=xl[L.chapter]||xl[1]);const i=document.getElementById("hud-quest-objective");i&&(L.starsFoundCount<10?i.textContent=`Discover the 10 hilltop stars (${10-L.starsFoundCount} remaining), ${In()}, then touch the Guardian’s hand.`:L.guardianAwakened?L.windmillsRepaired<3?i.textContent=`Explore the eastern Windmill Valley (${L.windmillsRepaired}/3 windmills turning) and the Whispering Forest.`:i.textContent="Visit the Observatory, Cloud Village, or press Key 5 to enter the Guardian’s Dream Sanctuary.":i.textContent=`All 10 stars shine, ${In()}! Return to the summit and touch the Guardian’s hand to wake it.`)}function it(n){const e=document.getElementById("toast-banner");e&&(e.textContent=n,e.classList.remove("hidden"),clearTimeout(Sl),Sl=setTimeout(()=>e.classList.add("hidden"),4200))}function lc(n){if(L.tutorialSteps[n])return;L.tutorialSteps[n]=!0;const e=document.getElementById(`tut-${n}`);e&&(e.classList.add("text-emerald-300","line-through","opacity-75"),e.innerHTML=e.innerHTML.replace("○","✓")),L.tutorialSteps.move&&L.tutorialSteps.look&&L.tutorialSteps.run&&L.tutorialSteps.interact&&setTimeout(cc,1800)}function cc(){const n=document.getElementById("tutorial-banner");n&&n.classList.add("hidden")}let vr=[],ji=0,or=null;function Ze({speaker:n,lines:e,onComplete:t}){if(L.inDialogue=!0,document.pointerLockElement&&document.exitPointerLock)try{document.exitPointerLock()}catch{}vr=e,ji=0,or=t||null,document.getElementById("dialogue-speaker").textContent=n,document.getElementById("dialogue-modal").classList.remove("hidden"),hc()}function hc(){const n=vr[ji]||"";document.getElementById("dialogue-text").textContent=n,document.getElementById("dialogue-step-badge").textContent=`${ji+1} / ${vr.length}`,gt.playSoftNote(440+ji*40,.5,.03)}function uc(){if(L.inDialogue){if(ji++,ji<vr.length)hc();else if(document.getElementById("dialogue-modal").classList.add("hidden"),L.inDialogue=!1,or){const n=or;or=null,n()}}}const dc=[];let Ss=null,Bt=null,hi=null,ui=null,ds=null,Hi=null;const fc=[],ao=new Ie;let ki=null,Hn=null,Vi=null;function g0(){const n=new he({color:8736014}),e=new he({color:4528643}),t=new he({color:16708551}),i=new he({color:14427686}),s=new he({color:9741240}),r=new $t({color:14251782,roughness:.35,metalness:.65}),a=new xt({color:16638023}),o=new Ie,l=Fe(-7.5,10.5);o.position.set(-7.5,l+.42,10.5),o.rotation.set(.46,.65,-.16);const h=new D(new ve(.42,.22,3.2,16),t);h.rotation.x=Math.PI/2;const c=new D(new ve(.44,.42,.58,16),i);c.rotation.x=Math.PI/2,c.position.z=1.62;const d=new D(new on(.32,.06,10,18),e);d.rotation.x=Math.PI/2,d.position.set(0,.36,-.15);const f=new D(new Je(4.2,.09,.78),i);f.position.set(0,.68,.35);const m=new D(new Je(3.8,.09,.74),t);m.position.set(0,-.18,.35),[-1.35,1.35].forEach($=>{const Z=new D(new ve(.035,.035,.86,8),e);Z.position.set($,.25,.35),o.add(Z)}),[-.55,.55].forEach($=>{const Z=new D(new on(.22,.07,10,16),e);Z.rotation.y=Math.PI/2,Z.position.set($,-.58,.85),o.add(Z)});const g=new D(new Je(.08,.68,.55),i);g.position.set(0,.34,-1.45);const _=new D(new Je(1.35,.07,.45),t);_.position.set(0,.12,-1.45),Ss=new D(new Je(1.55,.15,.06),e),Ss.position.set(0,0,1.96),o.add(h,c,d,f,m,g,_,Ss),Ae.add(o);const p=new Ie,u=Fe(8.2,9.2);p.position.set(8.2,u,9.2);const y=new D(new ve(1.4,1.65,.24,24),s),v=new D(new qe(.74,22,18),s);v.scale.set(1.32,.95,.88),v.position.set(-.18,.48,0);const x=new D(new qe(.44,18,14),s);x.position.set(.65,.34,0),p.add(y,v,x),Ae.add(p),Hi=new Ie;const R=Fe(-11.2,1.8);Hi.position.set(-11.2,R,1.8);const b=new D(new ve(.18,.32,1.15,12),n);b.position.y=.55;const A=new D(new Zn(.58,1),new he({color:5078031}));A.position.set(0,1.25,0);const O=new D(new Zn(.42,1),new he({color:6660877}));O.position.set(.32,1.12,.18),Hi.add(b,A,O),Ae.add(Hi),Bt=new Ie;const M=Fe(11.8,1.2);Bt.position.set(11.8,M,1.2);const w=new he({color:15357964}),z=new D(new ve(.22,.3,.68,14),w);z.position.y=.36;const G=new D(new qe(.21,12,12),t);G.position.set(0,.45,.16);const q=new D(new qe(.25,16,14),w);q.position.set(0,.74,.16);const P=new D(new ft(.11,.28,10),t);P.rotation.x=Math.PI/2,P.position.set(0,.72,.42),[-.14,.14].forEach($=>{const Z=new D(new ft(.08,.24,8),w);Z.position.set($,.98,.14),Bt.add(Z)});const U=new D(new ft(.19,.65,12),w);U.position.set(0,.34,-.38),U.rotation.x=-.88;const I=new D(new qe(.14,10,10),t);I.position.set(0,.52,-.62),Bt.add(z,G,q,P,U,I),Ae.add(Bt);const Y=new Ie,j=Fe(-5.2,-7.8);Y.position.set(-5.2,j,-7.8);const K=new D(new ve(.52,.62,.48,22),s);K.position.y=.24;const J=new D(new ve(.025,.025,.42,8),new he({color:1409085}));J.position.y=.65;const se=new D(new Zn(.19,1),i);se.position.y=.88;const Q=new D(new ve(.4,.44,.96,22),new he({color:14742270,transparent:!0,opacity:.42}));Q.position.y=.92;const B=new D(new qe(.09,12,12),r);B.position.y=1.44,Y.add(K,J,se,Q,B),Ae.add(Y),hi=new Ie;const ee=Fe(6.4,-8.5);hi.position.set(6.4,ee,-8.5);const ce=new he({color:3359061}),ge=new D(new qe(.48,18,16),t);ge.scale.set(1.15,.95,1.35),ge.position.y=.56;const fe=new D(new qe(.36,14,14),t);fe.position.set(0,.78,-.05);const Re=new D(new qe(.25,14,14),ce);Re.position.set(0,.68,.56),[[-.22,.3],[.22,.3],[-.22,-.3],[.22,-.3]].forEach(([$,Z])=>{const ie=new D(new ve(.06,.05,.42,8),ce);ie.position.set($,.21,Z),hi.add(ie)}),hi.add(ge,fe,Re),Ae.add(hi);const Pe=new Ie,Te=Fe(9.5,-6);Pe.position.set(9.5,Te+.26,-6);const Ye=new D(new Je(.92,.54,.62),n);for(let $=-1;$<=1;$++){const Z=new D(new wr(.065,14),new xt({color:988970}));Z.position.set($*.24,.04,.315),Pe.add(Z)}Pe.add(Ye),Ae.add(Pe),ui=new Ie;const H=Fe(-10.8,-8.8);ui.position.set(-10.8,H,-8.8);const ut=new he({color:1976635}),ye=new D(new qe(.48,18,16),t);ye.scale.set(1.02,.9,1.38),ye.position.y=.58;const Ce=new D(new qe(.4,16,14),ut);Ce.position.set(0,.64,.56);const _e=new D(new ve(.11,.17,.42,12),ut);_e.rotation.x=1.28,_e.position.set(0,.56,.92),[[-.24,.35],[.24,.35],[-.24,-.35],[.24,-.35]].forEach(([$,Z])=>{const ie=new D(new ve(.08,.07,.45,10),ut);ie.position.set($,.22,Z),ui.add(ie)}),ui.add(ye,Ce,_e),Ae.add(ui),ds=new Ie;const rt=Fe(.6,-13.5);ds.position.set(.6,rt,-13.5);const Ne=new he({color:6583435}),T=new D(new qe(.36,16,14),Ne);T.scale.set(.88,1.35,1.05),T.position.y=.92;const S=new D(new qe(.25,14,14),Ne);S.position.set(0,1.52,.12);const k=new D(new ft(.19,.48,10),r);k.rotation.x=1.48,k.position.set(0,1.46,.46),[-.12,.12].forEach($=>{const Z=new D(new ve(.035,.035,.65,8),ce);Z.position.set($,.32,0),ds.add(Z)}),ds.add(T,S,k),Ae.add(ds),_0(),Dn.forEach($=>{const Z=$.id==="dream_altar"?43.2:Fe($.x,$.z)+1.55,ie=new D(new Oo($.isCoreStar?.25:.2,0),a.clone());ie.position.set($.x,Z,$.z),Ae.add(ie),dc.push({secret:$,mesh:ie,baseY:Z})})}function _0(){const n=new he({color:6045747}),e=new he({color:1096065}),t=new he({color:3462041});[[-36,4],[-42,3.2],[-35,-5],[-43,-4],[-39,7.2],[-33,-2.5]].forEach(([te,C],oe)=>{const ae=Fe(te,C),xe=new Ie;xe.position.set(te,ae,C);const Me=new D(new ve(.36,.62,3.8,12),n);Me.position.y=1.9,Me.castShadow=!0;const et=new D(new es(oe===0?2.5:1.95,2),e);et.scale.set(1.2,.85,1.2),et.position.y=4.1;const Qe=new D(new es(1.35,2),t);Qe.position.set(.3,5.2,-.2),xe.add(Me,et,Qe),Ae.add(xe)}),[[34,5.5],[42.5,-2],[36.5,-9]].forEach(([te,C])=>{const oe=Fe(te,C),ae=new Ie;ae.position.set(te,oe,C);const xe=new D(new ve(1.35,1.58,1.8,14),new he({color:9741240}));xe.position.y=.9;const Me=new D(new ve(.88,1.32,4.4,14),new he({color:16708551}));Me.position.y=3.8,Me.castShadow=!0;const et=new D(new ft(1.18,1.55,14),new he({color:11817737}));et.position.y=6.7;const Qe=new Ie;Qe.position.set(0,5.1,1.05);for(let pt=0;pt<4;pt++){const St=new Ie;St.rotation.z=pt*Math.PI/2;const st=new D(new Je(.12,3.1,.12),n);st.position.y=1.55;const At=new D(new Je(.48,2.3,.04),new he({color:16776171}));At.position.set(.18,1.65,.04),St.add(st,At),Qe.add(St)}fc.push(Qe),ae.add(xe,Me,et,Qe),Ae.add(ae)});const r=Fe(-24,-32),a=new Ie;a.position.set(-24,r,-32);const o=new D(new ve(2.8,3.1,2.6,24),new he({color:14870768}));o.position.y=1.3;const l=new D(new qe(2.75,24,16,0,Math.PI*2,0,Math.PI*.5),new he({color:13358561}));l.position.y=2.55;const h=new D(new ve(.32,.48,4.1,16),new $t({color:14251782,roughness:.3,metalness:.7}));h.position.set(0,3.3,1.1),h.rotation.x=-.58,a.add(o,l,h),Ae.add(a);const c=Fe(24,-31),d=new Ie;d.position.set(24,c,-31);const f=new D(new ve(2.8,3,.35,18),new he({color:16639626}));f.position.y=.18;const m=new D(new ft(2.9,1.4,8),new he({color:14427686}));m.position.y=3.2;for(let te=0;te<4;te++){const C=te*Math.PI/2+.4,oe=new D(new ve(.12,.12,2.6,10),n);oe.position.set(Math.cos(C)*2.1,1.45,Math.sin(C)*2.1),d.add(oe)}d.add(f,m),Ae.add(d),ao.position.set(0,42,0);const g=new D(new ve(18,14,1.4,32),new he({color:12891645}));g.position.y=-.5;const _=new D(new on(6.8,.18,14,56),new xt({color:16707722}));_.position.set(0,4.5,-4),ao.add(g,_),Ae.add(ao);const p=Fe(-34,40),u=new Ie;u.position.set(-34,p,40);const y=new D(new ve(3.6,4.2,1.8,18),new he({color:9741240}));y.position.y=.9;const v=new D(new ve(2.1,3.4,11.5,18),new he({color:16708551}));v.position.y=7.45,v.castShadow=!0;const x=new D(new ve(3.2,3.2,.45,18),new he({color:6583435}));x.position.y=13.4;const R=new D(new on(3.05,.08,8,24),new he({color:3359061}));R.rotation.x=Math.PI/2,R.position.y=13.9;const b=new D(new ve(2.1,2.1,2.2,16),new he({color:14742270,transparent:!0,opacity:.55}));b.position.y=14.7;const A=new D(new ft(2.5,1.8,16),new he({color:1013358}));A.position.y=16.7;const O=new D(new ve(.06,.1,1.6,8),new $t({color:14251782,roughness:.3,metalness:.7}));O.position.y=18,ki=new Ie,ki.position.set(0,14.7,0);const M=new D(new ft(2.4,24,16,1,!0),new xt({color:16707722,transparent:!0,opacity:.32,side:yt,depthWrite:!1,blending:lr}));M.rotation.x=Math.PI/2,M.position.z=12,ki.add(M),u.add(y,v,x,R,b,A,O,ki),Ae.add(u);const w=Fe(-36.5,43.5),z=new Ie;z.position.set(-36.5,w,43.5);const G=new D(new ve(.35,.45,1.2,12),new he({color:14078929}));G.position.y=.6;const q=new D(new on(.55,.04,8,20),new $t({color:14251782,roughness:.3,metalness:.7}));q.position.y=1.35,q.rotation.x=.45;const P=new D(new on(.42,.035,8,20),new $t({color:16096779,roughness:.3,metalness:.7}));P.position.y=1.35,P.rotation.y=.85,z.add(G,q,P),Ae.add(z);const U=Fe(34,40),I=new Ie;I.position.set(34,U,40);const Y=new D(new Je(9.6,.85,12),new he({color:10105874}));Y.position.y=.42;const j=new he({color:1980958});for(let te=-5;te<=5;te+=2.5){const C=new D(new on(4.2,.09,8,20,Math.PI),j);C.position.set(0,.85,te),I.add(C)}const K=new D(new ve(4.15,4.15,10.5,16,1,!0,0,Math.PI),new he({color:14412542,transparent:!0,opacity:.38,side:yt}));K.rotation.z=Math.PI/2,K.position.set(0,.85,0);const J=new D(new ve(2.1,2.4,.65,18),new he({color:14870768}));J.position.y=1.15;const se=new D(new ve(1.95,1.95,.05,18),new $t({color:3718648,roughness:.1,metalness:.3}));se.position.y=1.48,Hn=new Ie,Hn.position.set(0,1.55,0);const Q=new D(new qe(.18,10,10),new xt({color:16707722}));Hn.add(Q);for(let te=0;te<8;te++){const C=new D(new ft(.12,.45,6),new he({color:6809849}));C.rotation.z=.9,C.rotation.y=te*Math.PI/4,C.position.y=.06,Hn.add(C)}const B=new Ie;B.position.set(2.5,.85,-2.5);const ee=new D(new Je(1.5,.08,.85),new he({color:7877903}));ee.position.y=.85;const ce=new D(new Je(.42,.06,.32),new he({color:16638023}));ce.position.set(.1,.92,0),B.add(ee,ce),I.add(Y,K,J,se,Hn,B),Ae.add(I);const ge=Fe(0,-58),fe=new Ie;fe.position.set(0,ge,-58);const Re=new he({color:7877903}),Pe=new D(new Je(7.2,.45,14.5),Re);Pe.position.y=.22,[[-3.1,-5.5],[3.1,-5.5],[-3.1,0],[3.1,0],[-3.1,5.5],[3.1,5.5]].forEach(([te,C])=>{const oe=new D(new ve(.24,.24,8.5,8),new he({color:4528643}));oe.position.set(te,-3.8,C),fe.add(oe)});const Te=new Ie;Te.position.set(2.2,.45,4.2);const Ye=new D(new ft(1.8,1.2,6),new he({color:165063}));Ye.position.y=2.4;const H=new D(new qe(.15,8,8),new xt({color:16707722}));H.position.y=1.9,Te.add(Ye,H),fe.add(Te);const ut=new Ie;ut.position.set(-2.5,.1,-3),ut.rotation.y=.22;const ye=new D(new Je(1.6,.75,4.8),new he({color:10105874}));ye.position.y=.35;const Ce=new D(new ft(.9,1.6,8),new he({color:8138002}));Ce.rotation.x=-Math.PI/2,Ce.position.set(0,.35,-2.8);const _e=new D(new ve(.08,.1,4.2,8),Re);_e.position.set(0,2.2,-.4);const rt=new D(new Je(.05,2.8,1.6),new he({color:14427686}));rt.position.set(.1,2.4,.4),ut.add(ye,Ce,_e,rt),fe.add(ut);const Ne=new Ie;Ne.position.set(3.2,.45,.5);const T=new D(new Je(.9,.9,.9),Re);T.position.y=.45,gramoDisc=new D(new ve(.28,.28,.04,16),new he({color:988970})),gramoDisc.position.y=.93;const S=new D(new ft(.42,.85,14),new $t({color:14251782,roughness:.3,metalness:.7}));S.rotation.x=-1.1,S.position.set(0,1.32,-.2),Ne.add(T,gramoDisc,S),fe.add(Ne),fe.add(Pe),Ae.add(fe);const k=Fe(0,62),$=new Ie;$.position.set(0,k,62);const Z=new D(new ve(5.8,6.4,.75,8),new he({color:14078929}));Z.position.y=.38;const ie=new he({color:12730636}),Se=new he({color:4472892}),ue=new $t({color:16096779,roughness:.3,metalness:.7}),pe=new D(new ft(4.8,1.4,4),Se);pe.position.y=3.2,pe.rotation.y=Math.PI/4;for(let te=0;te<4;te++){const C=te*Math.PI/2+Math.PI/4,oe=new D(new ve(.14,.14,2.6,8),ie);oe.position.set(Math.cos(C)*2.8,1.7,Math.sin(C)*2.8),$.add(oe)}const be=new D(new ft(3.6,1.2,4),Se);be.position.y=5.2,be.rotation.y=Math.PI/4;const Be=new D(new ft(2.4,1,4),Se);Be.position.y=6.9,Be.rotation.y=Math.PI/4;const re=new D(new ve(.05,.12,1.8,8),ue);re.position.y=8.1,[-2.8,2.8].forEach(te=>{const C=new Ie;C.position.set(te,.75,-3.8);const oe=new D(new ve(.2,.25,.9,6),new he({color:9741240}));oe.position.y=.45;const ae=new D(new Je(.42,.4,.42),new xt({color:16707722}));ae.position.y=1.05;const xe=new D(new ft(.55,.35,6),new he({color:6583435}));xe.position.y=1.4,C.add(oe,ae,xe),$.add(C)});const nt=new he({color:4859920}),Ve=new he({color:16502760});[[-4.5,2.2],[4.5,1.8]].forEach(([te,C])=>{const oe=new Ie;oe.position.set(te,.75,C);const ae=new D(new ve(.28,.42,3.2,8),nt);ae.position.y=1.6;const xe=new D(new qe(1.8,12,10),Ve);xe.scale.set(1.4,.9,1.3),xe.position.y=3.6;const Me=new D(new qe(1.2,10,8),Ve);Me.position.set(.6,4.4,-.4),oe.add(ae,xe,Me),$.add(oe)});const De=new Ie;De.position.set(2.5,.75,-.5);const Ee=new D(new ve(.85,.9,.35,12),Re);Ee.position.y=.18;const me=new D(new qe(.14,10,10),new he({color:417606}));me.position.y=.46;const ze=new D(new ve(.06,.05,.09,8),new he({color:16777215}));ze.position.set(.24,.42,.12);const tt=new D(new ve(.06,.05,.09,8),new he({color:16777215}));tt.position.set(-.22,.42,-.15),De.add(Ee,me,ze,tt),$.add(De),Vi=new Ie,Vi.position.set(-3.5,.75,1.5);const ct=new D(new ve(.38,.42,.15,12),new he({color:9647082}));ct.position.y=.08;const Ge=new D(new qe(.28,16,12,0,Math.PI*2,Math.PI*.4,Math.PI*.6),new $t({color:14251782,roughness:.25,metalness:.85}));Ge.position.y=.32,Ge.rotation.x=Math.PI,Vi.add(ct,Ge),$.add(Vi),$.add(Z,pe,be,Be,re),Ae.add($)}function v0(n,e,t,i){Ss&&(Ss.rotation.z+=n*(2.5+t*5.5)),fc.forEach((s,r)=>{const a=r<L.windmillsRepaired?2.2:.38;s.rotation.z+=n*t*a}),L.foxFollowing&&Bt&&!L.inDreamWorld&&Math.hypot(i.x-Bt.position.x,i.z-Bt.position.z)>3.2&&(Bt.position.x=Kt.lerp(Bt.position.x,i.x-1.8,n*1.8),Bt.position.z=Kt.lerp(Bt.position.z,i.z-1.8,n*1.8),Bt.position.y=Fe(Bt.position.x,Bt.position.z)),hi&&(hi.rotation.y=Math.sin(e*.7)*.12),ui&&(ui.rotation.y=Math.cos(e*.5)*.08),ki&&(ki.rotation.y+=n*.68),gramoDisc&&(gramoDisc.rotation.y+=n*2.8),Hn&&(Hn.position.y=1.55+Math.sin(e*1.8)*.04,Hn.rotation.y+=n*.35),Vi&&(Vi.rotation.y=Math.sin(e*.4)*.05),dc.forEach(s=>{s.mesh.position.y=s.baseY+Math.sin(e*2.4+s.secret.x)*.16,s.mesh.rotation.y+=n*1.4,s.mesh.material.color.setHex(s.secret.found?3462041:16638023)})}const en=new Ie;let Vt=null,Xn=null,qn=null,Wi=null,Xi=null,Fi=null,ys=null;const ar=[],bo=[];function x0(){const n=Fe(0,0);en.position.set(0,n-.12,0);const e=new $t({color:15067115,roughness:.72,metalness:.08}),t=new $t({color:13358561,roughness:.65,metalness:.15}),i=new he({color:5078031}),s=new he({color:6660877}),r=new $t({color:4674921,roughness:.45,metalness:.45}),a=new he({color:14427686,side:yt}),o=new D(new qe(2.22,32,24),e);o.scale.set(1.16,.92,1.08),o.position.y=1.55,o.castShadow=!0,o.receiveShadow=!0,en.add(o);const l=new D(new ve(1.75,2.28,1.55,28),t);l.position.y=2.45,l.castShadow=!0,en.add(l);const h=new D(new on(.42,.065,14,28),r);h.position.set(0,2.15,2.16),en.add(h),ys=new D(new wr(.36,24),new xt({color:6583435})),ys.position.set(0,2.15,2.18),en.add(ys),[-2.05,2.05].forEach(w=>{const z=new D(new qe(.76,20,18),t);z.scale.set(1.1,.9,1.05),z.position.set(w,2.65,.25),z.castShadow=!0,en.add(z)});for(let w=0;w<22;w++){const z=w/22*Math.PI*2,G=new D(new Zn(.42+w%3*.14,1),w%2===0?i:s);G.scale.set(1.35,.45,1.25),G.position.set(Math.cos(z)*1.55,3.05+Math.sin(w*1.7)*.22,Math.sin(z)*1.4),en.add(G)}const c=new D(new ve(.42,.48,2.15,18),e);c.position.set(-2.1,1.25,1.25),c.rotation.set(.78,0,-.32),c.castShadow=!0,en.add(c);const d=new D(new qe(.58,18,18),e);d.position.set(-1.75,.34,2.68),en.add(d),Fi=new Ie,Fi.position.set(1.9,1.45,.95);const f=new D(new ve(.42,.48,2.15,18),e);f.position.set(0,-.3,.85),f.rotation.x=1.05,Fi.add(f);const m=new D(new qe(.62,20,20),e);m.position.set(-.15,-1.12,2.18);for(let w=-1;w<=1;w++){const z=new D(new ve(.13,.15,.45,12),t);z.rotation.x=1.35,z.position.set(-.15+w*.22,-1.26,2.68),Fi.add(z)}const g=new D(new Zn(.44,1),s);g.scale.set(1.25,.42,1.25),g.position.set(-.15,-.68,2.18),Fi.add(m,g),en.add(Fi),Vt=new Ie,Vt.position.set(0,3.85,.28),Vt.rotation.x=.24;const _=new D(new qe(1.42,32,24),e);_.scale.set(1.16,.94,1.04),_.castShadow=!0,Vt.add(_);const p=new D(new qe(1.12,18,12),i);p.scale.set(1.1,.38,1),p.position.set(-.1,1.12,-.1),Vt.add(p);const u=new ve(.38,.38,.22,24);u.rotateX(Math.PI/2);const y=new D(u,r);y.position.set(-.54,.08,1.32);const v=y.clone();v.position.x=.54,Vt.add(y,v);const x=new qe(.31,20,20);Xn=new D(x,new xt({color:9741240})),qn=new D(x,new xt({color:9741240})),Xn.position.set(-.54,.08,1.36),qn.position.set(.54,.08,1.36),Vt.add(Xn,qn);const R=new qe(.34,18,14,0,Math.PI*2,0,Math.PI*.54);Wi=new D(R,t),Xi=new D(R,t),Wi.position.copy(Xn.position),Xi.position.copy(qn.position),Wi.rotation.x=.32,Xi.rotation.x=.32,Vt.add(Wi,Xi);const b=new Ie;b.position.set(.34,1.26,.16),b.rotation.z=-.15;const A=new D(new qe(.19,14,14),a),O=new D(new on(.34,.12,12,22),a);O.position.set(-.36,.08,0),O.scale.set(1.22,.78,.65);const M=O.clone();M.position.set(.36,.08,0),b.add(A,O,M);for(let w=0;w<8;w++){const z=new Kn(.24,.29),G=new D(z,a),q=new D(z,a);G.position.set(-.18-w*.08,-.15-w*.21,-w*.06),q.position.set(.18+w*.06,-.15-w*.21,-w*.06),b.add(G,q),ar.push(G),bo.push(q)}Vt.add(b),en.add(Vt),Ae.add(en)}function M0(n,e,t,i){for(let s=0;s<ar.length;s++){const r=Math.sin(i*1.9-s*.55)*(.16+t*.25);ar[s].rotation.z=.25+r,ar[s].rotation.x=Math.cos(i*1.4-s*.4)*.22,bo[s].rotation.z=-.2+r*.9,bo[s].rotation.x=Math.sin(i*1.5-s*.4)*.22}if(Vt)if(L.guardianAwakened){L.guardianAwakeningProgress=Math.min(1,L.guardianAwakeningProgress+n*.45);const s=L.guardianAwakeningProgress;Vt.rotation.x=Kt.lerp(.24,-.04,s)+Math.sin(e*.8)*.03,Vt.rotation.y=Math.sin(e*.45)*.18,Wi&&Xi&&(Wi.rotation.x=Kt.lerp(.32,-.35,s),Xi.rotation.x=Kt.lerp(.32,-.35,s))}else Vt.position.y=3.85+Math.sin(e*1.2)*.035}function S0(){L.guardianAwakened=!0,L.chapter=Math.max(L.chapter,2),dn(8,it),gt.playGuardianAwakenChord(),Qn(),Xn&&qn&&(Xn.material.color.setHex(16638023),qn.material.color.setHex(16638023)),ys&&ys.material.color.setHex(16707722);const n=In();Ze({speaker:"The Awakened Guardian",lines:[`Slowly, a warm golden light blooms behind the robot’s round lenses. Mossy shoulders rise with a deep, peaceful breath as its eyelids lift, ${n}.`,`“Hello, ${n}…” a gentle, resonant voice hums like wind chimes. “I dreamed of the plane, the fox, the rose, and your footsteps in the clover.”`,`“Now that I am awake, ${n}, the stone bridges to the Whispering Forest, Windmill Valley, Observatory, and Dream Sanctuary are open to us.”`]}),As(it,!0)}function y0(n,e,t){const i=document.getElementById("ending-modal");i&&i.classList.add("hidden"),L.endingChosen=n,L.inDreamWorld=!1,e.pos.set(0,Fe(0,8),8),e.yaw=0,e.pitch=.08,t&&t(0),gt.playGuardianAwakenChord();const s=In(),r={A:[`You and the Guardian return to the sunlit summit, ${s}. Its warm golden eyes watch over the fox, the sheep, and the wildflowers.`,`“I will stay right here on our hill, ${s},” the Guardian hums softly. “As long as the wind blows, no traveler will ever feel alone.”`],B:[`The Guardian weaves a shimmering road of cumulus clouds toward the distant horizon, ${s}, ready to seek its long-lost makers.`,`Before stepping onto the sky-bridge, it ties a small piece of its red ribbon to your biplane, ${s}, promising to return with stories of the stars.`],C:[`The Guardian kneels in the clover and shares its warm starlight core with the soil, ${s}. Thousands of luminous flowers burst into bloom across every island.`,`Though its stone shell becomes a living garden, ${s}, its voice still sings in every rustling leaf and wind chime.`],D:[`The Guardian stands gently beside you, ${s}, tending the windmills and cloud gardens without sorrow or slumber.`,`“Waiting is no longer heavy when we help the living world grow together, ${s}.”`]};Ze({speaker:`Ending ${n} • A Quiet Promise`,lines:r[n]||r.A}),As(it,!0)}let Ao=null;function w0(n){let e=null,t=3.85;for(let r=0;r<Dn.length;r++){const a=Dn[r];if(a.id==="dream_altar"&&!L.inDreamWorld||a.id!=="dream_altar"&&L.inDreamWorld)continue;const o=Math.hypot(n.pos.x-a.x,n.pos.z-a.z);o<t&&(t=o,e=a)}Ao=e;const i=document.getElementById("interact-prompt"),s=document.getElementById("reticle-dot");if(e&&!L.inDialogue&&!L.paused&&!L.photoMode){if(i){i.classList.remove("hidden");const r=document.getElementById("interact-title");r&&(r.textContent=e.title);let a=e.found?"Press E to revisit":"Press E to discover star secret";e.id==="fox"&&L.foxVisits<3?a=`Press E to sit quietly (${L.foxVisits}/3 visits to tame)`:e.id==="guardian_hand"&&L.starsFoundCount>=10&&!L.guardianAwakened&&(a="Press E to touch the Guardian’s hand and wake it!");const o=document.getElementById("interact-subtitle");o&&(o.textContent=a)}s&&(s.style.transform="scale(1.85)")}else i&&i.classList.add("hidden"),s&&(s.style.transform="scale(1)")}function at(n){!n.found&&n.isCoreStar?(n.found=!0,L.starsFoundCount++,gt.playStarChime(),it(`✦ Star ${L.starsFoundCount} of 10 Lit: ${n.title} ✦`),Qn(),As(it,!0)):n.found||(n.found=!0,gt.playStarChime(),Qn(),As(it,!0))}function pc(){if(!Ao||L.inDialogue)return;lc("interact");const n=Ao,e=In();switch(n.id){case"biplane":n.found?Ze({speaker:"The Biplane in the Clover",lines:[L.questsCompleted.compass?`With your brass compass set back in the cockpit, ${e}, the needle points not north, but straight toward the Guardian’s heart.`:`The linen wings hum in the wind, ${e}. Perhaps your brass compass is resting somewhere along the western slope.`]}):(at(n),Ze({speaker:"The Biplane in the Clover",lines:[`Your wooden propeller still turns lazily in the hill breeze, ${e}, though the landing wheels are tucked deep in sweet clover.`,`A note penciled on the dashboard reads: “Do not hurry to mend the wings, ${e}. Sometimes a pilot only finds the true sky after landing.”`]}));break;case"hat_stone":at(n),Ze({speaker:"The Hat-Shaped Stone",lines:[`From a distance it looks like an ordinary felt hat dropped by a giant, ${e}.`,`Yet as you kneel beside the warm rock, ${e}, you see the unmistakable curve of a boa constrictor peacefully digesting an elephant. What matters most is always invisible to the hurried eye.`]});break;case"baobab":if(!n.found)L.baobabPulled=!0,at(n),Ze({speaker:"The Baobab Sprout",lines:[`You gently loosen the tangled roots so they will not split the small stone path, ${e}.`,`Given space and gentle sunlight, ${e}, even a stubborn sprout can grow into a kindly shelter for birds.`]});else{if(L.baobabStage=Math.min(2,L.baobabStage+1),Hi){const i=1+L.baobabStage*.95;Hi.scale.set(i,i,i)}dn(2,it),Ze({speaker:"The Growing Baobab",lines:[`You pour a handful of morning dew around the roots, ${e}, and the branches stretch higher into the warm wind.`,`Its leaves whisper an old memory of the Guardian sheltering every seedling on this hill, ${e}.`]})}break;case"fox":L.foxVisits++,L.foxVisits===1?Ze({speaker:"The Wild Fox (Visit 1 of 3)",lines:[`The fox watches you from behind a clump of daisies, ${e}, its pointed ears twitching in the breeze.`,`“Do not come too close all at once, ${e},” its quiet eyes seem to say. “Sit in the grass a little while, and visit me two more times.”`]}):L.foxVisits===2?Ze({speaker:"The Wild Fox (Visit 2 of 3)",lines:[`The fox steps a little nearer today, ${e}, sniffing the wind that carries your footsteps.`,`“If you come back just once more, ${e}, my heart will know the sound of your step from every other step in the world.”`]}):(at(n),L.foxFollowing=!0,dn(3,it),Ze({speaker:"Your Friend the Fox",lines:[`The fox brushes its warm cheek against your hand, ${e}, and a star lights up in the sky above.`,`“Now you are unique in all the world to me, ${e}, and I will walk quietly beside you across the stone bridges.”`]}));break;case"rose":at(n),Ze({speaker:"The Rose Under Glass",lines:[`You straighten the crystal dome so the strong gusts cannot chill her crimson petals, ${e}.`,`“It is the time you have given to your rose that makes her so important, ${e},” the wind murmurs through the clover.`]});break;case"sheep":at(n),Ze({speaker:"The Little Sheep",lines:[L.questsCompleted.sheepBell?`The little sheep rings the silver bell you returned, ${e}, bleating contentedly as the clouds drift by.`:`The woolly lamb nuzzles your palm, ${e}. It seems to have dropped its tiny silver bell somewhere near the eastern edge of the hill.`]});break;case"empty_box":at(n),Ze({speaker:"The Box with Three Air Holes",lines:[`You peer through one of the three round air holes, ${e}. Inside is a warm, quiet dusk.`,`“The sheep you asked for is fast asleep inside, ${e}, along with every hope you were afraid you had lost.”`]});break;case"tapir":at(n),Ze({speaker:"The Dream-Eating Tapir",lines:[L.questsCompleted.forestDream?`Having tasted the silver forest dream you brought back, ${e}, the tapir hums a low, peaceful lullaby.`:`The black-and-white tapir wiggles its soft snout, ${e}. “I only eat heavy dreams so sleepers may wake light-hearted, ${e}. There is a lost dream drifting in the Whispering Forest to the west.”`]});break;case"shoebill":at(n),Ze({speaker:"The Contemplative Shoebill",lines:[`For three whole days the tall slate-blue bird has not moved a single feather, ${e}.`,`At last it clacks its great bill once and whispers: “I was wondering, ${e}, whether the clouds move past the hill, or whether the hill sails through the clouds.”`]});break;case"guardian_hand":n.found?L.starsFoundCount>=10&&!L.guardianAwakened?S0():L.guardianAwakened?Ze({speaker:"The Awakened Guardian",lines:[`The Guardian tilts its big warm golden eyes toward you, ${e}, its red ribbon fluttering happily in the breeze.`,`“Thank you for remembering me, ${e}. Whenever you are ready, press Key 5 or visit the Dream Sanctuary above to choose what our sky shall become.”`]}):Ze({speaker:"The Sleeping Guardian’s Hand",lines:[`The ancient robot breathes softly in its sleep, ${e}. Find the remaining ${10-L.starsFoundCount} star(s) on the hill and touch its hand again.`]}):(at(n),dn(1,it),L.starsFoundCount>=10?Ze({speaker:"The Sleeping Guardian’s Hand",lines:[`You rest your palm against the cool, moss-covered fingers of the ancient robot, ${e}, lighting the tenth star.`,`All ten stars are now awake in your journal, ${e}. Touch its hand once more to wake the Guardian from its long slumber.`]}):Ze({speaker:"The Sleeping Guardian’s Hand",lines:[`You place your hand upon the robot’s stubby, moss-velvet fingers, ${e}. Beneath the cool stone, a faint clockwork pulse answers your warmth.`,`Gather all ten stars scattered across the hill, ${e} (${L.starsFoundCount}/10 found), then touch its hand again to wake it.`]}));break;case"sheep_bell":at(n),L.questsCompleted.sheepBell=!0,Ze({speaker:"The Silver Flock Bell",lines:[`Tucked beneath a golden dandelion, ${e}, you find the little sheep’s silver bell. Its clear ring carries across the meadow.`]});break;case"pilot_compass":at(n),L.questsCompleted.compass=!0,Ze({speaker:"The Pilot’s Brass Compass",lines:[`Inside the leather case is your own handwriting from long ago, ${e}: “Follow the cumulus sea until you see a red ribbon in the wind.”`]});break;case"whisper_tree":at(n),dn(6,it),Ze({speaker:"The Whispering Elder Tree",lines:[`As the wind passes through its emerald boughs, the tree sighs with relief, ${e}.`,`“For a hundred years I tried to recall the name of the traveler who would wake the hill, ${e}. Now the leaves can sing it again: ${e}.”`]});break;case"forest_dream":at(n),L.questsCompleted.forestDream=!0,dn(7,it),Ze({speaker:"The Lost Forest Dream",lines:[`A gentle vision of silver rain and fireflies curls into your hands, ${e}, ready to be shared with the Malayan tapir.`]});break;case"windmill_1":case"windmill_2":case"windmill_3":n.found?Ze({speaker:n.title,lines:[`The cloth sails turn steadily in the breeze, ${e}, singing a low wooden harmony with the wind.`]}):(at(n),L.windmillsRepaired++,L.windmillsRepaired>=3&&(L.chapter=Math.max(L.chapter,3),dn(4,it)),Qn(),Ze({speaker:n.title,lines:[`You release the wooden brake lever, ${e}, and the cloth sails catch the hilltop wind (${L.windmillsRepaired}/3 windmills turning).`,`Across the valley, the cloud currents and distant sky-train viaduct glow brighter, ${e}.`]}));break;case"observatory_scope":at(n),L.observatoryRepaired=!0,L.chapter=Math.max(L.chapter,4),dn(5,it),Qn(),Ze({speaker:"The Great Brass Telescope",lines:[`You align the crystal lens with the evening stars, ${e}. Through the eyepiece shines a memory of the Guardian’s makers.`,`They built the robot not as a machine of war, ${e}, but as a patient gardener to watch over the living hill while they sailed the stars.`]});break;case"village_gardener":at(n),L.villageRestoredCount++,Ze({speaker:"Lina the Cloud Gardener & Soren",lines:[`“Welcome to the Cloud Village, ${e},” says Lina, tying a brass wind chime to the pavilion railing.`,`“Whenever the Guardian’s red ribbon dances on the summit, ${e}, we know the sky will hold us safely.”`]});break;case"ruins_mural":at(n),L.ruinsSolved=!0,dn(8,it),Ze({speaker:"The Ancient Mural of Ten Stars",lines:[`You brush the cloud-moss from the carved mural, ${e}. Ten constellations encircle the figure of a chubby robot and a traveler.`,`The inscription reads: “The ten stars are not distant suns, ${e}—they are ten acts of gentleness that teach a sleeping heart why the world is worth waking for.”`]});break;case"dream_altar":at(n);const t=document.getElementById("ending-modal");t&&t.classList.remove("hidden");break;case"lighthouse_beacon":at(n),gt.playLighthouseBell(),dn(9,it),Ze({speaker:"The Starfall Lighthouse Beacon",lines:[`You step into the lantern room as the great brass beacon turns lazily, ${e}. Its golden beam sweeps over the sea of cumulus billows.`,"A handwritten plaque beside the prism reads: “To whoever tends the light: no traveler in the sky is ever truly lost as long as someone keeps a warm lamp burning.”","A deep, resonant bell tolls across the archipelago, singing of ancient voyages."]});break;case"keeper_astrolabe":at(n),Ze({speaker:"The Sky-Keeper’s Astrolabe",lines:[`You gently rotate the interlocking brass rings, ${e}. They click into place, aligning the constellation of the Sleeping Guardian with the Great Viaduct.`,"“The islands do not drift aimlessly,” a faint inscribed poem whispers. “They follow the gentle breathing of the robot asleep upon the central hill.”"]});break;case"radiant_lotus":at(n),gt.playStarChime(),dn(10,it),Ze({speaker:"The Radiant Cloud Lotus",lines:[`Beneath the soaring glass arches of the conservatory, ${e}, a luminous turquoise-and-gold lotus floats on the fountain pool.`,"As your hand nears the water, a cloud of glowing pollen drifts into the air, chiming with high celestial overtones.","This flower was cultivated from a single seed left by the Guardian’s first garden."]});break;case"botanist_log":at(n),Ze({speaker:"Botanist’s Log & Pressed Star-Petals",lines:[`You turn the delicate parchment pages of the botanical journal, ${e}. Pressed between the sheets are glowing petals of star-clover and cloud-ferns.`,"The final entry reads: “We taught the stones to drink starlight so that even above the clouds, beauty would have a home.”"]});break;case"celestial_skiff":at(n),Ze({speaker:"The Celestial Skiff “Zephyr”",lines:[`The slender wooden sky-boat rocks softly against its hemp mooring lines, ${e}, floating directly above the endless white sea.`,"Its crimson canvas sail carries a faded embroidery of the Guardian holding a fledgling bird.","One day, perhaps, the winds will rise again to carry dreamers across the horizon."]});break;case"station_gramophone":at(n),gt.playGramophoneTune(),Ze({speaker:"Stationmaster’s Horn Gramophone",lines:[`You wind the brass crank and place the steel stylus upon the spinning vinyl disc, ${e}.`,"A sweet, crackling waltz melody rings out across the wooden boardwalk, mingling with the breeze and the distant chimes of the sky-train viaduct.","For a moment, the whole sky feels like a sunlit dance hall."]});break;case"resonant_bowl":at(n),gt.playSingingBowl(),Ze({speaker:"Resonant Bronze Cloud-Bowl",lines:[`You draw the wooden striker around the rim of the hand-hammered singing bowl, ${e}.`,"A pure, deep fundamental tone vibrates through the floor of the pagoda, creating shimmering sound ripples that make the cloud sea below hum in harmony.","Your heart slows to the calm rhythm of the mountain."]});break;case"cherry_tea_set":at(n),Ze({speaker:"Steaming Jasmine Tea Under the Cherry Trees",lines:[`Two porcelain bowls sit on the low cedar table, ${e}, scented with steaming jasmine tea and scattered pink cherry blossom petals.`,"A quiet wind rustles the pagoda eaves. Across the table, an unseen host seems to offer you a cup and a peaceful place to rest your thoughts."]});break}}const ne={pos:new F(0,Fe(0,13.5),13.5),velY:0,yaw:0,pitch:.06,eyeHeight:1.68,onGround:!0,isGliding:!1,headBobTimer:0,stepSoundCooldown:0};let vn=null;function E0(){if(vn)return;vn=new Ie;const n=new he({color:16707722,side:yt}),e=new he({color:14427686}),t=new he({color:7877903}),i=new Wt,s=new Float32Array([0,.15,-1.1,-1.75,-.15,.6,1.75,-.15,.6]);i.setAttribute("position",new an(s,3)),i.computeVertexNormals();const r=new D(i,n),a=new D(new ve(.03,.03,3.4,6),t);a.rotation.z=Math.PI/2,a.position.set(0,-.12,.5);const o=new D(new ve(.03,.03,1.8,6),t);o.rotation.x=Math.PI/2,o.position.set(0,-.05,-.2);const l=new D(new Je(.18,.02,1.6),e);l.position.set(0,.02,-.1),vn.add(r,a,o,l),vn.position.set(0,.45,-.65),vn.rotation.x=.12,vn.visible=!1,Lt.add(vn),Ae.add(Lt)}function Sn(n=0){ne.pitch=Kt.clamp(ne.pitch,-1.2,1.2),Lt.up.set(0,1,0),Lt.rotation.order="YXZ",Lt.position.set(ne.pos.x,ne.pos.y+ne.eyeHeight+n,ne.pos.z),Lt.rotation.set(ne.pitch,ne.yaw,0,"YXZ"),vn&&(vn.visible=ne.isGliding)}function zo(){let n="The Sunlit Hilltop";if(L.inDreamWorld?n="The Guardian’s Dream World":ne.pos.z>50?n="The Cloud Hermit’s Pagoda":ne.pos.z<-45?n="The Sky-Barge Docks":ne.pos.x<-18&&ne.pos.z>22?n="The Starfall Lighthouse":ne.pos.x>18&&ne.pos.z>22?n="The Glass Conservatory":ne.pos.x<-18&&ne.pos.z<=22&&ne.pos.z>-18?n="The Whispering Forest":ne.pos.x>18&&ne.pos.z<=22&&ne.pos.z>-18?n="The Windmill Valley":ne.pos.x<-10&&ne.pos.z<=-18&&ne.pos.z>=-45?n="The Broken Observatory":ne.pos.x>10&&ne.pos.z<=-18&&ne.pos.z>=-45&&(n="The Cloud Village & Ruins"),n!==L.currentRegion){L.currentRegion=n;const e=document.getElementById("hud-region-name");e&&(e.textContent=n)}}function T0(){ne.onGround||(ne.isGliding=!ne.isGliding,gt.setGliding(ne.isGliding),ne.isGliding&&(ne.velY=Math.max(ne.velY,-.6)))}function b0(n){if(!L.started)return;if(vn||E0(),L.paused||L.inDialogue){Sn(0);return}let e=0,t=0,i=kt.ShiftLeft||kt.ShiftRight||rr,s=kt.Space||f0(),r=kt.KeyG||p0();(kt.KeyW||kt.ArrowUp)&&(e+=1),(kt.KeyS||kt.ArrowDown)&&(e-=1),(kt.KeyD||kt.ArrowRight)&&(t+=1),(kt.KeyA||kt.ArrowLeft)&&(t-=1),e-=Gi.y,t+=Gi.x;const{gpMoveRight:a,gpMoveForward:o,gpJump:l}=m0(n,ne);t+=a,e+=o,l&&(s=!0),!ne.onGround&&(r||s&&ne.velY<.2)&&(ne.isGliding||(ne.isGliding=!0,gt.setGliding(!0),ne.velY=Math.max(ne.velY,-.5)));const h=Math.hypot(e,t);h>1&&(e/=h,t/=h);const c=ne.isGliding?10.5:i?8.8:5.2,d=-Math.sin(ne.yaw),f=-Math.cos(ne.yaw),m=Math.cos(ne.yaw),g=-Math.sin(ne.yaw),_=(d*e+m*t)*c,p=(f*e+g*t)*c,u=ne.pos.x+_*n,y=ne.pos.z+p*n;(ne.isGliding||L.inDreamWorld||Bo(u,y)>1.75)&&(ne.pos.x=u,ne.pos.z=y);const v=Math.hypot(ne.pos.x,ne.pos.z);if(!L.inDreamWorld&&v<2.4){const O=2.4/Math.max(.01,v);ne.pos.x*=O,ne.pos.z*=O}const x=Fe(ne.pos.x,ne.pos.z);if(ne.onGround&&s&&(ne.velY=6.8,ne.onGround=!1,gt.playFootstepGrass(!0)),ne.isGliding){ne.velY-=4.2*n,ne.velY=Math.max(ne.velY,-1.65);const O=[[0,26],[-18,22],[18,22],[0,-32]];for(let M=0;M<O.length;M++)Math.hypot(ne.pos.x-O[M][0],ne.pos.z-O[M][1])<6&&(ne.velY=Math.min(ne.velY+11.5*n,4.6))}else ne.velY-=16.5*n;ne.pos.y+=ne.velY*n,ne.pos.y<=x&&(ne.pos.y=x,ne.velY=0,ne.onGround=!0,ne.isGliding&&(ne.isGliding=!1,gt.setGliding(!1))),!L.inDreamWorld&&ne.pos.y<.6&&(ne.velY=12.8,ne.isGliding=!0,gt.setGliding(!0),gt.playCloudBounce(),it("☁️ The warm cloud sea caught you and sent you soaring back up!")),zo();const R=Math.hypot(_,p);ne.onGround&&R>.4?(ne.headBobTimer+=n*(i?12.5:8.2),ne.stepSoundCooldown-=n,ne.stepSoundCooldown<=0&&(gt.playFootstepGrass(i),ne.stepSoundCooldown=i?.34:.52)):ne.headBobTimer=0;const b=L.reducedMotion?0:i?.062:.036,A=Math.sin(ne.headBobTimer)*b;Sn(A),ne.onGround&&l0(n,ne.pos),w0(ne)}const tn={dirX:.85,dirZ:-.52,strength:.65,gustBoost:0,wavePhase:0,update(n,e){this.gustBoost=Math.max(0,this.gustBoost-n*.6);const t=.55+.35*Math.sin(e*.55)+.2*Math.cos(e*1.35);this.strength=Math.min(1.5,t+this.gustBoost),this.wavePhase+=n*(1.8+this.strength*2.1),gt.updateWindSound(this.strength)}},ws={uTopColor:{value:new Ue(799866)},uMidColor:{value:new Ue(3307727)},uHorizonColor:{value:new Ue(14479615)},uSunColor:{value:new Ue(16775382)},uSunDir:{value:Er.clone()},uTime:{value:0}},A0=new Mn({uniforms:ws,side:Ht,depthWrite:!1,vertexShader:`
    varying vec3 vWorldPos;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,fragmentShader:`
    varying vec3 vWorldPos;
    uniform vec3 uTopColor;
    uniform vec3 uMidColor;
    uniform vec3 uHorizonColor;
    uniform vec3 uSunColor;
    uniform vec3 uSunDir;
    uniform float uTime;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float valueNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      vec3 dir = normalize(vWorldPos);
      float h = clamp(dir.y, 0.0, 1.0);
      vec3 col = mix(uHorizonColor, uMidColor, pow(h, 0.42));
      col = mix(col, uTopColor, pow(h, 1.28));

      // Delicate painted high-altitude cirrus wisps
      if (dir.y > 0.06) {
        vec2 skyUV = dir.xz / (dir.y + 0.18) * 2.2 + vec2(uTime * 0.008, -uTime * 0.004);
        float wisp = valueNoise(skyUV * vec2(2.4, 0.7)) * 0.6 + valueNoise(skyUV * vec2(5.2, 1.6)) * 0.4;
        float cirrusMask = smoothstep(0.62, 0.88, wisp) * smoothstep(0.06, 0.25, dir.y) * (1.0 - smoothstep(0.45, 0.85, dir.y));
        col = mix(col, mix(uHorizonColor, vec3(1.0), 0.65), cirrusMask * 0.35);
      }

      float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
      col += uSunColor * pow(sunAmt, 10.0) * 0.48;
      col = mix(col, uSunColor, smoothstep(0.9955, 0.9992, sunAmt));
      gl_FragColor = vec4(col, 1.0);
    }
  `}),R0=new D(new qe(1350,40,28),A0);Ae.add(R0);let Gn=null;const di={uTime:{value:0},uSunDir:{value:Er.clone()},uCrownColor:{value:new Ue(16776949)},uSunHighlight:{value:new Ue(16774614)},uMidLavender:{value:new Ue(10405368)},uShadowBlue:{value:new Ue(5803985)},uDeepShadow:{value:new Ue(3103119)}};function C0(){return new Mn({uniforms:di,vertexShader:`
      uniform float uTime;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      varying float vBillowHeight;

      // 3D Procedural Value Noise & FBM for crisp cauliflower cumulus florets
      float hash31(vec3 p) {
        p = fract(p * vec3(103.1, 103.0, 97.3));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float noise3D(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0,0,0));
        float n100 = hash31(i + vec3(1,0,0));
        float n010 = hash31(i + vec3(0,1,0));
        float n110 = hash31(i + vec3(1,1,0));
        float n001 = hash31(i + vec3(0,0,1));
        float n101 = hash31(i + vec3(1,0,1));
        float n011 = hash31(i + vec3(0,1,1));
        float n111 = hash31(i + vec3(1,1,1));
        float nx00 = mix(n000, n100, f.x);
        float nx10 = mix(n010, n110, f.x);
        float nx01 = mix(n001, n101, f.x);
        float nx11 = mix(n011, n111, f.x);
        float nxy0 = mix(nx00, nx10, f.y);
        float nxy1 = mix(nx01, nx11, f.y);
        return mix(nxy0, nxy1, f.z);
      }

      float fbmCloud(vec3 p) {
        float v = 0.0;
        v += 0.55 * noise3D(p * 1.8 + vec3(uTime * 0.08, 0.0, -uTime * 0.05));
        v += 0.30 * noise3D(p * 3.7 - vec3(0.0, uTime * 0.06, uTime * 0.07));
        v += 0.15 * noise3D(p * 7.4);
        return v;
      }

      void main() {
        vLocalPos = position;
        // Cauliflower billowing on the upper hemisphere, flatter condensation base below
        float upperMask = smoothstep(-0.55, 0.35, position.y);
        float billow = fbmCloud(position * 1.45) * 0.42 * upperMask;
        vBillowHeight = billow + position.y * 0.5;

        vec3 displaced = position + normal * billow;
        // Flatten bottom slightly so cloud bases sit cleanly on the inversion layer
        if (displaced.y < -0.62) {
          displaced.y = mix(displaced.y, -0.62, 0.65);
        }

        vec4 wp = instanceMatrix * vec4(displaced, 1.0);
        // Slow majestic drift wave across the cloud sea
        wp.y += sin(wp.x * 0.025 + wp.z * 0.02 + uTime * 0.28) * 0.55;

        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(instanceMatrix) * normalize(normal + displaced * 0.42));
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uCrownColor;
      uniform vec3 uSunHighlight;
      uniform vec3 uMidLavender;
      uniform vec3 uShadowBlue;
      uniform vec3 uDeepShadow;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      varying float vBillowHeight;

      float hash31(vec3 p) {
        p = fract(p * vec3(103.1, 103.0, 97.3));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float noise3D(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0,0,0));
        float n100 = hash31(i + vec3(1,0,0));
        float n010 = hash31(i + vec3(0,1,0));
        float n110 = hash31(i + vec3(1,1,0));
        float n001 = hash31(i + vec3(0,0,1));
        float n101 = hash31(i + vec3(1,0,1));
        float n011 = hash31(i + vec3(0,1,1));
        float n111 = hash31(i + vec3(1,1,1));
        return mix(
          mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
          mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
          f.z
        );
      }

      void main() {
        // Perturb fragment normal with high-frequency cauliflower floret cavities
        vec3 sampleP = vLocalPos * 3.8 + vWorldPos * 0.04;
        float nCenter = noise3D(sampleP);
        float nx = noise3D(sampleP + vec3(0.18, 0.0, 0.0)) - nCenter;
        float ny = noise3D(sampleP + vec3(0.0, 0.18, 0.0)) - nCenter;
        float nz = noise3D(sampleP + vec3(0.0, 0.0, 0.18)) - nCenter;
        vec3 N = normalize(vWorldNormal + vec3(nx, ny, nz) * 0.72);

        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Half-lambert + vertical altitude bias + floret cavity occlusion
        float ndl = dot(N, L) * 0.5 + 0.5;
        float heightGrad = clamp((vWorldPos.y + 5.5) * 0.045, -0.25, 0.45);
        float lightEnergy = ndl + vBillowHeight * 0.34 + heightGrad + (nCenter - 0.5) * 0.22;

        // 5-band hand-painted Ghibli cel/soft ramp for unmistakable cauliflower definition
        vec3 col = uDeepShadow;
        col = mix(col, uShadowBlue, smoothstep(0.18, 0.42, lightEnergy));
        col = mix(col, uMidLavender, smoothstep(0.40, 0.58, lightEnergy));
        col = mix(col, uSunHighlight, smoothstep(0.54, 0.74, lightEnergy));
        col = mix(col, uCrownColor, smoothstep(0.72, 0.92, lightEnergy));

        // Henyey-Greenstein style silver-gold forward scattering & rim glow
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        float forwardScatter = pow(max(dot(-V, L), 0.0), 4.0);
        col += vec3(1.0, 0.97, 0.86) * (fresnel * 0.28 + fresnel * forwardScatter * 0.65);

        // Soft sky bounce on the lower crevices
        float skyBounce = clamp(-N.y, 0.0, 1.0) * 0.14;
        col += vec3(0.38, 0.62, 0.92) * skyBounce;

        // Long-distance atmospheric perspective blend into the horizon
        float dist = length(vWorldPos.xz);
        float horizonMist = smoothstep(220.0, 880.0, dist);
        col = mix(col, vec3(0.84, 0.93, 1.0), horizonMist * 0.72);

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function gs(n=480){Gn&&(Ae.remove(Gn),Gn.geometry.dispose());const e=new es(1,4),t=C0(),i=[{ox:0,oy:.52,oz:0,sx:1.08,sy:1.05,sz:1.08},{ox:-.58,oy:.24,oz:.28,sx:.92,sy:.88,sz:.92},{ox:.56,oy:.2,oz:-.24,sx:.9,sy:.84,sz:.9},{ox:.15,oy:.28,oz:.58,sx:.86,sy:.85,sz:.88},{ox:-.2,oy:.18,oz:-.56,sx:.88,sy:.8,sz:.86},{ox:-.88,oy:-.1,oz:-.25,sx:1.15,sy:.65,sz:1.1},{ox:.85,oy:-.12,oz:.3,sx:1.15,sy:.65,sz:1.1}],s=i.length,r=n*s;Gn=new ic(e,t,r);const a=new Et;let o=0;for(let l=0;l<n;l++){const h=l/n,c=l*2.399963+(Math.random()-.5)*.18;let d,f,m;if(h<.28){d=24+Math.random()*52;const v=Math.cos(c)*d,x=Math.sin(c)*d;Math.hypot(v+38,x)<13.5&&(d+=15),Math.hypot(v-38,x+2)<14.5&&(d+=15),Math.hypot(v+24,x+32)<13&&(d+=14),Math.hypot(v-25,x+33)<13.5&&(d+=14),Math.hypot(v+34,x-40)<14&&(d+=14),Math.hypot(v-34,x-40)<14.5&&(d+=14),Math.hypot(v,x+58)<15&&(d+=16),Math.hypot(v,x-62)<15&&(d+=16),f=-4.2+Math.random()*2.2,m=4.6+Math.random()*1.8}else h<.64?(d=58+Math.random()*115,f=-3.8+Math.random()*4.5,m=6.8+Math.random()*3.2):h<.88?(d=170+Math.random()*250,f=-2.5+Math.random()*14,m=13.5+Math.random()*6.5):(d=400+Math.random()*260,f=6+Math.random()*42,m=28+Math.random()*16);const g=Math.cos(c)*d,_=Math.sin(c)*d,p=Math.random()*Math.PI*2,u=Math.cos(p),y=Math.sin(p);for(let v=0;v<s;v++){const x=i[v],R=x.ox+(Math.random()-.5)*.16,b=x.oy+(Math.random()-.5)*.12,A=x.oz+(Math.random()-.5)*.16,O=(R*u-A*y)*m,M=(R*y+A*u)*m,w=b*m;a.position.set(g+O,f+w,_+M),a.scale.set(x.sx*m*(.92+Math.random()*.16),x.sy*m*(.92+Math.random()*.16),x.sz*m*(.92+Math.random()*.16)),a.rotation.set((Math.random()-.5)*.35,p+v*.6,(Math.random()-.5)*.35),a.updateMatrix(),Gn.setMatrixAt(o++,a.matrix)}}Gn.instanceMatrix.needsUpdate=!0,Gn.frustumCulled=!1,Ae.add(Gn)}let qi=null,yl=0;const _s=[],mc=[],gc=[];let lo=0,co=0;function P0(){const n=new Ie,e=new he({color:14078929}),t=new he({color:9741240}),i=new he({color:15197668}),s=new he({color:4160800}),r=new he({color:4940674}),a=new xt({color:16707722}),o=new xt({color:16638023}),l=132,h=72,c=2*Math.PI*l/h;for(let q=0;q<h;q++){const P=q/h*Math.PI*2,U=Math.cos(P)*l,I=Math.sin(P)*l,Y=new Ie;Y.position.set(U,3.8,I),Y.rotation.y=-P;const j=new D(new Je(2.3,18,2.6),t);j.position.y=-5.2;const K=new D(new Je(2.8,1.1,3.1),e);K.position.y=3.2,[-1,1].forEach(B=>{const ee=new D(new Je(2.4,1.6,c*.34),e);ee.position.set(0,3.6,B*c*.24),ee.rotation.x=B*.28,Y.add(ee)});const J=new D(new Je(3.2,.85,c+.35),i);J.position.y=4.55;const se=new D(new Je(.32,.65,c+.35),e);se.position.set(-1.38,5.2,0);const Q=new D(new Je(.32,.65,c+.35),e);if(Q.position.set(1.38,5.2,0),Y.add(j,K,J,se,Q),q%3===0){const B=new D(new ve(.08,.1,1.6,6),t);B.position.set(-1.38,6.1,0);const ee=new D(new qe(.26,8,8),o);ee.position.set(-1.38,7,0),Y.add(B,ee)}n.add(Y)}qi=new Ie;const d=new he({color:1976635}),f=new $t({color:16096779,roughness:.3,metalness:.7}),m=new he({color:16776171}),g=new he({color:10033947}),_=new xt({color:16707722}),p=new Ie,u=new D(new ve(.95,.95,4.6,16),d);u.rotation.x=Math.PI/2,u.position.set(0,1.35,.6);const y=new D(new ve(.98,.98,.35,16),f);y.rotation.x=Math.PI/2,y.position.set(0,1.35,1.2);const v=new D(new ve(.36,.24,1.35,12),d);v.position.set(0,2.55,2.1);const x=new D(new qe(.45,12,12),f);x.position.set(0,2.35,.4);const R=new D(new Je(2.2,2.3,2.1),g);R.position.set(0,1.65,-2.1);const b=new D(new Je(2.4,.25,2.4),d);b.position.set(0,2.85,-2.1);const A=new D(new ft(1.1,1.2,4),f);A.rotation.x=Math.PI/2,A.rotation.z=Math.PI/4,A.position.set(0,.65,3.3);const O=new D(new ft(2.6,14,16,1,!0),new xt({color:16707722,transparent:!0,opacity:.18,side:yt,depthWrite:!1}));O.rotation.x=-Math.PI/2,O.position.set(0,1.5,10),p.add(u,y,v,x,R,b,A,O),p.userData={offsetAngle:0,isLoco:!0},qi.add(p);for(let q=1;q<=5;q++){const P=new Ie,U=new D(new Je(2.2,1.1,6.4),g);U.position.y=.85;const I=new D(new Je(2.15,1.05,6.2),m);I.position.y=1.85;const Y=new D(new ve(1.12,1.12,6.5,12),d);Y.rotation.x=Math.PI/2,Y.scale.set(1,.45,1),Y.position.y=2.42;for(let j=-2;j<=2;j++){const K=new D(new Je(2.24,.58,.82),_);K.position.set(0,1.85,j*1.12),P.add(K)}P.add(U,I,Y),P.userData={offsetAngle:-q*.056,isLoco:!1},qi.add(P)}Ae.add(qi);const M=new es(.85,2),w=new he({color:16777215,transparent:!0,opacity:.75});for(let q=0;q<18;q++){const P=new D(M,w.clone());P.position.set(l,-50,0),Ae.add(P),_s.push({mesh:P,age:q*.15,active:!1})}[{angle:.42,dist:255,y:28,scale:1.35,hasWaterfall:!0},{angle:1.65,dist:290,y:36,scale:1.55,hasWaterfall:!0},{angle:2.85,dist:245,y:24,scale:1.2,hasWaterfall:!1},{angle:4.15,dist:310,y:42,scale:1.75,hasWaterfall:!0},{angle:5.38,dist:270,y:31,scale:1.4,hasWaterfall:!0}].forEach(q=>{const P=Math.cos(q.angle)*q.dist,U=Math.sin(q.angle)*q.dist,I=q.scale,Y=new Ie;Y.position.set(P,q.y,U);const j=new D(new ft(22*I,34*I,9),r);j.rotation.x=Math.PI,j.position.y=-17*I;const K=new D(new ve(21*I,22*I,4.5*I,12),s);K.position.y=2*I;const J=new D(new ve(12*I,15*I,5*I,12),s);J.position.y=6.2*I;const se=new D(new ve(3.2*I,4.6*I,18*I,12),i);se.position.y=16*I;const Q=new D(new qe(3.6*I,16,12),e);Q.position.y=25*I;const B=new D(new on(8.5*I,.35*I,10,36),a);if(B.position.y=25*I,Y.add(j,K,J,se,Q,B),mc.push(B),q.hasWaterfall){const ee=new ve(1.4*I,3.2*I,38*I,10,1,!0),ce=new xt({color:14742270,transparent:!0,opacity:.52,side:yt}),ge=new D(ee,ce);ge.position.set(14*I,-16*I,0),Y.add(ge),gc.push(ge)}n.add(Y)});const G=new xt({color:16776171,transparent:!0,opacity:.065,side:yt,depthWrite:!1,blending:lr});for(let q=0;q<7;q++){const P=new ft(28+q*6,320,12,1,!0),U=new D(P,G);U.position.set(-180-q*28,95,150+(q-3)*42),U.rotation.z=-.48,U.rotation.x=.25,n.add(U)}Ae.add(n)}function L0(n,e,t){if(qi){yl+=n*.042;const i=132;let s=0,r=0;if(qi.children.forEach(a=>{const o=yl+a.userData.offsetAngle,l=Math.cos(o)*i,h=Math.sin(o)*i;a.position.set(l,8.75,h),a.rotation.y=-o,a.userData.isLoco&&(s=l,r=h)}),lo+=n,lo>.16&&_s.length>0){lo=0;const a=_s[co];co=(co+1)%_s.length,a.active=!0,a.age=0,a.mesh.position.set(s,11.6,r),a.mesh.scale.setScalar(.55),a.mesh.material.opacity=.78}_s.forEach(a=>{if(!a.active)return;a.age+=n,a.mesh.position.y+=n*2.6,a.mesh.position.x+=tn.dirX*t*n*1.8,a.mesh.position.z+=tn.dirZ*t*n*1.8;const o=.55+a.age*1.35;a.mesh.scale.setScalar(o),a.mesh.material.opacity=Math.max(0,.78*(1-a.age/2.6)),a.age>=2.6&&(a.active=!1,a.mesh.position.y=-50)})}mc.forEach((i,s)=>{i.rotation.y=e*(.25+s*.05),i.rotation.x=Math.sin(e*.4+s)*.35}),gc.forEach((i,s)=>{i.scale.x=.95+Math.sin(e*3.5+s)*.08,i.material.opacity=.46+Math.cos(e*4.2+s)*.08})}const _c=[],vc=[],xc=[];function D0(){const n=new xt({color:16777215,side:yt}),e=new xt({color:16698835,side:yt});for(let t=0;t<10;t++){const i=new Ie,s=new Kn(.72,.24),r=new D(s,n),a=new D(s,n);r.position.x=-.35,a.position.x=.35,i.add(r,a),Ae.add(i),_c.push({group:i,wingL:r,wingR:a,angle:t/10*Math.PI*2,radius:22+t%3*11,height:18+t%4*3.2,speed:.22+t%3*.05})}for(let t=0;t<26;t++){const i=new D(new Kn(.18,.18),n),s=Math.random()*Math.PI*2,r=3+Math.random()*16,a=Math.cos(s)*r,o=Math.sin(s)*r;i.position.set(a,Fe(a,o)+.8,o),Ae.add(i),vc.push({mesh:i,centerX:a,centerZ:o,phase:Math.random()*Math.PI*2})}for(let t=0;t<60;t++){const i=new D(new Kn(.12,.08),e);i.position.set((Math.random()-.5)*44,4+Math.random()*12,(Math.random()-.5)*44),Ae.add(i),xc.push({mesh:i,speed:.8+Math.random()*.7,phase:Math.random()*Math.PI*2})}}function I0(n,e,t){_c.forEach(i=>{i.angle+=n*i.speed,i.group.position.set(Math.cos(i.angle)*i.radius,i.height+Math.sin(e*1.2+i.angle)*.8,Math.sin(i.angle)*i.radius),i.group.rotation.y=-i.angle;const s=Math.sin(e*5.5+i.angle)*.42;i.wingL.rotation.z=s,i.wingR.rotation.z=-s}),vc.forEach(i=>{const s=e*2.2+i.phase,r=i.centerX+Math.sin(s)*1.2,a=i.centerZ+Math.cos(s*.8)*1.2;i.mesh.position.set(r,Fe(r,a)+.65+Math.sin(s*3.1)*.25,a),i.mesh.rotation.y=s}),xc.forEach(i=>{i.mesh.position.x+=tn.dirX*t*i.speed*n*2.4,i.mesh.position.z+=tn.dirZ*t*i.speed*n*2.4,i.mesh.position.y-=n*.35,i.mesh.rotation.x+=n*1.5,i.mesh.rotation.y+=n*1.2,i.mesh.position.x>26&&(i.mesh.position.x=-26),i.mesh.position.z<-26&&(i.mesh.position.z=26),i.mesh.position.y<2&&(i.mesh.position.y=15)})}function Mc(n,e,t){if(!L.started)return;const i=In();if(n==="pulse"){const s=Dn.find(r=>!r.found&&r.isCoreStar)||Dn.find(r=>!r.found);gt.playStarChime(),it(s?`✦ Starlight Guide points toward: ${s.title} (${s.region}) ✦`:`✦ Every star and secret across the cloud sea is shining brightly, ${i}! ✦`)}else n==="wind"?(tn.gustBoost=.88,gt.playSoftNote(392,1.4,.06),it(`🍃 A warm gust ripples through the shader grass and windmills, ${i}.`)):n==="bloom"?(gt.playStarChime(),it(`🌸 Golden wildflowers blossom around your footsteps, ${i}.`)):n==="dream"&&(L.inDreamWorld=!L.inDreamWorld,L.inDreamWorld?(L.chapter=5,e.pos.set(0,42.5,8),e.yaw=0,e.pitch=0,it(`🌙 Entered the Guardian’s Dream Sanctuary, ${i}.`)):(e.pos.set(0,Fe(0,10),10),it(`☀️ Returned to the Sunlit Hilltop, ${i}.`)),t&&t(0),Qn())}function U0(){const n=document.getElementById("journal-stars-grid");n&&(n.innerHTML="",Dn.forEach(t=>{const i=document.createElement("div");i.className=`p-3.5 rounded-2xl border ${t.found?"bg-amber-400/15 border-amber-300/40":"bg-slate-900/60 border-white/10"}`,i.innerHTML=`
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold ${t.found?"text-amber-200":"text-slate-300"}">${t.title}</span>
          <span class="text-[11px] px-2 py-0.5 rounded-full ${t.found?"bg-amber-300 text-slate-900 font-semibold":"bg-slate-800 text-slate-400"}">
            ${t.found?"★ Lit":"Unfound"}
          </span>
        </div>
        <div class="text-[11px] text-sky-200/80 mt-0.5">${t.region}</div>
        <p class="text-xs text-slate-300 mt-1">${t.desc}</p>
      `,n.appendChild(i)}));const e=document.getElementById("journal-memories-grid");e&&(e.innerHTML="",oc.forEach(t=>{const i=!!L.memoriesFound[t.id],s=document.createElement("div");s.className=`p-3.5 rounded-2xl border ${i?"bg-purple-400/15 border-purple-300/40":"bg-slate-900/60 border-white/10 opacity-70"}`,s.innerHTML=`
        <div class="text-xs font-bold ${i?"text-purple-200":"text-slate-400"}">${t.title}</div>
        <p class="text-xs text-slate-300 mt-1">${i?t.desc:"Explore the floating islands and help the hilltop friends to awaken this memory."}</p>
      `,e.appendChild(s)}))}function Sc(n="journal"){if(L.paused=!L.paused,L.paused&&document.pointerLockElement&&document.exitPointerLock)try{document.exitPointerLock()}catch{}const e=document.getElementById("pause-modal");e&&e.classList.toggle("hidden",!L.paused),L.paused&&(U0(),wc(n))}function yc(){L.paused=!1;const n=document.getElementById("pause-modal");n&&n.classList.add("hidden")}function wc(n){["journal","memories","map","settings"].forEach(e=>{const t=document.getElementById(`pause-tab-${e}`);t&&t.classList.toggle("hidden",e!==n);const i=document.getElementById(`tab-btn-${e}`);i&&(i.className=e===n?"px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400/25 text-amber-200 border border-amber-300/40 cursor-pointer":"px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800/70 text-slate-200 border border-white/10 cursor-pointer")})}function Ec(n,e,t,i){L.inDreamWorld=!1,n==="hilltop"?e.pos.set(0,Fe(0,12),12):n==="forest"?e.pos.set(-33,Fe(-33,2),2):n==="windmills"?e.pos.set(31,Fe(31,2),2):n==="observatory"?e.pos.set(-20,Fe(-20,-28),-28):n==="village"?e.pos.set(21,Fe(21,-28),-28):n==="lighthouse"?e.pos.set(-30,Fe(-30,36),36):n==="conservatory"?e.pos.set(30,Fe(30,36),36):n==="docks"?e.pos.set(0,Fe(0,-52),-52):n==="pagoda"?e.pos.set(0,Fe(0,56),56):n==="dream"&&(L.inDreamWorld=!0,L.chapter=5,e.pos.set(0,42.5,8)),e.velY=0,e.pitch=.05,t&&t(0),yc(),i&&i(),it(`✦ Traveled to ${L.currentRegion} ✦`)}function N0(n,e,t){Ec("hilltop",n,e,t)}function F0(n){n==="low"?(fs(2e4,800),gs(260)):n==="medium"?(fs(34e3,1400),gs(360)):n==="high"?(fs(48e3,2200),gs(480)):(fs(72e3,3200),gs(620)),it(`Graphics preset set to ${n.toUpperCase()}`)}function O0(n){const e=document.getElementById("setting-sensitivity"),t=document.getElementById("setting-fov"),i=document.getElementById("setting-invert-y"),s=document.getElementById("setting-reduced-motion"),r=document.getElementById("setting-touch-ui");e&&(L.sensitivity=parseFloat(e.value)||1),t&&(L.fov=parseInt(t.value,10)||65),i&&(L.invertY=i.checked),s&&(L.reducedMotion=s.checked),r&&(L.forceTouchUI=r.checked);const a=document.getElementById("sens-val-label"),o=document.getElementById("fov-val-label");a&&(a.textContent=`${L.sensitivity.toFixed(1)}x`),o&&(o.textContent=`${L.fov}°`),n&&(n.fov=L.fov,n.updateProjectionMatrix());const l=document.getElementById("touch-controls");l&&(L.isTouchDevice||L.forceTouchUI?(l.classList.remove("hidden"),l.classList.add("flex")):(l.classList.add("hidden"),l.classList.remove("flex")))}function B0(){const n=document.getElementById("pause-name-input");n&&n.value.trim()&&(L.playerName=n.value.trim(),Qn(),it(`Traveler name updated to ${L.playerName}`))}function z0(){const n=document.getElementById("concept-modal");n&&n.classList.remove("hidden"),Go("guardian")}function G0(){const n=document.getElementById("concept-modal");n&&n.classList.add("hidden")}function H0(n){Go(n)}function Go(n){const e=document.getElementById("concept-art-canvas");if(!e)return;const t=e.getContext("2d"),i=e.width,s=e.height,r=t.createLinearGradient(0,0,0,s);r.addColorStop(0,"#0c347a"),r.addColorStop(.65,"#3278cf"),r.addColorStop(1,"#dcf0ff"),t.fillStyle=r,t.fillRect(0,0,i,s),t.fillStyle="#fffbeb";for(let o=0;o<8;o++)t.beginPath(),t.arc(60+o*75,s-40+o%2*12,46,0,Math.PI*2),t.fill();t.fillStyle="#4d7c0f",t.beginPath(),t.ellipse(i/2,s+10,220,95,0,Math.PI,Math.PI*2),t.fill();const a=document.getElementById("concept-art-caption");n==="guardian"?(t.fillStyle="#e2e8f0",t.beginPath(),t.arc(i/2,s-95,42,0,Math.PI*2),t.arc(i/2,s-148,28,0,Math.PI*2),t.fill(),t.fillStyle="#dc2626",t.fillRect(i/2+8,s-182,26,10),a&&(a.textContent="Concept Plate I: Ancient chubby Guardian robot overgrown with moss, half-open sleepy eyes, and fluttering red ribbon bow.")):n==="clouds"?a&&(a.textContent="Concept Plate II: 3D FBM volumetric cumulus sea—5-band hand-painted cel shading with silver-lining forward scattering."):n==="secrets"?(t.fillStyle="#ea580c",t.beginPath(),t.arc(i/2-70,s-75,16,0,Math.PI*2),t.fill(),t.fillStyle="#dc2626",t.beginPath(),t.arc(i/2+70,s-80,12,0,Math.PI*2),t.fill(),a&&(a.textContent="Concept Plate III: The russet Fox, the Rose under her crystal bell jar, and the Pilot’s biplane in the clover.")):a&&(a.textContent="Concept Plate IV: Vaulted Stone Sky-Viaduct with the Steam-Spirit Locomotive, Floating Sanctuary Archipelagos, and Waterfalls.")}function Tc(){L.photoMode=!L.photoMode;const n=document.getElementById("hud-layer"),e=document.getElementById("reticle"),t=document.getElementById("photo-mode-bar");n&&n.classList.toggle("hidden",L.photoMode),e&&e.classList.toggle("hidden",L.photoMode),t&&t.classList.toggle("hidden",!L.photoMode)}function k0(n,e,t,i){n.render(e,t);const s=document.createElement("a");s.download=`sleeping-guardian-${In().toLowerCase()}.png`,s.href=i.toDataURL("image/png"),s.click(),it("📷 Saved Sky-Hill Postcard PNG!")}function V0(n){L.weatherIndex=(L.weatherIndex+1)%Ml.length;const e=Ml[L.weatherIndex];ws.uTopColor.value.setHex(e.top),ws.uMidColor.value.setHex(e.mid),ws.uHorizonColor.value.setHex(e.hor),di.uCrownColor.value.setHex(e.cloudCrown),di.uSunHighlight.value.setHex(e.cloudSun),di.uMidLavender.value.setHex(e.cloudLav),di.uShadowBlue.value.setHex(e.cloudMid),di.uDeepShadow.value.setHex(e.cloudDeep),n&&(n.intensity=e.sunInt);const t=document.getElementById("hud-weather-btn");t&&(t.textContent=e.name),it(`Sky changed to ${e.name}`)}function W0(){const n=document.getElementById("credits-modal");n&&n.classList.toggle("hidden")}h0({tutorialStep:lc,advanceDialogue:uc,triggerInteraction:pc,togglePause:Sc,togglePhoto:Tc,useAbility:n=>Mc(n,ne,Sn),startNewGame:ko});function Ho(){const n=document.getElementById("player-name-input");n&&n.value.trim()&&(L.playerName=n.value.trim());const e=document.getElementById("pause-name-input");e&&(e.value=L.playerName),gt.init(),L.started=!0,L.paused=!1,ne.yaw=0,ne.pitch=.06,Sn(0);const t=document.getElementById("title-screen");t&&t.classList.add("hidden");const i=document.getElementById("hud-layer");i&&(i.classList.remove("hidden"),i.classList.add("flex")),Qn();const s=In();Ze({speaker:"The Sky-Hill Breeze",lines:[`Welcome above the cloud sea, ${s}. Warm sunlight shines from behind your left shoulder, and the wind ripples through the clover toward the summit.`,`Ten quiet stars are scattered among the wildflowers and creatures on this hill, ${s}; find them and touch the sleeping Guardian’s hand to wake it.`]})}function ko(){o0(),ne.pos.set(0,Fe(0,13.5),13.5),ne.yaw=0,ne.pitch=.06,Sn(0),Ho()}function X0(n=!1){r0(e=>{e?(L.guardianAwakened&&Xn&&qn&&(Xn.material.color.setHex(16638023),qn.material.color.setHex(16638023)),n&&Ho()):n&&ko()},it,n)}function q0(){const n=document.getElementById("hud-mute-btn");gt.toggleMute(n)}function Y0(n){Ec(n,ne,Sn,zo)}function $0(){N0(ne,Sn,zo)}function j0(n){Mc(n,ne,Sn)}function K0(n){y0(n,ne,Sn)}function Z0(){k0(Un,Ae,Lt,Wn)}function J0(){V0(ln)}function Q0(){O0(Lt)}function eg(n=!1){As(it,n)}Object.assign(window,{startGameFromTitle:Ho,startNewGameFromTitle:ko,loadGameProgress:()=>X0(!0),saveGameProgress:eg,togglePauseModal:Sc,toggleAudioMute:q0,triggerInteraction:pc,dismissTutorial:cc,advanceDialogue:uc,openConceptStudioModal:z0,closeConceptStudioModal:G0,switchPauseTab:wc,applyQualityPreset:F0,updateSettingsFromUI:Q0,updatePlayerName:B0,returnToSummit:$0,resumeGame:yc,onChangeConceptSubject:H0,useGuardianAbility:j0,cycleTimeAndWeather:J0,togglePhotoMode:Tc,capturePostcardScreenshot:Z0,toggleCreditsModal:W0,toggleGlider:T0,selectGameEnding:K0,fastTravelToRegion:Y0});const wl=new s0;function bc(){requestAnimationFrame(bc);const n=Math.min(wl.getDelta(),.1),e=wl.getElapsedTime();if(tn.update(n,e),b0(n),So.uTime.value=e,So.uWindStrength.value=tn.strength,di.uTime.value=e,ws.uTime.value=e,ac.uTime.value=e,L0(n,e,tn.strength),M0(n,e,tn.strength,tn.wavePhase),v0(n,e,tn.strength,ne.pos),I0(n,e,tn.strength),!L.started){const t=e*.08;Lt.up.set(0,1,0),Lt.rotation.order="YXZ",Lt.position.set(Math.sin(t)*18,15.2,Math.cos(t)*18),Lt.rotation.set(-.11,t,0,"YXZ")}Un.render(Ae,Lt)}window.addEventListener("DOMContentLoaded",()=>{a0(),gs(560),P0(),fs(48e3,2200),x0(),g0(),D0(),u0(ne,Sn),Go("guardian"),bc()});
